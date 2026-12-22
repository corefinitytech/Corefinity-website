import { faqs } from "@/lib/faqs";
import { products, productCta, statusLabel, statusNote } from "@/lib/products";
import { services } from "@/lib/services";
import { site, siteUrl } from "@/lib/site";

/**
 * The full text of the site for language models, built from the same data the
 * pages render, so it cannot drift from what visitors read.
 */
export const dynamic = "force-static";

export function GET() {
  const L: string[] = [];
  L.push(`# ${site.name}: full text`, "", `> ${site.description}`, "", `Website: ${siteUrl}`, "");

  L.push("## Solutions", "");
  for (const p of products) {
    L.push(
      `### ${p.name}`,
      "",
      `Source: ${siteUrl}/products/${p.slug}`,
      "",
      p.lead,
      "",
      `Status: ${statusLabel[p.status]}. ${statusNote[p.status]}`,
      `Revit: ${p.revitVersions}.`,
      "",
      `Input: ${p.input.items.join(", ")}.`,
      `Output: ${p.output.items.join(", ")}.`,
      "",
      "Steps:",
      ...p.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
      "",
      "Limits:",
      ...p.limits.map((l) => `* ${l}`),
      "",
    );
    for (const f of p.faqs) L.push(`**${f.q}** ${f.a}`, "");
    L.push(`Call to action: ${productCta}.`, "");
  }

  L.push("## Services", "");
  for (const s of services) {
    L.push(`### ${s.name}`, "", s.body, "");
    for (const e of s.examples) L.push(`* ${e}`);
    L.push("");
  }

  L.push("## Common questions", "");
  for (const f of faqs) L.push(`### ${f.q}`, "", f.a, "");

  return new Response(L.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
