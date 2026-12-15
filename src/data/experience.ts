export interface Role {
  title: string;
  company: string;
  start: string;
  end: string;
  jobType: "technical" | "non-technical";
  location?: string;
  current?: boolean;
  tags?: string[];
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: "Co Founder / Founding Full Stack Engineer",
    company: "WasteXAI",
    start: "Nov 2025",
    end: "Present",
    jobType: "technical",
    location: "San Jose, CA",
    current: true,
    tags: ["AI/ML", "GenAI", "Big Data", "IoT", "Product", "Go", "PostgreSQL", "Stripe"],
    bullets: [
      "Built and maintain the full analytics platform for waste container tracking in apartment complexes, layering resident-logged data, commercial fill-percentage telemetry, and time-series extrapolation into dashboards that surface the full waste lifecyclegiving operators the big-data visibility needed to identify route inefficiencies, diagnose collection-cycle breakdowns, and deploy targeted solutions.",
      "Developed the resident-facing web application for tenant-reported container tracking data and the commercial monitoring system for fill-percentage analytics, owning the product definition through requirements gathering and customer interviews.",
      "Engineered Arduino sensor hardware for accurate container volume-percentage capture, with firmware streaming telemetry over secure TLS to Supabase-hosted Edge Functions backed by AWS infrastructure deployed across national regions.",
      "Designed and built the Supabase API layer with Infrastructure-as-a-Service provisioning, balancing feature velocity against cost efficiency; implemented PostgreSQL Row Level Security patterns in TypeScript Edge Functions to enforce per-tenant data isolation.",
      "Developed time-series analytics features and aggregation equations that extrapolate hourly sensor readings into daily, weekly, and seasonal forecasts, enabling predictive waste-cycle modeling.",
      "Built agentic AI development workflows using the OpenCode harness with local models via LM Studio (Claude, DeepSeek, Gemini) to generate internal tooling, marketing strategy documents, and business-operations playbooks compressing multi-day scaffolding tasks into same-day iterations across both the web and Supabase codebases.",
      "Developed marketing tooling and automated social-media operations workflows, giving the founding team the operational leverage to maintain a public presence and customer pipeline without a dedicated marketing headcount.",
      "Authoring the company security program: breach-containment plan of action, package/plugin vulnerability monitoring for compromised dependencies, and secure-by-default development standards. (In progress; rollout and red-team validation underway.)",
      "Own full-stack TypeScript/JavaScript feature development across all architectural layers sensor firmware, API, Edge Functions, and front-end dashboards.",
      "Led end-to-end delivery of new waste-analytics features using an agentic development pipeline OpenCode as the orchestration layer with MCP tool servers, local LLM inference via LM Studio/Ollama, and a strict plan-then-execute loop: stakeholder requirements were first distilled into a machine-readable execution plan (tasks, acceptance criteria, frozen API contracts) that agents built against, with human review gates between plan and build.",
      "Drove major derived analytics features from one measured fill percentage (bin-empty detection, late-empty-event handling, container fill rate for best predictive analytics of container filling by next date, and automated hauler dispatch for container to never receive another overage charge.) by having LLM agents extrapolate from existing fill-percentage time-series data converting raw sensor telemetry into product features without any new data collection.",
      "Implemented TLS-encrypted communication for IoT sensor telemetry, addressing data-in-transit security concerns; routinely reviewed npm audit findings and security advisories to identify vulnerable dependencies and apply recommended package updates.",
      "Performed dependency audits and SCA (software composition analysis) deep dives across the codebase  identifying vulnerable and deprecated packages, upgrading to secure versions, and migrating off risky or unmaintained packages  automating the dependency audit workflow (npm audit runs, package-health checks) and generating SBOMs and audit reports for business stakeholders to determine package health, while refactoring call sites to absorb breaking changes and keep the dependency tree secure and clean."
    ]
  },
  {
    title: "Sr. Software Engineer",
    company: "SunPower Corporation",
    start: "Oct 2019",
    end: "Nov 2023",
    jobType: "technical",
    location: "San Jose, CA",
    tags: ["React", "NodeJS", "Visualization", "TypeScript", "GraphQL", "Mobile", "React Native"],
    bullets: [
      "Ownership of GraphQL Services to build and optimize for MySunPower Web & Mobile applications serving production to over 320,000 users, significantly reducing latency & request count by implementing Redis IO caching.",
      "Worked with product owners to integrate Ohm Connection services that enhanced platform functionality for customers in CA.",
      "Identified and resolved substantial monitoring gap within our micro service architecture by working with 5 teams across 3 departments where I designed and implemented application and networking request performance improvements that allowed us to track network and application issues where previously it was absent.",
      "Started/Created documentation around best practices of our GQL & was able to have new engineer team members joining to GraphQL side contributing to repo in few hours. As the GraphQL expert of the company I ensured knowledge transfer by extensively documenting our usage of GQL and this allowed onboarding of preexisting and new team members to contribute 3x faster.",
      "Sharepoint pages of MySunpower web analytics summaries, latest bug issues from Pivotal Tracker providing project velocity and other details.",
      "Implemented feature-flagged A/B tests to evaluate redesigned layouts with targeted user segments, iteratively improving analytics dashboard usability while minimizing disruption to existing workflows."
    ]
  },
  {
    title: "Sr. Frontend Engineer",
    company: "SunPower Corporation",
    start: "Oct 2019",
    end: "Nov 2023",
    jobType: "technical",
    location: "San Jose, CA",
    tags: ["React", "NodeJS", "Visualization", "TypeScript"],
    bullets: [
      "Led teams of two and five engineers on critical projects (Helix Proposal Application and Sunpower Fleet Management), significantly improving sales team efficiency and client support, achieving MVP delivery three months faster than expected.",
      "SCRUM Standup methodologies using Pivotal tracker achieving an average of 20-30 story points per sprint cycle on Helix proposal application and with team of 5 achieving an average of 40-60 points per sprint cycle.",
      "Utilized React with Hooks, HTML5, and CSS to optimize development velocity and reduce dependencies in frontend applications, enhancing project delivery processes.",
      "Implemented GraphQL for API communications across mobile and web applications, streamlining service architecture, reducing redundant requests by five times, and simplifying code maintenance.",
      "Delivered iterative analytics dashboard enhancements while minimizing disruption to existing user workflows and maintaining a seamless customer experience.",
      "Sharepoint pages of analytics summary deployed systems Helix Proposal, Sunpower Fleet Management.",
      "Leveraged Google Analytics, user navigation flows, and interaction data to identify high-usage interface elements and inform UX improvements; used feature flags to conduct A/B tests with targeted user segments and validate redesigned UI layouts.",
      "Instrumented UI controls to track button usage and mouse interactions through Google Analytics, using behavioral data to identify high-engagement interface elements and inform UX redesigns.",
      "Implemented feature-flagged A/B tests to evaluate redesigned layouts with targeted user segments, iteratively improving analytics dashboard usability while minimizing disruption to existing workflows.",
    ]
  },
  {
    title: "Present Co-CEO",
    company: "Open Source San Jose (501c3 Non Profit Organization)",
    start: "2017",
    end: "Present",
    jobType: "technical",
    current: true,
    tags: ["C#", ".NET", "SQL Server", "Team Lead"],
    bullets: [
      "Co Leading an organization with a team of 5 leadership, focused on tackling civic, non-profit, & government software projects.",
      "Orchestrated bi-weekly Meetup events, Mapping hack nights, Hackathons, & other partnerships with on avg 20+ volunteers.",
      "Collaborate with nonprofits & local government entities to gather requirements & design documents.",
      "Lead project development as a Senior Engineer, using a wide variety of languages depending on the project and the composition of team members will use Python, GOLang, Node, Typescript, React, React-native iOS Apps, Swift iOS, HTML, & CSS with teams made of volunteers from our local community and across the world depending on project.",
      "Deployments using AWS services and Terraform for streamlining parts of infrastructure with more complex projects to others needing server less architecture for infrequent use and maximum reduction in costs.",
      "Managed project requirements gathering, design process, and project timelines using Github Issues, Projects, and simple spreadsheets to share across teams.",
      "Collaboration with external brigade teams with other orgs Code for Boston, Code for LA on various projects for both orgs.",
      "Fundraising 20K+ over a 3 year period through various donation matching programs from volunteers, monthly contributors directly to site, grants written 5K & others for merch of org.",
      "Active Projects:TallyUp: Counting handouts to community members with automated reporting to sponsors. Open Disclosure: Visualizations of election campaign financial data on candidates. Heart of the Valley: map of most of San Jose art Murals with functionality to highlight the artists and their sponsors.",
      "Kept dependency stacks for public open source projects secure through ongoing automated audits and SCA deep dives upgrading to secure package versions, migrating off packages with known vulnerabilities, generating package-health and SBOM reports for the team and business stakeholders, and refactoring usage sites to absorb breaking changes in community-facing code.",
      "Put every route in every open source project through access scrutiny, verifying who holds the correct role for the route and for the underlying data per project a standing RBAC review as projects evolve.",
      "Ran a local AI research program on Ollama/LM Studio: custom Modelfiles, prompt-loop experiments, and cross-model evaluations (Qwen, DeepSeek, Gemma, Bonsai, Flint, Glimmer, Muse) to answer 'which local model fits which task' for the community",
    ]
  },
  {
    title: "IT Specialist",
    company: "Tektegrity",
    start: "2011",
    end: "2012",
    jobType: "technical",
    tags: ["C#", "WCF", "SQL Server"],
    bullets: [
      "Built WCF services for a logistics tracking platform handling 10,000+ daily shipments",
      "Developed SQL Server reporting stored procedures and a custom dashboard for operations staff"
    ]
  },
  {
    title: "Software Engineer",
    company: "E-Immigrate",
    start: "August 2020",
    end: "Jul 2026",
    jobType: "technical",
    location: "San Jose, CA",
    current: true,
    tags: ["Automation", "AI", "Telephony", "Support"],
    bullets: [
      "AWS Infrastructure migration from volunteer platform to organizations services accounts and team for complete ownership and understanding of the non profits systems.",
      "AWS SNS for mass email notifications and batch handling on notification events to send out to specific people in conjunction with Twilio studio for optimal participant routing.",
      "Package management to keep packages from being security risks.",
      "Gather requirements from applicants who go through the process as well as direct communication with design team to work closely on the user experience for simple effective prescreening process.",
      "Agentic AI code generation tools DeepSeek & Claude for Documentation analysis, first draft code generation for complex algorithms then optimized for specific use, as well as streamlining drafts of translations in 14+ languages.",
      "Lead team to develop E-Immigrate https://e-immigrate.info prescreening questionnaire platform for Lawyer in person event clinics workflow and has lead to over 50 new incoming citizens in the last 3 years.",
      "Leverage Twilio Automation Studio to manage over 1000 automated phone calls per month for registration, linking applicants from across the nation to local Citizenship Workshop events through 14 supported languages, with plans to expand to four additional events annually.",
      "50% reduction of infrastructure account costs from Hubspot to AWS, simplification of services, documentation for applications, demystifying the Software Engineering process building an effective team in the non profit space.",
      "Generated and iterated on admin UI components through agentic flows for attorney client-review tooling  describing intended behavior in natural language, with agents producing typed components that conformed to the app's existing patterns, reducing component authoring to prompt review.",
      "Built domain-aware context packs for the agents: design tokens, existing component patterns, and the immigration domain glossary fed into every session, so generated UI used correct legal/immigration terminology and consistent styling without per-component hand-holding.",
      "Translated attorney intake workflows into spec-driven build tasks: requirements → agent-drafted execution plan with acceptance criteria → plan mode review → build  the same two-phase gate used on the other engagements, tuned for a domain with heavy compliance vocabulary.",
      "Self-verified agent output with build + type-check + computer-use walkthroughs of the generated UI before human QA, so reviewers saw tested screens, not agent claims.",
      "Walked attorneys and staff through Figma demos of each new admin screen, using interactive mocks to get client-side sign-off before code was generated against them.",
      "Enforced access lockdown on every API route by user role, combined with tenant-scoped queries so each law firm retrieves only data belonging to its own orders  strict multi-tenant isolation across a shared platform.",
      "Preserved anonymous user tracking so immigration clients' livelihoods were never disrupted, applying data minimization and privacy-by-design: collecting and storing only the fields required for reporting, analytics, and service delivery.",
      "Architected the AWS infrastructure for maximum availability and observability  API Gateway fronting services across multiple Availability Zones, with centralized logging and user analytics tracking on the website.",
      "Delivered email and SMS analytics via AWS Simple Notification Service (SNS) using publish/subscribe fan-out, with delivery monitoring and tracking on every notification.",
      "Built modern UI development with an injection-prevention stack: parameterized queries and ORM-bound data access to prevent SQL injection, plus input validation, output encoding, and content security measures to prevent cross-site scripting (XSS)  aligned to the OWASP Top 10.",
      "Designed the AWS VPC and API Gateway topology for internal-only communication  private subnets and security-group-restricted gateways  to block infrastructure-based attacks, with public-facing gateways allow-listed to defined static IPs.",
      "Governed all AWS access through IAM roles and policy definitions following least privilege, so each service and team identity holds only the permissions it requires  a secure VPC, gateway, and route baseline I carried into every subsequent role.",
      "Led dependency security for the platform: deep dives into package audits, upgrading to secure versions, replacing vulnerable packages with safe alternatives, and refactoring usage sites to accommodate breaking changes  automating the audit cycle, generating SBOMs and package-health reports for business stakeholders, and protecting the software supply chain behind a multi-tenant legal services platform.",
    ]
  },
  {
    title: "Technical Lead Engineer",
    company: "Infosys, Apple Inc.",
    start: "Nov 2017",
    end: "Oct 2019",
    jobType: "technical",
    location: "Cupertino, CA",
    tags: ["Objective-C", "Swift", "iOS", "Xcode"],
    bullets: [
      "Agile Methodology led high-impact team of 5 engineers on critical IT projects for millions of customers, excelling in task management and maintaining top-tier code quality through rigorous reviews. Proficient developer with expertise in React/D3/Redux/TSS, delivering complex UIs to visualize analytics across 14+ petabytes of data globally. Achieved remarkable success with 87% unit test coverage, ensuring robust and reliable software solutions.",
      "Digital Sales and Trends Team iTunes Connect platform UI Team in an CanJS JQuery Library for custom query building to UI Graphs in D3.js.",
      "Atlassian Jira requirements gathering from business team needs for best understanding, analyzing data in our graphs, Jira bug reports and feature epics for breaking down large features into meaningful requirements.",
      "React/D3/Redux/TSS, delivering complex UIs to visualize analytics across queryable 14+ petabytes of daily data globally.",
      "Led a team of 5 engineers in building the GBI Sales & Trends iTunes reporting application for millions of customers, overseeing task delegation, & maintaining top-notch code quality through code reviews.",
      "Proficiently utilized React with Hooks, CSS Grid, & Semantic HTML5 for project development to achieve a complex UIs to display analytics in graphs and other visualizations using Apple proprietary UI graph tool to millions of business users, dealing with 14 petabytes of data a day, across every timezone that someone could connect to their iTunesConnect.",
      "Achieved a remarkable 87% unit test coverage with Jest.",
      "Conducted 15+ interviews for Infosys & Apple positions & actively participated in Agile project lifecycle practices.",
      "Collaborated with a UI Frameworks team on data processing platforms for internal teams, leveraging React with Hooks, Redux, & Typescript.",
      "Played a key role in maintaining legacy web projects in VanillaJS, D3, & JQuery.",

    ]
  },
  {
    title: "Software Engineer",
    company: "Distribute, Inc.",
    start: "Jun 2016",
    end: "Aug 2017",
    jobType: "technical",
    tags: ["Go", "Docker", "Kubernetes", "Cloud"],
    bullets: [
      "Startup team of 4 engineers using AngularJS, Python, Flask, SQLAlchemy.",
      "B2B bulk sale & logistics platform handling transactions of small bulk sales items for national organizations in multiple industries going from complete paper process to digitized history of transactions.",
      "Agile project management methodology with small team utilizing Pivotal Tracker.",
      "Implemented pixel perfect designs in AngularJS CSS HTML MVC architecture.",
      "Python Flask API with SQL Alchemy for all business logic in either the backend Python Flask layer or SQLAlchemy DB layer for maximum performance.",
      "AngularJS Insights pages with Highchartjs Graphs of bulk item unit sales over time filtering by date with line charts, doughnut graphs and stacked bar charts for more specific grouped data.",
      "MySQL custom logic for maximum performance of calculations across table lookups.",
      "Project team velocity of 20 story points per cycle.",
      "Python Flask API protected routes by user’s role and db layer protections.",
      "Github actions deployments on branch merge.",
    ]
  },
  {
    title: "Software Engineer",
    company: "Optimed — PulseMD",
    start: "Sep 2015",
    end: "Aug 2016",
    jobType: "technical",
    tags: ["JavaScript", "Java", "Healthcare"],
    bullets: [
      "Lead developer & deployed a Swift iOS App feedback capturing application to 15+ hospitals nationally.",
      "Requirements gathering from Doctors & patients for their feedback & new features.",
      "User testing live on 3 sites and 17 hospitals across the mid west for immediate feedback & requirements to add.",
      "System design of devices deployed to communicate with our Node Express server utilizing MongoDB database.",
      "Designed requirements, scoped out the system & implemented application Sep 2015 to deployment January 2016.",
    ]
  },
  {
    title: "Co-Founder Sr. Full Stack Software Engineer",
    company: "JMStudios",
    start: "Apr 2018",
    end: "Present",
    jobType: "technical",
    location: "San Jose, CA",
    current: true,
    tags: ["React", "Node.js", "TypeScript"],
    bullets: [
      "Designed, architected and developed new application for all platforms iOS, Android, Web app implementing with React-Native-Web, Styled Components, GraphQL, Typescript, TypeORM, Node Express, & PostgreSQL.",
      "Utilize Local AI tools for Documentation analysis, first draft code generation for proof of concepts then optimized for project use, as well as streamlining user interface design drafts and asset generation.",
      "AWS Services EC2, S3, Cloudflare, for specific seasonal systems for maximum utilization across AWS services and savings on timely use of website will be low can easily wind down.",
      "Streamline A.I. Tooling to Design UI/UX flows with local AI tools Stable Diffusion, graphics in app, color palettes, and themes for user requirements choosing a color palette and building frontend infrastructure to sync all colors, fonts, and UI/UX elements to update all in one place across the platform Web or Mobile.",
      "Project manager maintaining requirements in spreadsheets, bug tracking through spreadsheets and Github Issues. Using Github Projects to view project flow with release schedules and cycles. SCRUM meeting styles to go over developer next steps and what to focus on for the week. Prioritize features, bugs, and QA, to keep project/developer momentum maintaining a on average 20 story points per week.",
      "VoteLocal Product with Python, Flask API, with small React frontend gathering upcoming elections based on user address.",
      "Built an agentic intake pipeline for legacy applications: pointed coding agents at a 2009-era jQuery intranet app plus its API docs, and the agents produced a frozen API contract, a feature-parity matrix, and a WCAG AA accessibility specification  a complete modernization plan generated from the existing codebase.",
      "Executed a legacy frontend rebuild as React + TypeScript + Tailwind (Vite) against the unmodified legacy backend  a zero-backend-risk modernization pattern where a single subagent built the app and the orchestrator agent ran the verification phase.",
      "Enforced plan mode / build mode as a hard workflow gate: agents first operated read-only to produce the execution plan (documented decisions, port strategy, constraint set  e.g., legacy directory byte-for-byte untouched); execution only began after the plan was reviewed and signed off.",
      "Enforced context hygiene and durable agent memory: a decisions log captured every resolved ambiguity, keeping context consistent across sessions and preventing agents from re-litigating settled choices.",
      "Automated post-build verification with a computer-use agent: the orchestrator drove the actual running app through browser/GUI automation  empty states, every documented API error case, keyboard-only a11y pass, 360px mobile render, checksum diff proving the legacy code untouched.",
      "Used Figma prototypes to explain each rebuilt UI element and flow to stakeholders, translating the a11y/UX spec into visuals non-technical reviewers could actually evaluate.",
      "Implemented Role-Based Access Control (RBAC) across client-facing APIs, validating role claims on every request and restricting participant data access to users holding the correct role ID.",
      "Built role-gated user interfaces where logged-in users only see pages and actions matching their role  pairing presentation-layer route guards with server-side authorization so access control is never client-side-only.",
      "Secured internal application routes with role verification and JWT token analysis, guaranteeing each customer accesses only their own shop data and never another tenant's  tenant isolation on a shared platform.",
      "Protected vendors with data masking and data minimization: full physical locations never exposed in shared views, keeping vendor partners safe while retaining operational usefulness.",
      "Advised client project websites on credential and secrets hygiene  externalizing secrets to environment configuration, eliminating hardcoded credentials, and auditing codebases for exposed tokens, API keys, and connection strings.",
      "Served as a network and data security consultant for small businesses, translating security best practices into recommendations tailored to each client's specific use case.",
      "Audited client codebases for vulnerable and deprecated dependencies, remediating to patched or secure versions and migrating off risky packages  automating dependency audit steps and producing npm audit reports and package-health summaries for business stakeholders, and refactoring the affected code so security switchovers landed with minimal disruption across client-facing applications.",
      "Maintained application dependencies across React Native projects, reviewing Expo dependency compatibility notifications and security advisories and coordinating package updates to address outdated or potentially vulnerable dependencies.",
    ]
  },
  {
    title: "Mail Carrier",
    company: "USPS",
    start: "Nov 2023",
    end: "Jul 2026",
    jobType: "non-technical",
    location: "San Jose, CA",
    current: true,
    tags: ["Full-time", "Service"],
    bullets: [
      "Full-time carrier route with a 100% on-time delivery record across seasonal route changes"
    ]
  },
  {
    title: "Auto Detailer",
    company: "Davis Auto Detailer",
    start: "2008",
    end: "2008",
    jobType: "non-technical",
    tags: ["Service"],
    bullets: [
      "Detailed and maintained vehicles for a private client; handled scheduling and inventory of supplies"
    ]
  },
  {
    title: "Grocery Associate",
    company: "Savemart",
    start: "Jan 2006",
    end: "Jul 2008",
    jobType: "non-technical",
    tags: ["Retail"],
    bullets: [
      "Worked receiving, stocking, and customer service at a retail grocery store"
    ]
  }
];
