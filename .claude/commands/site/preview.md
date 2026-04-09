---
name: site:preview
description: Start local development server for the website
---

# Start Development Server

Start a local HTTP server to preview the website.

## Action

Run the following command in the project directory:

```bash
cd D:/workspace/claude-showcase
python -m http.server 8080
```

Or use Node.js:
```bash
npx serve -p 8080
```

Then open http://localhost:8080 in your browser.
