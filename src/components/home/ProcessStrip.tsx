import Image from "next/image";

import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui";
import { processSteps } from "@/lib/process";

/**
 * One hotel floor, rendered from the same camera at each step, so the drawing
 * visibly becomes the model. Illustrations, not client projects; the source is
 * brand/renders.
 */
const renders = [
  "Illustration: a hotel floor plan with the repeating beds and bathrooms highlighted in blue",
  "Illustration: one room of the plan built as a 3D model with walls, windows and furniture",
  "Illustration: the modelled room with its dimensions and check marks on the verified elements",
  "Illustration: all four rooms of the plan built as one complete 3D model",
];

const imageProps = {
  width: 1280,
  height: 1000,
  sizes: "(min-width: 1024px) 300px, (min-width: 640px) 45vw, 160px",
};

/**
 * The engagement path on one navy panel. Each step is a render, a point on
 * the shared line and a single sentence; /process carries the detail.
 */
export default function ProcessStrip() {
  return (
    <Reveal as="section" className="px-3 py-10 sm:px-6">
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-12 text-white sm:rounded-[44px] sm:px-14 sm:py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-xl">
            <h2 data-reveal="title" className="font-display text-[clamp(2.2rem,4vw,3.3rem)] font-semibold leading-[1.06]">
              Measure before you <em className="text-sky">commit.</em>
            </h2>
            <p data-reveal="up" className="mt-4 text-[15.5px] leading-relaxed text-white/75">
              It starts with a free assessment. You only roll out what has
              already worked on your own sample.
            </p>
          </div>
          <div data-reveal="up">
            <Button href="/process" variant="light">See how it works</Button>
          </div>
        </div>

        <ol className="mt-10 grid gap-x-6 gap-y-8 [--step:150ms] sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <li
              key={s.name}
              data-reveal="up"
              className="grid grid-cols-[150px_1fr] items-center gap-4 sm:block"
            >
              <div className="relative sm:-mx-3">
                {/* The plan stays underneath while the model rises over it. */}
                {i > 0 && (
                  <Image {...imageProps} src="/images/process/step-1.webp" alt="" className="h-auto w-full" />
                )}
                <Image
                  {...imageProps}
                  src={`/images/process/step-${i + 1}.webp`}
                  alt={renders[i]}
                  className={`h-auto w-full ${i > 0 ? "model-rise absolute inset-0" : ""}`}
                />
              </div>
              <div className="relative sm:mt-5 sm:pt-6">
                {/* Runs across the gap, so the four segments read as one line. */}
                <span
                  aria-hidden
                  className={`step-line absolute left-0 top-0 hidden h-px bg-white/25 sm:block ${
                    ["-right-6", "right-0 lg:-right-6", "-right-6", "right-0"][i]
                  }`}
                />
                <span
                  aria-hidden
                  className="step-badge absolute -top-[5px] left-0 hidden size-[11px] rounded-full bg-sky sm:block"
                />
                <h3 className="font-display text-[1.6rem] font-semibold leading-tight">{s.name}</h3>
                <p className="mt-1.5 max-w-[15rem] text-[14.5px] leading-relaxed text-white/75">{s.lead}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
