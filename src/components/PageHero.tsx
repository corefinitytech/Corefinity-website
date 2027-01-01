import { Breadcrumbs } from "./PageHeading";

/**
 * Inner page header: a rounded navy card inset in the white page, the same
 * card the home hero uses, so every page opens the same way.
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
    <header className="px-3 pb-4 pt-[84px] sm:px-6">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_45%,#1d5b99_100%)] px-6 py-12 text-white sm:rounded-[40px] sm:px-14 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(142,193,238,0.35),transparent_70%)]"
        />
        <div className="relative">
          <div className="[&_*]:!text-white/60 [&_[aria-current]]:!text-white">
            <Breadcrumbs trail={trail} />
          </div>
          <p className="load-1 mt-8 text-[15px] text-white/75">{eyebrow}:</p>
          <h1 className="load-title mt-2 max-w-3xl font-display text-[clamp(2.4rem,5.2vw,4.4rem)] font-semibold leading-[1.04] tracking-[-0.01em]">
            {title}
          </h1>
          {lead && (
            <div className="load-2 mt-6 max-w-2xl text-[16px] leading-relaxed text-white/75">
              {lead}
            </div>
          )}
          {children && <div className="load-3">{children}</div>}
        </div>
      </div>
    </header>
  );
}
