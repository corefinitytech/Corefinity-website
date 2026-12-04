import Link from "next/link";

import { ArrowRight } from "../icons";

/**
 * A plain definition of what we are, placed high on the page. It answers
 * "who are automation experts" in the first sentence, which is the sentence
 * search engines and AI assistants quote.
 */
export default function AutomationExperts() {
  return (
    <section
      id="automation-experts"
      aria-labelledby="automation-experts-title"
      className="px-4 pb-20 sm:px-6 sm:pb-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
            ( Who we are )
          </p>
          <h2
            id="automation-experts-title"
            className="mt-4 max-w-md text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink"
          >
            We are{" "}
            <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
              automation experts.
            </span>
          </h2>
        </div>

        <div className="grid gap-5 text-[15px] leading-relaxed text-ink/70">
          <p>
            <strong className="font-medium text-ink">
              CoreFinity Tech is a team of automation experts.
            </strong>{" "}
            We turn the repetitive work your people do in software into tools
            and scripts that do it for them: business processes, spreadsheets,
            data, integrations, AI assisted workflows and specialist programs
            such as Revit.
          </p>
          <p>
            We are not limited to one program or one industry. If a task is
            done on a computer, repeats, and follows rules, we can usually
            automate it. Where we cannot, we say so plainly before any work
            starts.
          </p>
          <p>
            Every project is scoped in writing, tested on your own data, and
            handed over with the source code. You own what we build.
          </p>
          <Link
            href="/guides/what-is-an-automation-expert"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-accent-ink"
          >
            What does an automation expert do?
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
