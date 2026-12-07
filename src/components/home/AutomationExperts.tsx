import Link from "next/link";

import { ArrowRight } from "../icons";

/**
 * A plain definition of who we are, placed high on the page. Its first
 * sentence is the one search engines and AI assistants quote.
 */
export default function AutomationExperts() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-title"
      className="px-4 pb-20 sm:px-6 sm:pb-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
            ( Who we are )
          </p>
          <h2
            id="who-we-are-title"
            className="mt-4 max-w-md text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink"
          >
            Software engineers,{" "}
            <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
              start to finish.
            </span>
          </h2>
        </div>

        <div className="grid gap-5 text-[15px] leading-relaxed text-ink/70">
          <p>
            <strong className="font-medium text-ink">
              CoreFinity Tech is a software development company in Islamabad,
              Pakistan, working with clients worldwide.
            </strong>{" "}
            We design and build{" "}
            <Link href="/services/web-development" className="text-accent-ink underline-offset-4 hover:underline">websites and web apps</Link>,{" "}
            <Link href="/services/mobile-app-development" className="text-accent-ink underline-offset-4 hover:underline">mobile apps</Link>,{" "}
            <Link href="/services/backend-api-development" className="text-accent-ink underline-offset-4 hover:underline">backends and APIs</Link>,{" "}
            <Link href="/services/automation" className="text-accent-ink underline-offset-4 hover:underline">Revit, BIM and software automation</Link>{" "}
            and{" "}
            <Link href="/services/iot-hardware-development" className="text-accent-ink underline-offset-4 hover:underline">software for connected devices</Link>.
          </p>
          <p>
            We are also automation experts. Most of our automation work is in
            Revit and BIM, and we automate repetitive work in any other
            software too: spreadsheets, business processes, data and
            integrations.
          </p>
          <p>
            The same engineers plan, design, build and support your product, so
            nothing is lost between a sales team and a development team. We
            work from a written scope, show progress on a live link, and test
            before anything reaches your users.
          </p>
          <p>
            When the work is done, you own all of it: the code, the designs,
            the accounts and the documentation.
          </p>
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-accent-ink"
          >
            See our case studies
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
