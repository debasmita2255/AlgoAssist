import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

function App() {
  const [status, setStatus] = useState("Ready");
  const [codeData, setCodeData] = useState(null);
  const [manualCode, setManualCode] = useState("");
  const [mentorResponse, setMentorResponse] = useState("");

  const [analysisType, setAnalysisType] = useState("debug_code");

  useEffect(() => {
    chrome.storage.local.get(
      ["savedHint", "savedStatus", "savedType"],
      (result) => {
        if (result.savedHint) setMentorResponse(result.savedHint);
        if (result.savedStatus) setStatus(result.savedStatus);
        if (result.savedType) setAnalysisType(result.savedType);
      },
    );
  }, []);

  const handleAnalyze = async () => {
    setStatus("Checking page...");
    setMentorResponse("");

    chrome.storage.local.remove(["savedHint"]);

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];

      if (!activeTab || !activeTab.url) {
        setStatus(
          "Error: Cannot read this page. Please navigate to a supported coding platform.",
        );
        return;
      }

      if (
        !activeTab.url.includes("leetcode") &&
        !activeTab.url.includes("geeksforgeeks") &&
        !activeTab.url.includes("codeforces") &&
        !activeTab.url.includes("codechef") &&
        !activeTab.url.includes("naukri.com/code360")
      ) {
        setStatus("Error: Please navigate to a supported platform.");
        return;
      }

      chrome.tabs.sendMessage(
        activeTab.id,
        { action: "extract_code" },
        (response) => {
          if (chrome.runtime.lastError || !response) {
            setStatus("Error: Please refresh the page.");
            return;
          }

          setStatus("Extracting editor code...");

          chrome.scripting.executeScript(
            {
              target: { tabId: activeTab.id },
              world: "MAIN",
              func: () => {
                let code = "Code not found.";
                try {
                  const cmElement = document.querySelector(".CodeMirror");
                  if (cmElement && cmElement.CodeMirror) {
                    code = cmElement.CodeMirror.getValue();
                  } else if (window.monaco && window.monaco.editor) {
                    const models = window.monaco.editor.getModels();
                    if (models.length > 0)
                      code = models.map((m) => m.getValue()).join("\n");
                  } else {
                    const aceElement = document.querySelector(".ace_editor");
                    if (aceElement && aceElement.env && aceElement.env.editor) {
                      code = aceElement.env.editor.getValue();
                    } else if (window.ace) {
                      const editors = document.querySelectorAll(".ace_editor");
                      if (editors.length > 0) {
                        code = window.ace.edit(editors[0].id).getValue();
                      }
                    }
                  }
                } catch (e) {
                  code = "Error: " + e.message;
                }
                return code;
              },
            },
            async (injectionResults) => {
              const extractedCode =
                injectionResults[0]?.result || "Code not found.";
              setCodeData({ ...response, code: extractedCode });

              const codeFailedToExtract =
                extractedCode.includes("Code not found") ||
                extractedCode.includes("Error");
              const finalCodeToAnalyze = codeFailedToExtract
                ? manualCode
                : extractedCode;

              if (
                analysisType !== "question_hints" &&
                codeFailedToExtract &&
                !manualCode.trim()
              ) {
                setStatus("Ready for manual code input.");
                return;
              }

              setStatus("Thinking...");

              try {
                const res = await fetch(
                  "https://algoassist-rij8.onrender.com/api/analyze",
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      code: finalCodeToAnalyze,
                      problemDescription: response.problem,
                      analysisType: analysisType,
                    }),
                  },
                );

                if (!res.ok) throw new Error("Backend responded with an error");

                const data = await res.json();

                setMentorResponse(data.hint);
                setStatus("Analysis Complete!");

                chrome.storage.local.set({
                  savedHint: data.hint,
                  savedStatus: "Analysis Complete!",
                  savedType: analysisType,
                });
              } catch (error) {
                setStatus("Error connecting to backend.");
              }
            },
          );
        },
      );
    });
  };

  const needsManualInput =
    codeData &&
    analysisType !== "question_hints" &&
    (codeData.code.includes("Code not found") ||
      codeData.code.includes("Error"));

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: "15px",
        fontFamily: "sans-serif",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2 style={{ margin: "0 0 15px 0" }}>AlgoAssist</h2>

      <select
        value={analysisType}
        onChange={(e) => setAnalysisType(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
          cursor: "pointer",
          boxSizing: "border-box",
        }}
      >
        <option value="question_hints">
          Hint: How to approach this problem?
        </option>
        <option value="debug_code">Debug: Where is my code going wrong?</option>
        <option value="optimize">
          Optimize: How can I improve my solution?
        </option>
        <option value="complexity">
          Complexity: Analyse the time and space complexity of my code.{" "}
        </option>
      </select>

      <button
        onClick={handleAnalyze}
        style={{
          padding: "8px",
          cursor: "pointer",
          width: "100%",
          fontWeight: "bold",
          backgroundColor: "#007BFF",
          color: "white",
          border: "none",
          borderRadius: "4px",
        }}
      >
        Ask
      </button>

      <div
        style={{
          marginTop: "10px",
          padding: "8px",
          backgroundColor: "#f0f0f0",
          borderRadius: "4px",
          fontSize: "13px",
        }}
      >
        <strong>Status:</strong> {status}
      </div>

      {needsManualInput && (
        <div style={{ marginTop: "10px" }}>
          <strong style={{ color: "#d9534f" }}>
            No IDE detected. Paste code below:
          </strong>
          <textarea
            style={{
              width: "100%",
              height: "100px",
              fontFamily: "monospace",
              padding: "5px",
              boxSizing: "border-box",
              marginTop: "5px",
            }}
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
          />
        </div>
      )}

      {mentorResponse && (
        <div
          style={{
            marginTop: "15px",
            flex: "1 1 auto",
            overflowY: "auto",
            backgroundColor: "#e8f4f8",
            padding: "12px",
            border: "1px solid #bce8f1",
            borderRadius: "5px",
            boxSizing: "border-box",
            width: "100%",
          }}
        >
          <h4 style={{ margin: "0 0 8px 0", color: "#31708f" }}>
            Your response is ready!:
          </h4>
          <div style={{ fontSize: "14px", lineHeight: "1.5" }}>
            <ReactMarkdown
              rehypePlugins={[rehypeKatex]}
              remarkPlugins={[remarkMath]}
            >
              {mentorResponse}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
