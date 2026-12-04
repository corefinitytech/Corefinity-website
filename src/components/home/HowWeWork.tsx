import Check from "../Check";
import { agreements } from "@/lib/revit";

/** The commercial terms, stated up front: engagement, ownership, handover. */
export default function HowWeWork() {
  return (
    <section id="how-we-work" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-white sm:px-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
              ( How we work )
            </p>
            <h2 className="mt-4 max-w-md text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
              Plain terms,{" "}
              <span className="bg-gradient-to-r from-accent to-sky bg-clip-text text-transparent">
                stated up front.
              </span>
            </h2>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {agreements.blocks.map((b) => (
              <li
                key={b.title}
                className="rounded-[20px] border border-white/10 bg-white/[0.04] p-6"
              >
                <span className="grid size-7 place-items-center rounded-full bg-sky/25 text-sky">
                  <Check className="size-3.5" />
                </span>
                <h3 className="mt-4 text-lg font-medium tracking-[-0.02em]">
                  {b.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                  {b.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
