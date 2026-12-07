import Link from "next/link";

import CardNotch, { CardAction } from "../CardNotch";
import { services } from "@/lib/services";

const surfaces = [
  "bg-[radial-gradient(120%_120%_at_20%_15%,#1880d8_0%,#0f4c93_38%,#0d1a33_74%,#080b18_100%)]",
  "bg-[linear-gradient(160deg,#061426_0%,#0f3a66_52%,#050b14_100%)]",
  "bg-[linear-gradient(140deg,#14161a_0%,#1a1d23_60%,#123a6b_100%)]",
  "bg-[linear-gradient(105deg,#05070f_0%,#0d2a52_45%,#1868c8_82%,#18a8e8_100%)]",
  "bg-[radial-gradient(130%_130%_at_80%_20%,#18a8e8_0%,#1570bc_36%,#0d2c56_100%)]",
];

/**
 * The services, high on the home page. Each card leads to its own page, which
 * carries the detail and the structured data for that service.
 */
export default function HomeServices() {
  return (
    <section id="services" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink/60">
              ( Services )
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
              What we{" "}
              <span className="bg-gradient-to-r from-deep to-sky bg-clip-text text-transparent">
                build for you
              </span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start rounded-full border border-black/10 px-5 py-2.5 text-[13px] font-medium text-ink/80 transition hover:border-ink hover:text-ink sm:self-auto"
          >
            All services
          </Link>
        </div>

        <ul className="mt-10 grid gap-3 md:grid-cols-6">
          {services.map((s, i) => (
            <li
              key={s.slug}
              className={i < 3 ? "md:col-span-2" : "md:col-span-3"}
            >
              <Link
                href={`/services/${s.slug}`}
                className={`group relative isolate flex h-full min-h-[260px] flex-col overflow-hidden rounded-[20px] px-6 pt-6 text-white transition duration-300 hover:-translate-y-0.5 ${surfaces[i % surfaces.length]}`}
              >
                <span className="text-[11px] font-medium tracking-[0.18em] text-white/50">
                  0{i + 1}
                </span>
                <h3 className="mt-5 text-xl font-medium leading-snug tracking-[-0.02em]">
                  {s.name}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[13px] leading-relaxed text-white/75">
                  {s.summary}
                </p>
                <CardAction label={s.navLabel} dark />
                <CardNotch />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
