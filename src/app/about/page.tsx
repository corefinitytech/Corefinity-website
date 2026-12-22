import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHeading";
import PlanDrawing from "@/components/PlanDrawing";
import Reveal from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialIcons";
import { TextLink } from "@/components/ui";
import { breadcrumbSchema, graph } from "@/lib/schema";
import {
  address,
  founders,
  foundersPublic,
  site,
  socialLinks,
  whatsapp,
} from "@/lib/site";

const title = "About us: BIM automation engineers";
const description =
  "CoreFinity Tech is an engineering team building BIM and Revit automation for AEC firms worldwide, from Islamabad, Pakistan. A long term automation partner.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/about",
  keywords: [
    "about CoreFinity Tech",
    "BIM automation company",
    "Revit automation engineers",
    "BIM automation partner",
  ],
});

const principles = [
  {
    title: "Rules before guesses",
    body: "Where a rule can do the job, we use a rule. The same input gives the same model, so a result can be repeated, explained and trusted on the next project.",
  },
  {
    title: "Doubt is shown, not hidden",
    body: "Every run ends in a check report. Anything the automation could not confirm is flagged for a person to look at, instead of being quietly drawn in.",
  },
  {
    title: "Your engineers keep the decision",
    body: "Automation takes the repetition away. Approval stays with the engineers who are accountable for the model, and nothing we build pretends otherwise.",
  },
  {
    title: "Your standards, your data",
    body: "We build to your families, templates and naming, so the result looks like the rest of your work. Your drawings and models stay yours and stay confidential.",
  },
];

const expertise = [
  {
    title: "Platform",
    items: ["Revit API", "C# and .NET add-ins", "pyRevit", "Dynamo", "Families and templates"],
  },
  {
    title: "What we start from",
    items: ["DWG drawings", "PDF plans and sketches", "Point cloud scans", "Existing Revit models", "Design basis data"],
  },
  {
    title: "Disciplines",
    items: ["Architectural modelling", "HVAC design and modelling", "Model quality checks", "Documentation and sheets"],
  },
];

const sectionTitle =
  "font-display text-[clamp(1.9rem,3.6vw,3rem)] font-light leading-[1.06] tracking-[-0.025em]";

export default function AboutPage() {
  return (
    <main id="main">
      <header className="relative overflow-hidden bg-paper px-5 pb-16 pt-32 text-ink sm:px-8 sm:pb-24 sm:pt-40">
        <div className="relative mx-auto max-w-[1200px]">
          <Breadcrumbs
            trail={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ]}
          />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.3rem)] font-light leading-[1.03] tracking-[-0.03em]">
                We automate the BIM work your team repeats.
              </h1>
              <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-graphite">
                {site.name} is a small team of engineers building Revit and BIM
                automation for architecture, engineering and construction
                firms. We configure it to how each firm already works, then
                stay to maintain and improve it.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href="/products">See the solutions</TextLink>
                <TextLink href="/process">How we work with you</TextLink>
              </div>
            </div>
            <PlanDrawing className="mx-auto max-w-[560px]" />
          </div>
        </div>
      </header>

      {/* Why the company exists, in one statement and its explanation. */}
      <section className="border-t border-rule px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-[1.18] tracking-[-0.02em] text-ink">
            Most of the hours in a BIM project go into work that has been done
            before.
          </p>
          <div className="grid gap-5 text-[16px] leading-relaxed text-graphite">
            <p>
              Redrawing plans that already exist as CAD. Placing the same rooms
              with the same fixtures. Checking the same things before every
              issue. It is skilled work, and it keeps skilled people from the
              decisions only they can make.
            </p>
            <p>
              We started {site.name} in {site.founded} to automate that work.
              We stay with each firm after rollout, because its standards and
              projects keep changing, and the automation has to change with
              them.
            </p>
          </div>
        </div>
      </section>

      {/* Principles, as an editorial list. Each rule draws in as it arrives. */}
      <section className="bg-night px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${sectionTitle} max-w-2xl`}>How we build it.</h2>
          <Reveal as="ul" className="mt-14">
            {principles.map((p, i) => (
              <li
                key={p.title}
                className="relative grid gap-3 py-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span aria-hidden className="reveal-rule absolute inset-x-0 top-0 h-px bg-white/20" />
                <h3 className="reveal-item font-display text-[1.4rem] font-medium leading-snug">
                  {p.title}
                </h3>
                <p className="reveal-item max-w-xl text-[15.5px] leading-relaxed text-white/80">
                  {p.body}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What the work is made of. */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${sectionTitle} max-w-2xl text-ink`}>
            Revit is where we live.
          </h2>
          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-graphite">
            The platform, the inputs and the disciplines behind our products
            and our custom work.
          </p>
          <Reveal className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {expertise.map((g, i) => (
              <div
                key={g.title}
                className="reveal-item"
                style={{ "--i": i } as React.CSSProperties}
              >
                <h3 className="border-b border-ink pb-3 font-display text-[1.15rem] font-medium text-ink">
                  {g.title}
                </h3>
                <ul className="divide-y divide-rule">
                  {g.items.map((item) => (
                    <li key={item} className="py-3 text-[15.5px] text-graphite">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Where we are. */}
      <section className="bg-mist px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className={`${sectionTitle} text-ink`}>
              Islamabad office, international clients.
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-graphite">
              Assessments, pilots and onboarding all run remotely, so a firm in
              Riyadh, London or Sydney works with us exactly as one in
              Islamabad does. Sample files are exchanged securely, under an NDA
              whenever you need one.
            </p>
            {foundersPublic && (
              <p className="mt-6 text-[15.5px] text-ink">
                Founded by {founders.map((f) => f.name).join(", ")}.
              </p>
            )}
          </div>

          <div className="grid content-start gap-8 text-[15.5px]">
            <address className="not-italic leading-relaxed text-ink">
              {site.name}
              <br />
              {address.streetAddress},
              <br />
              {address.addressLocality} {address.postalCode}, {address.countryName}
            </address>
            <div className="grid gap-1.5">
              <a
                className="w-fit font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-copper-ink"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              <a
                className="w-fit font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-copper-ink"
                href={whatsapp.href}
              >
                WhatsApp {whatsapp.display}
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks
                .filter((l) => l.label !== "WhatsApp")
                .map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[14.5px] text-graphite transition-colors hover:text-ink"
                    >
                      <SocialIcon network={l.label} className="size-4" />
                      {l.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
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
