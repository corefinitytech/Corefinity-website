/**
 * Service page content.
 *
 * Every claim here describes how CoreFinity Tech works, not what it has delivered.
 * No client names, no project counts, no outcome figures, because none of that
 * is published yet and inventing it would poison the structured data these
 * pages emit. Add proof to a page the day there is real proof to add.
 */

export type ServiceFaq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  /** Short label for navigation and related links. */
  navLabel: string;
  /** Full name, used as the H1 tail and in structured data. */
  name: string;
  /** Metadata title. Written for search intent, not for the brand. */
  title: string;
  description: string;
  headline: { lead: string; accent: string };
  /** Sits beside the H1. */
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

export const services: ServicePage[] = [
  {
    slug: "web-development",
    navLabel: "Web development",
    name: "Web Development",
    title: "Custom Web Development Services",
    description:
      "Custom web development: web applications, SaaS dashboards, customer portals and internal tools built on Next.js and TypeScript, quoted at a fixed price.",
    headline: { lead: "Web platforms built", accent: "around your business." },
    summary:
      "Frontend, backend and everything between, built from scratch rather than assembled from plugins.",
    intro: [
      "Most businesses reach a point where the tools stop fitting. The spreadsheet that ran operations becomes the thing everyone complains about. The website builder cannot do the one thing the business actually needs. Four separate subscriptions hold four pieces of the same process, and somebody retypes data between them every morning.",
      "That is the point where custom software pays for itself. We build web applications that match how a business already works, rather than asking the business to reshape itself around a product someone else designed.",
    ],
    covers: [
      {
        title: "Web applications",
        body: "Multi user systems with authentication, permissions and real workflows behind them. Built to handle the awkward cases your business actually has, not just the happy path.",
      },
      {
        title: "SaaS dashboards",
        body: "Multitenant architecture, role based access, billing and admin tooling. The parts that are tedious to build and expensive to get wrong.",
      },
      {
        title: "Customer portals",
        body: "Places for your clients to log in, see their own data, submit what you need from them and stop emailing your team for status updates.",
      },
      {
        title: "Internal operations tools",
        body: "The systems that replace the spreadsheet, the shared inbox and the three subscriptions nobody can quite cancel.",
      },
      {
        title: "Marketing sites that perform",
        body: "Fast, accessible, properly structured for search. This site scores 100 across every Lighthouse category, which is the standard we build to.",
      },
      {
        title: "Ecommerce and booking",
        body: "Online stores, booking systems and payment flows built around how you actually sell, with Stripe and the admin tools behind them.",
      },
    ],
    suitedTo: [
      "Your team spends hours a week moving data between tools by hand",
      "An off the shelf product does almost what you need, but not the part that matters",
      "You are paying for several subscriptions that each solve a slice of one problem",
      "You need something your competitors cannot simply buy",
      "A previous build was left half finished and you need someone to take it on",
    ],
    process: [
      {
        title: "Understand the work",
        detail:
          "We learn how the process runs today, including the exceptions people handle manually. Those exceptions are usually where the value is.",
      },
      {
        title: "Design before code",
        detail:
          "Screens are agreed in Figma first. Changing a design takes minutes; changing a built feature takes days.",
      },
      {
        title: "Build in visible stages",
        detail:
          "Work goes to a live staging URL as it is built, so you see progress continuously rather than at a reveal.",
      },
      {
        title: "Launch and hand over",
        detail:
          "Deployment, domains, monitoring, and a walkthrough with whoever will run it.",
      },
    ],
    handover: [
      "The GitHub repository, with its full commit history",
      "Figma source files for every screen",
      "Environment configuration and deployment access",
      "The database, and documentation for its schema",
      "A walkthrough recording for whoever maintains it next",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Vercel",
    ],
    faqs: [
      {
        q: "How long does custom web application development take?",
        a: "CoreFinity Tech typically delivers a focused MVP or marketing site for staging review in 10 to 14 business days. A full web application with authentication, a real data model and an admin side takes 3 to 4 weeks, and larger builds ship in stages.",
      },
      {
        q: "Can CoreFinity Tech take over a web project another developer started?",
        a: "Yes, in most cases. CoreFinity Tech reviews the existing codebase first and states in writing whether continuing or rebuilding is better value, because a rebuild is sometimes cheaper than untangling poor code.",
      },
      {
        q: "Can CoreFinity Tech build to our existing designs or brand system?",
        a: "Yes. CoreFinity Tech builds to an existing design team's files or brand system, and designs and agrees the screens first when a client has none.",
      },
      {
        q: "What support does CoreFinity Tech provide after a website launches?",
        a: "CoreFinity Tech fixes defects in its own work at no charge for the support period stated in the proposal. After that, the client can keep working with CoreFinity Tech or take the code to any team, with no retainer required.",
      },
    ],
    related: ["backend-api-development", "mobile-app-development", "automation"],
  },

  {
    slug: "mobile-app-development",
    navLabel: "Mobile apps",
    name: "Mobile App Development",
    title: "Mobile App Development for iOS and Android",
    description:
      "Cross platform mobile app development for iOS and Android, with the APIs, admin tooling and store submission handled. Fixed scope, full code ownership.",
    headline: { lead: "Apps for iOS and Android,", accent: "one codebase." },
    summary:
      "Cross platform apps, plus the backend and admin tooling that has to exist behind them.",
    intro: [
      "An app is rarely just an app. Behind the screens people tap there is an API, a database, an admin panel somebody uses to manage content, push notifications, and an account system. Quotes that cover only the screens tend to grow later.",
      "We build the whole thing, and we build it cross platform, so iOS and Android come from one codebase rather than two teams solving the same problem twice.",
    ],
    covers: [
      {
        title: "Cross platform builds",
        body: "One codebase producing both iOS and Android apps. Roughly half the build cost of writing each natively, and one place to fix a bug.",
      },
      {
        title: "The backend behind it",
        body: "APIs, database, authentication and file storage, designed alongside the app rather than bolted on once the screens are done.",
      },
      {
        title: "Admin tooling",
        body: "A web dashboard for your team to manage content, users and orders, so changing something in the app does not require a developer.",
      },
      {
        title: "Push notifications",
        body: "Set up properly, with the permission flows and scheduling that make people keep them switched on.",
      },
      {
        title: "Payments and subscriptions",
        body: "In app purchases where the stores require them, Stripe where they do not, and the receipt handling both need.",
      },
      {
        title: "Store submission",
        body: "App Store and Play Store listings, review guidelines, privacy declarations and the resubmissions that usually follow a first rejection.",
      },
    ],
    suitedTo: [
      "Your customers ask for an app and the mobile website is not enough",
      "You need features a browser cannot reach, such as offline use or push notifications",
      "You have a working web product and want a mobile companion to it",
      "You were quoted separately for iOS and Android and want to understand why",
    ],
    process: [
      {
        title: "Decide what version one is",
        detail:
          "App stores punish abandoned apps. We agree the smallest version worth shipping, then plan what follows it.",
      },
      {
        title: "Design the screens",
        detail:
          "Mobile design is its own discipline. Screens are agreed in Figma, including the states people hit when something goes wrong.",
      },
      {
        title: "Build app and backend together",
        detail:
          "Both progress side by side, with builds you can install on a real device as they are made.",
      },
      {
        title: "Submit and support",
        detail:
          "We handle submission to both stores and the first round of review feedback, which almost always comes.",
      },
    ],
    handover: [
      "The app repository and the backend repository",
      "Figma source files",
      "Signing keys and store listing access, transferred to your accounts",
      "The database and its documentation",
      "Build and release instructions any competent developer can follow",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Firebase",
      "Stripe",
    ],
    faqs: [
      {
        q: "Should a mobile app be cross platform or native?",
        a: "Cross platform development suits most apps, because one codebase serves both iOS and Android at roughly half the cost of two native apps. Native development is worth the extra cost only when an app depends heavily on device hardware, advanced graphics or platform specific features.",
      },
      {
        q: "Do Apple and Google charge app store fees separately?",
        a: "Yes. Apple charges an annual developer fee and Google charges a one time registration fee, both separate from CoreFinity Tech's price and paid on the client's own accounts so the app is registered to the client's business.",
      },
      {
        q: "How long does App Store and Google Play approval take?",
        a: "App store review usually takes a few days per store, and a first submission is often rejected over a minor guideline issue. CoreFinity Tech builds that resubmission round trip into the project timeline.",
      },
      {
        q: "Can a mobile app work offline?",
        a: "Yes, many mobile apps can work offline, but offline support changes how the data layer is designed. It should be raised in the project brief rather than added after the build has started.",
      },
    ],
    related: ["web-development", "backend-api-development", "iot-hardware-development"],
  },

  {
    slug: "backend-api-development",
    navLabel: "Backend and APIs",
    name: "Backend and API Development",
    title: "Backend and API Development Services",
    description:
      "Backend and API development: databases, REST APIs, authentication, background jobs and cloud deployment, built to scale and handed over with the code.",
    headline: { lead: "The backend your product", accent: "runs on." },
    summary:
      "APIs, databases, authentication and cloud infrastructure, designed for the load you expect and the growth you hope for.",
    intro: [
      "Every website and app depends on the part nobody sees: the API that answers each request, the database that holds the truth, and the jobs that run at night. When that layer is rushed, the product feels slow, breaks under load and becomes expensive to change.",
      "We design the backend first, size it for your real traffic, and build it so another team could pick it up tomorrow. You get a system that is documented, monitored and yours.",
    ],
    covers: [
      {
        title: "REST and GraphQL APIs",
        body: "Clear, versioned APIs for your web app, mobile app and partners, with documentation your developers can use without asking us.",
      },
      {
        title: "Database design",
        body: "PostgreSQL schemas designed around your data, with migrations, indexes and backups set up from the first day.",
      },
      {
        title: "Authentication and roles",
        body: "Sign in, teams, permissions and audit trails, built properly instead of patched in later.",
      },
      {
        title: "Background jobs and queues",
        body: "Emails, reports, imports and scheduled tasks that run reliably without anyone watching them.",
      },
      {
        title: "Integrations",
        body: "Payments, CRMs, ERPs and third party APIs connected so data moves between systems without retyping.",
      },
      {
        title: "Cloud deployment and DevOps",
        body: "AWS, Vercel or your own servers, with pipelines, monitoring and alerts, and every account in your name.",
      },
    ],
    suitedTo: [
      "You have a frontend or app and need a backend behind it",
      "Your current backend is slow, fragile or hard to change",
      "You expect a launch, a campaign or growth that the system must survive",
      "Several systems need to share data through one API",
    ],
    process: [
      {
        title: "Model the data",
        detail:
          "We agree the data, the users and the rules first, because every later decision depends on them.",
      },
      {
        title: "Size the system",
        detail:
          "We estimate real traffic and peaks, and choose infrastructure that handles them without paying for capacity you will not use.",
      },
      {
        title: "Build and test",
        detail:
          "Endpoints are built with automated tests and deployed to staging as they are finished, so your frontend team can work against them early.",
      },
      {
        title: "Deploy and monitor",
        detail:
          "Production deployment, monitoring, alerts and backups, then a handover to whoever runs it next.",
      },
    ],
    handover: [
      "The repository, with its full commit history",
      "API documentation and the database schema",
      "Cloud accounts, keys and pipelines in your name",
      "Monitoring dashboards and alert settings",
      "A runbook for deployments and common problems",
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Prisma",
      "Firebase",
      "AWS",
    ],
    faqs: [
      {
        q: "What does backend development include?",
        a: "Backend development covers the server side of a product: the API, the database, authentication, background jobs and the cloud infrastructure that runs them. CoreFinity Tech builds all of these and hands over the code and the accounts.",
      },
      {
        q: "Which backend languages and frameworks does CoreFinity Tech use?",
        a: "CoreFinity Tech mostly builds backends in Node.js with TypeScript, or in Python with FastAPI, on PostgreSQL or Firebase. The choice depends on the product and on the team that will maintain it.",
      },
      {
        q: "Can CoreFinity Tech build an API for an existing website or app?",
        a: "Yes. CoreFinity Tech can build a new API behind an existing frontend, or replace a fragile backend step by step without taking the product offline.",
      },
      {
        q: "How does CoreFinity Tech make sure a backend can handle growth?",
        a: "CoreFinity Tech sizes each system from expected traffic and peak load before building it, then load tests it. The aim is headroom for a good launch without paying every month for capacity nobody uses.",
      },
    ],
    related: ["web-development", "mobile-app-development", "iot-hardware-development"],
  },

  {
    slug: "automation",
    navLabel: "Automation",
    name: "Revit, BIM and Software Automation",
    title: "Automation Experts in Islamabad, Pakistan",
    description:
      "Automation experts in Islamabad: Revit add-ins, Dynamo and pyRevit, CAD to BIM, plus Python, Excel, workflow, AI and integration automation, worldwide.",
    headline: { lead: "Automation experts for Revit, BIM", accent: "and any software." },
    summary:
      "Revit and BIM automation is our main specialty. We also automate business processes, Python and data work, Excel, integrations and AI workflows.",
    intro: [
      "CoreFinity Tech is a team of automation experts based in Islamabad, Pakistan, working with clients worldwide. Most of our automation work is in Revit and BIM: add-ins in C# on the Revit API, Dynamo and pyRevit tools, CAD to BIM conversion, documentation automation and model checking.",
      "We are not limited to Revit. If your team repeats a task in any software, such as copying data between systems, rebuilding the same report or processing the same files, we can usually automate it. We study the task, build the tool, test it on your own data and hand over the source code.",
    ],
    covers: [
      {
        title: "Revit add-ins in C#",
        body: "Custom ribbon tools built on the Revit API for tasks your whole office runs, with a proper interface and an installer.",
      },
      {
        title: "Dynamo and pyRevit tools",
        body: "Scripts your BIM team can read and change, for tasks that belong to one project or are still evolving.",
      },
      {
        title: "CAD to BIM conversion",
        body: "2D AutoCAD plans turned into Revit models built exactly as drawn, with a query list instead of guesses.",
      },
      {
        title: "Revit documentation automation",
        body: "Views, sheets, tags, dimensions, schedules and PDF sets produced by tools built to your standards.",
      },
      {
        title: "Model checking and BIM data",
        body: "QA rules, parameter fixes, Excel and database links, and reports that say what failed and where.",
      },
      {
        title: "Business process automation",
        body: "Approvals, data entry, notifications and document generation, automated around how your business works.",
      },
      {
        title: "Python and data automation",
        body: "Scripts and pipelines that collect, clean, move and report on data, on a schedule or on demand.",
      },
      {
        title: "Excel and reporting automation",
        body: "Spreadsheets that refresh from your systems and reports that build themselves every week or month.",
      },
      {
        title: "Integrations and AI automation",
        body: "Software connected through APIs, and AI that reads documents and sorts requests, with a person reviewing the result.",
      },
    ],
    suitedTo: [
      "Your BIM team spends its hours on setup instead of design",
      "You have approved AutoCAD drawings and need a Revit model",
      "Your team repeats the same task every week, in any software",
      "People copy data between systems or rebuild reports by hand",
      "You want a task automated and are not sure it can be",
    ],
    process: [
      {
        title: "Describe the task",
        detail:
          "A few paragraphs or a screen recording of the task done by hand. Tell us the software and version your team uses.",
      },
      {
        title: "Written scope",
        detail:
          "We write what we would build, what it would not do, and whether it suits a fixed scope project or a retainer.",
      },
      {
        title: "Build and test on your data",
        detail:
          "The core task comes first, tested on your own models, files and data, with anything unclear raised as a question.",
      },
      {
        title: "Hand over",
        detail:
          "Source code, an installer where one applies, a user guide, and support after delivery.",
      },
    ],
    handover: [
      "The source code for every add-in, script and tool",
      "An installer or setup steps where they apply",
      "A short user guide your team can follow",
      "Support after delivery",
    ],
    stack: [
      "C#",
      ".NET",
      "Revit API",
      "Dynamo",
      "pyRevit",
      "Python",
      "Excel and VBA",
      "REST APIs",
    ],
    faqs: [
      {
        q: "Who are the automation experts at CoreFinity Tech?",
        a: "CoreFinity Tech is a team of automation experts in Islamabad, Pakistan, specialising in Revit and BIM automation and also automating business processes, data, Excel, integrations and AI workflows for clients worldwide.",
      },
      {
        q: "Does CoreFinity Tech build Revit add-ins and Dynamo scripts?",
        a: "Yes. CoreFinity Tech builds Revit add-ins in C# on the Revit API, Dynamo and pyRevit tools, CAD to BIM conversion, documentation automation and model checking tools.",
      },
      {
        q: "Which software other than Revit can CoreFinity Tech automate?",
        a: "CoreFinity Tech automates most software that has an API, scripting support or exportable files, including Excel, databases, web services, CRMs and AutoCAD. Business processes, Python data work and AI document work are common requests.",
      },
      {
        q: "Can an automation expert in Islamabad work with teams abroad?",
        a: "Yes. CoreFinity Tech works remotely with BIM and business teams worldwide, with written scopes, regular demos and handover of all source code.",
      },
      {
        q: "Are tender documentation, MEP and HVAC workflows and clash detection available?",
        a: "No. Tender documentation, MEP and HVAC workflows and clash detection for Revit are in development and are not available yet.",
      },
      {
        q: "What happens if a task cannot be automated?",
        a: "CoreFinity Tech says so plainly before any work starts, and suggests which part of the task can be automated instead.",
      },
    ],
    related: ["backend-api-development", "web-development", "iot-hardware-development"],
  },

  {
    slug: "iot-hardware-development",
    navLabel: "IoT and hardware",
    name: "IoT and Hardware Development",
    title: "IoT and Connected Device Development",
    description:
      "IoT and hardware development: companion apps, device to cloud pipelines, admin panels and firmware for connected devices over BLE, MQTT and LoRa.",
    headline: { lead: "Software that turns a device", accent: "into a product." },
    summary:
      "Companion apps, cloud backends, admin panels and firmware for connected devices, from prototype to production.",
    intro: [
      "A device that works on the bench is not yet a product. It needs an app that pairs and reconnects reliably, a cloud that receives and stores its data, a dashboard to manage the fleet, and updates that keep it working in the field.",
      "We build that software around your hardware, over BLE, MQTT or LoRa, and we write the firmware too when your team does not have a firmware engineer.",
    ],
    covers: [
      {
        title: "Companion apps",
        body: "iOS and Android apps with pairing, automatic reconnect and offline sync, over BLE or LoRa.",
      },
      {
        title: "Device to cloud",
        body: "Secure device onboarding, ingestion, storage and alert rules on AWS IoT Core and MQTT.",
      },
      {
        title: "Admin panels",
        body: "A web dashboard with a fleet view, alerts, users and roles, and reports.",
      },
      {
        title: "Firmware",
        body: "Firmware for ESP32, STM32, Nordic nRF and RAKwireless boards, for teams without their own firmware engineers.",
      },
      {
        title: "Remote control and updates",
        body: "Commands, configuration and updates sent to devices in the field, with a record of what changed.",
      },
      {
        title: "DevOps",
        body: "Pipelines, monitoring and documentation, with repositories, cloud accounts and keys in your name.",
      },
    ],
    suitedTo: [
      "Your device works on the bench and needs an app and a cloud",
      "Bluetooth connections drop and readings go missing",
      "You cannot see what your devices in the field are doing",
      "You are heading from prototype to a production run",
    ],
    process: [
      {
        title: "Data contract",
        detail:
          "We agree what the device sends, how often, and what happens when it is offline, before any code is written.",
      },
      {
        title: "Device to cloud",
        detail:
          "Onboarding, ingestion and storage are built and tested with real devices or a simulator.",
      },
      {
        title: "App and admin panel",
        detail:
          "The companion app and the dashboard are built in parallel against the same API.",
      },
      {
        title: "Field test and handover",
        detail:
          "We test with devices in real conditions, then hand over the code, the cloud accounts and the documentation.",
      },
    ],
    handover: [
      "App, cloud and firmware repositories",
      "Cloud accounts and device certificates in your name",
      "The data contract and API documentation",
      "Release and update instructions",
    ],
    stack: [
      "ESP32",
      "Flutter",
      "Python",
      "FastAPI",
      "Firebase",
      "AWS IoT Core",
      "MQTT",
      "BLE",
    ],
    faqs: [
      {
        q: "Does CoreFinity Tech build software for IoT devices?",
        a: "Yes. CoreFinity Tech builds companion apps, device to cloud pipelines, admin panels and firmware for connected devices over BLE, MQTT and LoRa.",
      },
      {
        q: "Can CoreFinity Tech write firmware for our device?",
        a: "Yes. CoreFinity Tech writes firmware for ESP32, STM32, Nordic nRF and RAKwireless boards, mainly for teams without their own firmware engineers.",
      },
      {
        q: "Why do Bluetooth apps lose connection in the background?",
        a: "Phones close background work to save battery, which ends Bluetooth connections. A companion app has to use the background modes iOS and Android provide, and buffer data so nothing is lost when the link drops.",
      },
      {
        q: "Has CoreFinity Tech shipped a connected device product?",
        a: "Yes. CoreFinity Tech built the nozzle firmware, live fill session app, admin panel and fraud rules for FuelSec, an IoT fuel monitoring system.",
      },
    ],
    related: ["mobile-app-development", "backend-api-development", "automation"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function relatedTo(service: ServicePage) {
  return service.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is ServicePage => Boolean(s));
}
