export interface Project {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    name: "WasteXAI",
    tagline: "GenAI waste-disposal routing platform",
    description:
      "Go + PostGIS routing engine, Stripe billing, React dashboard, and a plan-then-execute agent layer for autonomous — but auditable — waste routing.",
    tags: ["Go", "PostgreSQL", "PostGIS", "React", "Stripe", "GenAI"],
    link: "https://github.com/JMStudiosJoe"
  },
  {
    name: "Open Source San Jose",
    tagline: "Community code & events",
    description:
      "Local open-source contributions, community code reviews, and events that pair junior developers with working maintainers.",
    tags: ["Open Source", "Community", "Mentoring"]
  },
  {
    name: "JMStudios Client Work",
    tagline: "Websites & web apps, end to end",
    description:
      "Freelance React front ends, Node APIs, and design systems — from Figma mock to deployed, accessible production site.",
    tags: ["React", "Node.js", "Figma", "Design Systems"]
  },
  {
    name: "Twilio Voice Automation Bot",
    tagline: "1,000+ automated calls per month",
    description:
      "Multilingual voice automation (14 languages) handling immigration intake calls, with document-check workflows that guided 50+ new citizens.",
    tags: ["Twilio", "AI", "Telephony", "Automation"]
  },
  {
    name: "SunPower Design System",
    tagline: "One system, three teams",
    description:
      "Reusable React design system and D3.js visualization library powering real-time dashboards for ~2,500 customer households, adopted across three internal teams.",
    tags: ["React", "D3.js", "WebSockets", "Design Systems"]
  },
  {
    name: "D3 Real-Time Dashboards",
    tagline: "Live solar monitoring at scale",
    description:
      "WebSocket-driven live-updating dashboards for solar consumption; 40% faster loads via code-splitting, memoization, and query optimization.",
    tags: ["D3.js", "React", "WebSockets", "Performance"]
  }
];
