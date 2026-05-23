# 🛡️ CodeGuard AI - Cyberpunk Code Review Pipeline

A multi-agent AI-powered code review pipeline with a cyberpunk terminal aesthetic. Paste your code and watch as 4 specialized AI agents analyze it for security vulnerabilities, performance issues, and code quality.

## 🎨 Design

- **Theme**: Cyberpunk terminal with neon green (#00ff41) on black
- **Fonts**: Fira Code & JetBrains Mono (monospace)
- **Effects**: CRT scanlines, glow animations, terminal-style UI
- **Layout**: Single-page dashboard with agent cards, code editor, terminal output, and detailed report

## ⚡ Features

- **Multi-language support**: JavaScript, Python, TypeScript, Java, Go, Rust
- **Real-time terminal output**: Watch the analysis pipeline execute step by step
- **4 AI Agents**:
  - 🔒 Security Scanner - Detects injection attacks, XSS, hardcoded secrets
  - ⚡ Performance Analyzer - Identifies O(n²) complexity, sequential awaits
  - ✅ Quality Checker - Reviews code style, error handling, best practices
  - 📋 Report Generator - Aggregates findings into a scored report
- **Visual scoring**: Ring chart and bar graphs with color-coded severity
- **Sample code**: Pre-loaded examples with real vulnerabilities

## 🚀 Live Demo

Paste code or click "Load Sample" then "Run Analysis" to see the pipeline in action.

## 🛠️ Tech Stack

- Vanilla HTML5 / CSS3 / JavaScript (no frameworks)
- CSS animations and transitions
- SVG scoring visualization
- Responsive design

## 📦 Deployment

Simply deploy the folder to any static hosting:

```bash
# Vercel
vercel --prod

# Or just serve with any HTTP server
npx serve .
```

## 🤖 Powered By

- **MiMo Orbit 100T** - AI inference engine
- 4 specialized agents running in pipeline mode

---

Built for the MiMo Orbit 100T submission.
