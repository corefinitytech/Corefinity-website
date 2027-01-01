import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import QuoteForm from "@/components/QuoteForm";
import { breadcrumbSchema, graph } from "@/lib/schema";
import {
  address,
  compatibility,
  site,
  whatsapp,
} from "@/lib/site";

const title = "Book a BIM automation assessment";
const description =
  "Book a free BIM automation assessment with CoreFinity Tech. Tell us your Revit workflow and we will show what can be automated. Email, WhatsApp or the form.";

export const metadata: Metadata = pageMetadata({
  title: title,
  description,
  path: "/contact",
  keywords: ["BIM automation assessment","contact BIM automation","Revit automation consultation"],
});

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        eyebrow="Contact"
        title="Book an Assessment."
        lead="Tell us about your team and the work that repeats. We reply within one business day with how an assessment, and then a scoped pilot, would run."
      />

      <Reveal as="section" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div data-reveal="up" className="grid">
            <QuoteForm />
          </div>

          <aside className="grid content-start gap-4">
            <div data-reveal="up" className="rounded-[28px] bg-mist p-6">
              <h2 className="font-display text-[1.2rem] font-semibold text-ink">Reach us directly</h2>
              <dl className="cascade mt-4 grid gap-4 text-[15px]">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">Email</dt>
                  <dd className="mt-1">
                    <a className="font-medium text-ink underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">WhatsApp</dt>
                  <dd className="mt-1">
                    <a className="font-medium text-ink underline-offset-4 hover:underline" href={whatsapp.href}>
                      {whatsapp.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">Office</dt>
                  <dd className="mt-1 not-italic leading-relaxed text-ink">
                    <address className="not-italic">
                      {address.streetAddress},
                      <br />
                      {address.addressLocality} {address.postalCode}, {address.countryName}
                    </address>
                  </dd>
                </div>
              </dl>
            </div>
            <div data-reveal="up" className="rounded-3xl bg-navy p-6 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-royal">What to expect</p>
              <ul className="cascade mt-4 grid gap-3 text-[14.5px] leading-relaxed text-white/80">
                <li>{compatibility.revit}.</li>
                <li>{compatibility.support}.</li>
                <li>Your drawings stay confidential. We sign an NDA first if you ask.</li>
              </ul>
            </div>
          </aside>
        </div>
      </Reveal>
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        )}
      />
    </main>
  );
}
