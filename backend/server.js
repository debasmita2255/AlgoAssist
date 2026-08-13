const express = require("express");
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/analyze", async (req, res) => {
  const { code, problemDescription, analysisType } = req.body;

  // Base context provided to every prompt
  const context = `
      Problem Description: ${problemDescription.substring(0, 800)}... 
      User's Code: \n${code}\n
      ---
      Constraint: You are AlgoAssist, an expert coding mentor. Your response will be displayed in a small browser extension popup. 
      Keep your answer extremely concise, use bullet points, and do NOT exceed 150 words. Format clearly.
    `;

  let systemPrompt = "";

  // Route the prompt based on the user's requested help type
  switch (analysisType) {
    case "question_hints":
      systemPrompt = `${context}
            Task: Ignore the user's code. Analyze the problem description and provide 2-3 conceptual hints on how to approach solving it. Do NOT write any code.`;
      break;
    case "debug_code":
      systemPrompt = `${context}
            Task: Analyze the user's code against the problem. Point out exactly where the logic or syntax is going wrong. Do NOT provide the corrected code. Give a strong hint on how they can fix it themselves.`;
      break;
    case "optimize":
      systemPrompt = `${context}
            Task: The user's code might be working, but how can it be better? Suggest alternative data structures, better algorithms, or general clean-code improvements. Mention other ways to solve this problem.`;
      break;
    case "complexity":
      systemPrompt = `${context}
            Task: Analyze the Time (Big-O) and Space (Big-O) complexity of the user's code. Explain briefly why it has that complexity.`;
      break;
    default:
      systemPrompt = `${context} Provide a general helpful hint.`;
  }

  try {
    // We use gemini-1.5-flash because it is extremely fast, perfect for a UI popup
    const model = genAI.getGenerativeModel({ model: "gemini-3.6-flash" });
    const result = await model.generateContent(systemPrompt);
    const responseText = result.response.text();

    res.json({ hint: responseText });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to generate AI response." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
