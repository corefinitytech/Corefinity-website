import type { Faq } from "./faqs";

/**
 * Custom work CoreFinity Tech does for BIM teams, scoped and priced apart
 * from the subscribed products.
 * Used by the services page, structured data, the sitemap and llms.txt.
 */
export type Service = {
  slug: string;
  name: string;
  summary: string;
  body: string;
  examples: string[];
};

export const services: Service[] = [
  {
    slug: "custom-csharp-add-ins",
    name: "Custom C# add-ins",
    summary: "Revit add-ins written in C# on the Revit API, built around how your office works.",
    body: "When a task is repeated across every project, an add-in puts it behind a ribbon button. We write it in C# on the Revit API and test it on your own template. Whether the source code transfers to you is agreed in the contract for that work.",
    examples: [
      "Batch place, rename or renumber elements",
      "Parameter and schedule tools",
      "Export and import with your office standards",
    ],
  },
  {
    slug: "dynamo-and-pyrevit",
    name: "Dynamo and pyRevit tools",
    summary: "Scripts and tools in Dynamo and pyRevit for the tasks that do not need a full add-in.",
    body: "Dynamo graphs and pyRevit scripts are quicker to build and easy for your own team to read and change. We write them cleanly, document them and teach your team to maintain them.",
    examples: [
      "Dynamo graphs for geometry and data",
      "pyRevit buttons for daily tasks",
      "Scripts your own BIM team can edit",
    ],
  },
  {
    slug: "documentation-automation",
    name: "Documentation automation",
    summary: "Sheets, views, tags, dimensions and schedules created and updated for you.",
    body: "Documentation is where hours disappear. We automate sheet creation, view placement, tagging, dimensioning and schedules, so a drawing set is produced to your standard without being drawn by hand.",
    examples: [
      "Sheet and view set creation",
      "Automatic tags and dimensions",
      "Schedules and issue registers",
    ],
  },
  {
    slug: "model-checking",
    name: "Model checking",
    summary: "Automated checks that find problems in a Revit model before the drawings go out.",
    body: "We write checks for your own rules: naming, parameters, missing data, wrong levels, unplaced rooms. The result is a clear report that lists each issue and where it is.",
    examples: [
      "Naming and parameter rules",
      "Missing or duplicate data",
      "A report that lists each issue with its location",
    ],
  },
  {
    slug: "lod-300-bim-modelling",
    name: "LOD 300 BIM modelling",
    summary: "Native Revit modelling at LOD 300, built to your families and checked by an engineer.",
    body: "When you need the model rather than the tool, our team models it. We build in your template and families, run our checks over the result, and an engineer approves it before delivery.",
    examples: [
      "Architectural and structural models",
      "Models built in your template and families",
      "Checked and approved before delivery",
    ],
  },
];

export const servicesFaqs: Faq[] = [
  {
    q: "What custom Revit work does CoreFinity Tech do?",
    a: "CoreFinity Tech writes custom C# add-ins, Dynamo and pyRevit tools, documentation automation and model checks, and models in Revit at LOD 300.",
  },
  {
    q: "Can CoreFinity Tech build a Revit add-in for our own workflow?",
    a: "Yes. CoreFinity Tech writes C# add-ins on the Revit API for a specific office workflow and tests them on your template. Any transfer of source code is agreed in a separate contract for that commissioned work.",
  },
];
