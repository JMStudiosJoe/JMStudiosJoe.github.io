export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedin: { label: string; url: string };
  github: { label: string; url: string };
  summary: string;
}

export const profile: Profile = {
  name: "Joseph Richardson",
  title: "Full-Stack Software Engineer",
  tagline:
    "Full-stack engineer with 10+ years of production experience and deep, hands-on generative-AI practice.",
  location: "San Jose, CA",
  phone: "530.574.6483",
  email: "richardson.joseph1990@gmail.com",
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/joseph-richardson-software-engineer/",
  },
  github: { label: "GitHub", url: "https://github.com/JMStudiosJoe" },
  summary:
    "Full-stack engineer with 10+ years of experience building production web applications, from customer-facing React frontends to Python/Flask REST APIs, SQL databases, and cloud deployment. Deep hands-on practice with modern AI tooling — OpenCode, LM Studio, Ollama, Qwen, and the local-model ecosystem — plus a decade of D3.js data visualization, Git/PR-driven workflows, and security fundamentals (JWT, OAuth, TLS, dependency audits, and SBOMs). Currently exploring full-time GenAI and agentic-AI roles.",
};

export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "10+", label: "Years building production web apps" },
  { value: "13", label: "Years of D3.js data visualization" },
  { value: "13", label: "Roles across software, AI, ops & service" },
  { value: "2,500+", label: "Homeowner customers served as a solar SWE" },
];
