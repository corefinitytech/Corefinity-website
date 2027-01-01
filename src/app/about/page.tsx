import type { Metadata } from "next";

import { pageMetadata } from "@/lib/meta";

import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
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
  "font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold leading-[1.06] tracking-[-0.02em]";

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        trail={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        eyebrow="About"
        title="We automate the BIM work your team repeats."
        lead={
          <>
            {site.name} is a small team of engineers building Revit and BIM
            automation for architecture, engineering and construction firms.
            We configure it to how each firm already works, then stay to
            maintain and improve it.
          </>
        }
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 [&_a]:!text-white">
          <TextLink href="/products">See the solutions</TextLink>
          <TextLink href="/process">How we work with you</TextLink>
        </div>
      </PageHero>

      {/* Why the company exists, beside a plan that drafts itself. */}
      <Reveal as="section" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p data-reveal="title" className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-ink">
              Most of the hours in a BIM project go into work that has been
              done before.
            </p>
            <div data-reveal="up" className="mt-6 grid gap-5 text-[16px] leading-relaxed text-graphite">
              <p>
                Redrawing plans that already exist as CAD. Placing the same
                rooms with the same fixtures. Checking the same things before
                every issue. It is skilled work, and it keeps skilled people
                from the decisions only they can make.
              </p>
              <p>
                We started {site.name} in {site.founded} to automate that
                work. We stay with each firm after rollout, because its
                standards and projects keep changing, and the automation has
                to change with them.
              </p>
            </div>
          </div>
          <div data-reveal="up" className="rounded-[28px] bg-mist p-6 sm:p-8">
            <PlanDrawing className="mx-auto max-w-[520px]" />
          </div>
        </div>
      </Reveal>

      {/* Principles, on a navy card like the rest of the site. */}
      <Reveal as="section" className="px-3 py-6 sm:px-6">
        <div className="mx-auto max-w-[1240px] rounded-[32px] bg-[linear-gradient(120deg,#0a2140_0%,#0d2b4e_50%,#1d5b99_100%)] px-6 py-14 text-white sm:rounded-[44px] sm:px-14 sm:py-16">
          <h2 data-reveal="title" className={`${sectionTitle} max-w-2xl`}>
            How we <em className="text-sky">build it.</em>
          </h2>
          <ul className="mt-10">
            {principles.map((p) => (
              <li
                key={p.title}
                className="relative grid gap-3 py-7 md:grid-cols-[0.9fr_1.1fr] md:gap-12"
              >
                <span data-reveal="rule" aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/20" />
                <h3 data-reveal="up" className="font-display text-[1.5rem] font-semibold leading-snug">
                  {p.title}
                </h3>
                <p data-reveal="up" className="max-w-xl text-[15.5px] leading-relaxed text-white/75">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* What the work is made of. */}
      <Reveal as="section" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <h2 data-reveal="title" className={`${sectionTitle} max-w-2xl text-ink`}>
            Revit is where we <em className="text-royal-ink">live.</em>
          </h2>
          <p data-reveal="up" className="mt-5 max-w-xl text-[16px] leading-relaxed text-graphite">
            The platform, the inputs and the disciplines behind our products
            and our custom work.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {expertise.map((g) => (
              <div
                key={g.title}
                data-reveal="up"
                className="rounded-[28px] bg-mist p-7"
              >
                <h3 className="font-display text-[1.4rem] font-semibold text-ink">{g.title}</h3>
                <ul className="cascade mt-4 divide-y divide-rule">
                  {g.items.map((item) => (
                    <li key={item} className="py-2.5 text-[15px] text-graphite">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Where we are. */}
      <Reveal as="section" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 data-reveal="title" className={`${sectionTitle} text-ink`}>
              Islamabad office, <em className="text-royal-ink">international clients.</em>
            </h2>
            <p data-reveal="up" className="mt-6 max-w-xl text-[16px] leading-relaxed text-graphite">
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

          <div data-reveal="up" className="grid content-start gap-7 rounded-[28px] bg-mist p-7 text-[15.5px]">
            <address className="not-italic leading-relaxed text-ink">
              {site.name}
              <br />
              {address.streetAddress},
              <br />
              {address.addressLocality} {address.postalCode}, {address.countryName}
            </address>
            <div className="grid gap-1.5">
              <a
                className="w-fit font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-royal"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
              <a
                className="w-fit font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-royal"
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
      </Reveal>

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
