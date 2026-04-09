// Tutorial data
const tutorials = [
  {
    id: 1,
    title: "Introduction to Claude Code",
    description: "Get started with Claude Code - installation, basic setup, and your first AI-assisted code.",
    videoId: "dQw4w9WgXcQ",
    category: "getting-started",
    difficulty: "beginner",
    duration: "12:34"
  },
  {
    id: 2,
    title: "Persona System Deep Dive",
    description: "Learn how to switch between personas and customize them for your workflow.",
    videoId: "dQw4w9WgXcQ",
    category: "features",
    difficulty: "beginner",
    duration: "15:20"
  },
  {
    id: 3,
    title: "Creating Custom Commands",
    description: "Build your own slash commands to automate repetitive tasks.",
    videoId: "dQw4w9WgXcQ",
    category: "advanced",
    difficulty: "intermediate",
    duration: "18:45"
  },
  {
    id: 4,
    title: "Skills & Agents",
    description: "Create specialized AI agents for complex workflows.",
    videoId: "dQw4w9WgXcQ",
    category: "advanced",
    difficulty: "advanced",
    duration: "22:10"
  },
  {
    id: 5,
    title: "Building a Full Project",
    description: "Watch as we build a complete website from scratch using Claude Code.",
    videoId: "dQw4w9WgXcQ",
    category: "projects",
    difficulty: "intermediate",
    duration: "35:00"
  },
  {
    id: 6,
    title: "Deployment & CI/CD",
    description: "Automate your deployment workflow with Claude Code commands.",
    videoId: "dQw4w9WgXcQ",
    category: "advanced",
    difficulty: "advanced",
    duration: "16:30"
  }
];

// Categories
const categories = [
  { id: "all", name: "All Tutorials" },
  { id: "getting-started", name: "Getting Started" },
  { id: "features", name: "Features" },
  { id: "advanced", name: "Advanced" },
  { id: "projects", name: "Projects" }
];

// Difficulty colors
const difficultyColors = {
  beginner: "badge-success",
  intermediate: "badge-primary",
  advanced: "badge-secondary"
};
