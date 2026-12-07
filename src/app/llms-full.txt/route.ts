import { faqs } from "@/lib/faqs";
import { guides } from "@/lib/guides";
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

  L.push("## Services", "");
  for (const s of services) {
    L.push(`### ${s.name}`, "", `Source: ${siteUrl}/services/${s.slug}`, "", s.summary, "", ...s.intro.flatMap((p) => [p, ""]));
    for (const c of s.covers) L.push(`* ${c.title}: ${c.body}`);
    L.push("");
    for (const f of s.faqs) L.push(`**${f.q}** ${f.a}`, "");
  }

  L.push("## Common questions", "");
  for (const f of faqs) L.push(`### ${f.q}`, "", f.a, "");

  L.push("## Guides", "");
  for (const g of guides) {
    L.push(`### ${g.title}`, "", `Source: ${siteUrl}/guides/${g.slug}`, "");
    for (const b of g.blocks) {
      if (b.type === "p") L.push(b.text, "");
      else if (b.type === "h2") L.push(`#### ${b.text}`, "");
      else {
        b.items.forEach((it, i) => L.push(b.ordered ? `${i + 1}. ${it}` : `* ${it}`));
        L.push("");
      }
    }
  }

  return new Response(L.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
