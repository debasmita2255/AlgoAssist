# AlgoAssist

An AI-powered browser extension that provides real-time algorithmic hints, debugging, and complexity analysis for coding platforms.

Unlike standard AI tools that simply give away the answer or break your workflow while switching tabs, AlgoAssist integrates directly into the browser as a persistent side panel to read your active code and provide targeted hints, complexity analysis, and debugging tips.

![AlgoAssist Demo](./assets/demo.png)

## Features
* **Context-Aware DOM Extraction:** Automatically extracts the problem description and your current code directly from the webpage by tapping into CodeMirror, Monaco, or Ace editors.
* **AI Guidance:** Uses Google's Gemini 3.6 Flash model to guide users to the solution via 4 specific modes: Hints, Debugging, Optimization, and Complexity Analysis.
* **Persistent Side Panel:** Runs seamlessly alongside your coding environment without interrupting your workflow.
* **Memory State:** Uses Chrome Local Storage to save your last hint and analysis mode, so you don't lose your last response when switching tabs or closing the panel.
* **Markdown & LaTeX Rendering:** Formats Big-O complexity math and code snippets using React Markdown and KaTeX.

## Supported Platforms
AlgoAssist currently supports automatic problem and code extraction on:
* LeetCode
* GeeksforGeeks
* Codeforces
* CodeChef
* Naukri Code360

## Architecture & Tech Stack
* **Frontend:** React, Vite, Chrome Side Panel API, Manifest V3
* **Backend:** Node.js, Express, CORS (Hosted on Render)
* **AI Integration:** Google Generative AI SDK (`@google/generative-ai`)

## Installation & Setup

Because this extension is not published on the Chrome Web Store, you can easily load it locally in Developer Mode.

1. **Download the Build:** Go to the Releases tab on the right and download the latest `AlgoAssist.zip` file (or clone this repository and run `npm run build` in the frontend directory).
2. **Extract:** Unzip the folder to a convenient location on your computer.
3. **Open Extensions:** In Google Chrome, type `chrome://extensions/` into the URL bar and hit enter.
4. **Enable Developer Mode:** Toggle the "Developer mode" switch in the top right corner.
5. **Load the Extension:** Click the **Load unpacked** button in the top left and select your extracted frontend `dist` folder (make sure you select the folder containing the `manifest.json` file).

**To Use:** Pin the extension to your toolbar, navigate to a supported coding platform problem, and click the AlgoAssist icon to open your personal DSA assistant in your side-panel!