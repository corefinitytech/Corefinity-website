import type { Faq } from "./faqs";

/**
 * The six CoreFinity Tech products. One source for the product pages, the
 * home page, the sitemap, structured data and llms.txt, so they cannot drift.
 *
 * Status is the honest state of each product today:
 *   available      : delivered to clients now
 *   pilot          : works on real drawings, run as a supervised pilot
 *   in-development : being built, not yet offered as a finished product
 * Change a status here and every surface follows. Never raise one to flatter
 * the page.
 */
export type ProductStatus = "available" | "pilot" | "in-development";

export const statusLabel: Record<ProductStatus, string> = {
  available: "Available",
  pilot: "Pilot",
  "in-development": "In development",
};

export const statusNote: Record<ProductStatus, string> = {
  available: "Delivered to clients today.",
  pilot: "Runs on real drawings as a supervised pilot with an engineer.",
  "in-development": "Being built. Not yet offered as a finished product.",
};

export type Product = {
  slug: string;
  name: string;
  /** Short label for the navigation. */
  navLabel: string;
  status: ProductStatus;
  /** Page title, 42 characters or fewer, the site name is appended. */
  title: string;
  /** Meta description, 70 to 160 characters. */
  description: string;
  /** One sentence for cards. */
  summary: string;
  /** The first paragraph under the H1. */
  lead: string;
  input: { title: string; items: string[] };
  output: { title: string; items: string[] };
  steps: { title: string; body: string }[];
  limits: string[];
  faqs: Faq[];
  related: string[];
};

export const productCta = "Run a pilot on one of your drawings";

export const products: Product[] = [
  {
    slug: "sketch-to-bim",
    name: "Sketch to BIM",
    navLabel: "Sketch to BIM",
    status: "pilot",
    title: "Sketch to BIM: sketches to Revit models",
    description:
      "Turn a hand sketch, photo or PDF plan into native Revit walls, doors, windows and rooms, checked and approved by an engineer.",
    summary:
      "A sketch, photo or PDF becomes native Revit walls, doors, windows and rooms, with a live editor and a Check score.",
    lead: "Sketch to BIM reads a hand sketch, a photo of a drawing or a PDF plan and builds native Revit walls, doors, windows and rooms from it. You correct anything the reading got wrong in a live editor, and a Check score tells you how much of the model is verified before an engineer approves it.",
    input: {
      title: "What goes in",
      items: ["Hand sketch", "Photo of a plan", "PDF plan"],
    },
    output: {
      title: "What comes out",
      items: ["Walls", "Doors and windows", "Rooms", "Check score"],
    },
    steps: [
      {
        title: "Read the drawing",
        body: "The sketch, photo or PDF is read for wall lines, openings and room labels, and scaled from a dimension you confirm.",
      },
      {
        title: "Correct it in the live editor",
        body: "You see the reading over your drawing and fix a wall, move a door or rename a room before anything is built.",
      },
      {
        title: "Build in Revit",
        body: "Walls, doors, windows and rooms are placed as native Revit elements, using your own families and wall types where you have them.",
      },
      {
        title: "Check and approve",
        body: "Every element is verified against the drawing and scored. The engineer reviews the result and approves it.",
      },
    ],
    limits: [
      "The result is only as clear as the drawing. Faint pencil lines or heavy shadows in a photo need correcting in the editor.",
      "It builds architectural elements. Structure, services and furniture are not part of it.",
      "Dimensions need one confirmed reference. A sketch with no scale cannot be built to size.",
      "Every model is approved by an engineer before it leaves our hands.",
    ],
    faqs: [
      {
        q: "What can Sketch to BIM read?",
        a: "Sketch to BIM reads hand sketches, photos of printed plans and PDF plans. The clearer the lines and the labels, the less correcting is needed in the live editor.",
      },
      {
        q: "What does the Check score mean in Sketch to BIM?",
        a: "The Check score shows how much of the built model was verified against the original drawing. Anything below full verification is listed so the engineer can review it first.",
      },
      {
        q: "Does Sketch to BIM use my own Revit families?",
        a: "Yes, where a family or wall type exists in your template, Sketch to BIM uses it. Otherwise it uses a clearly named default that you can swap later.",
      },
      {
        q: "How does a Sketch to BIM pilot work?",
        a: "We run Sketch to BIM on one of your drawings with an engineer. You measure the result against your current way of working and then decide on a rollout.",
      },
    ],
    related: ["dwg-to-revit", "module-automation"],
  },
  {
    slug: "dwg-to-revit",
    name: "DWG to Revit Converter",
    navLabel: "DWG to Revit",
    status: "available",
    title: "DWG to Revit Converter for plans",
    description:
      "Convert a plan DWG into native Revit grids, levels, walls, columns, doors, windows, slabs and rooms, with a layer map and a QA check report.",
    summary:
      "A plan DWG becomes grids, levels, walls, columns, doors, windows, slab and rooms, with a layer map and a QA check report.",
    lead: "The DWG to Revit Converter turns a plan drawing into a native Revit model built to your families and standards. You map your layers once, the converter builds the model, and a QA check report lists every element it verified and every one it wants a person to look at.",
    input: {
      title: "What goes in",
      items: ["Plan DWG", "Layer map", "Your Revit template and families"],
    },
    output: {
      title: "What comes out",
      items: [
        "Grids and levels",
        "Walls and columns",
        "Doors and windows",
        "Slab and rooms",
        "QA check report",
      ],
    },
    steps: [
      {
        title: "Map the layers",
        body: "You say which DWG layers are walls, columns, doors, windows and grids. The map is saved and reused on the next drawing from the same office.",
      },
      {
        title: "Run the conversion",
        body: "Grids, levels, walls, columns, doors, windows, slab and rooms are built as native Revit elements from the mapped geometry.",
      },
      {
        title: "Read the QA report",
        body: "The check report lists each element verified against the DWG, plus gaps, overlaps and unmatched geometry.",
      },
      {
        title: "Approve",
        body: "An engineer reviews the flagged items, fixes what needs fixing and approves the model.",
      },
    ],
    limits: [
      "It needs a clean plan DWG. Exploded blocks, duplicated lines and unlayered geometry go into the QA report instead of the model.",
      "Plan drawings only. Sections and elevations are not converted into geometry.",
      "Curved and unusual walls may be placed as the nearest standard type and flagged.",
      "The layer map is written per office, so the first drawing takes longer than the next.",
    ],
    faqs: [
      {
        q: "What does the DWG to Revit Converter build?",
        a: "The DWG to Revit Converter builds grids, levels, walls, columns, doors, windows, a slab and rooms as native Revit elements. Each one is checked against the source drawing.",
      },
      {
        q: "What is the layer map in the DWG to Revit Converter?",
        a: "The layer map tells the converter which DWG layers are walls, columns, doors, windows and grids. It is saved, so later drawings from the same office convert with no mapping.",
      },
      {
        q: "What is in the QA check report?",
        a: "The QA check report lists every element that was verified against the DWG and every one that was not. Gaps, overlaps and unmatched geometry are called out for review.",
      },
      {
        q: "Which Revit versions does the DWG to Revit Converter support?",
        a: "The DWG to Revit Converter supports Revit 2024 to 2027. Support is included for 30 days after delivery.",
      },
    ],
    related: ["sketch-to-bim", "scan-to-bim"],
  },
  {
    slug: "hvac-builder",
    name: "HVAC Builder",
    navLabel: "HVAC Builder",
    status: "in-development",
    title: "HVAC Builder for Revit",
    description:
      "Build ASHRAE 62.1 ventilation, RTS cooling loads, terminals, AHUs and equal friction sized ducts in Revit from an architect's model and a design basis.",
    summary:
      "An architect's Revit model and a design basis become ventilation, cooling loads, terminals, AHUs and sized ducts, all built in Revit.",
    lead: "HVAC Builder takes the architect's Revit model and your design basis and builds the mechanical model in Revit: ventilation to ASHRAE 62.1, cooling loads by the RTS method, terminals, air handling units and ducts sized by equal friction. Every number traces back to the input that produced it.",
    input: {
      title: "What goes in",
      items: ["Architect's Revit model", "Design basis"],
    },
    output: {
      title: "What comes out",
      items: [
        "ASHRAE 62.1 ventilation",
        "RTS cooling loads",
        "Terminals and AHUs",
        "Sized ducts",
      ],
    },
    steps: [
      {
        title: "Read the architect's model",
        body: "Rooms, areas, volumes, glazing and envelope are read from the Revit model, and the design basis is entered once.",
      },
      {
        title: "Calculate",
        body: "Ventilation rates follow ASHRAE 62.1 and cooling loads follow the RTS method, room by room.",
      },
      {
        title: "Place and size",
        body: "Terminals and air handling units are placed, and ducts are routed and sized by equal friction.",
      },
      {
        title: "Trace and approve",
        body: "Each result links back to its inputs. The engineer reviews the calculation and approves the design.",
      },
    ],
    limits: [
      "It supports the design engineer. It does not replace their judgement or their sign off.",
      "Quality of the result follows the architect's model. Missing rooms or wrong room heights carry through.",
      "Pipework, chilled water plant and controls are not part of this product.",
    ],
    faqs: [
      {
        q: "What will HVAC Builder produce?",
        a: "HVAC Builder will produce ASHRAE 62.1 ventilation, RTS cooling loads, terminals, air handling units and equal friction sized ducts, built in the Revit model.",
      },
      {
        q: "What does HVAC Builder need as input?",
        a: "HVAC Builder needs the architect's Revit model and a design basis. The design basis holds the climate data, occupancy and ventilation assumptions the engineer wants applied.",
      },
      {
        q: "Can an engineer trace a number in HVAC Builder?",
        a: "Yes. Each load, airflow and duct size links back to the room data and design basis that produced it, so the engineer can check any figure.",
      },
      {
        q: "Does HVAC Builder replace the HVAC engineer?",
        a: "No. HVAC Builder does the repetitive calculation and modelling, and the engineer reviews and approves the design.",
      },
    ],
    related: ["dwg-to-revit", "module-automation"],
  },
  {
    slug: "scan-to-bim",
    name: "Scan to BIM",
    navLabel: "Scan to BIM",
    status: "available",
    title: "Scan to BIM: point cloud to Revit model",
    description:
      "As built Revit models from point cloud scans at LOD 200 to 400, delivered as a service. A pipe finder automation is in development.",
    summary:
      "A point cloud becomes an as built Revit model at LOD 200 to 400, delivered as a service.",
    lead: "Scan to BIM turns a point cloud into an as built Revit model at LOD 200 to 400. Today it is delivered as a modelling service by our team, with automation doing the repetitive work and an engineer checking the result against the scan. A pipe finder automation is in development.",
    input: {
      title: "What goes in",
      items: ["Point cloud scan", "Required LOD", "Your Revit template"],
    },
    output: {
      title: "What comes out",
      items: [
        "As built Revit model",
        "LOD 200 to 400",
        "Deviation notes",
      ],
    },
    steps: [
      {
        title: "Agree the scope",
        body: "We agree the areas, the LOD and the elements you need before the scan is opened.",
      },
      {
        title: "Model from the scan",
        body: "Walls, floors, structure and services are modelled against the point cloud in your template and families.",
      },
      {
        title: "Check against the scan",
        body: "The model is compared with the point cloud, and deviations beyond the agreed tolerance are listed.",
      },
      {
        title: "Approve and hand over",
        body: "An engineer approves the model and we deliver the Revit file with the deviation notes.",
      },
    ],
    limits: [
      "Delivered as a service today. It is not self service software.",
      "The pipe finder automation is in development and is not part of what is delivered now.",
      "The model can only show what the scan captured. Hidden or occluded areas are marked, not guessed.",
      "Scan quality sets the tolerance. A noisy or incomplete scan is reported before modelling starts.",
    ],
    faqs: [
      {
        q: "What does Scan to BIM deliver?",
        a: "Scan to BIM delivers an as built Revit model made from your point cloud, at LOD 200 to 400, with a list of deviations from the scan.",
      },
      {
        q: "Is Scan to BIM software or a service?",
        a: "Scan to BIM is delivered as a service today. Our team models from the scan with automation and an engineer checks the result.",
      },
      {
        q: "What is the pipe finder in Scan to BIM?",
        a: "The pipe finder is an automation that detects pipes in a point cloud. It is in development and is not part of the delivered service yet.",
      },
      {
        q: "How does Scan to BIM handle areas the scan missed?",
        a: "Areas the scan did not capture are marked in the model as not captured, and they are never filled in by guesswork.",
      },
    ],
    related: ["dwg-to-revit", "family-generator"],
  },
  {
    slug: "family-generator",
    name: "Image to Revit Family Generator",
    navLabel: "Family Generator",
    status: "in-development",
    title: "Image to Revit Family Generator",
    description:
      "Generate a parametric Revit family (.rfa) from an image of a product or fixture, so a library object does not have to be modelled by hand.",
    summary:
      "An image of a product or fixture becomes a parametric Revit family (.rfa).",
    lead: "The Image to Revit Family Generator turns an image of a product or fixture into a parametric Revit family (.rfa), so a library object does not have to be modelled from scratch.",
    input: {
      title: "What goes in",
      items: ["Image of the object", "Key dimensions"],
    },
    output: {
      title: "What comes out",
      items: ["Parametric .rfa family", "Type parameters"],
    },
    steps: [
      {
        title: "Provide the image",
        body: "You supply an image of the object and the key dimensions.",
      },
      {
        title: "Generate the family",
        body: "A parametric Revit family is built from the image and the dimensions.",
      },
      {
        title: "Check",
        body: "The family is checked against the image and the dimensions you gave.",
      },
      {
        title: "Approve",
        body: "An engineer approves the family before it enters your library.",
      },
    ],
    limits: [
      "The scope is set with you for each object before anything is generated.",
      "Dimensions come from you. An image alone does not fix real size.",
      "Complex mechanical objects may need manual work in the Family Editor.",
    ],
    faqs: [
      {
        q: "What does the Image to Revit Family Generator produce?",
        a: "The Image to Revit Family Generator produces a parametric Revit family (.rfa) from an image of an object and its key dimensions.",
      },
      {
        q: "What does the Image to Revit Family Generator need from me?",
        a: "The Image to Revit Family Generator needs an image of the object and its key dimensions. An image alone does not fix real size.",
      },
    ],
    related: ["scan-to-bim", "module-automation"],
    // TODO: product description pending from the team. Copy is minimal until it arrives.
  },
  {
    slug: "module-automation",
    name: "Module Automation",
    navLabel: "Module automation",
    status: "pilot",
    title: "Module Automation for Revit",
    description:
      "Place a standard room, such as a toilet, in Revit with its fixtures and sheets in one click, built to your own families and standards.",
    summary:
      "One click places a standard room, such as a toilet, with its fixtures and sheets.",
    lead: "Module Automation places a standard room in one click. A toilet module, for example, arrives in Revit with its walls, fixtures, tags and drawing sheets, all built from your own families and standards, so the same room is drawn the same way every time.",
    input: {
      title: "What goes in",
      items: ["Room outline in Revit", "Your module standard", "Your families"],
    },
    output: {
      title: "What comes out",
      items: ["Walls and fixtures", "Tags", "Drawing sheets"],
    },
    steps: [
      {
        title: "Define the module once",
        body: "We capture how your office draws the room: fixtures, clearances, tags and sheet layout.",
      },
      {
        title: "Pick a room",
        body: "You select the room outline in Revit and choose the module.",
      },
      {
        title: "Build",
        body: "Fixtures are placed to the standard and the sheets are created and filled.",
      },
      {
        title: "Check and approve",
        body: "Clearances and counts are verified, and the engineer approves the result.",
      },
    ],
    limits: [
      "It suits repeated rooms. A one off layout is faster to draw by hand.",
      "Each module is defined with you first, so the first one takes the longest.",
      "A room that cannot meet the clearances in your standard is flagged, not forced.",
    ],
    faqs: [
      {
        q: "What is Module Automation?",
        a: "Module Automation places a standard room, such as a toilet, in Revit in one click, with its fixtures, tags and drawing sheets built to the office standard.",
      },
      {
        q: "Which rooms can Module Automation build?",
        a: "Module Automation builds any room your office draws repeatedly. Toilets are the first example, and each module is defined with you before it runs.",
      },
      {
        q: "What happens if a room is too small for the module?",
        a: "Module Automation flags the room and lists the clearance that failed. It does not force the fixtures in.",
      },
    ],
    related: ["sketch-to-bim", "hvac-builder"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productName(slug: string) {
  return getProduct(slug)?.name ?? slug;
}
