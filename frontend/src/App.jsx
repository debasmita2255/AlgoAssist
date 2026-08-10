import { useState } from "react";

function App() {
  const [status, setStatus] = useState("Ready");
  const [codeData, setCodeData] = useState(null);

  const handleAnalyze = async () => {
    setStatus("Checking page...");

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];

      // Safeguard: Check if we are on a valid URL before sending message
      if (
        !activeTab.url.includes("leetcode") &&
        !activeTab.url.includes("geeksforgeeks")
      ) {
        setStatus(
          "Error: Please navigate to a supported coding platform first.",
        );
        return;
      }

      chrome.tabs.sendMessage(
        activeTab.id,
        { action: "extract_code" },
        async (response) => {
          // Safeguard: Check if content script replied
          if (chrome.runtime.lastError) {
            setStatus(
              "Error: Please refresh the page so the extension can inject.",
            );
            console.error(chrome.runtime.lastError.message);
            return;
          }

          if (!response) {
            setStatus("Error: Did not receive data from the page.");
            return;
          }

          setCodeData(response);
          setStatus("Sending to backend...");

          try {
            const res = await fetch("http://localhost:3000/api/analyze", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                code: response.code,
                problemDescription: response.problem,
              }),
            });

            if (!res.ok) throw new Error("Backend responded with an error");

            const data = await res.json();
            setStatus(`Mentor Hint: ${data.hint}`);
          } catch (error) {
            console.error(error);
            setStatus(
              "Error: Failed to connect to localhost:3000. Is your Node server running?",
            );
          }
        },
      );
    });
  };

  return (
    <div style={{ width: "350px", padding: "20px", fontFamily: "sans-serif" }}>
      <h2>AlgoAssist</h2>
      <button
        onClick={handleAnalyze}
        style={{ padding: "8px", cursor: "pointer", width: "100%" }}
      >
        Analyze My Code
      </button>

      <div
        style={{
          marginTop: "15px",
          padding: "10px",
          backgroundColor: "#f0f0f0",
          borderRadius: "5px",
        }}
      >
        <strong>Status:</strong> {status}
      </div>

      {codeData && (
        <div style={{ marginTop: "15px", fontSize: "12px" }}>
          <p>
            <strong>Detected Platform:</strong> {codeData.platform}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
