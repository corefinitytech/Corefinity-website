import Link from "next/link";

import ProductArt from "./ProductArt";
import type { Product } from "@/lib/products";

/**
 * A product as an image tile with its name below, for the carousel and grids.
 * Tags on the tile are the real input and output of the product.
 */
export default function ProductTile({
  product,
  index,
  className = "",
}: {
  product: Product;
  index: number;
  className?: string;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`reveal-item group block ${className}`}
      style={{ "--i": index } as React.CSSProperties}
    >
      <div className="relative aspect-[300/182] overflow-hidden rounded-3xl border border-white/80 shadow-[0_20px_40px_-24px_rgba(7,17,29,0.35)] transition-transform duration-500 group-hover:-translate-y-1">
        <ProductArt slug={product.slug} />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {[product.input.items[0]].map((t) => (
            <span
              key={t}
              className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink/70 backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-[12px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          View
        </span>
      </div>
      <h3 className="mt-4 font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">
        {product.name}
      </h3>
      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-graphite">
        {product.summary}
      </p>
      <p className="mt-2 font-mono text-[11px] text-graphite/80">
        {String(index + 1).padStart(2, "0")} / 06
      </p>
    </Link>
  );
}
