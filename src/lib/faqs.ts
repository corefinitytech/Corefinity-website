/**
 * Shared by the FAQ section and the FAQPage structured data, so what Google
 * and an LLM read is always exactly what a visitor reads.
 *
 * Answer engines lift these verbatim, so every answer must stand alone: name
 * the subject, answer in the first sentence, three sentences at most.
 *
 * Tender documentation, MEP and HVAC workflows and clash detection are in
 * development. No answer here may call them available.
 */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What does CoreFinity Tech do?",
    a: "CoreFinity Tech is a team of automation experts. It automates business processes, Python and data work, Excel and reporting, integrations, AI workflows and specialist software such as Revit, for teams that want repetitive work done by software.",
  },
  {
    q: "Who are automation experts, and how does CoreFinity Tech fit that description?",
    a: "Automation experts build software that does repetitive work for a team, and CoreFinity Tech does this for business processes, data, spreadsheets, integrations, AI workflows and specialist programs. It scopes each project in writing and hands over the source code.",
  },
  {
    q: "Which software can CoreFinity Tech automate?",
    a: "CoreFinity Tech can automate most software that has an API, scripting support or exportable files, including Excel, web services, databases and Revit. Where a task cannot be automated, it says so before any work starts.",
  },
  {
    q: "Does CoreFinity Tech specialise in Revit automation?",
    a: "Yes. Revit and BIM automation is one of CoreFinity Tech's specialties: add-ins in C# on the Revit API, Dynamo and pyRevit tools, CAD to BIM, documentation automation and model checking.",
  },
  {
    q: "Which tasks other than Revit can CoreFinity Tech automate?",
    a: "CoreFinity Tech automates business processes, Python scripts and data pipelines, Excel and reporting, integrations between systems, and AI assisted document work. It also builds custom automation around a client's own workflow.",
  },
  {
    q: "Does CoreFinity Tech convert AutoCAD drawings to Revit models?",
    a: "Yes. CoreFinity Tech builds Revit models from 2D AutoCAD plans, built exactly as drawn. Where the drawings are unclear, it raises a query instead of making an assumption.",
  },
  {
    q: "Which Revit documentation tasks can CoreFinity Tech automate?",
    a: "CoreFinity Tech automates views, sheets, tags, dimensions, schedules and PDF sets. Each tool is built to the client's own standards.",
  },
  {
    q: "Are tender documentation, MEP and HVAC workflows and clash detection available from CoreFinity Tech?",
    a: "No. Tender documentation, MEP and HVAC workflows and clash detection are all in development and are not available yet. CoreFinity Tech will say where each one stands when asked.",
  },
  {
    q: "Can CoreFinity Tech build something that is not on its services list?",
    a: "Yes. CoreFinity Tech builds custom requests around the client's workflow, not a fixed product, and says plainly if a task cannot be automated.",
  },
  {
    q: "How does a client start an automation project with CoreFinity Tech?",
    a: "The client describes the task in a few paragraphs, or with a screen recording of it done by hand, using the contact form. CoreFinity Tech replies with a written scope.",
  },
  {
    q: "Who owns the code that CoreFinity Tech writes?",
    a: "The client owns everything CoreFinity Tech writes: the source code, the tools and the documentation.",
  },
  {
    q: "What does CoreFinity Tech hand over at the end of a project?",
    a: "CoreFinity Tech hands over the source code, an installer where one applies, a user guide, and support after delivery.",
  },
  {
    q: "Does CoreFinity Tech work on fixed scope projects or a retainer?",
    a: "Both. CoreFinity Tech works on fixed scope projects or a monthly retainer, and recommends one after reading the request.",
  },
  {
    q: "Is a client's project data kept confidential?",
    a: "Yes. CoreFinity Tech treats client work as confidential by default, and signs an NDA on request.",
  },
  {
    q: "Where is CoreFinity Tech based, and how quickly does the team reply?",
    a: "CoreFinity Tech is based in Islamabad, Pakistan, and works remotely with teams worldwide. Messages get a reply within one business day.",
  },
];
