# Corefinity.tech revamp: Phase 0 audit and plan

Branch: `revamp/automation-partner` (from `main` @ `1b74672`, which is what corefinity.tech serves today).
Date: 2026-12-22. Status: **awaiting owner approval. Nothing beyond this document has been changed.**

Items marked **[OWNER]** need a decision or evidence from you. Items marked **[LEGAL]** need legal review before publishing.

---

## 1. Existing architecture

| Area | Finding |
| --- | --- |
| Framework | Next.js 16.3.5 App Router, React 19.2.3, React Compiler on, TypeScript, `src/` layout |
| Styling | Tailwind CSS 4 with tokens in `src/app/globals.css`: `ink`, `paper`, `mist`, `night`, `graphite`, `rule`, `copper`/`copper-ink` (orange), `accent`/`deep`/`sky` (blue), `coral` (errors). Fonts are Archivo (display), IBM Plex Sans and Plex Mono |
| Package manager | npm (`package-lock.json`), Node 22 in CI |
| Hosting | Vercel (per README and privacy policy). No `vercel.json`. Every page is statically prerendered except `/api/brief`, `/api/indexnow` and `/indexnow-key.txt` |
| Routes | `/`, `/products`, `/products/[slug]` (6 products), `/services`, `/process`, `/about`, `/contact`, `/privacy`, `/terms`, `/cookies`, `/llms.txt`, `/llms-full.txt`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml` |
| Content model | Already data-driven: `src/lib/products.ts` (catalog with an `available`/`pilot`/`in-development` status), `services.ts`, `process.ts`, `faqs.ts`. Static facts live in `site.ts`, which feeds metadata, schema, sitemap and llms.txt |
| Shared components | `Navbar` (floating pill), `Footer`, `PageHero`, `PageHeading`, `CtaBand`, `ProductTile`, `ProductArt` (SVG drawings per product), `ProductDiagram`, `FaqAccordion`, `Reveal` (scroll reveal), `Select` (accessible listbox), `ui.tsx` (`Button`, `TextLink`), `LegalLayout`, `HeroBuilding` (canvas isometric build animation, reduced-motion aware, pauses offscreen) |
| Contact | `QuoteForm` (client) posts multipart to `/api/brief`, which uses nodemailer over SMTP (Namecheap Private Email). Fields: name, email, product or service, overview, software, plus an optional 4 MB file attachment (PDF, image or Word) that is emailed to the inbox. Honeypot, in-memory per-IP rate limit (5/min), HTML escaping, length limits, CRLF-safe headers (nodemailer object form). Returns 503 if SMTP is not configured, so leads are never silently dropped. 16 route tests |
| Database | **None.** A lead exists only as an email |
| Booking | **None.** "Book a pilot" links to `/contact` |
| Analytics | GA4. The tag is not rendered at all until the visitor opts into analytics. Events: `generate_lead` and `contact_click`. Withdrawing consent sets `ga-disable-<id>` |
| Consent | `localStorage` store (`corefinity.consent` v1) with categories necessary, analytics and marketing. The marketing category exists but nothing uses it yet. The banner offers accept, reject and customise, and the footer has a reset control |
| SEO | Per-page metadata helper (`lib/meta.ts`), canonicals, a JSON-LD graph (Organization/LocalBusiness, WebSite, Service, FAQPage, BreadcrumbList), a generated OG image, an IndexNow ping, `llms.txt`, and 15 sitemap URLs. Tests assert that the schema makes no unverifiable claims |
| Security headers | CSP (`frame-src 'none'`, `form-action 'self'`), HSTS preload, nosniff, `X-Frame-Options` DENY, a strict Permissions-Policy and COOP |
| Redirects | `next.config.ts` sends old agency/hardware `/services/*` to `/services` or `/`, and `/blog/*`, `/guides/*`, `/case-studies/*` and `/work` to `/` |
| CI | GitHub Actions: typecheck, lint, test, build, then Lighthouse CI with budgets |
| Env vars | `NEXT_PUBLIC_SITE_URL`, `SMTP_HOST/PORT/USER/PASS`, `BRIEF_TO_EMAIL`, `NEXT_PUBLIC_GOOGLE/BING_SITE_VERIFICATION`, `INDEXNOW_KEY`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`. `.env.example` holds no secrets (the IndexNow key and GA ID are public by design) |

### Regression baseline (2026-12-22)

| Check | Result |
| --- | --- |
| `npm ci` | OK |
| `npm run lint` | OK, 0 problems |
| `npm test` | 70/70 passed (6 files) |
| `npm run typecheck` | OK (after clearing a stale `.next/` cache left by another branch) |
| `npm run build` | OK, 28 routes |
| Rendered check (Playwright, reduced motion, 1440 and 390 px) on `/`, `/contact`, `/products/dwg-to-revit` | No horizontal overflow. Layout intact. The mobile homepage is ~9,600 px tall |

---

## 2. Current website: strengths and weaknesses

**Keep**
- A clean, credible visual system: floating nav, paper and mist surfaces, night bands, copper CTAs, the drawing grid, the per-product SVG art, and the `HeroBuilding` animation.
- An honesty culture that is already in the code: statuses exist, limits sections exist, and schema tests forbid fake ratings.
- A data-driven catalog with single sources of truth, so most of the brief is an extension, not a rewrite.
- Solid accessibility basics: skip target `#main`, `aria-current`, an accessible listbox, reduced motion, and AA contrast floors documented in the README.
- Consent-first analytics, security headers and the lead-loss guard (503 instead of a silent drop).

**Fix**
1. "30 days of support after delivery" appears in **8 places** (`site.ts` `compatibility.support`, `process.ts` ×3, `faqs.ts`, `products.ts`, `contact/page.tsx`, `llms.ts`, `WhatWeDo`, `ClosingCta`). This conflicts with the subscription model (brief issue A).
2. All six products get equal weight on the homepage ("Six products for the work that repeats") (B).
3. **Status is stored but never shown.** The product pages, tiles and products overview render no readiness label, so "in development" HVAC Builder looks as finished as DWG to Revit.
4. There are no demonstrations, recordings or benchmark slots anywhere (C).
5. The contact form does not qualify leads (no company, country, role, team size, urgency or budget), and there is no booking (D, booking).
6. There is no subscription offer, no ROI calculator and no partner or beta flow (E, F, G).
7. `CtaBand` always links to bare `/contact`, so the product context is lost and the visitor must reselect it.
8. The H1 and title lead with "in Islamabad" and a whole homepage section is local. This reads as a local vendor rather than an international partner.
9. The mobile homepage is long, mostly because of the six-tile grid and three stacked process cards.

---

## 3. Content and commercial inconsistencies (vs the brief)

| # | Where | Current claim | Conflict | Action |
| --- | --- | --- | --- | --- |
| C1 | 8 files (above) | 30 days of support after delivery | Model is an ongoing subscription with maintenance | Replace with subscription language. Keep a separate line for one-time projects whose support period is "per proposal" |
| C2 | `services.ts` (C# add-ins) and `servicesFaqs` | "…test it on your own template and hand over the source" | H: subscription platform is proprietary | Say source transfer applies only to separately commissioned custom software and only where the contract says so |
| C3 | `terms` §Ownership | Hands over "repositories, design source files, environment configuration and the database" | Agency-era web-project wording, and it implies ownership of everything | **[LEGAL]** Rewrite into licence (subscription) vs commissioned work vs customer data |
| C4 | `terms` §Payment and §Quotes | Fixed price against fixed scope, app store fees, language model usage | Agency leftovers. Says nothing about subscriptions | **[LEGAL]** Add subscription, pilot and early-access sections |
| C5 | `terms` §Support | "your code is yours to maintain" | Not true for licensed modules | **[LEGAL]** |
| C6 | `privacy` §What we collect | "Those four fields are the whole of it" | The form also collects software details and an optional file, and the new form adds more | Rewrite to match the actual fields, storage and processors |
| C7 | `privacy` | "There is no account system" | True today. Becomes false if a partner portal is added | Update in Phase 5 |
| C8 | Contact form | Optional drawing upload, emailed in plain form to the inbox | Brief: do not require confidential uploads to book, and arrange secure exchange after NDA | **Recommend removing the upload** from the assessment form |
| C9 | `products.ts` HVAC Builder | "ASHRAE 62.1 ventilation", "RTS cooling loads", "equal friction" sized ducts, and the "ASHRAE 62.1 · RTS" card label | Standards must be shown only after verification | **[OWNER]** Confirm which are implemented and tested. Until then present them as "planned rule sets" |
| C10 | `products.ts` DWG to Revit | Status `available`. Claims a QA check report and saved layer maps | Must be evidenced. Keep the "plan drawings only" limit until V2 is proven | **[OWNER]** Confirm what is actually delivered today |
| C11 | `products.ts` Scan to BIM | Status `available`. "LOD 200 to 400", "automation doing the repetitive work" | Brief: separate the assisted service from the developing automation | Status becomes `assisted-service`, with the pipe finder as a separate in-development capability. **[OWNER]** confirm the LOD range |
| C12 | Sketch to BIM | "Live editor" and "Check score" | Unverified | **[OWNER]** evidence or downgrade |
| C13 | Global copy | "Every element is verified", "Nothing leaves our hands until an engineer has reviewed it", "Deterministic" | Under a subscription the customer runs the tool, so Corefinity's engineer does not approve every output. "Every element verified" is a strong absolute | Reword: outputs are reviewable, exceptions are flagged, and the customer's engineers approve |
| C14 | `site.ts` compatibility | "Revit 2024 to 2027" applied to everything | J: verify per module | Move it into the per-product `revitVersions` field. **[OWNER]** fill it in |
| C15 | Contact page | "We reply within one business day" | An operational commitment | **[OWNER]** keep or soften |
| C16 | FAQ "Does CoreFinity Tech use AI…" | "Not a model that guesses" | The Family Generator and Sketch to BIM image reading may use ML | **[OWNER]** confirm |
| C17 | `Redesign.md` (repo root) | The old connected-devices/IoT brief | Hardware leftover (K). Not deployed, but it misleads contributors | Delete or move to `docs/archive/` |
| C18 | README | Mentions `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` and "Fillet", "HeroBanner" | Stale. The code uses GA4 | Update in Phase 8 |
| C19 | Brand name | The site uses "CoreFinity Tech" (matches the Google Business Profile). The brief says "Corefinity" | Consistency | **[OWNER]** Recommend keeping "CoreFinity Tech" for entity matching |

No hardware or IoT content is left in the live pages, metadata or sitemap. It survives only in redirects, `Redesign.md`, and git history.

---

## 4. Proposed information architecture

The brief's architecture is adopted with the existing URLs kept.

```
Header:  [logo → /]  Solutions  Demonstrations  How It Works  About   [Book an Assessment]
                       /products  /demonstrations  /process    /about   /contact
Footer:  Solutions (flagships + "All solutions") · Services · Guides · Contact · Legal · socials
```

| Route | Status | Notes |
| --- | --- | --- |
| `/` | rewrite | See §5 |
| `/products` | rework | "Automation solutions" overview, grouped by readiness |
| `/products/dwg-to-revit` | keep URL | Name becomes "Architectural CAD-to-BIM (DWG to Revit)". The URL keeps its equity |
| `/products/hvac-builder` | keep | |
| `/products/hvac-qa-qc` | **new** | **[OWNER]** Content and status needed. Defaults to "In development" |
| `/products/sketch-to-bim`, `/products/scan-to-bim`, `/products/family-generator`, `/products/module-automation` | keep | Moved down to "More solutions" |
| `/services` | keep | Custom automation and separately scoped services. The source-handover wording is fixed |
| `/demonstrations` | **new** | Library, empty state until real assets exist |
| `/process` | rework | Four steps |
| `/about` | light rework | |
| `/contact` | rework | Two-step assessment application. Accepts `?solution=<id>` and UTM parameters |
| `/contact/thanks` (or in-page state) | new | Booking link for qualified leads, manual-review message for others |
| `/guides/[slug]` | **restore** | 3 Revit guides that existed between 2026-12-04 and 2026-12-21: `what-is-revit-automation`, `dynamo-vs-pyrevit-vs-revit-addins`, `cad-to-bim-autocad-to-revit` |
| `/partners/apply` | **new, private** | Invite only, noindex, not linked |
| `/beta/apply` | **new, private** | Same invitation engine |
| `/privacy`, `/terms`, `/cookies` | revise | **[LEGAL]** |

"Services" moves out of the header (the brief's nav has five items). It stays reachable from Solutions, the footer and product pages.

---

## 5. Homepage wireframe and content

Target: about 60% of today's mobile length. The local section and the six-tile grid are removed from the homepage.

```
┌ NAV (floating pill) ─────────────────────────────────────────────┐
│ 1 HERO                                                           │
│   eyebrow: BIM & Revit automation for AEC firms · worldwide      │
│   H1: Your dedicated BIM automation partner.                     │
│   sub: Automate repetitive modelling, documentation and QA       │
│        around your firm's Revit workflows.                       │
│   [Book an Assessment]  [Watch Demonstrations]                   │
│   right: HeroBuilding + caption "Illustration of a model being   │
│          assembled. Not a product recording."                    │
│   (if a verified video exists: a "Watch the real demo" button     │
│    opens an accessible dialog)                                   │
├──────────────────────────────────────────────────────────────────┤
│ 2 FLAGSHIP AUTOMATIONS (2 large cards + 1 slot)                  │
│   CAD-to-BIM | HVAC Builder & QA/QC | [3rd slot only if a        │
│   product is marked featured AND validated]                      │
│   each: problem · demo thumbnail or labelled concept art ·       │
│         one-line capability · status chip · → page               │
│   link: "See all solutions"                                      │
├──────────────────────────────────────────────────────────────────┤
│ 3 BUSINESS VALUE + ROI CALCULATOR                                │
│   left: 5 outcome bullets · right: calculator (empty inputs,     │
│   placeholders only, results with "estimate" caveats)            │
├──────────────────────────────────────────────────────────────────┤
│ 4 MANAGED AUTOMATION SUBSCRIPTION  (dark night band)             │
│   "Automation that improves with your business."                 │
│   Included (per agreement) vs Scoped separately: two columns     │
│   [Discuss a subscription → /contact?interest=subscription]      │
├──────────────────────────────────────────────────────────────────┤
│ 5 HOW IT WORKS: Assessment → Scoped pilot → Validation →         │
│   Deployment & improvement   (free assessment, pilots scoped)    │
├──────────────────────────────────────────────────────────────────┤
│ 6 SECURITY, CONTROL & ENGINEERING QUALITY (6 short tiles)        │
│   Confidential by default + NDA · your data stays yours · your   │
│   families & BEP · reviewable outputs · human approval stays     │
│   with your engineers · per-module compatibility                 │
├──────────────────────────────────────────────────────────────────┤
│ 7 FAQ (accordion, 11 Qs from the brief, rewritten, no repeats)   │
├──────────────────────────────────────────────────────────────────┤
│ 8 FINAL CTA (night)                                              │
│   "Let's identify what your BIM team can automate."              │
│   [Apply for a Free Automation Assessment] · email · WhatsApp    │
│   small line: "Based in Islamabad, Pakistan. Working with firms  │
│   in the Gulf, UK, Europe, Australia and North America."         │
└ FOOTER (full address, keeps local SEO) ──────────────────────────┘
```

ROI calculator: a client component with server-free maths, using the brief's formulas exactly. Inputs start empty, so no hours-saved figure is prefilled. ROI appears only when fee > 0. It is unit-tested, and its caveat line says recovered capacity is not necessarily cash savings.

**[OWNER]** Title tag. Recommended: `CoreFinity Tech | BIM & Revit Automation Partner for AEC Firms`. "Islamabad" stays in the LocalBusiness schema, footer, About and contact. This trades some local-keyword weight for international relevance. Confirm.

---

## 6. Design-system improvements (no new theme)

- Add a `StatusChip` component (5 statuses, colour plus text, never colour alone).
- Add a `Figure`/`MediaCard` with a mandatory `kind: "recording" | "screenshot" | "illustration"` prop that renders a visible "Illustration" label for concept art. This enforces the brief's rule in code.
- Add a `VideoPlayer`: click-to-load poster, native `<video>` for self-hosted files (no tracking, no CSP change) or a youtube-nocookie facade if you choose YouTube. Captions via `<track>`. Never autoplays with sound.
- Add a `Stepper` form shell (2 steps), reusing `Select` and the existing field styles.
- Use night/graphite bands only for subscription and the final CTA.
- Remove the repeated `0{i+1}` decorative numbering and the mono eyebrows where they duplicate the H2 (brief §8).
- Raise body text on night bands from `white/70` to `white/80` for contrast margin.

---

## 7. Solution-page template

One template, `products/[slug]/page.tsx`. Each block renders only when its data exists, so a section is omitted, never faked:

1. Hero: outcome headline, status chip, product CTA
2. Demonstration (from the demo library, filtered by product)
3. Inputs / workflows / outputs (reuse `ProductDiagram`)
4. Revit versions (per module), required user inputs, configuration options
5. Workflow steps
6. Capabilities in two lists: **Validated** and **In development / planned**. Promoting one is a single data edit
7. Benchmarks (from benchmark records, labelled by evidence type)
8. Validation and quality checks. Standards and rule sets appear only where `verified: true`
9. Known limitations (always shown)
10. FAQs (product-specific)
11. CTA → `/contact?solution=<id>` (plus UTM passthrough)

CAD-to-BIM: the V2 list (multi-view, elevations, sections, RCP, BEP, family mapping, the 4-accordion workflow) is entered as `planned`. "Plan drawings only" stays in the limitations until you supply evidence.
HVAC: Builder and QA/QC are separate entries and pages. Every standard is `verified: false` until confirmed, with the "requires qualified engineering review" note on both.

---

## 8. Product status and content architecture

`src/lib/catalog/` (replaces `products.ts` and keeps its exports for compatibility):

```ts
type Readiness = "available" | "pilot-available" | "private-beta" | "in-development" | "assisted-service";
type Capability = { label: string; state: "validated" | "planned"; note?: string };
type Product = {
  id, name, route, summary, description, targetWorkflow,
  readiness: Readiness,
  readinessApproved: { by: string; on: string } | null, // null → renders "Status under review" internally flagged
  featured: boolean, featuredOrder?: number,
  capabilities: Capability[],
  inputs: string[], outputs: string[], revitVersions: string[] | null,
  requiredUserInputs: string[], configuration: string[],
  limitations: string[], requiredReview: string,
  standards: { name: string; edition?: string; scope: string; verified: boolean }[],
  demoIds: string[], benchmarkIds: string[],
  faqs, related, cta: { label: string },
};
```

`src/lib/demos.ts` holds demo assets: id, productId, kind, title, scope, input, output, limitations, src/poster/captions, evidenceType.
`src/lib/benchmarks.ts` holds the benchmark fields listed in the brief §15, with `evidenceType: "internal-controlled" | "project-pilot" | "approved-case-study"`. It starts **empty**.

Build-time tests to add:
- No `available` product without `readinessApproved`.
- No benchmark without evidence fields.
- No standard shown unless verified.
- Total automated time is at least the sum of processing, review and correction.
- No illustration rendered as a recording.

Proposed initial statuses, all **[OWNER]** to confirm:

| Product | Today | Proposed until evidence |
| --- | --- | --- |
| CAD-to-BIM (DWG to Revit) | available | `pilot-available`, or `available` if you confirm paying use. V2 features planned |
| HVAC Builder | in-development | `in-development` (still featured, honestly labelled) |
| HVAC QA/QC | (new) | `in-development` |
| Sketch to BIM | pilot | `pilot-available` |
| Scan to BIM | available | `assisted-service` (+ pipe finder: in development / private beta) |
| Family Generator | in-development | `in-development` |
| Module Automation | pilot | `pilot-available` |

Conflict to resolve: the brief makes HVAC a flagship, but nothing in HVAC is validated. The homepage will feature it with an "In development" chip and "Join the pilot list" instead of implying availability. **[OWNER]** confirm this is acceptable.

---

## 9. Lead qualification flow

```
Product page CTA ──► /contact?solution=dwg-to-revit&utm_*=…
        Step 1: name · work email · company · website (opt) · country · role
        Step 2: solution (prefilled) · BIM team size · Revit version/software ·
                problem (textarea) · workflow frequency · urgency · budget band ·
                decision role · consent checkbox (privacy notice)
        ──► POST /api/assessment (server)
             validate (shared zod-free schema, hand-written, no new dep)
             → honeypot, rate limit, idempotency key (dedupe double-submits)
             → persist lead (durable store)  ─┐
             → email notification (existing SMTP)  │ both attempted; success if
                                                   │ at least the store OR email worked,
                                                   │ else 503 with email/WhatsApp fallback
             → score (server-only module, rules from config, never shipped to client)
        ◄── response: { status: "qualified", bookingUrl } | { status: "review" }
qualified → "Pick a time" (opens booking link, prefilled name/email/leadId)
review    → "Thanks, we review every application within N business days."
```

- Scoring is a weighted points model with thresholds in server config (`src/server/qualification.ts`, `import "server-only"`). It is a priority signal only: every lead is stored and notified.
- Free-mail domains lower confidence slightly and never reject.
- Budget bands are configurable, and values are **[OWNER]** approved. Defaults are labels without prices, e.g. "Exploring automation", "Budget not yet allocated", "Recurring subscription", "One-time project", plus numeric bands only if you approve them.
- No file upload. The success page explains that samples are exchanged securely after an NDA.
- The step-1 email and the step-2 problem text are never sent to analytics.

---

## 10. Booking integration plan

**[OWNER]** Choose a provider. Your earlier note mentioned Calendly.

| Option | Prefill | Confirmed-booking signal | Cost note |
| --- | --- | --- | --- |
| **Calendly** | URL params (name, email, utm) | Webhook `invitee.created`, which requires a paid plan (Standard+, verify current terms) | Free plan works without the webhook, but then the site cannot know a booking happened |
| **Cal.com** | URL params | Webhooks on the free tier (verify) | Open source, can self-host later |
| Google Calendar appointment schedules | limited | none to the site | Free with Workspace |

Plan:
- **Link out** rather than embedding. This keeps `frame-src 'none'` and sets no third-party cookies on our pages. The URL lives in an env var (`BOOKING_URL`) and is only returned to qualified leads by the server.
- `/api/booking-webhook` verifies the provider signature, then marks the lead `meeting-scheduled` and records the conversion. The site never says "booked" before this webhook arrives.
- Fallback: with no `BOOKING_URL`, qualified leads see "We will email you times within one business day", and the lead is flagged for manual scheduling.
- Reminders, rescheduling and cancellation are handled by the provider.

---

## 11. Private partner and beta architecture

One invitation engine serves both `partner` and `beta` programs.

- **Invites** are random 32-byte tokens. Only a SHA-256 hash is stored, with `program`, `email` (optional), `expiresAt`, `revokedAt`, `usedAt` and `maxUses`. Links look like `/partners/apply?invite=…`.
- **Page**: `/partners/apply` is dynamically rendered. The server validates the token before rendering anything beyond a generic "This invitation is invalid or has expired" page (same response for missing, wrong, expired and revoked, to avoid enumeration).
- **No commercial terms in the repo or bundle.** The application page describes the program in general terms (performance-based, no salary or retainer, written agreement required, conflict-of-interest rule). Commission schedules are sent manually to approved partners. A later `/partners/portal` would need real auth (magic link to an allowlisted email) and is deferred.
- **Indexing**: `robots: { index: false, follow: false }` metadata plus an `X-Robots-Tag: noindex, nofollow` header for `/partners/:path*` and `/beta/:path*`. Excluded from the sitemap, schema, llms.txt, nav and footer. Not listed in robots.txt.
- **Submissions**: `POST /api/partners/apply` re-validates the token server-side, rate-limits, validates, stores, emails a notification and marks the invite used. No automatic approval.
- **Admin**: issuing and revoking invites starts as a CLI script (`npm run invite -- --program partner --email x --days 14`) against the store. No admin UI in this phase.
- **Beta**: same flow at `/beta/apply`. Discount and credit rules live in a server-only config with `approved: false`, so they are never rendered until you approve them. No "regular price" comparison is shown.

---

## 12. Required backend changes

The site needs one durable store (leads, applications, invites, rate limits). Options, **[OWNER]** to choose:

| Option | Fit | Notes |
| --- | --- | --- |
| **Neon Postgres via Vercel Marketplace** (recommended) | Relational, simple SQL, free tier, env vars injected by Vercel | 1 small dependency (`@neondatabase/serverless`). Manage leads in the Neon console initially |
| Upstash Redis | Great for rate limits, awkward for lead records | |
| Google Sheets / Airtable via API | Easy manual management | Extra processor, weaker access control |
| Email only (today) | Zero infra | Fails "reliably persisted" and booking status tracking |

New server modules: `src/server/db.ts`, `leads.ts`, `invites.ts`, `qualification.ts`, `ratelimit.ts` (store-backed, replaces the in-memory map), `notify.ts` (reuses the SMTP code).
New routes: `/api/assessment`, `/api/booking-webhook`, `/api/partners/apply`, `/api/beta/apply`.
`/api/brief` stays as a thin compatibility wrapper for one release, then is removed.
Lead stages: `new → under-review → qualified → meeting-scheduled → pilot-discussion → proposal → won | closed`.

---

## 13. SEO and redirect plan

- **Preserve**: all 15 current URLs. `/products/*` slugs are unchanged.
- **Add**: `/products/hvac-qa-qc`, `/demonstrations`, `/guides`, and the 3 restored guides.
- **Fix redirects**:
  - Remove `/guides` and `/guides/:slug*` → `/` (the guides return).
  - Old BIM service slugs (`/services/revit-automation`, `revit-addins`, `dynamo-pyrevit`, `cad-to-bim`, `documentation-automation`, `model-checking`) map to their closest page: `cad-to-bim` → `/products/dwg-to-revit`, `dynamo-pyrevit` → `/services#dynamo-and-pyrevit`, the rest → `/services#…`.
  - Off-topic IoT and agency content (`/blog/*` BLE/IoT posts, `/case-studies/*` FuelSec, IELTS Counsel, Aeroflex, and the web/mobile/IoT service pages) returns **410 Gone** instead of redirecting to the homepage, which Google treats as a soft 404. **[OWNER]** confirm.
- **Metadata**: new titles and descriptions per page from the catalog. Hardware wording is already gone.
- **Schema**: keep Organization/LocalBusiness with the real Islamabad address. `areaServed` lists target countries. Service entries come from the catalog. No ratings, reviews or offers. FAQPage only where the FAQ is visible.
- **Do not** create location pages (e.g. "Revit automation Riyadh"). International relevance comes from copy, `areaServed` and guides.
- **Topics** mapped to pages: BIM/Revit automation services → `/` and `/services`; CAD to BIM → `/products/dwg-to-revit` plus a guide; HVAC → two product pages; BIM QA/QC → `/products/hvac-qa-qc` and the model-checking service; Scan-to-BIM → product page.
- `llms.txt` is regenerated from the new catalog. Private routes are excluded.

---

## 14. Privacy, security and consent changes

- **Privacy policy**: actual fields, the store and its region, the processors (Vercel, Namecheap Private Email, the DB provider, the booking provider once chosen, GA4), retention per record type, partner and beta applicant data, and booking redirection. **[LEGAL]**
- **Terms**: split into (A) subscription licence, (B) commissioned custom work and source transfer by separate contract, (C) customer data ownership, (D) maintenance and improvements, (E) out-of-scope work, (F) early access, (G) pilots, (H) partner applications. **[LEGAL]** All marked draft until approved.
- **Cookie policy**: add Google Ads/conversion cookies under the existing `marketing` category. This happens only when Ads are enabled, and the cookie policy is updated at the same time. Bump `STORAGE_VERSION` when categories change.
- **Attribution**: UTMs are read from the URL and passed through CTA links to `/contact` (no storage). `gclid`/`gbraid` are captured only with marketing consent. Attribution is stored on the server with the lead, never sent to GA with personal data.
- **Events** (GA4, consent-gated, no PII): `view_solution`, `demo_start`, `demo_complete`, `assessment_start`, `assessment_submit`, `lead_qualified` (fired client-side from the server response, without PII), `meeting_booked` (recorded from the webhook server-side; a GA4 Measurement Protocol send is optional and needs the client ID, so only for consented users).
- **Forms**: server validation, store-backed rate limits, honeypot, idempotency key, header-injection-safe email (nodemailer address objects plus CR/LF stripping in subjects), HTML escaping, and no secrets in `NEXT_PUBLIC_*`.
- **CSP**: unchanged unless you choose YouTube embeds (adds `frame-src https://www.youtube-nocookie.com`).

---

## 15. Owner-provided assets and credentials

| Needed | For |
| --- | --- |
| Real recordings or screenshots per product (MP4/WebM + poster, captions if possible) | Demonstrations, flagship cards |
| Benchmark records with method, dates and evidence type | Benchmarks (otherwise omitted) |
| Readiness approval per product (+ who and when) | Status chips |
| Verified Revit versions per module | Compatibility |
| Verified HVAC standards, editions and checks | HVAC pages |
| HVAC QA/QC product description | New page |
| Budget bands and qualification thresholds | Form and scoring |
| Booking provider choice + account (and webhook plan) | Booking |
| Database choice (Neon recommended) + Vercel access to provision | Leads, invites |
| Notification recipients (default `hello@`) | Notifications |
| Partner program description text you are happy to show invitees | `/partners/apply` |
| Beta terms (discount %, credit rules) when approved | Beta config |
| Legal review of the privacy and terms drafts | Phase 8 |
| Google Ads conversion IDs (later, no spend) | Phase 7 |

---

## 16. Phased implementation plan

| Phase | Scope | Can start now? | Blocked by |
| --- | --- | --- | --- |
| 1 | Catalog v2 + readiness chips, positioning copy, nav/footer, remove "30 days", fix the services source wording, `MediaCard`/`StatusChip` | **Yes** | Status confirmations (defaults are conservative) |
| 2 | Homepage rebuild, subscription section, ROI calculator (+ tests), 4-step process | **Yes** | Title tag decision |
| 3 | Solution template, HVAC QA/QC page, `/demonstrations` with empty-state and data model, product-aware CTAs | **Yes** (empty demos) | Real demo assets to fill |
| 4 | Assessment form, server scoring, store, notifications, booking link and webhook, fallback | Partly (form + email + fallback) | DB and booking provider choice |
| 5 | Partner invitations and application | After Phase 4 store | DB |
| 6 | Beta invitations | After Phase 5 | Beta terms (kept unpublished) |
| 7 | Guides restored, redirect/410 map, schema, UTM passthrough, consent-aware events | **Yes** | 410 decision |
| 8 | Legal drafts, README, a11y/perf pass, Lighthouse, full visual QA | Drafts yes | Legal review |

Every phase gets lint, tests, typecheck and build, plus a Playwright pass at 390/1440, and is committed on this branch only. Nothing is pushed or deployed.

---

## 17. Unresolved claims register

Implementable now: everything structural, conservative copy, the ROI calculator, the empty-state demo library, the redirect cleanup and guide restoration.

Needs product evidence: DWG to Revit "available", QA report contents, saved layer maps; Sketch to BIM live editor and check score; Module Automation sheets and tags; Scan-to-BIM LOD 200–400; all HVAC standards (ASHRAE 62.1, RTS, equal friction, SBC); Revit 2024–2027 per module; "deterministic / not AI"; "reply within one business day".

Needs external credentials: booking provider, database, Google Ads IDs, (optional) YouTube channel.

Needs legal review: terms (licence vs commissioned work), privacy (new processors and data), early-access terms, partner conflict-of-interest clause.
