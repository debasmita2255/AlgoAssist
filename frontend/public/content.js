console.log("AlgoAssist content script loaded on:", window.location.href);

const PLATFORM_SELECTORS = {
  "leetcode.com": {
    description: [
      ".elfjS",
      "[data-track-load='description_content']",
      ".description__24sA",
    ],
  },
  "geeksforgeeks.org": {
    description: [".problems_problem_content__Xm_eO", ".problem-statement"],
  },
  "codeforces.com": { description: [".problem-statement"] },
  "codechef.com": { description: ["#problem-statement", ".problem-statement"] },
  "naukri.com": {
    description: [".problem-statement-container", ".description"],
  },
};

function getProblemDescription(hostname, pathname) {
  // naukri.com is a huge job site — only treat it as Code360 if the path matches
  if (hostname.includes("naukri.com") && !pathname.includes("/code360")) {
    return "Platform not recognized.";
  }

  const platformKey = Object.keys(PLATFORM_SELECTORS).find((key) =>
    hostname.includes(key),
  );
  if (!platformKey) return "Platform not recognized.";

  const selectors = PLATFORM_SELECTORS[platformKey].description;
  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element) return element.innerText.trim();
  }
  return "Could not locate the problem description on this page.";
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extract_code") {
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;
    const problemText = getProblemDescription(hostname, pathname);

    sendResponse({ problem: problemText, platform: hostname });
  }
  return false;
});