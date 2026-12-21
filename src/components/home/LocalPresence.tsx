import { address, site, whatsapp } from "@/lib/site";

/** Who and where we are, in words a searcher and an answer engine can lift. */
export default function LocalPresence() {
  return (
    <section id="islamabad" className="bg-mist px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-copper-ink">
            Where we are
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.06] tracking-[-0.025em] text-ink">
            Revit automation in Islamabad, for firms anywhere.
          </h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-graphite">
            {site.name} is an engineering team in F-8 Markaz, Islamabad. We work
            with architecture, engineering and BIM firms in Islamabad and
            Rawalpindi, across Pakistan and worldwide. Files travel securely
            and a pilot runs the same way wherever you are.
          </p>
        </div>
        <address className="rounded-3xl border border-white/70 bg-white/75 p-7 not-italic backdrop-blur-xl">
          <p className="font-display text-[1.2rem] font-medium text-ink">{site.name}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-graphite">
            {address.streetAddress},
            <br />
            {address.addressLocality} {address.postalCode}, {address.countryName}
          </p>
          <p className="mt-4 grid gap-1 text-[15px]">
            <a className="font-medium text-ink underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="font-medium text-ink underline-offset-4 hover:underline" href={whatsapp.href}>
              WhatsApp {whatsapp.display}
            </a>
          </p>
        </address>
      </div>
    </section>
  );
}
