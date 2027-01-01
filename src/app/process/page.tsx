import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { processSteps, supportTerms } from "@/lib/process";
import { breadcrumbSchema, graph } from "@/lib/schema";

const description =
  "How CoreFinity Tech works: a free assessment, a scoped pilot on your own sample, validation against your current process, then deployment and ongoing improvement.";

export const metadata: Metadata = pageMetadata({
  title: "How it works: assessment to deployment",
  description,
  path: "/process",
  keywords: ["BIM automation assessment","Revit automation pilot","BIM automation subscription"],
});

export default function ProcessPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "How it works", href: "/process" },
        ]}
        eyebrow="How it works"
        title="Measure before you commit."
        lead="An assessment first, then a scoped pilot on your own sample, validated against how your team works today. A rollout happens only if the numbers earn one."
      />

      <Reveal as="section" className="px-5 py-16 sm:px-8 sm:py-24">
        <ul className="mx-auto grid max-w-[1200px] gap-5">
          {processSteps.map((s, i) => (
            <li
              key={s.name}
              data-reveal="up"
              className="grid gap-8 rounded-[28px] bg-mist p-7 md:grid-cols-[0.5fr_1fr_1fr] md:p-9"
            >
              <div>
                <p className="font-mono text-[12px] text-royal-ink">0{i + 1}</p>
                <h2 className="mt-4 font-display text-[2rem] font-semibold text-ink">{s.name}</h2>
              </div>
              <div className="cascade">
                <p className="text-[17px] font-medium text-ink">{s.lead}</p>
                <p className="mt-3 text-[15.5px] leading-relaxed text-graphite">{s.body}</p>
              </div>
              <dl className="cascade grid gap-4 text-[14.5px]">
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
        </ul>
        <p data-reveal="up" className="mx-auto mt-8 max-w-[1200px] font-mono text-[12.5px] text-graphite">
          {supportTerms.revit} &middot; {supportTerms.support}
        </p>
      </Reveal>

      <CtaBand />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "How it works", path: "/process" },
          ]),
        )}
      />
    </main>
  );
}
