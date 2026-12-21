import Reveal from "@/components/Reveal";
import ProductTile from "@/components/ProductTile";
import { TextLink } from "@/components/ui";
import { products } from "@/lib/products";

/** Product tiles in a plain grid, each with a drawing of its own job. */
export default function ProductsGrid() {
  return (
    <section className="bg-mist pb-24 pt-8">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper-ink">
              Products
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.06] tracking-[-0.025em] text-ink">
              Six products for the work that repeats on every project.
            </h2>
          </div>
          <TextLink href="/products">See all products</TextLink>
        </div>
      </div>
      <Reveal className="mx-auto mt-10 grid max-w-[1200px] gap-x-6 gap-y-10 px-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {products.map((p, i) => (
          <ProductTile key={p.slug} product={p} index={i} />
        ))}
      </Reveal>
    </section>
  );
}
