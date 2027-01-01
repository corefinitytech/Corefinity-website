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

/** A plain white bar: logo, a few quiet links, one black button. */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="CoreFinity Tech home" onClick={() => setOpen(false)}>
          <Brand className="h-6 w-auto" priority />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative py-1 text-[13.5px] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out ${
                isActive(l.href)
                  ? "font-semibold text-ink after:scale-x-100"
                  : "text-graphite after:scale-x-0 hover:text-ink hover:after:scale-x-100"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-lg bg-ink px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-navy sm:inline-flex"
          >
            Book an Assessment
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg bg-mist text-ink lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="grid animate-[fade-in_0.25s_ease-out] gap-1 border-t border-rule bg-white p-3 lg:hidden">
          {[...links, { label: "Book an Assessment", href: "/contact" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-lg px-4 py-3 text-[15px] ${
                isActive(l.href) ? "bg-mist font-semibold text-ink" : "text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
