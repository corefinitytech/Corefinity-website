import Reveal from "@/components/Reveal";
import { TextLink } from "@/components/ui";
import { processSteps } from "@/lib/process";

export default function ProcessStrip() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper-ink">
          Process
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.06] tracking-[-0.025em] text-ink">
          Pilot, measure, then decide on a rollout.
        </h2>
        <Reveal as="ul" className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-rule bg-rule md:grid-cols-3">
          {processSteps.map((s, i) => (
            <li
              key={s.name}
              className="reveal-item bg-white p-7"
              style={{ "--i": i } as React.CSSProperties}
            >
              <p className="font-mono text-[12px] text-copper-ink">0{i + 1}</p>
              <h3 className="mt-6 font-display text-[1.6rem] font-medium text-ink">{s.name}</h3>
              <p className="mt-2 text-[15px] font-medium text-ink">{s.lead}</p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-graphite">{s.body}</p>
            </li>
          ))}
        </Reveal>
        <div className="mt-8">
          <TextLink href="/process">How a pilot runs</TextLink>
        </div>
      </div>
    </section>
  );
}
