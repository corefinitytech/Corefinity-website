import Reveal from "@/components/Reveal";
import { compatibility } from "@/lib/site";

const pillars = [
  {
    title: "Deterministic",
    body: "The same drawing gives the same model. The build is rules and code, so a result can be repeated and explained.",
  },
  {
    title: "Every element verified",
    body: "A check report lists what was verified against the source and what was not, before anyone opens the model.",
  },
  {
    title: "The engineer approves",
    body: "Nothing leaves our hands until an engineer has reviewed it. The tool does the repetition, the person decides.",
  },
];

const glass =
  "reveal-item rounded-3xl border border-white/70 bg-white/75 p-6 shadow-[0_20px_50px_-24px_rgba(7,17,29,0.35)] backdrop-blur-xl";

/**
 * The bento that overlaps the bottom of the hero. It states the claim and the
 * three things that make it believable, without any number we cannot back.
 */
export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="relative z-10 -mt-32 px-4 pb-20 sm:-mt-36 sm:px-8 [background-image:linear-gradient(to_bottom,transparent_8rem,var(--color-mist)_8rem)]"
    >
      <Reveal className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-4 lg:grid-rows-2">
        <div className={`${glass} flex flex-col justify-between lg:col-span-2 lg:row-span-2 lg:p-9`}>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper-ink">
            What we do
          </p>
          <div>
            <h2 className="mt-10 font-display text-[clamp(1.7rem,3vw,2.6rem)] font-light leading-[1.1] tracking-[-0.02em] text-ink">
              Drawings in. A Revit model out, built the way your office builds.
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed text-graphite">
              Sketches, DWG plans, point clouds and design data become native
              walls, doors, rooms, families and systems, using your families,
              wall types and standards.
            </p>
          </div>
        </div>

        {pillars.map((p, i) => (
          <div
            key={p.title}
            className={`${glass} ${i === 2 ? "" : ""}`}
            style={{ "--i": i + 1 } as React.CSSProperties}
          >
            <h3 className="font-display text-[1.2rem] font-medium text-ink">{p.title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-graphite">{p.body}</p>
          </div>
        ))}

        <div
          className={`${glass} !bg-night/90 !text-white`}
          style={{ "--i": 4 } as React.CSSProperties}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-copper">
            Compatibility
          </p>
          <p className="mt-3 font-display text-[1.35rem] font-medium leading-snug">
            {compatibility.revit}
          </p>
          <p className="mt-1 text-[14.5px] text-white/70">{compatibility.support} after delivery.</p>
        </div>
      </Reveal>
    </section>
  );
}
