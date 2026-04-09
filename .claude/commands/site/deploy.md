---
name: site:deploy
description: Deploy website to GitHub Pages
---

# Deploy to GitHub Pages

Deploy the claude-showcase website to GitHub Pages.

## Steps

### 1. Create GitHub Repository

```bash
cd D:/workspace/claude-showcase
git init
git add .
git commit -m "Initial commit: Claude Code showcase website"
```

### 2. Create Repo on GitHub

1. Go to https://github.com/new
2. Repository name: `claude-showcase`
3. Click "Create repository"

### 3. Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/claude-showcase.git
git branch -M main
git push -u origin main
```

### 4. Enable GitHub Pages

1. Go to repository Settings
2. Navigate to Pages
3. Source: Deploy from a branch
4. Branch: `main` / `root`
5. Click Save

Your site will be live at: `https://YOUR_USERNAME.github.io/claude-showcase/`
