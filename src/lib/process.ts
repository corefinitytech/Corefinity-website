/** The engagement path: pilot, measure, rollout. Shown on /process and home. */
export const processSteps = [
  {
    name: "Pilot",
    lead: "One of your drawings, run end to end.",
    body: "You send one real drawing or model. We run the product on it, with an engineer, in your template and with your families. You see the output and the check report.",
    you: "One drawing and your template.",
    we: "The result, a check report and a list of what needed a person.",
  },
  {
    name: "Measure",
    lead: "Judge it against your own way of working.",
    body: "We compare the result with how long and how accurately your team does the same task today. The comparison is yours to run. Nothing is promised before it is measured.",
    you: "Your own time and quality bar.",
    we: "The numbers, the gaps and a recommendation, including a no.",
  },
  {
    name: "Rollout",
    lead: "Only if the pilot earned it.",
    body: "If it holds up, we set it up in your office: your layer maps, families and standards, installed on your Revit versions 2024 to 2027. Support runs for 30 days after delivery.",
    you: "Revit 2024 to 2027 and a named owner.",
    we: "Installation, training and 30 days of support.",
  },
] as const;

export const supportTerms = {
  revit: "Revit 2024 to 2027",
  support: "30 days of support after delivery",
} as const;
