import Reveal from "@/components/Reveal";
import ProductTile from "@/components/ProductTile";
import { TextLink } from "@/components/ui";
import { products } from "@/lib/products";

export default function ProductsGrid() {
  return (
    <Reveal as="section" className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal="up" className="text-[15px] text-graphite">Our solutions:</p>
            <h2 data-reveal="title" className="mt-2 max-w-2xl font-display text-[clamp(2.2rem,4.2vw,3.4rem)] font-semibold leading-[1.06]">
              Automation for the work that <em className="text-royal-ink">repeats</em> on every project.
            </h2>
          </div>
          <div data-reveal="up">
            <TextLink href="/products">See all solutions</TextLink>
          </div>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductTile key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
