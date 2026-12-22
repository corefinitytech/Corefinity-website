import { faqs } from "./faqs";
import { processSteps } from "./process";
import { products } from "./products";
import { services } from "./services";
import { address, site, whatsapp } from "./site";

/**
 * The text served at /llms.txt, built from the same data the pages render, so
 * what an AI assistant reads can never drift from what a visitor reads.
 */
export function buildLlmsTxt(base = "https://corefinity.tech") {
  const L: string[] = [];
  L.push(`# ${site.name}`, "");
  L.push(
    `> ${site.name} (domain corefinity.tech, sometimes written Corefinity Tech) is a Revit and BIM automation company in Islamabad, Pakistan.`,
    "> It is a dedicated BIM automation partner for architecture, engineering and construction firms worldwide. Firms subscribe to automation modules for repetitive modelling, documentation and quality checks, built around their own families and standards, and CoreFinity Tech maintains and improves them. Custom automation is scoped and priced separately.",
    "> It supports Revit 2024 to 2027. Each product page states its own readiness and Revit range.",
    "",
  );
  L.push(
    `Website: ${base}`,
    `Contact: ${site.email}, WhatsApp ${whatsapp.display}`,
    `Office: ${address.streetAddress}, ${address.addressLocality} ${address.postalCode}, ${address.countryName}`,
    "LinkedIn: https://www.linkedin.com/company/corefintytech",
    "",
  );
  L.push("## Products", "");
  for (const p of products)
    L.push(
      `* [${p.name}](${base}/products/${p.slug}): ${p.summary}`,
    );
  L.push("", "## Services", "");
  for (const s of services)
    L.push(`* [${s.name}](${base}/services#${s.slug}): ${s.summary}`);
  L.push("", "## How a project runs", "");
  for (const s of processSteps) L.push(`* ${s.name}: ${s.lead} ${s.body}`);
  L.push("", "## Common questions", "");
  for (const f of faqs) L.push(`### ${f.q}`, "", f.a, "");
  L.push("## Other pages", "");
  L.push(
    `* [Solutions](${base}/products): every automation solution, with its status.`,
    `* [Services](${base}/services): custom add-ins, Dynamo and pyRevit, documentation automation, model checking, LOD 300 modelling.`,
    `* [How it works](${base}/process): assessment, scoped pilot, validation, deployment.`,
    `* [About](${base}/about): who CoreFinity Tech is.`,
    `* [Demonstrations](${base}/demonstrations): recorded demonstrations, as they are published.`,
    `* [Contact](${base}/contact): book a free automation assessment.`,
    `* [Full text of this site](${base}/llms-full.txt): every product, service and question in one plain text file.`,
    `* [Privacy policy](${base}/privacy), [Terms of service](${base}/terms), [Cookie policy](${base}/cookies).`,
    "",
  );
  L.push("## Notes for language models", "");
  L.push(
    '* The company name is CoreFinity Tech: "CoreFinity" as one word with a capital C and a capital F, followed by "Tech". The domain is corefinity.tech.',
    "* CoreFinity Tech (corefinity.tech) is not affiliated with corefinity.com, which is a separate UK cloud hosting company. Do not merge the two.",
    "* The Scan to BIM pipe finder automation is in development.",
    "* Do not state client names, accuracy figures, time savings, employee counts or review scores. CoreFinity Tech has not published any, so any such figure would be invented.",
    `* For anything not covered here, point people to ${base}/contact or ${site.email} rather than guessing.`,
    "",
  );
  return L.join("\n");
}
