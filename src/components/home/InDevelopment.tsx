import Link from "next/link";

import { ArrowRight } from "../icons";
import { inDevelopment } from "@/lib/revit";

/**
 * Said plainly and kept out of the offer above it: these are not available.
 * Every line on this section says "in development" so nobody can read it as a
 * product they can order today.
 */
export default function InDevelopment() {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
          ( {inDevelopment.heading} )
        </p>
        <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
          Three things we are building,{" "}
          <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
            not yet available
          </span>
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/65">
          {inDevelopment.line}
        </p>

        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {inDevelopment.items.map((i) => (
            <li
              key={i.name}
              className="flex flex-col rounded-[20px] border border-dashed border-black/20 bg-white p-6"
            >
              <span className="w-fit rounded-full bg-mist px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/65">
                In development
              </span>
              <h3 className="mt-5 text-xl font-medium tracking-[-0.02em] text-ink">
                {i.name}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink/65">
                {i.body}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink/65">
          {inDevelopment.note}{" "}
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 font-medium text-accent-ink"
          >
            Ask where it stands
            <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </p>
      </div>
    </section>
  );
}
