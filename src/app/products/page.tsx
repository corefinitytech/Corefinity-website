import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProductTile from "@/components/ProductTile";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";
import { breadcrumbSchema, graph } from "@/lib/schema";

const description =
  "Six Revit and BIM automation products: Sketch to BIM, DWG to Revit, HVAC Builder, Scan to BIM, a family generator and module automation, from Islamabad.";

export const metadata: Metadata = pageMetadata({
  title: "Revit and BIM automation products",
  description,
  path: "/products",
  keywords: ["Sketch to BIM","DWG to Revit converter","HVAC Builder Revit","Scan to BIM","Revit family generator","module automation"],
});

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products" },
        ]}
        eyebrow="Products"
        title="Six products that build native Revit models."
        lead="Every product takes your drawings or data and builds to your families and standards. Each page shows what goes in, what comes out, the steps and the limits."
      />

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <Reveal className="mx-auto grid max-w-[1200px] gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductTile key={p.slug} product={p} index={i} />
          ))}
        </Reveal>
      </section>

      <CtaBand name="any of these products" />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        )}
      />
    </main>
  );
}
