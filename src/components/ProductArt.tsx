import Image from "next/image";

import type { Product } from "@/lib/products";

const shared = {
  width: 1200,
  height: 728,
  sizes: "(min-width: 1240px) 400px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw",
  className: "absolute inset-0 size-full",
};

/**
 * Product artwork: two renders from one camera, what goes in and what comes
 * out. The input is there from the start and the result rises over it. They
 * illustrate the process and are not real projects; source: brand/renders.
 */
export default function ProductArt({ product }: { product: Product }) {
  const src = `/images/solutions/${product.slug}`;
  return (
    <div className="absolute inset-0 bg-[linear-gradient(#f8fafc,#dfe7f1)]">
      <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        <Image {...shared} src={`${src}-in.webp`} alt="" />
        <Image
          {...shared}
          src={`${src}-out.webp`}
          alt={`Illustration: ${product.input.items[0]} beside the Revit result`}
          className={`${shared.className} model-rise`}
        />
      </div>
    </div>
  );
}
