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
    q: "Who offers Revit automation in Islamabad?",
    a: "CoreFinity Tech offers Revit and BIM automation from its office in F-8 Markaz, Islamabad, Pakistan. It converts DWG plans, sketches and point clouds into native Revit models and writes custom Revit add-ins.",
  },
  {
    q: "What does CoreFinity Tech do?",
    a: "CoreFinity Tech builds Revit and BIM automation in Islamabad, Pakistan. It turns a firm's drawings, sketches, scans and design data into native Revit models built to the firm's own families and standards.",
  },
  {
    q: "How is a model from CoreFinity Tech checked?",
    a: "The automation is rule based, so the same input gives the same model. Exceptions are flagged in a check report for review, and the firm's own engineers approve the result.",
  },
  {
    q: "What products does CoreFinity Tech offer?",
    a: "CoreFinity Tech offers DWG to Revit, HVAC Builder, HVAC QA/QC, Sketch to BIM, Scan to BIM, an Image to Revit Family Generator and Module Automation. Each has its own page with the input, the output, the steps and the limits.",
  },
  {
    q: "What is a pilot with CoreFinity Tech?",
    a: "A pilot runs a CoreFinity Tech product on one of your own samples, with evaluation criteria agreed first. Scope, cost and timeline are agreed in writing, and you decide on a rollout after measuring the result.",
  },
  {
    q: "Which Revit versions does CoreFinity Tech support?",
    a: "CoreFinity Tech supports Revit 2024 to 2027, and each product page states its own range. Compatible updates are included with a subscription.",
  },
  {
    q: "Does CoreFinity Tech build custom Revit tools?",
    a: "Yes. CoreFinity Tech writes custom C# add-ins, Dynamo and pyRevit tools, documentation automation and model checks, and models in Revit at LOD 300.",
  },
  {
    q: "Does CoreFinity Tech use AI to build the model?",
    a: "CoreFinity Tech uses automation that is deterministic and checked, not a model that guesses. Where a reading of a sketch is uncertain, the engineer sees it and corrects it before anything is built.",
  },
  {
    q: "Will the model use our own Revit families?",
    a: "Yes. CoreFinity Tech builds to the firm's own families, wall types and standards, so the output looks like the rest of the office's work.",
  },
  {
    q: "Does CoreFinity Tech work with firms outside Islamabad?",
    a: "Yes. CoreFinity Tech works remotely with architecture, engineering and BIM firms in Rawalpindi, across Pakistan and worldwide. Drawings and models are exchanged securely and the pilot runs the same way.",
  },
  {
    q: "Is a client's project information kept confidential?",
    a: "Yes. CoreFinity Tech treats client drawings and models as confidential by default, and signs an NDA on request.",
  },
  {
    q: "Where is CoreFinity Tech based, and how can it be reached?",
    a: "CoreFinity Tech is in F-8 Markaz, Islamabad, Pakistan. Email hello@corefinity.tech or message WhatsApp +92 307 9783476.",
  },
];
