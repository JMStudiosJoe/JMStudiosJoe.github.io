export interface FreelanceRole {
  title: string;
  logoName: string;
  url: string;
  company: string;
  start: string;
  end: string;
  location?: string;
  current?: boolean;
  tags?: string[];
  bullets: string[];
}

export const freelance: FreelanceRole[] = [
  {
    title: "Web Developer for site",
    company: "Cypress Kitchen & Bath",
    logoName: "cypressLogo",
    url: "https://www.cypresskitchenandbath.com/holiday-sale",
    start: "Apr 2018",
    end: "Present",
    location: "San Jose, CA",
    current: true,
    tags: ["SquareSpace"],
    bullets: [
      "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
      "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
      "Build and maintain REST APIs with Node.js and modern tooling",
      "Work directly with clients on scoping, delivery, and iteration"
    ]
  },
  {
    title: "Web Developer for site",
    company: "Seasoning Insertion Tool",
    logoName: "sitLogo",
    url: "https://www.seasoninginsertiontool.com/",
    start: "Apr 2018",
    end: "Present",
    location: "Davis, CA",
    current: true,
    tags: ["SquareSpace"],
    bullets: [
      "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
      "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
      "Build and maintain REST APIs with Node.js and modern tooling",
      "Work directly with clients on scoping, delivery, and iteration"
    ]
  },
  {
    title: "Web Developer",
    company: "Pogue Calvert Law Group",
    logoName: "pogueCalvert",
    url: "https://www.poguecalvert.com/",
    start: "Apr 2018",
    end: "Present",
    location: "San Jose, CA",
    current: false,
    tags: ["SquareSpace"],
    bullets: [
      "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
      "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
      "Build and maintain REST APIs with Node.js and modern tooling",
      "Work directly with clients on scoping, delivery, and iteration"
    ]
  },
  {
    title: "Web Developer for site",
    company: "Open Source San Jose",
    logoName: "ossj",
    url: "https://opensourcesanjose.org",
    start: "Apr 2018",
    end: "Present",
    location: "San Jose, CA",
    current: true,
    tags: ["HTML", "CSS", "Javascript"],
    bullets: [
      "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
      "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
      "Build and maintain REST APIs with Node.js and modern tooling",
      "Work directly with clients on scoping, delivery, and iteration"
    ]
  },
  {
    title: "Web Developer for site",
    company: "Center for Employment and Training Services",
    logoName: "eimmigrate",
    url: "https://e-immigrate.info",
    start: "Apr 2020",
    end: "Present",
    location: "San Jose, CA",
    current: false,
    tags: ["React", "TypeScript", "HTML", "CSS", "NodeJS", "PostGreSQL"],
    bullets: [
      "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
      "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
      "Build and maintain REST APIs with Node.js and modern tooling",
      "Work directly with clients on scoping, delivery, and iteration"
    ]
  },
  {
    title: "Co-Owner Sr. Software Engineer",
    company: "JMStudios",
    logoName: "jmstudios",
    url: "",
    start: "Apr 2023",
    end: "Present",
    location: "San Jose, CA",
    current: true,
    tags: ["React", "HTML", "CSS"],
    bullets: [
      "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
      "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
      "Build and maintain REST APIs with Node.js and modern tooling",
      "Work directly with clients on scoping, delivery, and iteration"
    ]
  },
  // {
  //   title: "Web Developer for Artist",
  //   company: "Art of Joseph Richardson",
  //   logoName: "artofjoe",
  //   url: "",
  //   start: "Apr 2018",
  //   end: "Present",
  //   location: "San Jose, CA",
  //   current: false,
  //   tags: ["React", "Node.js", "Figma"],
  //   bullets: [
  //     "Design and build client-facing web applications end to end: discovery, prototyping, development, and launch",
  //     "Translate Figma designs into responsive React interfaces with clean, maintainable component architecture",
  //     "Build and maintain REST APIs with Node.js and modern tooling",
  //     "Work directly with clients on scoping, delivery, and iteration"
  //   ]
  // },
];
