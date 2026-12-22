"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Brand from "./Brand";

/** The logo is the way home, so there is no Home link. */
const links = [
  { label: "Solutions", href: "/products" },
  { label: "Demonstrations", href: "/demonstrations" },
  { label: "How It Works", href: "/process" },
  { label: "About", href: "/about" },
];

/**
 * A floating pill. It is the same white glass over the dark hero and over the
 * light pages, so it never needs to know what is behind it.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between gap-2 rounded-full border border-white/60 bg-white/85 py-2 pl-5 pr-2 shadow-[0_8px_30px_rgba(7,17,29,0.18)] backdrop-blur-xl">
          <Link href="/" aria-label="CoreFinity Tech home" onClick={() => setOpen(false)}>
            <Brand className="h-6 w-auto" priority />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  isActive(l.href)
                    ? "bg-ink text-white"
                    : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden h-10 items-center rounded-full bg-copper px-5 text-[13px] font-semibold text-night transition-colors hover:bg-[#f09a5a] sm:inline-flex"
            >
              Book an Assessment
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="grid size-10 place-items-center rounded-full bg-ink/5 text-ink lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mt-2 grid gap-1 rounded-3xl border border-white/60 bg-white/95 p-3 shadow-[0_8px_30px_rgba(7,17,29,0.18)] backdrop-blur-xl lg:hidden"
          >
            {[...links, { label: "Book an Assessment", href: "/contact" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`rounded-2xl px-4 py-3 text-[15px] font-medium ${
                  isActive(l.href) ? "bg-ink text-white" : "text-ink hover:bg-ink/5"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
