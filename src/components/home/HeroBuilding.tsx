import Image from "next/image";

/** Structure, façade, furnished rooms: each render contains the one before. */
const STAGES = [2, 3, 4];

const shared = {
  width: 1320,
  height: 1160,
  sizes: "(min-width: 1240px) 580px, (min-width: 1024px) 48vw, 88vw",
};

/**
 * The hero model: a two storey building rising from its own floor plan. Four
 * renders from one camera are stacked, and each wipes up over the last, so it
 * goes up in the order a Revit model is built. With reduced motion the
 * finished building simply shows. Source: brand/renders.
 */
export default function HeroBuilding() {
  return (
    <div className="relative">
      <Image {...shared} src="/images/hero/stage-1.webp" alt="" preload className="h-auto w-full" />
      {STAGES.map((n, i) => (
        <Image
          key={n}
          {...shared}
          src={`/images/hero/stage-${n}.webp`}
          alt={
            n === 4
              ? "Illustration: a two storey building modelled in 3D on top of its floor plan, cut open to show furnished rooms above a glazed ground floor"
              : ""
          }
          loading="eager"
          className="hero-rise absolute inset-0 size-full"
          style={{ "--n": i } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
