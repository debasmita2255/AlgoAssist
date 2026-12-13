# Privacy Policy for AlgoAssist

**Last updated:** December 2026

AlgoAssist is a browser extension that provides real-time algorithmic hints, debugging guidance, optimization ideas, and complexity analysis for supported coding platforms.

## 1. Data We Access and Process
AlgoAssist only accesses webpage data when you explicitly click **"Ask"** inside the side panel:
- **Website Content (Problem Description & Code):** Extracts the problem statement from the supported coding page (`leetcode.com`, `geeksforgeeks.org`, `codeforces.com`, `codechef.com`, `naukri.com/code360`) and your current code from the active editor (or manual input box).
- **Local Preferences & Last Response:** Uses `chrome.storage.local` to store your last generated hint, status message, and selected analysis mode locally in your browser.

AlgoAssist does **not** collect personally identifiable information, browsing history, keystrokes, authentication credentials, or financial data.

## 2. How Data Is Used and Shared
When you click **"Ask"**, the extracted problem description, your code snippet, and the selected analysis mode are transmitted over HTTPS to the AlgoAssist backend (`https://algoassist-rij8.onrender.com/api/analyze`) and forwarded to the Google Gemini API solely to generate your requested mentoring response.

- AlgoAssist does **not** store your code or problem descriptions in a database.
- AlgoAssist does **not** sell, rent, or transfer user data to third parties for advertising, profiling, or any purpose unrelated to generating coding assistance.

## 3. Data Retention & Control
Your locally cached hint and selected mode remain in your browser's `chrome.storage.local` until overwritten by a new request or until you clear extension storage or uninstall AlgoAssist.

## 4. Contact
If you have questions about this Privacy Policy, you can open an issue at https://github.com/debasmita2255/AlgoAssist/issues or contact `debasmitapal2005@gmail.com`.
