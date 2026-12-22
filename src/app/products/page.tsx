import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProductTile from "@/components/ProductTile";
import Reveal from "@/components/Reveal";
import { productsByPriority as byPriority } from "@/lib/products";
import { breadcrumbSchema, graph } from "@/lib/schema";

const description =
  "BIM automation solutions for AEC firms: DWG to Revit, HVAC Builder, HVAC QA/QC, Sketch to BIM, Scan to BIM, a Revit family generator and module automation.";

export const metadata: Metadata = pageMetadata({
  title: "BIM and Revit automation solutions",
  description,
  path: "/products",
  keywords: ["BIM automation","CAD to BIM automation","DWG to Revit converter","Revit HVAC automation","BIM QA/QC automation","Scan to BIM","Revit family generator","module automation"],
});

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/products" },
        ]}
        eyebrow="Solutions"
        title="Automation for the BIM work that repeats."
        lead="Subscribe to the modules your firm needs. Each one is configured to your families and standards, and each page shows its status, what goes in, what comes out, the steps and the limits."
      />

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <Reveal className="mx-auto grid max-w-[1200px] gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {byPriority.map((p, i) => (
            <ProductTile key={p.slug} product={p} index={i} />
          ))}
        </Reveal>
      </section>

      <CtaBand />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/products" },
          ]),
        )}
      />
    </main>
  );
}
