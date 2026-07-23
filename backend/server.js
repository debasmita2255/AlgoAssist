const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/analyze", async (req, res) => {
  const { code, problemDescription } = req.body;

  // Later, you will pass this data to Gemini/OpenAI here.
  console.log("Received code from extension:", code);

  res.json({
    hint: "This is a dummy hint from your backend!",
    timeComplexity: "O(n)",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Backend listening on port http://localhost:${PORT}`),
);
