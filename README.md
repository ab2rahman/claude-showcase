# Claude Code Showcase Website

A beautiful, modern website showcasing Claude Code capabilities — built entirely with Claude Code!

## 🚀 Live Demo

Coming soon to GitHub Pages!

## ✨ Features

- **Landing Page** - Hero section, feature highlights, code preview
- **Tutorials** - Video grid with filtering functionality
- **Resources** - Command reference, persona comparison, tips & tricks
- **Playground** - Interactive code editor with live preview

## 🛠️ Tech Stack

- Pure HTML/CSS/JavaScript (no build tools)
- CSS Variables for easy theming
- Dark mode by default
- Responsive design

## 📁 Project Structure

```
claude-showcase/
├── index.html          # Landing page
├── tutorials.html      # Video tutorials
├── resources.html      # Reference docs
├── playground.html     # Interactive demo
├── css/
│   ├── variables.css   # Theme variables
│   ├── base.css        # Base styles
│   ├── layout.css      # Layout components
│   └── components.css  # UI components
├── js/
│   ├── data.js         # Tutorial data
│   └── app.js          # Main JavaScript
├── .claude/
│   ├── CLAUDE.md       # Project config
│   └── commands/       # Custom commands
└── README.md
```

## 🎨 Customization

### Colors
Edit `css/variables.css` to change the theme:

```css
:root {
  --color-accent-primary: #7c3aed;  /* Main accent */
  --color-bg-primary: #0a0a0f;      /* Background */
  /* ... more variables */
}
```

### Content
Edit `js/data.js` to update tutorials:
```javascript
const tutorials = [
  {
    title: "Your Tutorial",
    description: "Description here",
    videoId: "your-video-id",
    category: "getting-started",
    difficulty: "beginner",
    duration: "10:00"
  }
];
```

## 🔧 Claude Code Commands

This project includes custom commands:

- `/site:preview` — Start local dev server
- `/site:build` — Production checklist
- `/site:deploy` — Deploy to GitHub Pages
- `/site:content` — Generate content
- `/content:tutorial` — Create tutorial content
- `/content:script` — Generate video scripts

## 📝 Development

```bash
# Start local server
python -m http.server 8080

# Or with Node.js
npx serve -p 8080
```

Open http://localhost:8080

## 🚀 Deployment

This site is designed for GitHub Pages:

1. Push to GitHub
2. Enable Pages in repo settings
3. Select `main` branch
4. Deploy!

## 🎥 Video Series

This site was built as part of a YouTube series:
- Episode 1: Introduction to Claude Code
- Episode 2: Commands Deep Dive
- Episode 3: Skills & Agents
- Episode 4: Project Setup (this site!)
- Episode 5: Building Features
- Episode 6: Deployment

## 📄 License

MIT — feel free to use this as a template for your own projects!

## 🤝 Built With

This entire website was built using [Claude Code](https://claude.ai/code) with the Grenius persona for development and Macira persona for documentation.

---

**Made with ❤️ and Claude Code**
