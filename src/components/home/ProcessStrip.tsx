import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui";
import { processSteps } from "@/lib/process";

/**
 * A navy feature card: the pitch and button across the top, then the four
 * steps side by side, joined by a line so they read as one path.
 */
export default function ProcessStrip() {
  return (
    <section className="px-3 py-10 sm:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-12 text-white sm:rounded-[44px] sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-32 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(142,193,238,0.25),transparent_70%)]"
        />

        <div className="relative flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.3rem)] font-semibold leading-[1.06]">
              How it <em className="text-sky">works</em>
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-white/75">
              Measure before you commit. We start with an assessment, run a
              scoped pilot on your own sample, and validate it against how
              your team works today.
            </p>
          </div>
          <Button href="/process" variant="light">How it works</Button>
        </div>

        <Reveal as="ul" className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* The path the four steps share, behind the number badges. */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-[26px] right-[26px] top-[26px] hidden h-px bg-white/20 lg:block"
          />
          {processSteps.map((s, i) => (
            <li
              key={s.name}
              className="reveal-item relative flex flex-col rounded-[28px] border border-white/15 bg-white/[0.06] p-6 pt-5 backdrop-blur"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="relative grid size-[52px] place-items-center rounded-full bg-sky font-mono text-[14px] font-semibold text-navy ring-8 ring-[#0d2b4e]/40">
                0{i + 1}
              </span>
              <h3 className="mt-6 font-display text-[1.8rem] font-semibold leading-tight">{s.name}</h3>
              <p className="mt-2 text-[15px] font-medium text-white">{s.lead}</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">{s.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
