/**
 * Shared by the FAQ section and the FAQPage structured data, so what Google
 * and an LLM read is always exactly what a visitor reads.
 *
 * Answer engines lift these verbatim, so every answer must stand alone: name
 * the subject, answer in the first sentence, three sentences at most.
 */
export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What does CoreFinity Tech do?",
    a: "CoreFinity Tech is a software development company in Islamabad, Pakistan. It builds websites and web apps, mobile apps, backends and APIs, Revit and software automation, and software for connected devices, for clients worldwide.",
  },
  {
    q: "Is CoreFinity Tech a software development company?",
    a: "Yes. CoreFinity Tech is a team of software engineers based in Islamabad, Pakistan, that plans, designs, builds and supports custom software from start to finish.",
  },
  {
    q: "What kinds of software does CoreFinity Tech build?",
    a: "CoreFinity Tech builds marketing websites, web applications, customer portals, admin dashboards, iOS and Android apps, APIs and databases, business automation, Revit tools, and companion apps and firmware for IoT devices.",
  },
  {
    q: "Is CoreFinity Tech an automation company in Islamabad?",
    a: "Yes. CoreFinity Tech is a team of automation experts in Islamabad, Pakistan, whose main specialty is Revit and BIM automation: add-ins, Dynamo and pyRevit tools, CAD to BIM and documentation automation. It also automates business processes, Python and data work, Excel, integrations and AI workflows.",
  },
  {
    q: "Does CoreFinity Tech work with hardware and IoT devices?",
    a: "Yes. CoreFinity Tech builds companion apps, device to cloud pipelines, admin panels and firmware for connected devices over BLE, MQTT and LoRa, and built the FuelSec fuel monitoring system.",
  },
  {
    q: "How much does it cost to build a website or app with CoreFinity Tech?",
    a: "CoreFinity Tech prices each project from a written scope, so the cost depends on what is being built. Every project gets a fixed price before work starts, and the brief costs nothing.",
  },
  {
    q: "How does a client start a project with CoreFinity Tech?",
    a: "The client describes the project in a few paragraphs using the contact form, or attaches a brief. CoreFinity Tech replies with a written scope, a timeline and a fixed price.",
  },
  {
    q: "Who owns the code that CoreFinity Tech writes?",
    a: "The client owns everything CoreFinity Tech writes: the source code, the designs, the cloud accounts and the documentation.",
  },
  {
    q: "What does CoreFinity Tech hand over at the end of a project?",
    a: "CoreFinity Tech hands over the code repository, design files, deployment access, documentation, and support after launch.",
  },
  {
    q: "Does CoreFinity Tech work on fixed scope projects or a retainer?",
    a: "Both. CoreFinity Tech works on fixed scope projects or a monthly retainer, and recommends one after reading the brief.",
  },
  {
    q: "Is a client's project information kept confidential?",
    a: "Yes. CoreFinity Tech treats client work as confidential by default, and signs an NDA on request.",
  },
  {
    q: "Where is CoreFinity Tech based, and how quickly does the team reply?",
    a: "CoreFinity Tech is based in Islamabad, Pakistan, and works remotely with clients worldwide. Messages get a reply within one business day.",
  },
];
