import type { ServicePage } from "./services";

/**
 * The general automation services: everything beyond Revit. Same rules as the
 * Revit pages: they describe how CoreFinity Tech works, never what it has
 * delivered, and no client names, hours saved or outcome figures appear here.
 */

const handover = [
  "The source code, owned by you",
  "Documentation written for the people who will run it",
  "Access and accounts set up in your name",
  "Support after delivery",
];

export const generalServices: ServicePage[] = [
  {
    slug: "revit-automation",
    group: "revit",
    navLabel: "Revit automation",
    name: "Revit Automation Services",
    title: "Revit Automation Experts",
    description:
      "Revit automation by specialists: add-ins, Dynamo and pyRevit tools, CAD to BIM, documentation automation and model checking, all owned by you.",
    status: "available",
    headline: "Revit automation, by people who write the code",
    summary:
      "Add-ins, scripts, CAD to BIM and documentation tools that take the repetitive work out of Revit projects.",
    intro: [
      "Revit automation means software that does the repetitive parts of a Revit project for your team: creating views and sheets, filling parameters, checking the model, or building a model from 2D drawings.",
      "It is our flagship work. We write add-ins in C# on the Revit API, Dynamo graphs and pyRevit tools, and we turn AutoCAD plans into Revit models. Each piece is built around your standards and handed over with the code.",
    ],
    covers: [
      {
        title: "Revit add-ins in C#",
        body: "Tools that live on the Revit ribbon and work on the model directly, with an installer for your office.",
      },
      {
        title: "Dynamo and pyRevit tools",
        body: "Lighter tools your own BIM team can read and change.",
      },
      {
        title: "CAD to BIM conversion",
        body: "2D AutoCAD plans turned into Revit models, built exactly as drawn.",
      },
      {
        title: "Documentation automation",
        body: "Views, sheets, tags, dimensions, schedules and PDF sets produced to your standards.",
      },
      {
        title: "Model checking and data",
        body: "QA rules, Excel and database links, and reports on what failed and where.",
      },
    ],
    suitedTo: [
      "Your team repeats the same Revit tasks on every project",
      "You have approved 2D drawings and need a Revit model",
      "Documentation takes days at the end of each project",
      "You want tools your own team can run and maintain",
    ],
    process: [
      {
        title: "Describe the task",
        detail:
          "A few paragraphs, or a screen recording of the task done by hand, plus the Revit version your team uses.",
      },
      {
        title: "Written scope",
        detail:
          "We reply with what we would build, what it would not do, and whether it suits a fixed scope project or a retainer.",
      },
      {
        title: "Build and test",
        detail:
          "We build in stages you can see and test on your own project files.",
      },
      {
        title: "Hand over",
        detail:
          "Source code, installer and user guide go to you, with support after delivery.",
      },
    ],
    handover: [
      "The source code, owned by you",
      "An installer, so rollout does not mean copying files by hand",
      "A user guide written for the people who will run the tool",
      "Support after delivery",
    ],
    stack: ["C#", "Revit API", "Dynamo", "pyRevit", "Python"],
    faqs: [
      {
        q: "What is Revit automation?",
        a: "Revit automation is software that performs repetitive Revit tasks for a team, such as creating sheets, filling parameters, checking models or building models from drawings. It is usually delivered as an add-in, a Dynamo graph or a pyRevit tool.",
      },
      {
        q: "Who are Revit automation experts?",
        a: "Revit automation experts are developers who write tools on the Revit API and in Dynamo and pyRevit. CoreFinity Tech is a team of automation specialists that builds these tools in C# and Python, and hands over the source code.",
      },
      {
        q: "What Revit tasks can CoreFinity Tech automate?",
        a: "CoreFinity Tech automates views, sheets, tags, dimensions, schedules, PDF sets, parameter work, model checks and CAD to BIM conversion. It also builds custom tools around a client's own workflow.",
      },
    ],
    related: [
      "revit-addins",
      "dynamo-pyrevit",
      "cad-to-bim",
      "documentation-automation",
      "model-checking",
      "tender-mep-clash-detection",
    ],
  },

  {
    slug: "process-automation",
    group: "general",
    navLabel: "Process automation",
    name: "Business Process and Workflow Automation",
    title: "Business Process Automation",
    description:
      "Business process and workflow automation: multi step work moved off spreadsheets, email and retyping, built around your process and owned by you.",
    status: "available",
    headline: "Workflow automation for work that runs on spreadsheets and email",
    summary:
      "Repetitive, multi step work turned into a process that runs itself, and asks a person only when it must.",
    intro: [
      "A lot of business work is a chain: a request arrives, someone copies data into a sheet, someone else checks it, someone sends an email. Each step is simple and the chain is slow, easy to break and hard to track.",
      "We automate the chain. We map how the work runs today, including the exceptions, and build software that moves it along, keeps a record, and hands a person only the decisions that need one.",
    ],
    covers: [
      {
        title: "Approvals and routing",
        body: "Requests go to the right person, with a record of who approved what and when.",
      },
      {
        title: "Data entry and retyping",
        body: "Data that is copied between systems by hand is moved by software instead.",
      },
      {
        title: "Scheduled jobs and notifications",
        body: "Tasks that must happen every day or week run on time, and the right people are told.",
      },
      {
        title: "Document generation",
        body: "Letters, reports and forms are produced from data, in your format.",
      },
      {
        title: "Replacing the spreadsheet",
        body: "When a shared spreadsheet has become the process, we build a proper tool in its place.",
      },
    ],
    suitedTo: [
      "A process depends on one person and a spreadsheet",
      "The same data is typed into two or three systems",
      "Work gets lost between steps and no one can say where it is",
      "You want a process documented and running, not described in a handbook",
    ],
    process: [
      {
        title: "Map the process",
        detail:
          "We follow the work from start to finish, including the exceptions people handle by hand, and write it down.",
      },
      {
        title: "Agree what to automate",
        detail:
          "We agree which steps the software does and which stay with people, and put it in a written scope.",
      },
      {
        title: "Build and test",
        detail:
          "We build in stages you can see and run it alongside the manual process until you trust it.",
      },
      {
        title: "Hand over",
        detail:
          "Code, documentation and accounts go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["Python", "APIs", "Databases", "Excel"],
    faqs: [
      {
        q: "What is business process automation?",
        a: "Business process automation is software that carries out repetitive, multi step work with little or no manual effort. Typical examples are routing requests, moving data between systems, and generating documents and reports.",
      },
      {
        q: "Which business processes can be automated?",
        a: "Processes with clear steps and repeated inputs automate best, such as data entry, approvals, reporting and scheduled tasks. CoreFinity Tech maps the process first and says plainly which steps should stay with people.",
      },
      {
        q: "Does CoreFinity Tech replace staff with automation?",
        a: "CoreFinity Tech automates repetitive tasks so that staff spend their time on judgement and design. The decisions about how a team is organised stay with the client.",
      },
    ],
    related: ["python-automation", "systems-integration", "custom-automation"],
  },

  {
    slug: "python-automation",
    group: "general",
    navLabel: "Python automation",
    name: "Python Scripting and Automation",
    title: "Python Automation Services",
    description:
      "Python scripting and automation: data pipelines, reporting, file processing and scheduled jobs that remove repetitive manual work, owned by you.",
    status: "available",
    headline: "Python scripts that do the repetitive work for you",
    summary:
      "Data pipelines, reports, file processing and scheduled jobs, written in Python and handed over with the code.",
    intro: [
      "Python is the practical tool for most automation: it reads files, talks to other software, cleans data and runs on a schedule. A short script can replace hours of manual work every week.",
      "We write Python automation that is readable, logged and safe to run. When something fails it says what and where, and the script is documented so your team can keep it going.",
    ],
    covers: [
      {
        title: "Data pipelines",
        body: "Data collected, cleaned and moved from one place to another on a schedule.",
      },
      {
        title: "Reporting",
        body: "Reports built from your data automatically, in the format your team or client expects.",
      },
      {
        title: "File and document processing",
        body: "Batches of files renamed, converted, sorted, merged or read for the data inside them.",
      },
      {
        title: "Web data collection",
        body: "Public web data gathered in a structured form, where doing so is permitted.",
      },
      {
        title: "Scheduled jobs",
        body: "Scripts that run on time without anyone watching, and report when something goes wrong.",
      },
    ],
    suitedTo: [
      "Someone repeats the same file or data task every week",
      "Reports are built by hand from several sources",
      "A script exists but only its author can run it",
      "You want automation without adopting a new platform",
    ],
    process: [
      {
        title: "Understand the task",
        detail:
          "We learn the inputs, the outputs and the exceptions, and ask for sample files.",
      },
      {
        title: "Write the script",
        detail:
          "We write it in readable pieces, with logging, and test it on your own data.",
      },
      {
        title: "Schedule and monitor",
        detail:
          "We set up where it runs, when it runs, and how you are told if it fails.",
      },
      {
        title: "Hand over",
        detail:
          "Code, documentation and access go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["Python", "SQL", "APIs", "Excel"],
    faqs: [
      {
        q: "What can Python automation do for a business?",
        a: "Python automation can collect and clean data, build reports, process files and run scheduled jobs without manual effort. CoreFinity Tech writes these scripts, documents them and hands over the code.",
      },
      {
        q: "Can CoreFinity Tech automate a task we currently do in Excel?",
        a: "Yes. CoreFinity Tech automates Excel work, such as cleaning data, merging files and producing reports, with Python or with a dedicated tool when that suits better.",
      },
      {
        q: "Who runs and maintains the Python scripts afterwards?",
        a: "The client does, with the documentation and support CoreFinity Tech provides. Scripts are written in plain, readable Python so that any developer can maintain them.",
      },
    ],
    related: ["process-automation", "excel-reporting-automation", "systems-integration"],
  },

  {
    slug: "excel-reporting-automation",
    group: "general",
    navLabel: "Excel and reporting",
    name: "Excel and Reporting Automation",
    title: "Excel and Reporting Automation",
    description:
      "Excel and reporting automation: reports built automatically, data cleaned and merged, and spreadsheets linked to the systems your team already uses.",
    status: "available",
    headline: "Reports and spreadsheets that build themselves",
    summary:
      "Recurring Excel work and reporting turned into a run that finishes before anyone sits down.",
    intro: [
      "Excel is where much of the real work happens, and where much of it is repeated by hand: the same clean up, the same merge, the same report on the first of the month.",
      "We automate that work. The spreadsheet or report is produced from the source data, in the layout you already use, and linked to the systems on either side of it.",
    ],
    covers: [
      {
        title: "Recurring reports",
        body: "Weekly and monthly reports produced automatically, in your layout.",
      },
      {
        title: "Cleaning and merging data",
        body: "Messy exports tidied, matched and combined by rule, with a record of what was changed.",
      },
      {
        title: "Links to other systems",
        body: "Data moved between Excel and databases, other software and Revit, without retyping.",
      },
      {
        title: "Delivery",
        body: "Finished reports saved to the right place or sent to the right people on schedule.",
      },
    ],
    suitedTo: [
      "Someone spends days each month on the same report",
      "Data is copied between spreadsheets and other systems by hand",
      "Exports arrive messy and are cleaned manually every time",
      "A workbook only one person understands runs part of the business",
    ],
    process: [
      {
        title: "Collect the files",
        detail:
          "We take your current workbooks and exports and learn how they are put together.",
      },
      {
        title: "Automate the steps",
        detail:
          "We rebuild the manual steps as a run that produces the same output.",
      },
      {
        title: "Compare the output",
        detail:
          "We check the automated result against your manual one until they match.",
      },
      {
        title: "Hand over",
        detail:
          "Code and documentation go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["Excel", "Python", "SQL"],
    faqs: [
      {
        q: "Can CoreFinity Tech automate recurring Excel reports?",
        a: "Yes. CoreFinity Tech builds automation that produces recurring Excel reports from the source data, in the layout the client already uses.",
      },
      {
        q: "Can Excel data be linked to Revit or a database?",
        a: "Yes. CoreFinity Tech builds links between Excel, databases and Revit so that data moves between them without retyping.",
      },
      {
        q: "Will the automated report match our manual one?",
        a: "CoreFinity Tech compares the automated output with the manual report before handover and fixes any difference. The client signs off on the result.",
      },
    ],
    related: ["python-automation", "model-checking", "process-automation"],
  },

  {
    slug: "systems-integration",
    group: "general",
    navLabel: "Systems integration",
    name: "Systems Integration and API Automation",
    title: "Systems Integration and APIs",
    description:
      "Systems integration and API automation: payment gateways, CRMs, messaging, calendars and databases connected so data flows without retyping.",
    status: "available",
    headline: "Connect your systems so data moves without retyping",
    summary:
      "Two way integrations across the tools a business already runs, built on their APIs.",
    intro: [
      "Most teams run several systems that do not talk to each other, so people become the connection. They copy, paste and retype, and the systems drift out of step.",
      "We connect them. We build integrations on each system's API, map the data between them, and make the connection reliable: retries, logging and an alert when something stops.",
    ],
    covers: [
      {
        title: "API integrations",
        body: "Software connected through its API, with the data mapped between the two sides.",
      },
      {
        title: "Two way sync",
        body: "Changes in one system appear in the other, without one overwriting the other by mistake.",
      },
      {
        title: "Payments, CRMs, messaging and calendars",
        body: "The common business systems connected to each other and to your own tools.",
      },
      {
        title: "Databases",
        body: "Data kept in step between a database and the software that uses it.",
      },
      {
        title: "Triggers and webhooks",
        body: "An event in one system starts the right action in another, straight away.",
      },
    ],
    suitedTo: [
      "People retype the same data in more than one system",
      "Two systems disagree and no one knows which is right",
      "A tool has an API that no one has had time to use",
      "You want a connection that tells you when it breaks",
    ],
    process: [
      {
        title: "List the systems",
        detail:
          "We list what must connect, what data moves, and which system is the source of truth for each field.",
      },
      {
        title: "Check the interfaces",
        detail:
          "We confirm what each system's API allows before quoting, so the scope is real.",
      },
      {
        title: "Build and test",
        detail:
          "We build the connection and test it with real data, including the failures.",
      },
      {
        title: "Hand over",
        detail:
          "Code, documentation and accounts go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["APIs", "Python", "Webhooks", "Databases"],
    faqs: [
      {
        q: "What is systems integration?",
        a: "Systems integration is connecting separate software systems so that data moves between them automatically. It usually relies on each system's API, and replaces manual copying and retyping.",
      },
      {
        q: "Can CoreFinity Tech connect software that has no API?",
        a: "Often, yes. A system without an API can usually be connected through file exports, direct database access or automation of its interface, and CoreFinity Tech confirms which route is reliable before quoting.",
      },
      {
        q: "What happens when an integration fails?",
        a: "CoreFinity Tech builds integrations with retries and logging, and with an alert when something stops. The client is told what failed and where.",
      },
    ],
    related: ["process-automation", "python-automation", "ai-automation"],
  },

  {
    slug: "ai-automation",
    group: "general",
    navLabel: "AI automation",
    name: "AI Automation",
    title: "AI Automation Services",
    description:
      "AI automation: document processing, assistants and language model integration wired into the systems a business already runs, with a person in the loop.",
    status: "available",
    headline: "AI automation, wired into the systems you already run",
    summary:
      "Document processing and assistants that work inside your workflow, with people checking what matters.",
    intro: [
      "Language models are useful for work that is full of text: reading documents, sorting requests, drafting replies, pulling facts out of files. On their own they are a chat window. Wired into your systems they can do part of a job.",
      "We build that wiring. We are straight about the limits: a model can be wrong, so we design for review where it matters, and the client decides how far to trust the result.",
    ],
    covers: [
      {
        title: "Document processing",
        body: "Information read out of documents and passed on as structured data.",
      },
      {
        title: "Assistants",
        body: "Assistants that answer from your own documents and data, inside the tools your team uses.",
      },
      {
        title: "Classification and routing",
        body: "Requests sorted and sent to the right place, with the uncertain ones flagged for a person.",
      },
      {
        title: "Language model integration",
        body: "A model connected to your systems through its API, with the prompts and checks around it.",
      },
    ],
    suitedTo: [
      "People read and sort large numbers of documents or messages",
      "You want an assistant that answers from your own material",
      "You have tried a chatbot and it did not connect to anything",
      "You need AI in a workflow without handing control to it",
    ],
    process: [
      {
        title: "Pick the task",
        detail:
          "We choose a task that is repetitive and checkable, and define what a good result looks like.",
      },
      {
        title: "Build and test",
        detail:
          "We build it and test it on your own examples, including the awkward ones.",
      },
      {
        title: "Add review",
        detail:
          "We design where a person checks the output, and how mistakes are caught.",
      },
      {
        title: "Hand over",
        detail:
          "Code, prompts and documentation go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["Python", "APIs", "Language models", "Databases"],
    faqs: [
      {
        q: "What is AI automation?",
        a: "AI automation uses language models to do parts of work that involve text, such as reading documents, sorting requests and answering questions. It works best connected to a company's own systems and data.",
      },
      {
        q: "Can an AI assistant answer from our own documents?",
        a: "Yes. CoreFinity Tech builds assistants that answer from a client's own documents and data. Answers can still be wrong, so the design includes review where it matters.",
      },
      {
        q: "Is AI automation reliable enough to trust?",
        a: "A language model can produce wrong output, so CoreFinity Tech designs a check for anything important. The client decides how much review each task needs.",
      },
    ],
    related: ["systems-integration", "process-automation", "python-automation"],
  },

  {
    slug: "custom-automation",
    group: "general",
    navLabel: "Custom automation",
    name: "Custom Automation",
    title: "Custom Automation Development",
    description:
      "Custom automation built around your workflow, not a fixed product. Scoped in writing, built in C#, Python, Dynamo or pyRevit, and owned by you.",
    status: "available",
    headline: "We build automation around your workflow, not a fixed product",
    summary:
      "If the task is not on our list, describe it. Most useful automation starts as one awkward step.",
    intro: [
      "Every team has its own way of working, and a fixed product rarely matches it. Our list of services is where we are strongest, not the edge of what we will build.",
      "Describe the task, and we tell you whether it can be automated, how, and what it would involve. If it cannot, we say so.",
    ],
    covers: [
      {
        title: "One awkward step",
        body: "A single task that wastes time every week, such as renaming, renumbering or retyping data.",
      },
      {
        title: "A whole workflow",
        body: "A chain of steps across several people, automated from the first step to the last.",
      },
      {
        title: "A tool for one project",
        body: "A script or tool made for a single job, with no obligation to turn it into a product.",
      },
      {
        title: "A tool for the whole team",
        body: "Something built once to your standards and rolled out to everyone.",
      },
    ],
    suitedTo: [
      "You have a task in mind and cannot find a tool for it",
      "Your workflow does not fit a commercial product",
      "You want to know whether something can be automated before you commit",
      "You have an idea and need it written up as a scope",
    ],
    process: [
      {
        title: "Describe the task",
        detail:
          "A few paragraphs, or a screen recording of you doing it by hand.",
      },
      {
        title: "We scope it in writing",
        detail:
          "You receive what we would build, what it would not do, and whether it suits a fixed scope project or a retainer.",
      },
      {
        title: "Build and test",
        detail:
          "We build it and test it on your own data, in stages you can see.",
      },
      {
        title: "Hand over",
        detail:
          "Source code and documentation go to you, with support after delivery.",
      },
    ],
    handover,
    stack: ["C#", "Python", "Revit API", "Dynamo", "pyRevit"],
    faqs: [
      {
        q: "Does CoreFinity Tech build automation that is not on its services list?",
        a: "Yes. CoreFinity Tech builds custom automation around the client's workflow instead of a fixed product, and says plainly if a task cannot be automated.",
      },
      {
        q: "Is custom automation a fixed price or a retainer?",
        a: "Either. CoreFinity Tech works on fixed scope projects or a monthly retainer, and recommends one after reading the request.",
      },
      {
        q: "How does a client describe a custom automation request?",
        a: "A few paragraphs on the task, or a screen recording of the task done by hand, is enough. CoreFinity Tech replies with a written scope.",
      },
    ],
    related: ["process-automation", "revit-automation", "python-automation"],
  },
];
