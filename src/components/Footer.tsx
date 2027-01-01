import Link from "next/link";

import Brand from "./Brand";
import ConsentReset from "./ConsentReset";
import Reveal from "./Reveal";
import { SocialIcon } from "./SocialIcons";
import { productsByPriority } from "@/lib/products";
import { address, compatibility, site, socialLinks, whatsapp } from "@/lib/site";

/**
 * Every link here resolves to something that exists. Placeholder hrefs were
 * removed rather than pointed at "#", which reads as an unfinished site and
 * gives crawlers nothing to follow.
 */
const sections = [
  { label: "Solutions", href: "/products" },
  { label: "Demonstrations", href: "/demonstrations" },
  { label: "How it works", href: "/process" },
  { label: "Custom services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
  { label: "Cookie policy", href: "/cookies" },
];

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-paper px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div data-reveal="up" className="max-w-sm">
            <Brand className="h-6 w-auto" />
            <p className="mt-4 text-sm leading-relaxed text-ink/65">
              {site.shortDescription}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block break-words text-sm font-medium text-ink transition hover:text-accent-ink"
            >
              {site.email}
            </a>
            {/* Visible name, address and profiles, matching the structured
                data and the Google Business Profile word for word. */}
            <address className="mt-3 text-sm not-italic leading-relaxed text-ink/60">
              {address.streetAddress},
              <br />
              {address.addressLocality} {address.postalCode},{" "}
              {address.countryName}
            </address>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 transition hover:text-accent-ink"
                  >
                    <SocialIcon network={l.label} className="size-3.5" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-12 gap-y-8">
            <div data-reveal="up">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink/60">
                Explore
              </p>
              <ul className="mt-4 grid gap-2.5">
                {sections.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink/60 transition hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal="up">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink/60">
                Solutions
              </p>
              <ul className="mt-4 grid gap-2.5">
                {productsByPriority.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/products/${s.slug}`}
                      className="text-sm text-ink/60 transition hover:text-ink"
                    >
                      {s.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal="up">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink/60">
                Start
              </p>
              <ul className="mt-4 grid gap-2.5">
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-ink/60 transition hover:text-ink"
                  >
                    Book an Assessment
                  </Link>
                </li>
                <li>
                  <a
                    href={whatsapp.href}
                    className="text-sm text-ink/60 transition hover:text-ink"
                  >
                    WhatsApp {whatsapp.display}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-sm text-ink/60 transition hover:text-ink"
                  >
                    Email us
                  </a>
                </li>
              </ul>
            </div>

            <div data-reveal="up">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink/60">
                Legal
              </p>
              <ul className="mt-4 grid gap-2.5">
                {legalLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink/60 transition hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <ConsentReset
                    label="Cookie settings"
                    className="text-sm [&>button]:font-normal [&>button]:text-ink/60 [&>button]:no-underline [&>button:hover]:text-ink [&>span]:hidden"
                  />
                </li>
              </ul>
            </div>
          </nav>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-6">
          <p className="text-xs text-ink/60">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-ink/60">
            {compatibility.revit}. {compatibility.support}.
          </p>
        </div>
      </div>
    </footer>
  );
}
