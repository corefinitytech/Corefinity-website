import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProductTile from "@/components/ProductTile";
import ProductDiagram from "@/components/ProductDiagram";
import StatusChip from "@/components/StatusChip";
import Reveal from "@/components/Reveal";
import { getProduct, products, statusNote } from "@/lib/products";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/meta";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.title,
    description: p.description,
    path: `/products/${p.slug}`,
    keywords: [p.name, `${p.name} Revit`, ...p.input.items.slice(0, 2)],
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = product.related
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const roadmap = (product.capabilities ?? []).filter((c) => c.state === "planned");
  const url = `${siteUrl}/products/${product.slug}`;
  const schema = graph(
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: product.title,
      description: product.description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${url}#product` },
    },
    {
      "@type": "Service",
      "@id": `${url}#product`,
      name: product.name,
      description: product.summary,
      provider: { "@id": `${siteUrl}/#organization` },
      serviceType: "Revit and BIM automation",
      url,
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Solutions", path: "/products" },
      { name: product.name, path: `/products/${product.slug}` },
    ]),
    {
      ...faqSchema(),
      "@id": `${url}#faq`,
      mainEntity: product.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  );

  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/products" },
          { name: product.name, href: `/products/${product.slug}` },
        ]}
        eyebrow="Solution"
        title={product.name}
        lead={product.lead}
      >
        <p className="mt-6 flex flex-wrap items-center gap-3 text-[14px] text-graphite">
          <StatusChip status={product.status} />
          <span>{statusNote[product.status]}</span>
          <span aria-hidden className="hidden sm:inline">&middot;</span>
          <span>{product.revitVersions}</span>
        </p>
      </PageHero>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.02em] text-ink">
            What goes in, what comes out
          </h2>
          <div className="mt-8">
            <ProductDiagram product={product} />
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.02em] text-ink">
            How it works
          </h2>
          <Reveal as="ul" className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {product.steps.map((s, i) => (
              <li
                key={s.title}
                className="reveal-item rounded-3xl border border-white/70 bg-white/75 p-6 backdrop-blur-xl"
                style={{ "--i": i } as React.CSSProperties}
              >
                <p className="font-mono text-[12px] text-copper-ink">0{i + 1}</p>
                <h3 className="mt-5 font-display text-[1.2rem] font-medium text-ink">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">{s.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.02em] text-ink">
              Limits
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-graphite">
              What {product.name} does not do, stated up front.
            </p>
          </div>
          <ul className="grid gap-3">
            {product.limits.map((l) => (
              <li
                key={l}
                className="flex gap-4 border-t border-rule pt-4 text-[15.5px] leading-relaxed text-ink first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-4"
              >
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-copper" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {roadmap.length > 0 && (
        <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.02em] text-ink">
                On the roadmap
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-graphite">
                Being built and tested for {product.name}. Not part of what
                is delivered today, and listed here only so you can plan.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {roadmap.map((c) => (
                  <li
                    key={c.label}
                    className="rounded-2xl border border-white/70 bg-white/75 p-4 text-[15px] leading-relaxed text-ink"
                  >
                    {c.label}
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      <Faq items={product.faqs} tone={roadmap.length > 0 ? "white" : "mist"} />

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.02em] text-ink">
            Related solutions
          </h2>
          <Reveal className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <ProductTile key={p.slug} product={p} index={products.indexOf(p)} />
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand name={product.name} solution={product.slug} />
      <JsonLd schema={schema} />
    </main>
  );
}
