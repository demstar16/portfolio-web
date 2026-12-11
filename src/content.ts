/**
 * Every word on the page lives here, so you can edit copy without touching
 * layout code.
 */

export const site = {
  name: "Dempsey Thompson",
  first: "dempsey",
  role: "Software Engineer",
  location: "Sydney, Australia",
  available: true,
  email: "dcthompson02@gmail.com",
  /** Drop the file at public/resume.pdf. */
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/demstar16",
    linkedin: "https://www.linkedin.com/in/dempsey-thompson-b91614197/",
    notes: "https://notes.d-sons.com",
  },
};

export const hero = {
  greeting: "hi, ",
  tagline: "I build software that people actually use.",
  blurb:
    "Websites and internal tools for small businesses, AI agents, Power Platform and AWS for enterprise teams, and the occasional thing rebuilt from scratch in C, purely to find out how it works.",
  status: "Open to work",
  statusOff: "Booked up for now, but say hi",
};

export const about = {
  paragraphs: [
    "I'm a software engineer who came up through a consultancy graduate program that took craft seriously: TDD from day one, SICP in Scheme, and more arguments about naming than I'd like to admit. Since then I've shipped work for a copper miner, a national science agency, a London Microsoft partner, and my family's cleaning-equipment business.",
    "That spread is the point. I'm comfortable in a mature functional codebase, in a Power Platform tenant with a client on the call, or in an empty AWS account with a CloudFormation template and a deadline. I care about the boring bits that make software last: clear names, honest estimates, tests that earn their keep, and docs someone will read.",
    "Outside of client work I like learning things the long way round. Right now that's working through Crafting Interpreters by Robert Nystrom and building an app of my own. Away from the keyboard you'll find me at the beach, playing rugby, or on the couch with my dog.",
  ],
  stack: [
    "TypeScript",
    "React",
    "Node.js",
    "AWS",
    "PostgreSQL",
    "Power Platform",
    "Python",
    "C",
  ],
  education: {
    school: "The University of Western Australia",
    degree: "Bachelor of Science, Computer Science & Software Engineering",
    detail: "WAM 70 (Distinction average)",
  },
  certs: [
    { name: "AWS Certified Cloud Practitioner", image: "/images/ccp-badge.png" },
    { name: "Microsoft Azure Fundamentals", image: "/images/az900-badge.png" },
  ],
};

export interface Role {
  /** The business within a group (e.g. JourneyOne within Rmkble). */
  org?: string;
  title: string;
  date: string;
  points: string[];
  tags?: string[];
}

export interface Job {
  company: string;
  blurb?: string;
  roles: Role[];
}

export const experience: Job[] = [
  {
    company: "Freelance",
    blurb: "Sole trader. Small businesses who need something built properly.",
    roles: [
      {
        title: "Cleaning Equipment WA",
        date: "2026 – Now",
        points: [
          "My first client. Built three things for a WA commercial cleaning-equipment supplier: the public website, a quoting calculator that recommends the best-value machines, and an internal platform that schedules and reports on service work.",
          "Took each one from first conversation through design, build, deployment and ongoing support: serverless Lambda and Postgres for the scheduler, EC2 behind NGINX with MongoDB for the calculator (front end on Vercel), all defined in CloudFormation.",
        ],
        tags: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "MongoDB", "AWS Lambda", "EC2", "NGINX", "CloudFormation"],
      },
      {
        title: "Curated by V",
        date: "2026 – Now",
        points: [
          "Designed and built the website for a Perth cocktail-catering business, with a photo reel and client reviews.",
          "A crash course in turning a brief and a vibe into something live, for a client who cares a lot about how things look.",
        ],
        tags: ["React", "TypeScript", "Vite"],
      },
    ],
  },
  {
    company: "Rmkble",
    blurb: "Consulting group. I worked across two of its businesses, JourneyOne and EvergreenOps, with a stint at Ingentive in between.",
    roles: [
      {
        org: "JourneyOne",
        title: "Software Engineer",
        date: "Jun 2026 – Oct 2026",
        points: [
          "Designed and built proof-of-concept AI agents for Sandfire across Agent Builder, Copilot Studio and Microsoft Foundry, including an obligations-extraction workflow fed from SharePoint via Power Automate.",
          "Led the trade-offs (deterministic vs agentic, which platform, cost, licensing, data governance) and presented to stakeholders. Watching them start asking \"could it also…?\" was the best part.",
          "Delivered work on CSIRO's serverless quantum computing hub on Amazon Braket, governed across multiple accounts with Landing Zone Accelerator.",
          "Built cost and budgeting controls, least-privilege IAM personas, DynamoDB-to-S3 data archiving and a test environment on the latest Landing Zone Accelerator release, and validated the runbooks against the live system.",
        ],
        tags: ["Copilot Studio", "Agent Builder", "Microsoft Foundry", "Power Automate", "AWS", "Control Tower", "Landing Zone Accelerator", "DynamoDB", "S3", "CDK"],
      },
      {
        org: "EvergreenOps",
        title: "Power Platform Developer",
        date: "Feb 2025 – Aug 2025",
        points: [
          "Contracted to Sandfire, a copper miner. Architected the foundations of a Model-Driven App and its Power Automate flows, setting the conventions the team built on.",
          "Implemented an Entra ID-only access model, and closed a significant security hole by decommissioning a high-risk, over-privileged account.",
          "Worked the ManageEngine support queue, and ran requirements and Agile demo sessions with product owners.",
        ],
        tags: ["Power Apps", "Power Automate", "Dataverse", "SharePoint", "Entra ID", "ManageEngine"],
      },
      {
        org: "JourneyOne",
        title: "Software Developer",
        date: "Nov 2024 – Feb 2025",
        points: [
          "Promoted from the graduate program onto the Jibility product, shipping features in a well-engineered, functional-first codebase built on Ramda.",
          "Implemented i18n-driven customisation of roadmap step names across a large codebase, a client-requested feature that helped win new clients.",
          "Rebuilt the product's theming from Figma wireframes in MUI.",
        ],
        tags: ["JavaScript", "React", "Ramda", "MUI", "i18n"],
      },
      {
        org: "JourneyOne",
        title: "Graduate Software Developer",
        date: "Feb 2024 – Nov 2024",
        points: [
          "An intensive program covering SICP in Scheme, Clean Code, Clean Architecture and Domain-Driven Design.",
          "Built a strong habit of Test-Driven Development by rebuilding JavaScript, Ramda and Redux functions under test.",
          "Gave monthly lightning talks on topics I researched myself, from the JavaScript runtime and bundlers to penetration testing.",
          "Put it into practice on small TypeScript projects: WebSockets, Storybook component libraries, Jest and Vitest test suites on Vite, and cloud fundamentals on AWS and Azure.",
        ],
        tags: ["TDD", "Functional programming", "Scheme", "TypeScript", "Jest & Vitest", "Vite", "Storybook", "WebSockets", "Bash & Linux", "AWS", "Azure"],
      },
    ],
  },
  {
    company: "Ingentive",
    blurb: "London-based Microsoft Inner Circle partner.",
    roles: [
      {
        title: "Power Platform Developer",
        date: "Nov 2025 – May 2026",
        points: [
          "Delivered a Canvas App end to end, with a Model-Driven admin app and Dataverse back end, now used by 2,000+ people with minimal issues.",
          "Helped turn a failing project around to successful delivery while keeping the client relationship healthy.",
          "Designed the security model with Entra ID and Dataverse roles, then coached the client to own it.",
          "Built Dataflows to keep third-party data in sync, Power BI dashboards for senior management, and managed releases through ALM pipelines.",
          "Wireframed UI/UX, ran QA with written test scripts, and led client demos and workshops.",
        ],
        tags: ["Power Apps", "Power Automate", "Dataverse", "Dataflows", "Power BI", "Entra ID", "QA testing", "Wireframing"],
      },
    ],
  },
  {
    company: "GeneS",
    blurb: "Remote bioinformatics startup using DNA analysis to guide prescribing.",
    roles: [
      {
        title: "Software Intern · Bioinformatics",
        date: "Dec 2021 – Apr 2022",
        points: [
          "Translated performance-critical Python into Rust for faster data processing.",
          "Researched Rust libraries for scientific computing and presented findings to steer technical decisions.",
        ],
        tags: ["Rust", "Python"],
      },
    ],
  },
];

export type Visual =
  | { kind: "image"; src: string; alt: string; /** CSS object-position for the crop. */ position?: string }
  | { kind: "redis" };

export interface Project {
  title: string;
  kind: string;
  year?: string;
  summary: string;
  detail: string[];
  stack: string[];
  visual: Visual;
  live?: string;
  liveLabel?: string;
  code?: string;
}

/** Client and production work: shown large, alternating sides. */
export const featured: Project[] = [
  {
    title: "Cleaning Scheduler",
    kind: "Internal platform · Client",
    summary:
      "An operations platform for a service team that maintains commercial cleaning machines. Recurring service schedules on a shared calendar, technician checklists on the job, PDF service reports emailed straight to customers, automatic reminders, and bulk import for existing client and machine records straight out of Excel.",
    detail: [
      "Express on Lambda behind API Gateway, Postgres on RDS in a private VPC",
      "Cognito auth with admin-only sign-up; SES for email; CloudFront for the app",
      "Everything is CloudFormation. Migrations run through their own Lambda, so the database never needs a public door",
    ],
    stack: ["React", "TypeScript", "TanStack Query", "AWS Lambda", "PostgreSQL", "Drizzle", "Cognito", "CloudFormation"],
    visual: {
      kind: "image",
      src: "/images/cleaning-scheduler.webp",
      position: "left top",
      alt: "CleanSchedule service calendar in month view, with filter, CSV export and new service actions",
    },
  },
  {
    title: "Calculator",
    kind: "Full-stack web app · Client",
    summary:
      "Quoting a cleaning machine used to mean a salesperson, a spreadsheet and some gut feel. This tool takes a customer's requirements, scores the range with an algorithm I designed, and recommends the two best-value machines, with running costs compared over the life of the contract.",
    detail: [
      "Node and Express API on EC2 behind NGINX, kept alive with PM2",
      "MongoDB Atlas for data, infrastructure defined in CloudFormation",
      "Next.js front end on Vercel, designed for quick quotes on a phone or laptop",
    ],
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "EC2", "NGINX", "CloudFormation"],
    visual: {
      kind: "image",
      src: "/images/cewa-calc.webp",
      alt: "Calculator results screen comparing two walk-behind scrubbers",
    },
  },
  {
    title: "Cleaning Equipment WA",
    kind: "Website · Client",
    summary:
      "The public face of a family-run WA supplier of commercial cleaning equipment and on-site repairs. Fast, simple to update, and built from a small Storybook component library so new pages are mostly assembly.",
    detail: [
      "Static React build, so it's cheap to host and quick everywhere",
      "Component library documented in Storybook",
    ],
    stack: ["React", "TypeScript", "Vite", "Storybook"],
    visual: {
      kind: "image",
      src: "/images/cewa-site.webp",
      alt: "Home page of the Cleaning Equipment WA website",
    },
    live: "https://www.cleaningequipmentwa.com.au/",
    liveLabel: "cleaningequipmentwa.com.au",
  },
  {
    title: "Curated by V",
    kind: "Brand site · Freelance",
    summary:
      "A bespoke site for a Perth cocktail-catering business, with a photo reel and client reviews. The job was simple to say and hard to do: make someone scrolling on their phone want to book.",
    detail: [
      "Designed around the brand's photography rather than a template",
      "Mobile-first, because that's where the bookings come from",
    ],
    stack: ["React", "TypeScript", "Vite"],
    visual: {
      kind: "image",
      src: "/images/curated_by_v-project.webp",
      alt: "Home page of the Curated by V cocktail catering website",
    },
    live: "https://curatedbyv.com.au/",
    liveLabel: "curatedbyv.com.au",
  },
];

/** Personal projects: smaller cards. */
export const sideQuests: Project[] = [
  {
    title: "Redis, from scratch",
    kind: "Systems · C",
    summary:
      "I use Redis all the time without knowing what's inside, so I'm building one. So far: a non-blocking TCP server with a poll() event loop, length-prefixed messages and pipelined requests, in about 500 lines of C. Commands and the hashtable are next.",
    detail: [],
    stack: ["C", "Sockets", "poll()"],
    visual: { kind: "redis" },
    code: "https://github.com/demstar16/redis",
  },
  {
    title: "Adam Sandler Wordle",
    kind: "Web game · Flask",
    summary:
      "You hear a clip, you guess the Adam Sandler movie, you get three tries a day. Daily limits via cookies, a leaderboard in SQLite, and a deliberately chaotic collage aesthetic I stand by completely.",
    detail: [],
    stack: ["Python", "Flask", "SQLite", "JavaScript"],
    visual: {
      kind: "image",
      src: "/images/adam-sandler.webp",
      alt: "Adam Sandler Wordle game screen over a collage of movie stills",
    },
    code: "https://github.com/demstar16/adam-sandler-audio-wordle",
  },
];

export interface Book {
  title: string;
  short: string;
  author: string;
  kind: "Book" | "Course" | "Wargame" | "Fiction";
  /** Spine colours: background, text. */
  colors: [string, string];
  height: number;
  note: string;
  status: string;
}

/** The bookshelf: textbooks and courses that shaped how I work. */
export const shelf: Book[] = [
  {
    title: "Structure and Interpretation of Computer Programs",
    short: "SICP",
    author: "Abelson & Sussman",
    kind: "Book",
    colors: ["#6b3fa0", "#f2e9ff"],
    height: 92,
    note: "Worked through in Scheme during my grad program. It taught me to see programs as layers of abstraction you build up, and that a function returning a function isn't a party trick.",
    status: "Exercises in Racket",
  },
  {
    title: "Clean Code",
    short: "Clean Code",
    author: "Robert C. Martin",
    kind: "Book",
    colors: ["#1f6feb", "#e8f1ff"],
    height: 80,
    note: "Names are the cheapest documentation you'll ever write. I don't follow every rule in it, but I can tell you why I disagree, which is the useful part.",
    status: "Read",
  },
  {
    title: "Clean Architecture",
    short: "Clean Architecture",
    author: "Robert C. Martin",
    kind: "Book",
    colors: ["#0f3d3e", "#c9fff0"],
    height: 88,
    note: "Keep the business rules in the middle and the frameworks at the edge. It changed how I lay out every back end I write.",
    status: "Read",
  },
  {
    title: "Domain-Driven Design",
    short: "DDD",
    author: "Eric Evans",
    kind: "Book",
    colors: ["#9a3412", "#fff1e6"],
    height: 96,
    note: "Talk to the people who do the work, then make the code use their words. Ubiquitous language has saved me from more bugs than any linter.",
    status: "Read",
  },
  {
    title: "Crafting Interpreters",
    short: "Crafting Interpreters",
    author: "Robert Nystrom",
    kind: "Book",
    colors: ["#1b1b1b", "#ffcf5a"],
    height: 84,
    note: "Building a language from scanner to bytecode VM, one chapter at a time. The most fun I've had reading a technical book.",
    status: "In progress",
  },
  {
    title: "OverTheWire: Bandit & Natas",
    short: "OverTheWire",
    author: "Wargames",
    kind: "Wargame",
    colors: ["#39ffc5", "#06261c"],
    height: 74,
    note: "Capture-the-flag style levels for the Linux shell (Bandit) and web security (Natas). Made me properly comfortable in a terminal and permanently suspicious of user input.",
    status: "Write-ups on GitHub",
  },
  {
    title: "The Shadow of What Was Lost",
    short: "The Shadow of What Was Lost",
    author: "James Islington",
    kind: "Fiction",
    colors: ["#1d2a5c", "#f3cf7a"],
    height: 95,
    note: "The fantasy book that sparked my love for reading. Not technical at all, but it earned its spot: it's the reason there's a shelf here in the first place.",
    status: "The one that started it",
  },
];

export const work = {
  heading: "Got something worth building?",
  sub: "Whether it's a freelance project, a contract or a full-time role, I'd love to hear about it. Tell me what you're working on and I'll reply within a couple of days.",
  offers: [
    {
      title: "Websites",
      blurb: "Fast, accessible sites that are easy to update and suit your brand.",
    },
    {
      title: "Custom apps & internal tools",
      blurb: "Replace the spreadsheet everyone's scared to touch with something built for the job.",
    },
    {
      title: "Cloud & Power Platform",
      blurb: "AWS set-ups that cost what you expect, and Microsoft 365 automation that sticks.",
    },
  ],
  types: [
    { value: "website", label: "A website" },
    { value: "custom-build", label: "A custom app or tool" },
    { value: "cloud", label: "Cloud / Power Platform" },
    { value: "role", label: "A full-time role or contract" },
    { value: "other", label: "Something else" },
  ],
};
