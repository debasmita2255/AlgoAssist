// frontend/public/content.js

// 1. Listen for requests from your React popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extract_code") {
    const platform = window.location.hostname;
    let extractedData = { code: "", problem: "", platform: platform };

    // 2. Route to the correct logic based on the website
    if (platform.includes("leetcode.com")) {
      extractedData = extractLeetCode();
    } else if (platform.includes("geeksforgeeks.org")) {
      extractedData = extractGFG();
    } else {
      extractedData.code = "Platform not fully supported yet.";
    }

    // 3. Send the data back to the popup
    sendResponse(extractedData);
  }

  // Return true to indicate we will send a response asynchronously
  return true;
});

// --- Platform Specific Extraction Logic ---

function extractLeetCode() {
  // We will fill this in next! LeetCode requires a special trick
  // because it uses the Monaco code editor.
  return {
    problem: document.title,
    code: "// LeetCode extraction pending...",
    platform: "LeetCode",
  };
}

function extractGFG() {
  return {
    problem: document.title,
    code: "// GFG extraction pending...",
    platform: "GeeksForGeeks",
  };
}
