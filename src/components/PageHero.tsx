import { Breadcrumbs } from "./PageHeading";

/**
 * Header for inner pages: night ground that matches the home hero, so the
 * floating nav pill reads the same everywhere.
 */
export default function PageHero({
  trail,
  eyebrow,
  title,
  lead,
  children,
}: {
  trail: { name: string; href: string }[];
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-paper px-5 pb-16 pt-32 text-ink sm:px-8 sm:pb-24 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_100%,rgba(229,138,71,0.18),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px]">
        <div className="">
          <Breadcrumbs trail={trail} />
        </div>
        <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.16em] text-copper-ink">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.2rem,5.4vw,4.4rem)] font-light leading-[1.04] tracking-[-0.025em]">
          {title}
        </h1>
        {lead && (
          <div className="mt-6 max-w-2xl text-[17px] leading-relaxed text-graphite">
            {lead}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
