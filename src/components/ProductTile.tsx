import Link from "next/link";

import ProductArt from "./ProductArt";
import type { Product } from "@/lib/products";

/** A product as a rounded image card with its name beneath. */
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
      <div className="relative aspect-[300/182] overflow-hidden rounded-[28px] bg-mist transition-transform duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_24px_46px_-26px_rgba(13,43,78,0.45)]">
        <ProductArt slug={product.slug} />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-ink/70">
            {product.input.items[0]}
          </span>
        </div>
        <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/75 text-[12px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          View
        </span>
      </div>
      <h3 className="mt-4 font-display text-[1.55rem] font-semibold leading-tight text-ink">
        {product.name}
      </h3>
      <p className="mt-1 line-clamp-2 text-[14px] leading-relaxed text-graphite">
        {product.summary}
      </p>
    </Link>
  );
}
