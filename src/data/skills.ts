export interface SkillCategory {
  name: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "D3.js", "Node.js", "CSS/Accessibility", "Figma to Code"]
  },
  {
    name: "Backend",
    items: ["Node.js", "Go", "GraphQL", "REST", "WebSockets", "Objective-C", "Swift", "C#/.NET"]
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "PostGIS", "MongoDB", "Redis", "SQL Server"]
  },
  {
    name: "Cloud / DevOps",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux", "Jest"]
  },
  {
    name: "Security",
    items: ["TLS", "JWT", "OAuth", "Dependency Audits", "Network Security"]
  },
  {
    name: "AI / Agentic",
    items: [
      "OpenCode",
      "LM Studio",
      "Ollama",
      "Claude",
      "DeepSeek",
      "Gemini",
      "Qwen",
      "Gemma 3",
      "Bonsai",
      "Flint",
      "Glimmer",
      "Muse",
      "Stable Diffusion",
      "Plan-then-Execute",
      "Computer-Use Agents",
      "Context Engineering",
      "Agentic Workflows",
      "GenAI Product Features"
    ]
  },
  {
    name: "Practices",
    items: [
      "Git & Pull Requests",
      "Code Review",
      "Agile / Scrum (incl. Scrum Master)",
      "Pivotal Tracker",
      "Mentoring",
      "Technical Writing",
      "Stakeholder Communication"
    ]
  }
];
