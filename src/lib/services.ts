import { generalServices } from "./servicesGeneral";

/**
 * Service page content.
 *
 * Every claim here describes how CoreFinity Tech works, not what it has
 * delivered. No client names, no project counts, no hours saved, because none
 * of that is published and inventing it would poison the structured data these
 * pages emit. Add proof to a page the day there is real proof to add.
 *
 * Status matters: tender documentation, MEP and HVAC workflows and clash
 * detection are in development. They are described as in development
 * everywhere and never as available.
 */

export type ServiceFaq = { q: string; a: string };

export type ServiceStatus = "available" | "in development";

/** Revit work is the flagship; everything else is general automation. */
export type ServiceGroup = "revit" | "general";

export type ServicePage = {
  slug: string;
  group: ServiceGroup;
  /** Short label for navigation and related links. */
  navLabel: string;
  /** Full name, used in structured data. */
  name: string;
  /** Metadata title. Written for search intent, not for the brand. */
  title: string;
  description: string;
  status: ServiceStatus;
  /** The page heading. */
  headline: string;
  /** Sits beside the heading, and on the services index. */
  summary: string;
  intro: string[];
  covers: { title: string; body: string }[];
  suitedTo: string[];
  process: { title: string; detail: string }[];
  handover: string[];
  stack: string[];
  faqs: ServiceFaq[];
  related: string[];
};

/** What every project ends with. Stated by the company, so it is the same everywhere. */
const handover = [
  "The source code, owned by you",
  "An installer, so rollout does not mean copying files by hand",
  "A user guide written for the people who will run the tool",
  "Support after delivery",
];

const revitSpecific: ServicePage[] = [
  {
    slug: "revit-addins",
    group: "revit",
    navLabel: "Revit add-ins",
    name: "Custom Revit Add-in Development",
    title: "Custom Revit Add-in Development",
    description:
      "Custom Revit add-ins written in C# on the Revit API, built around your workflow and handed over with source code, installer and user guide.",
    status: "available",
    headline: "Revit add-ins built around how your team works",
    summary:
      "C# tools that run inside Revit and do the repetitive parts of a project for you.",
    intro: [
      "A Revit add-in is a program that runs inside Revit and works on the model directly. It can read elements and parameters, create and change them, and put a button on the ribbon so anyone on the team can run it.",
      "We write add-ins in C# on the Revit API. We start from a task your team repeats on every project, build the smallest tool that does it properly, and extend it from there.",
    ],
    covers: [
      {
        title: "Ribbon commands",
        body: "One click runs a task that used to need a checklist. Inputs are chosen in a plain dialog, and the tool reports what it changed.",
      },
      {
        title: "Parameter and data handling",
        body: "Read, fill and correct parameters across a whole model by rule, instead of element by element.",
      },
      {
        title: "Creating and editing elements",
        body: "Place, move, rename, renumber and retype elements, and keep the model consistent while doing it.",
      },
      {
        title: "Batch work across a model",
        body: "Run the same operation over every level, view, sheet or linked model, with a log of what was touched.",
      },
      {
        title: "Installer and rollout",
        body: "A proper installer for the machines in your office, so a new version reaches everyone the same way.",
      },
    ],
    suitedTo: [
      "A task your team repeats on every project, and each person does it slightly differently",
      "A Dynamo graph has outgrown Dynamo and should be a proper tool",
      "You want something the whole team can run without opening a script",
      "A commercial plug in does most of the job, but not the part you need",
    ],
    process: [
      {
        title: "Agree the task",
        detail:
          "We watch or read how the task is done today, including the exceptions people handle by hand, and write down what the tool will and will not do.",
      },
      {
        title: "Build a first version",
        detail:
          "A working version of the core task comes first, so you can run it on a real model early.",
      },
      {
        title: "Test on your models",
        detail:
          "We test on your own project files and fix what they turn up. Your models are the real test.",
      },
      {
        title: "Hand over",
        detail:
          "Source code, installer and user guide go to you, and we stay available for support after delivery.",
      },
    ],
    handover,
    stack: ["C#", "Revit API", ".NET"],
    faqs: [
      {
        q: "Does CoreFinity Tech write Revit add-ins in C#?",
        a: "Yes. CoreFinity Tech writes Revit add-ins in C# on the Revit API, and delivers the source code, an installer and a user guide.",
      },
      {
        q: "Who owns a Revit add-in that CoreFinity Tech builds?",
        a: "The client owns it. The source code, the tool and the documentation all belong to the client.",
      },
      {
        q: "When should a Revit task be an add-in instead of a Dynamo script?",
        a: "An add-in suits tasks the whole team runs often, with a proper interface and an installer. A Dynamo script suits tasks that one or two people run, or that are still changing. CoreFinity Tech builds either and says which fits once it has seen the task.",
      },
      {
        q: "What happens after a Revit add-in is delivered?",
        a: "CoreFinity Tech hands over the source code, installer and user guide, and provides support after delivery. A monthly retainer is available for ongoing changes.",
      },
    ],
    related: ["dynamo-pyrevit", "documentation-automation", "custom-automation"],
  },

  {
    slug: "dynamo-pyrevit",
    group: "revit",
    navLabel: "Dynamo and pyRevit",
    name: "Dynamo Scripts and pyRevit Tools",
    title: "Dynamo Scripts and pyRevit Tools",
    description:
      "Dynamo scripts and pyRevit tools that automate repetitive Revit tasks, written clearly so your own team can read and change them.",
    status: "available",
    headline: "Dynamo and pyRevit tools your team can read and change",
    summary:
      "Lighter than an add-in, quicker to build, and open to your own team to adjust.",
    intro: [
      "Dynamo and pyRevit sit between doing a task by hand and commissioning a full add-in. They suit tasks that belong to one project or one team, or that are still changing.",
      "We build graphs and tools that are tidy enough for someone else to open. Nodes are grouped and named, scripts are commented, and each tool comes with a short guide.",
    ],
    covers: [
      {
        title: "Dynamo graphs",
        body: "Custom graphs for parameter work, element creation and data checks, grouped and labelled so they can be read.",
      },
      {
        title: "pyRevit extensions",
        body: "Python tools with buttons on a ribbon tab of their own, shared across the team.",
      },
      {
        title: "Python scripts",
        body: "Scripts for jobs that are awkward in a graph: heavy logic, text handling, reading files.",
      },
      {
        title: "Tidying existing scripts",
        body: "A graph that works but that nobody dares open can be made readable and reliable.",
      },
      {
        title: "Moving up to an add-in",
        body: "When a script becomes something the whole office depends on, we can rebuild it as a full add-in in C#.",
      },
    ],
    suitedTo: [
      "You need a tool for one project and a full add-in would be too much",
      "Your team has Dynamo graphs that only one person understands",
      "You want your own BIM team to be able to adjust the tool afterwards",
      "A task is still changing and you are not ready to fix it in code",
    ],
    process: [
      {
        title: "Agree the task",
        detail:
          "We settle what goes in, what comes out and what the tool must never touch.",
      },
      {
        title: "Build and annotate",
        detail:
          "The graph or script is built in readable pieces, with names and notes that explain each one.",
      },
      {
        title: "Run on your model",
        detail:
          "We run it on your own files, correct what it finds, and write the short guide.",
      },
      {
        title: "Hand over",
        detail:
          "You receive the files, the guide and a walkthrough for whoever will maintain it.",
      },
    ],
    handover,
    stack: ["Dynamo", "Python", "pyRevit", "Revit API"],
    faqs: [
      {
        q: "What is the difference between Dynamo and pyRevit?",
        a: "Dynamo is a visual programming tool where logic is built from connected nodes. pyRevit is a framework for Python tools that sit on the Revit ribbon. CoreFinity Tech builds both and picks the one that suits the task and the people who will use it.",
      },
      {
        q: "Can a client's own team edit the Dynamo scripts CoreFinity Tech builds?",
        a: "Yes. CoreFinity Tech builds scripts to be read and changed by the client's own team, with grouped nodes, clear names and a short guide.",
      },
      {
        q: "Does the client own the Dynamo and pyRevit tools CoreFinity Tech builds?",
        a: "Yes. The graphs, scripts, extensions and documentation all belong to the client.",
      },
    ],
    related: ["revit-addins", "model-checking", "custom-automation"],
  },

  {
    slug: "cad-to-bim",
    group: "revit",
    navLabel: "CAD to BIM",
    name: "CAD to BIM Conversion",
    title: "CAD to BIM Conversion for Revit",
    description:
      "CAD to BIM: 2D AutoCAD plans turned into Revit models, built exactly as drawn, for teams that need a model and not a redraw.",
    status: "available",
    headline: "AutoCAD plans turned into Revit models, built exactly as drawn",
    summary:
      "Your 2D drawings become a Revit model that matches them, without your team redrawing anything.",
    intro: [
      "Many projects start as 2D AutoCAD drawings: plans, sections and elevations that are approved and trusted. When the project then needs a Revit model, someone has to rebuild those drawings in 3D.",
      "We do that rebuild. The model follows the drawing. If the drawing shows it, the model has it, and if the drawing does not show it, we ask instead of guessing.",
    ],
    covers: [
      {
        title: "Plans to model",
        body: "Walls, floors, ceilings, doors, windows and roofs modelled from the plans exactly as drawn.",
      },
      {
        title: "Levels, grids and setup",
        body: "The project is set up with levels and grids that match the drawing set, so the model can be coordinated with others.",
      },
      {
        title: "Drawings kept as reference",
        body: "The original CAD stays linked while we model, so every element can be checked against its source.",
      },
      {
        title: "A query list, not assumptions",
        body: "Where drawings disagree or leave something out, we raise a query for you to answer instead of inventing the answer.",
      },
      {
        title: "Scripted repetition",
        body: "Repetitive setup and element placement is scripted where it helps, so a large drawing set stays consistent.",
      },
    ],
    suitedTo: [
      "You have approved 2D drawings and now need a Revit model",
      "A client or authority has started asking for BIM",
      "You want your team designing, not redrawing",
      "An older project only exists in CAD and needs updating",
    ],
    process: [
      {
        title: "Review the drawings",
        detail:
          "We read the set, note what is missing or inconsistent, and agree the scope with you in writing.",
      },
      {
        title: "Set up the model",
        detail:
          "Levels, grids, naming and your template go in first, with the CAD linked as reference.",
      },
      {
        title: "Model from the drawings",
        detail:
          "Elements are built as drawn. Questions go on the query list as they come up.",
      },
      {
        title: "Check and hand over",
        detail:
          "The model is checked against the drawings, and the model and query list go to you.",
      },
    ],
    handover: [
      "The Revit model",
      "The query list, with how each query was settled",
      "Notes on how the model was set up: levels, grids and naming",
      "The source of any tool used to build it, owned by you",
    ],
    stack: ["AutoCAD", "Revit", "Dynamo", "Revit API"],
    faqs: [
      {
        q: "Can CoreFinity Tech turn 2D AutoCAD plans into a Revit model?",
        a: "Yes. CoreFinity Tech builds Revit models from 2D AutoCAD plans, built exactly as drawn.",
      },
      {
        q: "What does built exactly as drawn mean?",
        a: "CoreFinity Tech models what the drawings show and nothing else. Where the drawings are unclear or contradict each other, CoreFinity Tech raises a query for the client instead of making an assumption.",
      },
      {
        q: "What does a client send for a CAD to BIM project?",
        a: "The AutoCAD drawings to be modelled, plus any template, naming standard or modelling guide the client wants followed. CoreFinity Tech reviews the set first and confirms the scope in writing before work starts.",
      },
    ],
    related: ["documentation-automation", "model-checking", "revit-addins"],
  },

  {
    slug: "documentation-automation",
    group: "revit",
    navLabel: "Documentation automation",
    name: "Revit Documentation Automation",
    title: "Revit Documentation Automation",
    description:
      "Automate Revit documentation: views, sheets, tags, dimensions, schedules and PDF sets, produced by tools built to your standards.",
    status: "available",
    headline:
      "Views, sheets, tags and schedules, produced by a tool instead of by hand",
    summary:
      "The documentation steps that fill the last week of every project, automated to your standards.",
    intro: [
      "Documentation is the most repetitive part of Revit work. Creating views, placing them on sheets, tagging, dimensioning, building schedules and printing the set follow the same steps on every project.",
      "We automate those steps to your standards: your view templates, your sheet layouts, your naming. The tool does the setup, and your team reviews and finishes the sheets.",
    ],
    covers: [
      {
        title: "Views",
        body: "Create floor plans, sections and other views from levels, rooms or a list, with the right templates applied.",
      },
      {
        title: "Sheets",
        body: "Create and number sheets, fill the title block, and place views on them in your layout.",
      },
      {
        title: "Tags and dimensions",
        body: "Tag elements and add dimensions by rule, so the first pass is done before anyone opens the sheet.",
      },
      {
        title: "Schedules",
        body: "Build and update schedules from your parameter setup, so the same schedule appears the same way on every project.",
      },
      {
        title: "PDF sets",
        body: "Export a named, ordered PDF set in one run, instead of printing sheet by sheet.",
      },
    ],
    suitedTo: [
      "Your team spends days at the end of a project producing sheets",
      "Every project's documentation is set up slightly differently",
      "You have standards, and they are followed by hand",
      "Issuing a drawing set is a long checklist that someone can get wrong",
    ],
    process: [
      {
        title: "Collect your standards",
        detail:
          "We gather your view templates, sheet layouts, tag families and naming rules, and note where practice differs from the written standard.",
      },
      {
        title: "Build the tool",
        detail:
          "We build the steps one at a time, starting with whichever costs your team the most time.",
      },
      {
        title: "Run it on a live project",
        detail:
          "The tool runs on a real project, your team reviews the output, and we adjust.",
      },
      {
        title: "Hand over",
        detail:
          "Source code, installer and user guide go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["C#", "Revit API", "Dynamo", "pyRevit"],
    faqs: [
      {
        q: "Which parts of Revit documentation can CoreFinity Tech automate?",
        a: "CoreFinity Tech automates views, sheets, tags, dimensions, schedules and PDF sets. Each tool is built to the client's own standards, such as view templates, sheet layouts and naming rules.",
      },
      {
        q: "Does automated documentation replace review by the team?",
        a: "No. The tool does the repetitive setup, and the team reviews and finishes the sheets, so responsibility for the drawings stays with the client.",
      },
      {
        q: "Can the documentation tools follow a client's existing standards?",
        a: "Yes. CoreFinity Tech builds against the client's view templates, sheet layouts, tag families and naming conventions, which are agreed at the start of the project.",
      },
    ],
    related: ["revit-addins", "cad-to-bim", "model-checking"],
  },

  {
    slug: "tender-mep-clash-detection",
    group: "revit",
    navLabel: "Tender, MEP and clash",
    name: "Tender Documentation, MEP and HVAC Workflows, and Clash Detection",
    title: "Tender, MEP and Clash Workflows",
    description:
      "Tender documentation, MEP and HVAC workflows and clash detection for Revit. All three are in development and are not yet available.",
    status: "in development",
    headline: "Tender, MEP, HVAC and clash detection: in development",
    summary:
      "Three areas we are building. None of them is available yet, and we will say so plainly when you ask.",
    intro: [
      "These are in development. They are not available yet. We list them here so you can see where our work is heading, not so you can order them today.",
      "If one of them is on your critical path, talk to us. We will tell you where it stands, and whether a custom build around your workflow can cover the need sooner.",
    ],
    covers: [
      {
        title: "Tender documentation (in development)",
        body: "Preparing the Revit side of a tender package: the drawings, schedules and data that go out with it.",
      },
      {
        title: "MEP workflows (in development)",
        body: "Tools for the repetitive modelling and data work in MEP models.",
      },
      {
        title: "HVAC workflows (in development)",
        body: "Tools for the repetitive modelling and documentation work in HVAC models.",
      },
      {
        title: "Clash detection (in development)",
        body: "Finding where model elements collide, and reporting each one in a form a team can act on.",
      },
    ],
    suitedTo: [
      "You prepare tender packages from Revit models",
      "Your MEP or HVAC team repeats the same modelling and data tasks",
      "Clash review takes a manual pass through every view",
      "You would rather know the real status than be sold something unfinished",
    ],
    process: [
      {
        title: "Tell us the workflow",
        detail:
          "Describe what your team does today and where it costs the most time.",
      },
      {
        title: "We tell you where it stands",
        detail:
          "We say plainly what is built, what is in development, and what is not started.",
      },
      {
        title: "Agree what can be built now",
        detail:
          "If a custom build can cover your need, we scope it in writing as a custom request.",
      },
      {
        title: "Build and hand over",
        detail:
          "Source code, installer and user guide go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["C#", "Revit API", "Dynamo"],
    faqs: [
      {
        q: "Is clash detection available from CoreFinity Tech?",
        a: "No. Clash detection is in development and is not available yet. CoreFinity Tech will say where it stands when asked.",
      },
      {
        q: "Are tender documentation and MEP and HVAC workflows available?",
        a: "No. Tender documentation and MEP and HVAC workflows are in development and are not available yet.",
      },
      {
        q: "Can CoreFinity Tech build a tender, MEP or clash tool as a custom project now?",
        a: "Possibly. CoreFinity Tech builds custom Revit automation around a client's workflow, so a need in one of these areas can be scoped as a custom request. The scope is agreed in writing, and anything not yet built is described as in development.",
      },
    ],
    related: ["custom-automation", "documentation-automation", "model-checking"],
  },

  {
    slug: "model-checking",
    group: "revit",
    navLabel: "Model checking and data",
    name: "Revit Model Checking and Data",
    title: "Revit Model Checking and Data",
    description:
      "Revit model checking and data tools: QA rules, Excel and database links, and reports, built around your standards.",
    status: "available",
    headline:
      "Checks that run on every model, and data that goes where it should",
    summary:
      "QA rules, links to Excel and databases, and reports your team can act on.",
    intro: [
      "A model is only as useful as the data in it. Missing parameters, inconsistent names and wrong values are easy to introduce and slow to find by eye.",
      "We build checks that run on the model and say what is wrong and where. We also link model data to the Excel files and databases your office already uses, so it is not retyped.",
    ],
    covers: [
      {
        title: "QA rules",
        body: "Your modelling standards written as rules: required parameters, naming, empty values, wrong categories. The check lists every element that breaks one.",
      },
      {
        title: "Excel links",
        body: "Move parameter data between Revit and Excel, in whichever direction your workflow needs.",
      },
      {
        title: "Database links",
        body: "Connect model data to a database, so the model and the system of record are not two copies that drift apart.",
      },
      {
        title: "Reports",
        body: "Check results as a report that says what failed, where it is and who it concerns, ready to send on.",
      },
    ],
    suitedTo: [
      "You check models by eye and miss things",
      "Model data is retyped between Revit and Excel",
      "Your standards exist as a document that no one can enforce",
      "A client asks for data in a particular format and you build it by hand",
    ],
    process: [
      {
        title: "Write the rules down",
        detail:
          "We turn your standards into a list of checks, and agree with you which failures matter most.",
      },
      {
        title: "Build the checks and links",
        detail:
          "Checks, Excel links and database links are built against your own models.",
      },
      {
        title: "Test on real models",
        detail:
          "We run the checks on your project files and tune them until the report is something your team trusts.",
      },
      {
        title: "Hand over",
        detail:
          "Source code, installer and user guide go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["C#", "Revit API", "Dynamo", "Excel", "Databases"],
    faqs: [
      {
        q: "What can CoreFinity Tech check in a Revit model?",
        a: "CoreFinity Tech turns the client's modelling standards into QA rules, such as required parameters, naming and empty values. The check reports every element that breaks a rule and where it is.",
      },
      {
        q: "Can CoreFinity Tech link Revit data to Excel or a database?",
        a: "Yes. CoreFinity Tech builds Excel and database links, so model data moves between Revit and the systems the client already uses without retyping.",
      },
      {
        q: "Does CoreFinity Tech produce reports from model checks?",
        a: "Yes. Check results come as a report that says what failed, where it is and what needs fixing.",
      },
    ],
    related: ["documentation-automation", "dynamo-pyrevit", "cad-to-bim"],
  },

];

const [revitHub, ...generalRest] = generalServices;

/** The whole lineup, flagship first: the Revit hub, its specialties, then general automation. */
export const services: ServicePage[] = [
  revitHub,
  ...revitSpecific,
  ...generalRest,
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function relatedTo(service: ServicePage) {
  return service.related
    .map((slug) => getService(slug))
    .filter((s): s is ServicePage => s !== undefined);
}
