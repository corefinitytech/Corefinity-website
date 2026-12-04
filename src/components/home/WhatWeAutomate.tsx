import { services } from "@/lib/services";

/**
 * Everything we automate, on the home page itself. There are no service pages:
 * a visitor who does not see their task here is told to ask, and we say plainly
 * whether it can be done.
 */
export default function WhatWeAutomate() {
  const available = services.filter((s) => s.status === "available");
  return (
    <section id="what-we-automate" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
          ( What we automate )
        </p>
        <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
          Automation for{" "}
          <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
            the software you use.
          </span>
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/65">
          If a person does it on a computer, again and again, it can usually be
          automated. These are the kinds of work we build. Not listed? Contact us
          and we will tell you whether we can do it.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {available.map((s, i) => (
            <li
              key={s.slug}
              className="rounded-[20px] bg-mist p-6 transition duration-300 hover:-translate-y-0.5"
            >
              <span className="text-[11px] font-medium tracking-[0.18em] text-accent-ink">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-lg font-medium leading-snug tracking-[-0.02em] text-ink">
                {s.name}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink/65">
                {s.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
