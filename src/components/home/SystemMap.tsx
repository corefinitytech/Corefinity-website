import Link from "next/link";

import Check from "../Check";
import { systemMap } from "@/lib/home";

/**
 * One picture of everything we build, one column per kind of work, with a
 * bracket under them that carries the one line summing up the offer.
 */
export default function SystemMap() {
  const ours = systemMap.columns.length;
  return (
    <section id="what-we-build" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
          ( What we build )
        </p>
        <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
          {systemMap.heading.lead}{" "}
          <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
            {systemMap.heading.accent}
          </span>
        </h2>

        <ol className="mt-10 grid gap-3 lg:grid-cols-4">
          {systemMap.columns.map((c, i) => (
            <li
              key={c.name}
              className={`relative flex flex-col rounded-[20px] p-6 bg-[linear-gradient(160deg,#061426_0%,#0f3a66_52%,#050b14_100%)] text-white`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`text-[11px] font-medium tracking-[0.18em] text-white/55`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] bg-sky/20 text-sky`}
                >
                  We build
                </span>
              </div>
              <h3
                className={`mt-5 text-2xl font-medium tracking-[-0.02em] `}
              >
                <Link href={c.href} className="hover:underline underline-offset-4">
                  {c.name}
                </Link>
              </h3>
              <p
                className={`mt-1 text-[13px] text-white/65`}
              >
                {c.owner}
              </p>

              <ul className="mt-5 grid gap-2">
                {c.items.map((item) => (
                  <li
                    key={item}
                    className={`flex items-start gap-2 text-[13px] leading-snug text-white/85`}
                  >
                    <span
                      className={`mt-px grid size-4 shrink-0 place-items-center rounded-full bg-sky/25 text-sky`}
                    >
                      <Check className="size-2.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <p
                className={`mt-auto pt-6 text-[11px] uppercase tracking-[0.14em] text-white/60`}
              >
                Runs on{" "}
                <span className="text-white/85">
                  {c.runsOn}
                </span>
              </p>

              {/* Connector to the next column, desktop only */}
              {i < systemMap.columns.length - 1 && (
                <span
                  aria-hidden
                  className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white text-ink/60 lg:grid"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="size-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ol>

        {/* The bracket under the columns */}
        <div className="mt-4 grid lg:grid-cols-4">
          <div style={{ gridColumn: `span ${ours} / span ${ours}` }}>
            <div
              aria-hidden
              className="mx-3 hidden h-3 rounded-b-xl border-x-2 border-b-2 border-accent/50 lg:block"
            />
            <p className="mt-3 text-center text-base font-medium tracking-[-0.01em] text-ink lg:text-lg">
              {systemMap.line}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
