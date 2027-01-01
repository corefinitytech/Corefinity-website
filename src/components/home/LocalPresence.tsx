import Reveal from "@/components/Reveal";
import { address, site, whatsapp } from "@/lib/site";

/** Who and where we are, in words a searcher and an answer engine can lift. */
export default function LocalPresence() {
  return (
    <Reveal as="section" id="islamabad" className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p data-reveal="up" className="text-[15px] text-graphite">Where we are:</p>
          <h2 data-reveal="title" className="mt-2 font-display text-[clamp(2.2rem,4vw,3.3rem)] font-semibold leading-[1.06]">
            Revit automation in Islamabad, for <em className="text-royal-ink">firms anywhere.</em>
          </h2>
          <p data-reveal="up" className="mt-5 max-w-xl text-[16px] leading-relaxed text-graphite">
            {site.name} is an engineering team in F-8 Markaz, Islamabad. We work
            with architecture, engineering and BIM firms in Islamabad and
            Rawalpindi, across Pakistan and worldwide. Files travel securely
            and an assessment runs the same way wherever you are.
          </p>
        </div>
        <address data-reveal="up" className="cascade rounded-[28px] bg-mist p-8 not-italic">
          <p className="font-display text-[1.7rem] font-semibold text-ink">{site.name}</p>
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
    </Reveal>
  );
}
