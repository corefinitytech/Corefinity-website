import Link from "next/link";

import { ArrowRight } from "./icons";

/** Primary action: the brand blue, square-ish corners, no decoration. */
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "quiet";
  className?: string;
}) {
  const base =
    "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-[14px] font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent-ink text-white hover:bg-deep"
      : "border border-ink/20 text-ink hover:border-ink";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

/** Inline text link with an arrow, for "read more" moments. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-[14px] font-medium text-accent-ink underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/**
 * A page section: a rule above, then a narrow heading column beside a wide
 * content column. The heading column is what lets the page read like a set of
 * drawing notes rather than a stack of centred banners.
 */
export function Section({
  id,
  title,
  lead,
  children,
  tone = "white",
}: {
  id?: string;
  title: string;
  lead?: React.ReactNode;
  children: React.ReactNode;
  tone?: "white" | "mist";
}) {
  return (
    <section
      id={id}
      className={`border-t border-rule px-5 py-16 sm:px-8 sm:py-24 ${
        tone === "mist" ? "bg-mist" : ""
      }`}
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20">
        <div>
          <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
            {title}
          </h2>
          {lead && (
            <div className="mt-4 text-[15px] leading-relaxed text-graphite">
              {lead}
            </div>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
