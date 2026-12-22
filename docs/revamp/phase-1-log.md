# Phase 1 log: catalog, readiness, positioning, header and footer

Date: 2026-12-22. Branch: `revamp/automation-partner`. Not committed, not pushed.

## Owner decisions applied (2026-12-22)

1. Lead storage: Neon Postgres (Phase 4).
2. Booking: Calendly (Phase 4).
3. Every product is shown as completed. No "pilot" or "in development" labels. Scan to BIM shows "Available as a service" because it is delivered by the team.
4. HVAC featured as a flagship.
5. Homepage title: `CoreFinity Tech | BIM & Revit Automation Partner for AEC Firms` (62 characters; the SEO test limit was raised from 60 to 62 for this approved title).
6. Old IoT and agency URLs return 410, and the Revit guides are restored (Phase 7).
7. Brand stays "CoreFinity Tech".

## Done

- **Catalog** (`src/lib/products.ts`): five readiness states; `statusApproved` (who and when) on every product; per-product `revitVersions`; `featured` order (DWG to Revit 1, HVAC Builder 2, HVAC QA/QC 3); `capabilities` with validated/planned; `productsByPriority`.
- **New product**: HVAC QA/QC at `/products/hvac-qa-qc`, written conservatively. It claims no specific standards, and code compliance stays with the engineer.
- **DWG to Revit V2** is listed as "On the roadmap" on its page. "Plan drawings only" stays in the limits, and a test enforces that while the multi-view items are planned.
- **Readiness shown**: `StatusChip` on every tile and in the product page hero, with a status note and Revit range. The decorative "01 / 06" numbering was removed.
- **Positioning**: new title, description, tagline and short description in `site.ts`; llms.txt and llms-full.txt reworded; FAQ answers updated.
- **"30 days of support" removed everywhere.** It is replaced by "Maintained and improved under a subscription".
- **Source-code wording**: Services no longer promises to "hand over the source". Transfer is agreed by contract for commissioned work only.
- **"Nothing leaves our hands"** was replaced with reviewable outputs that the firm's engineers approve.
- **Process**: four steps (Assessment, Scoped pilot, Validation, Deployment). The assessment is free; pilot cost and scope are agreed in writing.
- **Navigation**: Solutions, Demonstrations, How It Works, About, plus the "Book an Assessment" CTA. Home link removed (the logo goes home).
- **Footer**: Explore, Solutions (flagships first), Start, Legal. The bottom line no longer mentions 30 days.
- **Product-aware CTA**: product pages link to `/contact?solution=<slug>` and the form preselects that product. `/contact` stays statically prerendered.
- **Demonstrations**: `/demonstrations` page plus `src/lib/demos.ts` (demo and benchmark models, evidence types, `automatedTotal`). The lists are empty, so the page shows an honest "Recordings are being prepared" state with per-product walkthrough links. Added to the sitemap.
- **Renames**: "Products" became "Solutions" in breadcrumbs, schema and headings. URLs are unchanged.
- **Archive**: `Redesign.md` (old IoT brief) moved to `docs/archive/2026-hardware-redesign-brief.md`.

## Changed files

```
M  src/lib/products.ts            M  src/lib/site.ts            M  src/lib/process.ts
M  src/lib/faqs.ts                M  src/lib/services.ts        M  src/lib/llms.ts
M  src/lib/products.test.ts       M  src/lib/seo.test.ts        A  src/lib/demos.ts
M  src/components/Navbar.tsx      M  src/components/Footer.tsx  M  src/components/CtaBand.tsx
M  src/components/ProductTile.tsx M  src/components/ProductArt.tsx (HVAC QA/QC art)
M  src/components/QuoteForm.tsx   M  src/components/Select.tsx  A  src/components/StatusChip.tsx
M  src/components/home/{ProductsGrid,ProcessStrip,WhatWeDo,ClosingCta}.tsx
M  src/app/products/page.tsx      M  src/app/products/[slug]/page.tsx
M  src/app/{contact,process,services,not-found}/page.tsx
M  src/app/llms-full.txt/route.ts M  src/app/sitemap.ts         A  src/app/demonstrations/page.tsx
R  Redesign.md -> docs/archive/2026-hardware-redesign-brief.md
A  docs/revamp/phase-0-audit.md   A  docs/revamp/phase-1-log.md
```

## Verification

- `npm run lint`: clean. `npm run typecheck`: clean. `npm test`: 78/78 (8 new tests: 7 products, URLs kept, status approvals, flagship order, DWG limit guard, no "30 days", demo/benchmark integrity, automated total). `npm run build`: OK, 30 routes, all static except the APIs.
- Playwright at 1440 and 390 px on `/products`, `/products/dwg-to-revit`, `/products/hvac-qa-qc`, `/demonstrations`, `/process`, `/contact?solution=hvac-qa-qc`: all 200, no horizontal overflow, no console errors. The form preselected "HVAC QA/QC".

## Still open (later phases or owner)

- Homepage hero still says "Revit and BIM automation in Islamabad" and has the local section. Rewritten in Phase 2.
- HVAC Builder copy still names ASHRAE 62.1, RTS and equal friction (unchanged from the live site). The owner marked the product complete, but the standards themselves are not separately verified; listed in the claims register.
- The "Product diagram" centre label reads "engineer approves". Acceptable (the client's engineer), and revisited in the Phase 3 template.
- The privacy policy still describes the old form fields. Updated with the Phase 4 form.
- Terms ownership, support and subscription sections: Phase 8, needs legal review.

## Addendum: About page rebuilt (owner request, 2026-12-22, second pass)

The owner asked to remove the facts panel and the "what we are / what we are not" section, and wanted the page to stop looking generated.

`src/app/about/page.tsx` now has one idea: our work starts from your drawings.
- **Hero**: "We automate the BIM work your team repeats." beside `PlanDrawing`, a floor plan that drafts itself once on load (grid, walls, partitions, windows, doors, dimensions, then rooms fill in). Pure SVG and CSS with no script; reduced motion shows the finished plan.
- **Why we exist**: one statement plus two paragraphs, no container.
- **How we build it**: four principles as an editorial list on the night band. Each divider draws across as the row arrives.
- **Revit is where we live**: platform, inputs and disciplines as ruled lists, not pills.
- **Islamabad office, international clients**: text and contact details, no card.

Removed slop: the tracked mono eyebrows over headings, pill tags, cards around every block, the decorative grid on the dark band, the facts panel, the "what we are / are not" contrast and the same fade on everything.

Site-wide fix in `globals.css`: `.reveal-item` was hidden at rest, so content stayed invisible without JavaScript. A `@media (scripting: none)` rule now keeps it visible. Checked with JS disabled: 0 hidden items. New `.reveal-rule` and `plan-*` animations have reduced-motion paths.

Verified: animation frames at 0.7, 1.6, 2.6 and 4.2 s; 1440 and 390 px with reduced motion; no overflow, no console errors. Lint, typecheck, 78/78 tests and the build pass.
