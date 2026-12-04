/**
 * Guides: plain explanations written to answer what people search for.
 *
 * Same rules as the rest of the site: no invented clients, no hours saved, no
 * statistics, no long dashes. Each guide says only what is generally true of
 * the tools and the work, and links to the service pages it leads to.
 */

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean };

export type Guide = {
  slug: string;
  /** Metadata title and H1. The brand is appended to the title. */
  title: string;
  description: string;
  /** The search phrase this guide is written to answer. */
  keyword: string;
  excerpt: string;
  datePublished: string;
  /** Service pages this guide naturally leads to. */
  services: string[];
  blocks: GuideBlock[];
};

export const guides: Guide[] = [
  {
    slug: "what-is-revit-automation",
    title: "What Is Revit Automation? A Plain Guide",
    description:
      "What Revit automation is, what it can do, and the three ways it is built: add-ins, Dynamo graphs and pyRevit tools. For BIM managers and practice leaders.",
    keyword: "what is Revit automation",
    excerpt:
      "Revit automation is software that does repetitive Revit work for your team. Here is what it covers and how it is built.",
    datePublished: "2026-12-04",
    services: ["revit-automation", "revit-addins", "documentation-automation"],
    blocks: [
      {
        type: "p",
        text: "Revit automation is software that performs repetitive Revit tasks for a team. Instead of a person creating the same views, sheets and tags on every project, a tool does the setup and the person reviews the result.",
      },
      { type: "h2", text: "What can be automated in Revit?" },
      {
        type: "list",
        items: [
          "Documentation: creating views and sheets, placing views, tagging, dimensioning, building schedules and exporting PDF sets.",
          "Data: filling and correcting parameters across a model, and moving data between Revit and Excel or a database.",
          "Checking: running QA rules over a model and reporting what fails and where.",
          "Modelling: building a Revit model from 2D AutoCAD drawings, which is called CAD to BIM.",
        ],
      },
      { type: "h2", text: "How is Revit automation built?" },
      {
        type: "p",
        text: "There are three common routes. A Revit add-in is a program written in C# on the Revit API that runs inside Revit and can put a button on the ribbon. A Dynamo graph is a visual program built from connected nodes. A pyRevit tool is a Python script that sits on a ribbon tab of its own.",
      },
      {
        type: "p",
        text: "The right route depends on who will run the tool and how often. Add-ins suit tools the whole office uses. Dynamo and pyRevit suit tools that one or two people run, or that are still changing.",
      },
      { type: "h2", text: "What makes a task a good candidate?" },
      {
        type: "list",
        items: [
          "It repeats on every project, or every week.",
          "The steps are the same each time, even if the inputs differ.",
          "The result can be checked quickly by a person.",
          "It currently takes more than a few minutes and is done by hand.",
        ],
      },
      { type: "h2", text: "What does automation not replace?" },
      {
        type: "p",
        text: "Automation does not replace design judgement or review. The tool does the repetitive setup, and the team reviews and finishes the work, so responsibility for the drawings and the model stays with the team.",
      },
      { type: "h2", text: "Where to start" },
      {
        type: "p",
        text: "Pick the one task your team dislikes most and describe it. A few paragraphs, or a screen recording of the task done by hand, is enough for a developer to say whether it can be automated and how.",
      },
    ],
  },

  {
    slug: "dynamo-vs-pyrevit-vs-revit-addins",
    title: "Dynamo vs pyRevit vs Revit Add-ins: Which to Use",
    description:
      "Dynamo, pyRevit or a C# Revit add-in? How the three differ, who each suits, and how to choose for a task your team repeats.",
    keyword: "Dynamo vs pyRevit vs Revit add-in",
    excerpt:
      "Three ways to automate Revit, and a simple way to choose between them.",
    datePublished: "2026-12-04",
    services: ["dynamo-pyrevit", "revit-addins", "revit-automation"],
    blocks: [
      {
        type: "p",
        text: "Dynamo, pyRevit and Revit add-ins can all automate Revit. They differ in who can read and change them, how they are installed, and how much interface they can offer. The choice is mostly about who will use the tool and how stable the task is.",
      },
      { type: "h2", text: "Dynamo" },
      {
        type: "p",
        text: "Dynamo is a visual programming tool. Logic is built from connected nodes, so people who do not write code can follow a graph. It suits tasks that belong to one project or one person, and tasks that are still changing.",
      },
      { type: "h2", text: "pyRevit" },
      {
        type: "p",
        text: "pyRevit is a framework for writing Python tools that appear as buttons on a Revit ribbon tab. It suits teams with someone comfortable in Python, and tools that should be shared across a team without a full installer.",
      },
      { type: "h2", text: "Revit add-ins in C#" },
      {
        type: "p",
        text: "A Revit add-in is a compiled program written against the Revit API, usually in C#. It can have a proper interface, run fast on large models, and be installed across an office. It suits tools the whole team runs often, and tasks that are stable.",
      },
      { type: "h2", text: "How to choose" },
      {
        type: "list",
        items: [
          "One or two people run it, or it is still changing: start with Dynamo or pyRevit.",
          "Your team wants to read and edit it: Dynamo or pyRevit.",
          "The whole office runs it daily and it needs a polished interface: a C# add-in.",
          "It touches very large models and speed matters: a C# add-in.",
        ],
      },
      { type: "h2", text: "They are not exclusive" },
      {
        type: "p",
        text: "Many teams start with a Dynamo graph or pyRevit tool, and rebuild it as an add-in once the whole office depends on it. A developer can build any of the three, and will say which fits once they have seen the task.",
      },
    ],
  },

  {
    slug: "cad-to-bim-autocad-to-revit",
    title: "CAD to BIM: Converting AutoCAD Drawings to Revit",
    description:
      "How CAD to BIM conversion works: turning 2D AutoCAD plans into a Revit model, what to send, what to expect, and why queries matter.",
    keyword: "AutoCAD to Revit conversion",
    excerpt:
      "How 2D AutoCAD drawings become a Revit model, and how to keep the model faithful to the drawings.",
    datePublished: "2026-12-04",
    services: ["cad-to-bim", "revit-automation", "model-checking"],
    blocks: [
      {
        type: "p",
        text: "CAD to BIM is the process of turning 2D CAD drawings, usually AutoCAD plans, sections and elevations, into a 3D Revit model. The aim is a model that matches the approved drawings, so the team can coordinate, schedule and document from it.",
      },
      { type: "h2", text: "What does the process involve?" },
      {
        type: "list",
        items: [
          "Review the drawing set and note anything missing or inconsistent.",
          "Set up the Revit project: levels, grids, naming and your template.",
          "Link the original CAD as reference and model elements from it.",
          "Keep a query list for anything the drawings leave unclear.",
          "Check the model against the drawings and hand it over.",
        ],
        ordered: true,
      },
      { type: "h2", text: "What does built exactly as drawn mean?" },
      {
        type: "p",
        text: "The model follows what the drawings show. If the drawing shows a wall, the model has the wall. If the drawings disagree or leave something out, that goes on a query list for the client to answer, instead of being filled in by assumption.",
      },
      { type: "h2", text: "What should you send?" },
      {
        type: "list",
        items: [
          "The AutoCAD drawings to be modelled.",
          "Any Revit template, naming standard or modelling guide you want followed.",
          "The Revit version your team uses.",
        ],
      },
      { type: "h2", text: "Where does automation help?" },
      {
        type: "p",
        text: "Setup and repetitive element placement can be scripted, which keeps a large drawing set consistent. The judgement calls, such as what a drawing means when it is unclear, stay with people.",
      },
    ],
  },

  {
    slug: "what-to-automate-first",
    title: "What to Automate First in a Business Workflow",
    description:
      "How to choose the first task to automate: what makes a task a good candidate, what to leave to people, and how to describe it to a developer.",
    keyword: "what to automate first",
    excerpt:
      "A short way to pick the first task to automate, and to describe it so a developer can scope it.",
    datePublished: "2026-12-04",
    services: ["process-automation", "python-automation", "custom-automation"],
    blocks: [
      {
        type: "p",
        text: "The best first automation is a task that repeats often, follows the same steps each time, and is easy to check. Starting small gives you a working result quickly and teaches you how your own process behaves.",
      },
      { type: "h2", text: "Signs a task is worth automating" },
      {
        type: "list",
        items: [
          "It repeats daily, weekly or on every project.",
          "Someone copies data from one place to another by hand.",
          "The steps are written down, or could be.",
          "A mistake is easy to spot in the result.",
          "People dislike doing it.",
        ],
      },
      { type: "h2", text: "Signs to leave it with people" },
      {
        type: "list",
        items: [
          "Every case needs fresh judgement.",
          "The rules change constantly and no one has written them down.",
          "A mistake would be costly and hard to spot.",
        ],
      },
      { type: "h2", text: "How to describe a task to a developer" },
      {
        type: "list",
        items: [
          "What goes in: the files, data or request that starts it.",
          "What comes out: the result, and who uses it.",
          "The steps in between, including the exceptions.",
          "How often it happens.",
          "The software involved.",
        ],
        ordered: true,
      },
      {
        type: "p",
        text: "A screen recording of the task done by hand is often the quickest way to show all of this. A good developer will reply with what they would build, what it would not do, and whether it suits a fixed scope project or a retainer.",
      },
    ],
  },

  {
    slug: "how-to-choose-an-automation-expert",
    title: "How to Choose an Automation Expert",
    description:
      "How to choose an automation expert or automation company: what to ask, what a good scope looks like, who should own the code, and warning signs.",
    keyword: "automation experts",
    excerpt:
      "What to ask an automation expert before you hire one, and the signs of a good scope.",
    datePublished: "2026-12-04",
    services: ["custom-automation", "process-automation", "revit-automation"],
    blocks: [
      {
        type: "p",
        text: "An automation expert is a developer who turns repetitive work into software that runs itself. Choosing one well comes down to a few questions about the scope, the ownership of the code, and what happens after delivery.",
      },
      { type: "h2", text: "Questions to ask" },
      {
        type: "list",
        items: [
          "Will you put the scope in writing before work starts, including what the tool will not do?",
          "Who owns the source code and the tools when the project ends?",
          "What do I receive at handover: code, documentation, an installer?",
          "What happens if the software I connect to changes?",
          "Is support included, and for how long?",
          "Will my data and files be kept confidential?",
        ],
      },
      { type: "h2", text: "What a good scope looks like" },
      {
        type: "p",
        text: "A good scope says what the tool does, what it does not do, what you must provide, how it will be tested on your own data, and whether the work is fixed scope or a retainer. If a scope is vague, the project will be argued over later.",
      },
      { type: "h2", text: "Warning signs" },
      {
        type: "list",
        items: [
          "The code stays with the developer, or you are tied to their platform.",
          "They promise to automate anything without seeing it.",
          "There is no plan for testing on your real data.",
          "No documentation is included.",
        ],
      },
      { type: "h2", text: "Specialists and generalists" },
      {
        type: "p",
        text: "Some automation is general, such as scripts, integrations and reports. Some is specialist, such as Revit and BIM work, where knowing the software matters. Ask whether the developer has worked in your tools, and ask to see a recording of their work running.",
      },
    ],
  },
  {
    slug: "what-is-an-automation-expert",
    title: "What Is an Automation Expert? What They Do",
    description:
      "What an automation expert does, which tasks they automate, which tools they use, and when it makes sense to hire one instead of doing it in house.",
    keyword: "what is an automation expert",
    excerpt:
      "An automation expert turns repetitive computer work into software that runs by itself. Here is what that covers.",
    datePublished: "2026-12-04",
    services: ["custom-automation"],
    blocks: [
      {
        type: "p",
        text: "An automation expert is a specialist who turns repetitive work done on computers into software that does it automatically. The expert studies a task, builds a tool or script for it, tests it on real data, and hands it over so that a person only reviews the result.",
      },
      { type: "h2", text: "What do automation experts automate?" },
      {
        type: "list",
        items: [
          "Business processes: approvals, data entry, notifications and document generation.",
          "Data work: scripts and pipelines that clean, move and report on data.",
          "Spreadsheets: Excel macros, reports and dashboards that refresh themselves.",
          "Integrations: connecting systems so data moves between them without retyping.",
          "AI assisted work: reading, sorting and summarising documents, with a person checking the output.",
          "Specialist software: tools inside programs such as Revit, where add-ins and scripts remove repetitive steps.",
        ],
      },
      { type: "h2", text: "Which tools do they use?" },
      {
        type: "p",
        text: "The tool depends on the task. Python suits data, files and scripts. C# and .NET suit add-ins for desktop software. Excel with VBA or Office Scripts suits spreadsheet work. APIs and webhooks connect web services to each other.",
      },
      { type: "h2", text: "When should you hire one?" },
      {
        type: "list",
        items: [
          "A task repeats weekly or on every project and follows the same steps.",
          "People copy data from one system to another by hand.",
          "Errors keep appearing in work that a rule could check.",
          "You do not have a developer with the time or the experience.",
        ],
      },
      { type: "h2", text: "What should an automation expert hand over?" },
      {
        type: "p",
        text: "A good handover includes the source code, a short user guide, an installer or setup steps where they apply, and support after delivery. The code should belong to you, so that you are never tied to the person who wrote it.",
      },
    ],
  },

  {
    slug: "what-is-business-process-automation",
    title: "What Is Business Process Automation? A Plain Guide",
    description:
      "Business process automation explained: what it is, which processes suit it, how it differs from workflow tools, and how to start with one process.",
    keyword: "business process automation",
    excerpt:
      "Business process automation uses software to run the repeated steps of a process. Here is how to think about it.",
    datePublished: "2026-12-04",
    services: ["process-automation"],
    blocks: [
      {
        type: "p",
        text: "Business process automation is the use of software to carry out the repeated steps of a business process without a person doing each step by hand. A request arrives, the software routes it, fills in the data, sends the notifications and records the result.",
      },
      { type: "h2", text: "Which processes suit automation?" },
      {
        type: "list",
        items: [
          "Approvals that pass between several people.",
          "Data that is typed into more than one system.",
          "Reports that someone assembles every week or month.",
          "Documents, quotes or invoices built from the same template.",
          "Reminders and status updates sent by hand.",
        ],
      },
      { type: "h2", text: "How is it different from a workflow tool?" },
      {
        type: "p",
        text: "Off the shelf workflow tools suit common cases and are quick to set up. A custom build suits a process that is particular to your business, uses software that standard tools do not connect to, or needs rules that a template cannot express.",
      },
      { type: "h2", text: "How do you start?" },
      {
        type: "list",
        items: [
          "Write down the process as it runs today, including the exceptions.",
          "Pick one process that repeats often and is easy to check.",
          "Decide what the finished result should look like.",
          "Automate that one process, run it beside the manual way, then switch over.",
        ],
        ordered: true,
      },
      { type: "h2", text: "What stays with people?" },
      {
        type: "p",
        text: "Decisions that need judgement stay with people. Automation handles the routine steps and flags the exceptions, so the team spends its time on the cases that need a person.",
      },
    ],
  },

  {
    slug: "python-automation-for-business",
    title: "Python Automation for Business: What It Can Do",
    description:
      "What Python automation can do for a business: data pipelines, reports, file processing and scheduled jobs, and when a script is the right tool.",
    keyword: "Python automation for business",
    excerpt:
      "Python scripts can take over the file, data and reporting work that people repeat by hand.",
    datePublished: "2026-12-04",
    services: ["python-automation"],
    blocks: [
      {
        type: "p",
        text: "Python automation is the use of Python scripts to do repetitive work with data, files and web services. Python is popular for this because it is readable, has libraries for almost every file format, and runs on a schedule on any computer or server.",
      },
      { type: "h2", text: "What can a Python script do?" },
      {
        type: "list",
        items: [
          "Collect data from files, websites and APIs, and combine it into one place.",
          "Clean and check data against rules, and report what fails.",
          "Build reports and spreadsheets automatically each day, week or month.",
          "Rename, sort, convert and process large batches of files.",
          "Run on a schedule and send a message when something needs attention.",
        ],
      },
      { type: "h2", text: "When is a script the right tool?" },
      {
        type: "p",
        text: "A script suits a task with clear steps that runs on a schedule or on demand. If many people need a screen to click through, a small application with an interface is better, and a developer can build either.",
      },
      { type: "h2", text: "What does a good script include?" },
      {
        type: "list",
        items: [
          "Clear logging, so you can see what it did.",
          "Error handling, so one bad file does not stop the whole run.",
          "Settings kept outside the code, so they are easy to change.",
          "Documentation that explains how to run and change it.",
        ],
      },
    ],
  },

  {
    slug: "excel-automation-and-reporting",
    title: "Excel Automation: Reports That Build Themselves",
    description:
      "How Excel automation works: macros, scripts and refreshing reports, when to automate a spreadsheet, and when to move beyond Excel.",
    keyword: "Excel automation",
    excerpt:
      "Excel automation removes the copying, formatting and refreshing from spreadsheet reports.",
    datePublished: "2026-12-04",
    services: ["excel-reporting-automation"],
    blocks: [
      {
        type: "p",
        text: "Excel automation means making a spreadsheet do its own repetitive work: pulling in data, cleaning it, calculating results, formatting the report and sending it on. The person opens a finished report instead of building it.",
      },
      { type: "h2", text: "How is Excel automated?" },
      {
        type: "list",
        items: [
          "Formulas and Power Query for pulling in and reshaping data.",
          "Macros in VBA for tasks that run inside the workbook.",
          "Office Scripts or Python for tasks that run outside it, on a schedule.",
          "Links to databases and other systems, so the numbers refresh on their own.",
        ],
      },
      { type: "h2", text: "Signs a spreadsheet needs automating" },
      {
        type: "list",
        items: [
          "Someone spends hours each week copying data into it.",
          "Several versions of the file circulate by email.",
          "A formula was broken once and nobody noticed.",
          "The report must be rebuilt from scratch every month.",
        ],
      },
      { type: "h2", text: "When to move beyond Excel" },
      {
        type: "p",
        text: "Excel is excellent for analysis and small data. When many people edit the same data, or the file becomes slow and fragile, moving the data to a database with a simple interface is safer. The reports can still open in Excel.",
      },
    ],
  },

  {
    slug: "ai-automation-for-business",
    title: "AI Automation for Business: Where It Helps",
    description:
      "Where AI automation helps a business: reading documents, sorting requests and drafting replies, and why a person should still review the output.",
    keyword: "AI automation for business",
    excerpt:
      "AI can read, sort and summarise at scale. Here is where it helps and where a person should stay in the loop.",
    datePublished: "2026-12-04",
    services: ["ai-automation"],
    blocks: [
      {
        type: "p",
        text: "AI automation uses language and vision models inside a workflow to handle work that rules alone cannot, such as reading a document, sorting a message or drafting a reply. The model does the first pass and a person reviews it.",
      },
      { type: "h2", text: "Where does AI help most?" },
      {
        type: "list",
        items: [
          "Extracting fields from invoices, forms and contracts.",
          "Sorting incoming emails and requests, and routing them to the right person.",
          "Summarising long documents or threads.",
          "Drafting replies and reports from your own data.",
          "Answering common questions from your own documents.",
        ],
      },
      { type: "h2", text: "Why keep a person in the loop?" },
      {
        type: "p",
        text: "AI models can be wrong, and they state wrong answers with confidence. A reliable design shows the source of each answer, flags low confidence, and sends anything uncertain to a person before it goes out.",
      },
      { type: "h2", text: "How do you start safely?" },
      {
        type: "list",
        items: [
          "Choose one task where a mistake is easy to catch.",
          "Test on real examples from your own work before trusting it.",
          "Keep private data inside tools and settings you control.",
          "Measure results on a sample, and adjust before expanding.",
        ],
        ordered: true,
      },
    ],
  },

  {
    slug: "what-is-systems-integration",
    title: "Systems Integration: Connect Your Software",
    description:
      "What systems integration is, how APIs and webhooks connect software, and how to stop people copying data between systems by hand.",
    keyword: "systems integration",
    excerpt:
      "Integration connects your software so data moves by itself instead of being retyped.",
    datePublished: "2026-12-04",
    services: ["systems-integration"],
    blocks: [
      {
        type: "p",
        text: "Systems integration is connecting separate software systems so that data moves between them automatically. It replaces copying and retyping with a link that keeps both systems in step.",
      },
      { type: "h2", text: "How are systems connected?" },
      {
        type: "list",
        items: [
          "APIs: a system exposes a defined way for other software to read and write its data.",
          "Webhooks: a system sends a message to another when something happens.",
          "File exchange: scheduled export and import of CSV, Excel or XML files.",
          "Database links: systems read from a shared database.",
        ],
      },
      { type: "h2", text: "What goes wrong without it?" },
      {
        type: "p",
        text: "Teams that retype data between systems end up with mismatched records, delays and errors that are found late. One system becomes the truth in practice, and the others drift.",
      },
      { type: "h2", text: "What does a good integration do?" },
      {
        type: "list",
        items: [
          "Decides which system owns each piece of data.",
          "Retries when a connection fails, and does not lose data.",
          "Logs every transfer, so a problem can be traced.",
          "Alerts a person when something cannot be resolved automatically.",
        ],
      },
    ],
  },

];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
