import Link from "next/link";

import { ArrowRight } from "../icons";
import { guides } from "@/lib/guides";

/** Internal links from the home page to every guide, so none is orphaned. */
export default function GuidesTeaser() {
  return (
    <section id="guides" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
              ( Guides )
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
              Automation,{" "}
              <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
                explained plainly
              </span>
            </h2>
          </div>
          <Link
            href="/guides"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-accent-ink"
          >
            All guides
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="group flex h-full flex-col rounded-[20px] bg-mist p-6 transition duration-300 hover:-translate-y-0.5"
              >
                <span className="text-lg font-medium leading-snug tracking-[-0.02em] text-ink">
                  {g.title}
                </span>
                <span className="mt-2 text-[13px] leading-relaxed text-ink/65">
                  {g.excerpt}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-accent-ink">
                  Read the guide
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
