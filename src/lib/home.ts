/**
 * Home page content.
 *
 * CoreFinity Tech is a team of software engineers: websites, mobile apps,
 * backends and APIs, automation, and software for connected hardware. Same
 * rules as the service pages: no invented clients, logos, testimonials,
 * statistics or team members, and no long dashes.
 */

export const hero = {
  eyebrow: "Software and automation experts, Islamabad",
  lead: "Websites, apps and automation,",
  accent: "built to last.",
  sub: "CoreFinity Tech is a software development company in Islamabad. We build websites, mobile apps and backends, automate work in Revit, BIM and any other software, and write software for connected devices. Fixed scope, and you own every line of code.",
  primary: { label: "Talk to an engineer", href: "/contact" },
  secondary: { label: "See our services", href: "#services" },
  /** The stops the hero figure's task travels through, in order. */
  flow: ["Your idea", "Design", "Build", "Launch"],
};

/** The tools the work is written in. Names only, no logos and no claims. */
export const stack = [
  "Next.js",
  "React",
  "React Native",
  "Flutter",
  "Node.js",
  "Python",
  "PostgreSQL",
  "AWS",
  "ESP32",
  "Revit API",
];

export const gap = {
  heading: { lead: "Good software is", accent: "more than screens." },
  line: "Most projects that go wrong do so in the parts nobody sees. These are the four we plan for from the first day.",
  blocks: [
    {
      icon: "documentation",
      title: "A written scope",
      body: "What will be built, what will not, and the price, agreed in writing before any code is written.",
    },
    {
      icon: "cad",
      title: "The backend behind it",
      body: "APIs, database, authentication and admin tools, designed with the screens instead of bolted on later.",
    },
    {
      icon: "data",
      title: "Data that moves itself",
      body: "Integrations and automation, so your team stops copying data between systems by hand.",
    },
    {
      icon: "checking",
      title: "Tested before launch",
      body: "Automated tests, a staging link you can click through, and monitoring once it is live.",
    },
  ],
};

export const systemMap = {
  heading: { lead: "One team for", accent: "the whole system" },
  columns: [
    {
      name: "Websites and web apps",
      owner: "We build",
      items: ["Marketing sites", "Web apps and portals", "Admin dashboards"],
      runsOn: "Next.js, React, TypeScript",
      href: "/services/web-development",
    },
    {
      name: "Mobile apps",
      owner: "We build",
      items: ["iOS and Android", "Push and offline use", "Store submission"],
      runsOn: "React Native, Flutter",
      href: "/services/mobile-app-development",
    },
    {
      name: "Backend and APIs",
      owner: "We build",
      items: ["APIs and databases", "Auth and roles", "Cloud and DevOps"],
      runsOn: "Node.js, Python, PostgreSQL, AWS",
      href: "/services/backend-api-development",
    },
    {
      name: "Automation and devices",
      owner: "We build",
      items: ["Process and data automation", "Revit and BIM tools", "IoT apps and firmware"],
      runsOn: "Python, C#, ESP32, MQTT",
      href: "/services/automation",
    },
  ],
  line: "You own the source code, the accounts and the documentation.",
};

export type BuildStep = {
  title: string;
  happens: string;
  receive: string;
  link?: { label: string; href: string };
  sample?: "task" | "query" | "check";
};

export const buildSteps: BuildStep[] = [
  {
    title: "Tell us what you need",
    happens:
      "A few paragraphs, a document or a short call. We ask about the people who will use it, the systems it must work with, and what has gone wrong before.",
    receive: "A one page summary of the project, in our words, to confirm",
    sample: "task",
  },
  {
    title: "Written scope and price",
    happens:
      "We write down what we will build, what we will not, the timeline and a fixed price. Nothing starts before you agree it.",
    receive: "A written scope you can approve or change",
    sample: "query",
    link: { label: "How we work", href: "#how-we-work" },
  },
  {
    title: "Design",
    happens:
      "Screens are agreed in Figma before they are built, because changing a design takes minutes and changing a built feature takes days.",
    receive: "Figma designs for every screen",
  },
  {
    title: "Build in visible stages",
    happens:
      "Work goes to a staging link as it is built, so you see progress continuously instead of at a reveal.",
    receive: "A staging link you can open at any time",
    link: { label: "Our services", href: "/services" },
  },
  {
    title: "Test and launch",
    happens:
      "Automated tests, a review on real devices and browsers, then deployment, domains and monitoring.",
    receive: "A live product, monitored from day one",
    sample: "check",
  },
  {
    title: "Handover and support",
    happens:
      "The repository, accounts and documentation go to you. We stay available for support, or on a monthly retainer if you want the product to keep improving.",
    receive: "The code, the accounts, the documentation and support",
  },
];

export const teamFit = {
  points: [
    "Engineers you talk to directly, not account managers.",
    "Repositories, cloud accounts and keys in your name from the first week.",
    "Confidential by default. We sign an NDA on request, before any files change hands.",
    "We say plainly if something should not be built, or is not a good fit for us.",
    "Fixed scope projects or a monthly retainer, whichever suits the work.",
  ],
};

export const howToStart = {
  steps: [
    {
      title: "Send your brief",
      meta: "A few paragraphs",
      body: "Describe what you need, or attach a document. A screen recording or a sketch works well too.",
    },
    {
      title: "Written scope",
      meta: "In writing",
      body: "We reply with what we would build, the timeline and a fixed price.",
    },
    {
      title: "Build",
      meta: "On a staging link",
      body: "We build in stages you can see and test, with regular demos.",
    },
    {
      title: "Launch and handover",
      meta: "Yours to keep",
      body: "Deployment, source code, documentation and support after launch.",
    },
  ],
  promises: [
    "You own the source code",
    "Fixed price for a written scope",
    "NDA on request",
    "Support after launch",
  ],
};

export const agreements = {
  heading: "Plain terms, stated up front.",
  blocks: [
    {
      title: "Fixed scope or a retainer",
      body: "A fixed scope project has a written scope and a price before it starts. A monthly retainer suits ongoing work. We recommend one after reading what you need.",
    },
    {
      title: "You own everything",
      body: "The source code, designs, accounts and documentation are yours, with nothing locked to us.",
    },
    {
      title: "A clean handover",
      body: "Repository, documentation, deployment access, and support after launch.",
    },
    {
      title: "Confidential by default",
      body: "Your project stays private. We sign an NDA on request.",
    },
  ],
};

export const closing = {
  heading: "Tell us what you want to build.",
  line: "A website, an app, a backend, an automation or a connected device. Send a few paragraphs and we reply with a written scope.",
};
