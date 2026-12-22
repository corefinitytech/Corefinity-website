/**
 * The engagement path: assessment, scoped pilot, validation, deployment.
 * Shown on /process and the home page. Measure before committing is the
 * point of the order: nothing is rolled out on a promise.
 */
export const processSteps = [
  {
    name: "Assessment",
    lead: "Understand the work that repeats.",
    body: "We learn how your firm works: the workflows, the project volume, the repetitive tasks, the software and the goals. The initial assessment is free and needs no drawings.",
    you: "An hour with the people who know the workflow.",
    we: "A view of what can be automated, and what cannot.",
  },
  {
    name: "Scoped pilot",
    lead: "One real sample, with criteria agreed first.",
    body: "We pick a suitable drawing or model with you and agree how the result will be judged before anything runs. Cost, scope, timeline and deliverables are agreed in writing for each pilot.",
    you: "A sample file, shared after an NDA if you need one.",
    we: "The automated result on your sample, in your template.",
  },
  {
    name: "Validation",
    lead: "Compared with how your team does it today.",
    body: "The result is measured against your current process, counting setup, manual corrections and quality checks as well as processing time. Nothing is promised before it is measured.",
    you: "Your own time and quality bar.",
    we: "The comparison, the gaps and a recommendation, including a no.",
  },
  {
    name: "Deployment",
    lead: "Rolled out, then maintained and improved.",
    body: "The agreed modules are configured to your standards and families, and your team is onboarded. Under a subscription we maintain the subscribed functionality, fix defects in our software and ship compatible improvements.",
    you: "A named owner on your side.",
    we: "Setup, onboarding and ongoing support as the agreement sets out.",
  },
] as const;

export const supportTerms = {
  revit: "Revit 2024 to 2027",
  support: "Maintenance and improvements under a subscription",
} as const;
