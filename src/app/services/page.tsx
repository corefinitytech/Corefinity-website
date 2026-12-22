import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui";
import { servicesFaqs } from "@/lib/services";
import { services } from "@/lib/services";
import { breadcrumbSchema, graph } from "@/lib/schema";

const description =
  "Custom Revit work: C# add-ins, Dynamo and pyRevit tools, documentation automation, model checking and LOD 300 BIM modelling, by engineers in Islamabad.";

export const metadata: Metadata = pageMetadata({
  title: "Custom Revit add-ins and BIM services",
  description,
  path: "/services",
  keywords: ["custom Revit add-ins","C# Revit API","Dynamo scripts","pyRevit tools","Revit documentation automation","BIM model checking","LOD 300 modelling"],
});

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
        eyebrow="Services"
        title="Custom automation, scoped separately."
        lead="Some tasks are particular to one firm. We write the tool, the script or the check for it, or we model the building ourselves. Each piece of custom work is assessed and priced on its own."
      />

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <Reveal as="ul" className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <li
              key={s.slug}
              id={s.slug}
              className="reveal-item scroll-mt-28 rounded-[28px] bg-mist p-7"
              style={{ "--i": i } as React.CSSProperties}
            >
              <p className="font-mono text-[12px] text-royal-ink">0{i + 1}</p>
              <h2 className="mt-5 font-display text-[1.5rem] font-semibold text-ink">{s.name}</h2>
              <p className="mt-2 text-[15.5px] font-medium text-ink">{s.summary}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-graphite">{s.body}</p>
              <ul className="mt-5 grid gap-2 border-t border-rule pt-4 text-[14.5px] text-ink">
                {s.examples.map((e) => (
                  <li key={e} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-royal" />
                    {e}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          <li className="reveal-item flex flex-col justify-between rounded-3xl bg-navy p-7 text-white" style={{ "--i": 5 } as React.CSSProperties}>
            <p className="text-[16px] leading-relaxed text-white/80">
              Custom work is scoped and priced on its own, apart from any
              subscription. Tell us the task and we will say whether a
              subscribed product covers it, it needs a custom tool, or it is
              not something we can do.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="light">Describe the task</Button>
            </div>
          </li>
        </Reveal>
      </section>

      <Faq items={servicesFaqs} />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        )}
      />
    </main>
  );
}
