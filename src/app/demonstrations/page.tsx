import type { Metadata } from "next";
import Link from "next/link";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import StatusChip from "@/components/StatusChip";
import { demos, evidenceLabel } from "@/lib/demos";
import { pageMetadata } from "@/lib/meta";
import { products } from "@/lib/products";
import { breadcrumbSchema, graph } from "@/lib/schema";

const description =
  "Recorded demonstrations of CoreFinity Tech's Revit automation, each with its scope, inputs, outputs and limits stated. Ask for a walkthrough on any solution.";

export const metadata: Metadata = pageMetadata({
  title: "Revit automation demonstrations",
  description,
  path: "/demonstrations",
  keywords: ["Revit automation demo", "CAD to BIM demo", "BIM automation examples"],
});

/**
 * The demonstration library. It renders only what is in lib/demos.ts, and
 * says so plainly when that is nothing yet, rather than showing concept art
 * in place of a recording.
 */
export default function DemonstrationsPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Demonstrations", href: "/demonstrations" },
        ]}
        eyebrow="Demonstrations"
        title="See the automation run."
        lead="Each demonstration states what it covers, what went in, what came out and where it stops, and whether it is an internal test, a project pilot or an approved case study."
      />

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          {demos.length === 0 ? (
            <div className="rounded-3xl border border-white/70 bg-white/75 p-7 backdrop-blur-xl sm:p-9">
              <h2 className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-light tracking-[-0.02em] text-ink">
                Recordings are being prepared.
              </h2>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-graphite">
                We publish a demonstration only once it is a real recording of
                the software, with its scope and limits written down. Until
                then, ask for a walkthrough of any solution during your
                assessment.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((p) => (
                  <li
                    key={p.slug}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-rule bg-white p-5"
                  >
                    <div>
                      <StatusChip status={p.status} />
                      <p className="mt-3 font-display text-[1.1rem] font-medium text-ink">
                        {p.name}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[14px]">
                      <Link
                        href={`/products/${p.slug}`}
                        className="font-medium text-ink underline-offset-4 hover:underline"
                      >
                        Read about it
                      </Link>
                      <Link
                        href={`/contact?solution=${p.slug}`}
                        className="font-medium text-copper-ink underline-offset-4 hover:underline"
                      >
                        Ask for a walkthrough
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {demos.map((d) => (
                <li key={d.id} className="rounded-3xl border border-white/70 bg-white/75 p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-graphite">
                    {evidenceLabel[d.evidence]}
                  </p>
                  <h2 className="mt-2 font-display text-[1.3rem] font-medium text-ink">{d.title}</h2>
                  <p className="mt-2 text-[15px] leading-relaxed text-graphite">{d.scope}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <CtaBand />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Demonstrations", path: "/demonstrations" },
          ]),
        )}
      />
    </main>
  );
}
