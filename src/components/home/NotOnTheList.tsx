import Link from "next/link";

import { ArrowRight } from "../icons";

/** A quiet strip for anything that is not on the list above. */
export default function NotOnTheList() {
  return (
    <section
      aria-label="Custom requests"
      className="px-4 pb-20 sm:px-6 sm:pb-24"
    >
      <div className="mx-auto grid max-w-7xl gap-8 border-y border-black/[0.07] py-8 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-center lg:gap-12">
        <p className="max-w-md text-sm leading-relaxed text-ink/65">
          Our services are where we are strongest, not the edge of what we
          will build. If it runs on a screen, a server or a device, ask us.
        </p>

        <Link
          href="/contact"
          className="group flex flex-col rounded-[20px] bg-mist p-6 transition duration-300 hover:-translate-y-0.5"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent-ink">
            Custom requests
          </span>
          <span className="mt-3 text-lg font-medium leading-snug tracking-[-0.02em] text-ink">
            We build around your business, not a fixed product.
          </span>
          <span className="mt-2 text-[13px] leading-relaxed text-ink/65">
            Describe what you need and we reply with a written scope, or tell
            you plainly that we are not the right team.
          </span>
          <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-ink">
            Contact us
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  );
}
