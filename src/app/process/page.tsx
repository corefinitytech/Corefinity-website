import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { processSteps, supportTerms } from "@/lib/process";
import { breadcrumbSchema, graph } from "@/lib/schema";

const description =
  "How a CoreFinity Tech project runs: a pilot on one of your drawings, a measurement against your own way of working, and a rollout only if it earns one.";

export const metadata: Metadata = pageMetadata({
  title: "Revit automation process: pilot to rollout",
  description,
  path: "/process",
  keywords: ["Revit automation pilot","BIM automation rollout"],
});

export default function ProcessPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Process", href: "/process" },
        ]}
        eyebrow="Process"
        title="Pilot, measure, rollout."
        lead="You never buy on a promise. We run the product on one of your drawings, you measure it yourself, and a rollout happens only if it earned one."
      />

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <Reveal as="ul" className="mx-auto grid max-w-[1200px] gap-5">
          {processSteps.map((s, i) => (
            <li
              key={s.name}
              className="reveal-item grid gap-8 rounded-3xl border border-white/70 bg-white/75 p-7 backdrop-blur-xl md:grid-cols-[0.5fr_1fr_1fr] md:p-9"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div>
                <p className="font-mono text-[12px] text-copper-ink">0{i + 1}</p>
                <h2 className="mt-4 font-display text-[2rem] font-light text-ink">{s.name}</h2>
              </div>
              <div>
                <p className="text-[17px] font-medium text-ink">{s.lead}</p>
                <p className="mt-3 text-[15.5px] leading-relaxed text-graphite">{s.body}</p>
              </div>
              <dl className="grid gap-4 text-[14.5px]">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">You bring</dt>
                  <dd className="mt-1 text-ink">{s.you}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">You get</dt>
                  <dd className="mt-1 text-ink">{s.we}</dd>
                </div>
              </dl>
            </li>
          ))}
        </Reveal>
        <p className="mx-auto mt-8 max-w-[1200px] font-mono text-[12.5px] text-graphite">
          {supportTerms.revit} &middot; {supportTerms.support}
        </p>
      </section>

      <CtaBand name="the product you need" />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Process", path: "/process" },
          ]),
        )}
      />
    </main>
  );
}
