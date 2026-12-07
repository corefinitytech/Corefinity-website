import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import { H1Eyebrow } from "@/components/PageHeading";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { guides } from "@/lib/guides";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { openGraphDefaults, site, siteUrl } from "@/lib/site";

const title = "Automation Guides for Revit and Business Workflows";
const description =
  "Plain guides from CoreFinity Tech on automation: business processes, Python, Excel, AI, integrations and Revit, and how to choose an automation expert.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    ...openGraphDefaults,
    title: `${title} | ${site.name}`,
    description,
    url: "/guides",
  },
};

export default function GuidesIndex() {
  return (
    <main id="main">
      <section className="px-4 pt-28 sm:px-6 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[12px] font-medium text-ink/60 transition hover:text-ink"
          >
            <ArrowLeft className="size-3 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>
          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="max-w-3xl text-[clamp(2.25rem,5.6vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
              <H1Eyebrow>Guides</H1Eyebrow>
              Automation, explained{" "}
              <span className="bg-gradient-to-r from-deep via-accent to-sky bg-clip-text text-transparent">
                plainly.
              </span>
            </h1>
            <p className="max-w-sm shrink-0 text-sm leading-relaxed text-ink/65 lg:pb-3">
              Written for the person deciding what to automate, not the person
              writing the code.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 sm:py-20">
        <ul className="mx-auto grid max-w-7xl gap-3 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="group flex h-full flex-col rounded-[20px] bg-mist p-6 transition duration-300 hover:-translate-y-0.5 sm:p-8"
              >
                <h2 className="text-xl font-medium leading-snug tracking-[-0.02em] text-ink">
                  {g.title}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/65">
                  {g.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-accent-ink">
                  Read the guide
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <JsonLd
        schema={graph(
          {
            "@type": "CollectionPage",
            "@id": `${siteUrl}/guides#page`,
            name: `${title} | ${site.name}`,
            description,
            url: `${siteUrl}/guides`,
            isPartOf: { "@id": `${siteUrl}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: guides.map((g, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: g.title,
                url: `${siteUrl}/guides/${g.slug}`,
              })),
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]),
        )}
      />
    </main>
  );
}
