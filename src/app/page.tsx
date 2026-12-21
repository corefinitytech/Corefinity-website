import type { Metadata } from "next";

import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import ProductsGrid from "@/components/home/ProductsGrid";
import ProcessStrip from "@/components/home/ProcessStrip";
import LocalPresence from "@/components/home/LocalPresence";
import ClosingCta from "@/components/home/ClosingCta";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqSchema, graph, homePageSchema } from "@/lib/schema";
import { openGraphDefaults, site } from "@/lib/site";

export const metadata: Metadata = {
  // Absolute so the brand is not appended twice on the page that carries it.
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphDefaults,
    title: site.title,
    description: site.description,
    url: "/",
  },
};

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <WhatWeDo />
      <ProductsGrid />
      <ProcessStrip />
      <LocalPresence />
      <Faq />
      <ClosingCta />
      <JsonLd schema={graph(homePageSchema(), faqSchema())} />
    </main>
  );
}
