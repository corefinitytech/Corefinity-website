import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { SocialIcon } from "@/components/SocialIcons";
import { breadcrumbSchema, graph } from "@/lib/schema";
import {
  address,
  founders,
  foundersPublic,
  site,
  socialLinks,
} from "@/lib/site";

const title = "About us: Revit automation team";
const description =
  "CoreFinity Tech builds Revit and BIM automation in Islamabad, Pakistan: checked models, built to your own families and standards, and approved by an engineer.";

export const metadata: Metadata = pageMetadata({
  title: title,
  description,
  path: "/about",
  keywords: ["about CoreFinity Tech","BIM company Islamabad","Revit automation company Pakistan"],
});

const beliefs = [
  {
    title: "Deterministic first",
    body: "Where a rule can do the job, we use a rule. The same drawing gives the same model, and a result can be explained line by line.",
  },
  {
    title: "Checked, not trusted",
    body: "Every element is verified against its source, and the check report says what was not. We would rather list a doubt than hide it.",
  },
  {
    title: "The engineer decides",
    body: "Automation removes repetition. A person approves the model, because the person is accountable for it.",
  },
  {
    title: "Your standards, not ours",
    body: "We build to your families, wall types and naming, so the model looks like the rest of your work.",
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        eyebrow="About"
        title="Revit automation, from Islamabad."
        lead="CoreFinity Tech is a small engineering team that automates the repetitive part of building a Revit model, and leaves the judgement to the engineer."
      />

      <section className="bg-mist px-5 py-16 sm:px-8 sm:py-24">
        <ul className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-2">
          {beliefs.map((b) => (
            <li key={b.title} className="rounded-3xl border border-white/70 bg-white/75 p-7 backdrop-blur-xl">
              <h2 className="font-display text-[1.4rem] font-medium text-ink">{b.title}</h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-graphite">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.02em] text-ink">
            Where to find us
          </h2>
          <div>
            <address className="text-[16px] not-italic leading-relaxed text-ink">
              {site.name}
              <br />
              {address.streetAddress},
              <br />
              {address.addressLocality} {address.postalCode}, {address.countryName}
            </address>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14.5px] font-medium text-ink/75 hover:text-copper-ink"
                  >
                    <SocialIcon network={l.label} className="size-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            {foundersPublic && (
              <ul className="mt-8 grid gap-1 text-[15px] text-ink">
                {founders.map((f) => (
                  <li key={f.name}>{f.name}</li>
                ))}
              </ul>
            )}
            {/* TODO: team photos and short bios, once the team approves them. */}
          </div>
        </div>
      </section>

      <CtaBand name="a product" />
      <JsonLd
        schema={graph(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        )}
      />
    </main>
  );
}
