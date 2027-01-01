import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui";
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
    body: "Every output is reviewable and exceptions are flagged. The tool does the repetition, and your engineers keep the approval.",
  },
];

function Star() {
  return (
    <svg data-reveal="star" viewBox="0 0 24 24" aria-hidden className="mx-auto size-7 text-royal-ink">
      <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

/**
 * The statement section: centred copy, a star, and two rounded cards at the
 * edges that bleed off the page, with the three promises underneath.
 */
export default function WhatWeDo() {
  return (
    <Reveal as="section" id="what-we-do" className="relative px-3 pb-8 pt-16 sm:px-6 sm:pt-20">
      {/* Same width as the hero card above, so the two photo cards sit on its
          left and right edges. The right one is taller and sits lower. */}
      <div className="relative mx-auto grid max-w-[1240px] items-start gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)_minmax(0,300px)] lg:gap-12">
        <div data-reveal="photo-up" className="relative hidden h-[360px] overflow-clip rounded-[36px] lg:block">
          <Image
            src="/images/bim-workspace.jpg"
            alt="A Revit model on screen beside printed floor plans and a scale ruler"
            fill
            sizes="300px"
            className="photo-drift object-cover"
          />
        </div>

        <div className="mx-auto max-w-[520px] pt-4 text-center lg:pt-10">
          <Star />
          <h2 data-reveal="title" className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-semibold leading-[1.06]">
            If you can draw it, we can <em className="text-royal-ink">model it.</em>
          </h2>
          <p data-reveal="up" className="mx-auto mt-6 max-w-md text-[15.5px] leading-relaxed text-graphite">
            Sketches, DWG plans, point clouds and design data become native
            walls, doors, rooms, families and systems in Revit, using your
            families, wall types and standards. {compatibility.revit}.
          </p>
          <div data-reveal="up" className="mt-8">
            <Button href="/contact">{compatibility.cta}</Button>
          </div>
        </div>

        <div data-reveal="photo-down" className="relative hidden h-[460px] overflow-clip rounded-[36px] lg:mt-24 lg:block">
          <Image
            src="/images/building-site.jpg"
            alt="A concrete frame building under construction at golden hour"
            fill
            sizes="300px"
            className="photo-drift object-cover"
          />
        </div>
      </div>

      <div className="relative mx-auto mt-20 max-w-[1100px]">
        <span data-reveal="rule" aria-hidden className="absolute inset-x-0 top-0 h-px bg-rule" />
        <ul className="grid gap-8 pt-10 md:grid-cols-3">
        {pillars.map((p) => (
          <li key={p.title} data-reveal="up">
            <h3 className="font-display text-[1.7rem] font-semibold leading-tight text-ink">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite">{p.body}</p>
          </li>
        ))}
        </ul>
      </div>
    </Reveal>
  );
}
