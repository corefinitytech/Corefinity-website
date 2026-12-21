import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { breadcrumbSchema, graph } from "@/lib/schema";
import {
  address,
  compatibility,
  site,
  whatsapp,
} from "@/lib/site";

const title = "Contact: book a Revit automation pilot";
const description =
  "Send CoreFinity Tech one drawing and we run a pilot on it. Email, WhatsApp or the form. Revit 2024 to 2027, with 30 days of support.";

export const metadata: Metadata = pageMetadata({
  title: title,
  description,
  path: "/contact",
  keywords: ["book a Revit pilot","contact BIM automation","Revit automation quote"],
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
        title={compatibility.cta + "."}
        lead="Tell us what you have and which product fits. We reply within one business day with how the pilot would run."
      />

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <QuoteForm />

          <aside className="grid content-start gap-4">
            <div className="rounded-3xl border border-white/70 bg-white/75 p-6 backdrop-blur-xl">
              <h2 className="font-display text-[1.2rem] font-medium text-ink">Reach us directly</h2>
              <dl className="mt-4 grid gap-4 text-[15px]">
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
            <div className="rounded-3xl bg-night p-6 text-white">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-copper">What to expect</p>
              <ul className="mt-4 grid gap-3 text-[14.5px] leading-relaxed text-white/80">
                <li>{compatibility.revit}.</li>
                <li>{compatibility.support} after delivery.</li>
                <li>Your drawings stay confidential. We sign an NDA first if you ask.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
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
