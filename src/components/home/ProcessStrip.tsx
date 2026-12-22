import Reveal from "@/components/Reveal";
import { Button } from "@/components/ui";
import { processSteps } from "@/lib/process";

/** A large navy feature card: the pitch on the left, the three steps on the right. */
export default function ProcessStrip() {
  return (
    <section className="px-3 py-10 sm:px-6">
      <div className="relative mx-auto grid max-w-[1240px] gap-10 overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-12 text-white sm:rounded-[44px] sm:px-14 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.3rem)] font-semibold leading-[1.06]">
              How it <em className="text-sky">works</em>
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-white/75">
              Measure before you commit. We start with an assessment, run a
              scoped pilot on your own sample, and validate it against how
              your team works today.
            </p>
          </div>
          <div className="mt-8">
            <Button href="/process" variant="light">How it works</Button>
          </div>
        </div>

        <Reveal as="ul" className="grid gap-3">
          {processSteps.map((s, i) => (
            <li
              key={s.name}
              className="reveal-item rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[12px] text-sky">0{i + 1}</span>
                <h3 className="font-display text-[1.7rem] font-semibold">{s.name}</h3>
              </div>
              <p className="mt-2 text-[15px] font-medium text-white">{s.lead}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">{s.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
