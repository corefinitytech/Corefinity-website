import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHeading";
import { ArrowRight } from "@/components/icons";
import { getGuide, guides } from "@/lib/guides";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { openGraphDefaults, site, siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

// Unknown slugs are a hard 404, not a soft one.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    keywords: [guide.keyword],
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      ...openGraphDefaults,
      type: "article",
      title: `${guide.title} | ${site.name}`,
      description: guide.description,
      url: `/guides/${guide.slug}`,
      publishedTime: guide.datePublished,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const others = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <main id="main">
      <article>
        <section className="px-4 pt-28 sm:px-6 sm:pt-36">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs
              trail={[
                { name: "Home", href: "/" },
                { name: "Guides", href: "/guides" },
                { name: guide.title, href: `/guides/${guide.slug}` },
              ]}
            />
            <h1 className="mt-8 text-[clamp(2rem,4.6vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.035em] text-ink">
              {guide.title}
            </h1>
            <p className="mt-5 text-[13px] text-ink/60">
              By {site.name} ·{" "}
              <time dateTime={guide.datePublished}>
                {new Date(guide.datePublished).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </p>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-3xl">
            {guide.blocks.map((b, i) => {
              if (b.type === "h2")
                return (
                  <h2
                    key={i}
                    className="mt-12 text-[clamp(1.4rem,2.6vw,1.9rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink"
                  >
                    {b.text}
                  </h2>
                );
              if (b.type === "list") {
                const Tag = b.ordered ? "ol" : "ul";
                return (
                  <Tag
                    key={i}
                    className={`mt-5 grid gap-2.5 pl-5 text-[16px] leading-relaxed text-ink/75 ${
                      b.ordered ? "list-decimal" : "list-disc"
                    }`}
                  >
                    {b.items.map((it) => (
                      <li key={it} className="pl-1">
                        {it}
                      </li>
                    ))}
                  </Tag>
                );
              }
              return (
                <p
                  key={i}
                  className="mt-5 text-[17px] leading-relaxed text-ink/75"
                >
                  {b.text}
                </p>
              );
            })}
          </div>
        </section>
      </article>

      <section className="px-4 pb-12 sm:px-6">
        <div className="mx-auto max-w-7xl rounded-[32px] bg-mist px-6 py-14 sm:px-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="max-w-md text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
                Have a task like this to{" "}
                <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
                  automate?
                </span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
                Describe it and we reply with a written scope. It costs nothing
                and commits you to nothing.
              </p>
              <Link
                href="/contact"
                className="group mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[13px] font-medium text-white transition hover:bg-ink/85"
              >
                Talk to an automation expert
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div>
              <h3 className="text-[15px] font-medium text-ink">More guides</h3>
              <ul className="mt-3 grid gap-1.5">
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guides/${g.slug}`}
                      className="text-[14px] text-accent-ink underline-offset-4 hover:underline"
                    >
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        schema={graph(
          {
            "@type": "Article",
            "@id": `${siteUrl}/guides/${guide.slug}#article`,
            headline: guide.title,
            description: guide.description,
            datePublished: guide.datePublished,
            dateModified: guide.datePublished,
            inLanguage: "en",
            mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
            author: { "@id": `${siteUrl}/#organization` },
            publisher: { "@id": `${siteUrl}/#organization` },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guide.title, path: `/guides/${guide.slug}` },
          ]),
        )}
      />
    </main>
  );
}
