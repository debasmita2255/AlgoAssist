import { useState } from "react";

function App() {
  const [hint, setHint] = useState("");

  const getHint = async () => {
    // In the future, this will send the actual code extracted from LeetCode
    const response = await fetch("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: "for(let i=0; i<n; i++) {}",
        problemDescription: "Two Sum",
      }),
    });

    const data = await response.json();
    setHint(data.hint);
  };

  return (
    <div style={{ width: "300px", padding: "20px", fontFamily: "sans-serif" }}>
      <h2>AlgoNudge</h2>
      <button onClick={getHint} style={{ padding: "8px", cursor: "pointer" }}>
        Analyze My Code
      </button>
      {hint && (
        <div
          style={{
            marginTop: "15px",
            padding: "10px",
            backgroundColor: "#f0f0f0",
            borderRadius: "5px",
          }}
        >
          <strong>Mentor says:</strong> {hint}
        </div>
      )}
    </div>
  );
}

export default App;
