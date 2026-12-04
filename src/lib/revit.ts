/**
 * Home page content.
 *
 * The page layout is unchanged from the hardware era; only the words changed.
 * Same rules as the service pages: no invented clients, logos, testimonials,
 * statistics or team members, no long dashes, and tender documentation, MEP and
 * HVAC workflows and clash detection are only ever "in development".
 */

export const hero = {
  eyebrow: "Automation experts",
  lead: "We automate the work",
  accent: "your team repeats.",
  sub: "CoreFinity Tech builds custom automation for any workflow: business processes, Python and Excel, integrations and AI, with Revit and BIM as one of our specialties. Built around how you work, and handed over with every line of code.",
  primary: { label: "Talk to an engineer", href: "/contact" },
  secondary: { label: "See what we build", href: "#what-we-build" },
  /** The stops the hero figure's task travels through, in order. */
  flow: ["Your drawings and data", "Your software", "Our automation", "Finished output"],
  video: {
    caption: "A recording of our automation running inside Revit, one example of the work.",
  },
};

/** The tools the work is written in. Names only, no logos and no claims. */
export const stack = [
  "C#",
  "Revit API",
  "Python",
  ".NET",
  "Dynamo",
  "pyRevit",
  "APIs",
  "AutoCAD",
  "Excel",
];

export const gap = {
  blocks: [
    {
      icon: "documentation",
      title: "Reports and documents",
      body: "Reports, documents and drawing sets follow the same steps every time, and fill the end of each week or project.",
    },
    {
      icon: "cad",
      title: "Files and formats",
      body: "Work arrives as PDFs, spreadsheets or drawings, and someone has to rebuild it by hand, including CAD into Revit models.",
    },
    {
      icon: "data",
      title: "Data between systems",
      body: "The same data is retyped between spreadsheets, software and databases, and the copies drift out of step.",
    },
    {
      icon: "checking",
      title: "Checking",
      body: "Standards live in a document. Work is checked by eye, and what is missed is found later.",
    },
  ],
};

export const systemMap = {
  columns: [
    {
      name: "Your inputs",
      owner: "From your team",
      items: ["Files, drawings and data", "Your standards and templates", "The task, described"],
      runsOn: "Excel, PDF, CAD, your systems",
      theirs: true,
    },
    {
      name: "Workflow and data",
      owner: "We build",
      items: [
        "Process and Excel automation",
        "Python scripts and data pipelines",
        "Reports your team can act on",
      ],
      runsOn: "Python, Excel, databases",
    },
    {
      name: "Revit and BIM",
      owner: "We build",
      items: [
        "Add-ins, Dynamo and pyRevit tools",
        "CAD to BIM and documentation",
        "QA rules and model checks",
      ],
      runsOn: "C#, Revit API, Dynamo, pyRevit",
    },
    {
      name: "AI and integrations",
      owner: "We build",
      items: [
        "Systems connected through APIs",
        "AI assisted document and data work",
        "A person reviewing the result",
      ],
      runsOn: "APIs, webhooks, AI models",
    },
  ],
  line: "You own the source code, the tools and the documentation.",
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
    title: "Describe the task",
    happens:
      "You send the task your team repeats: a few paragraphs, or a screen recording of it done by hand. We read it, note the exceptions people handle manually, and ask what we need to.",
    receive: "A one page description of the task, in our words, to confirm",
    sample: "task",
  },
  {
    title: "Written scope",
    happens:
      "We write down what we would build, what it would not do, and whether it suits a fixed scope project or a monthly retainer. Nothing starts before you agree it.",
    receive: "A written scope you can approve or change",
    link: { label: "How we work", href: "#how-we-work" },
  },
  {
    title: "Build a first version",
    happens:
      "The core task comes first, in Python, C#, Dynamo or pyRevit, or through your systems' APIs, whichever suits the task and the people who will use it.",
    receive: "A working first version to run on a real model",
  },
  {
    title: "Test on your models",
    happens:
      "We run it on your own files and data and fix what they turn up. Anything unclear in the input goes on a query list for you to answer.",
    receive: "A tested tool, and a query list wherever the input is unclear",
    sample: "query",
  },
  {
    title: "Checks and reports",
    happens:
      "Where the tool changes your data or files, it reports what it touched. Where it checks them, it says what failed and where, so the result can be sent on.",
    receive: "Reports that say what changed or what failed",
    sample: "check",
  },
  {
    title: "Handover",
    happens:
      "Source code, installer and user guide go to you, owned by you. We stay available for support after delivery, or stay on as a monthly retainer if you want changes made over time.",
    receive: "The source code, an installer, a user guide, and support",
  },
];

export const teamFit = {
  points: [
    "We work from your templates, your naming and your standards, not ours.",
    "Your own team can read and change the scripts and tools we build.",
    "Confidential by default. We sign an NDA on request, before any files change hands.",
    "We say plainly if a task cannot be automated, instead of building something that half works.",
    "Fixed scope projects or a monthly retainer, whichever suits the work.",
  ],
};

export const howToStart = {
  steps: [
    {
      title: "Send the task",
      meta: "A few paragraphs",
      body: "Describe what your team repeats, or send the files you need processed. A screen recording of the task done by hand works well too.",
    },
    {
      title: "Written scope",
      meta: "In writing",
      body: "We reply with what we would build, what it would not do, and whether it suits a fixed scope project or a retainer.",
    },
    {
      title: "Build",
      meta: "Tested on your models",
      body: "We build in stages you can see, and test on your own files and data.",
    },
    {
      title: "Handover",
      meta: "Yours to keep",
      body: "Source code, an installer where one applies, a user guide and support after delivery.",
    },
  ],
  promises: [
    "You own the source code",
    "Confidential by default",
    "NDA on request",
    "Support after delivery",
  ],
};

export const agreements = {
  heading: "Plain terms, stated up front.",
  blocks: [
    {
      title: "Fixed scope or a retainer",
      body: "A fixed scope project has a written scope and a price before it starts. A monthly retainer suits ongoing changes. We recommend one after reading what you need.",
    },
    {
      title: "You own everything",
      body: "The source code, the tools and the documentation we write are yours, with nothing locked to us.",
    },
    {
      title: "A clean handover",
      body: "Source code, an installer, a user guide, and support after delivery.",
    },
    {
      title: "Confidential by default",
      body: "Your projects stay private. We sign an NDA on request.",
    },
  ],
};

/** Not available. Always said so, everywhere. */
export const inDevelopment = {
  heading: "In development",
  line: "Not available yet. Listed so you can see where the work is heading, and so you hear it from us plainly.",
  items: [
    {
      name: "Tender documentation",
      body: "The Revit side of a tender package: the drawings, schedules and data that go out with it.",
    },
    {
      name: "MEP and HVAC workflows",
      body: "Tools for the repetitive modelling and documentation work in MEP and HVAC models.",
    },
    {
      name: "Clash detection",
      body: "Finding where model elements collide, and reporting each one in a form a team can act on.",
    },
  ],
  note: "If one of these is on your critical path, tell us. We will say where it stands, and whether a custom build around your workflow can cover the need sooner.",
};

export const closing = {
  heading: "Tell us the task your team repeats most.",
  line: "If it is not on our list, that is fine. We build around your workflow, not a fixed product.",
};
