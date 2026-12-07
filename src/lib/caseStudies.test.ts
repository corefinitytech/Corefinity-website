import { describe, expect, it } from "vitest";

import {
  caseStudies,
  caseStudiesFor,
  getCaseStudy,
  hasCaseStudies,
  nextCaseStudy,
} from "./caseStudies";
import { getService } from "./services";

describe("case study data", () => {
  it("has a unique, url safe slug for every study", () => {
    const slugs = caseStudies.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) {
      expect(s).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("only credits services that exist, so every service link resolves", () => {
    for (const c of caseStudies) {
      expect(c.services.length).toBeGreaterThan(0);
      for (const slug of c.services) {
        expect(getService(slug), `${c.slug} -> ${slug}`).toBeDefined();
      }
    }
  });

  it("gives every page the content each section renders", () => {
    for (const c of caseStudies) {
      expect(c.metrics).toHaveLength(4);
      expect(c.challenge.length).toBeGreaterThan(0);
      expect(c.approach.length).toBeGreaterThan(0);
      expect(c.built.length).toBeGreaterThanOrEqual(4);
      // Stages are optional: a study without them on record drops the section.
      if (c.phases.length) expect(c.phases.length).toBeGreaterThanOrEqual(3);
      expect(c.results.length).toBeGreaterThanOrEqual(3);
      expect(c.stack.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps metric values as integers so the count up is exact", () => {
    for (const c of caseStudies) {
      for (const m of c.metrics) expect(Number.isInteger(m.value)).toBe(true);
    }
  });

  it("uses valid ISO publish dates for the Article structured data", () => {
    for (const c of caseStudies) {
      expect(c.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(c.datePublished))).toBe(false);
    }
  });
});

describe("search metadata", () => {
  it("keeps titles short enough not to be truncated", () => {
    for (const c of caseStudies) {
      // The brand is appended by the title template, so budget for it.
      // 60 characters in total once " | CoreFinity Tech" (18) is appended.
      expect(c.title.length).toBeLessThanOrEqual(42);
    }
  });

  it("keeps meta descriptions inside the length search engines display", () => {
    for (const c of caseStudies) {
      expect(c.description.length).toBeGreaterThan(70);
      expect(c.description.length).toBeLessThanOrEqual(160);
    }
  });

  it("gives each page a distinct title and description", () => {
    expect(new Set(caseStudies.map((c) => c.title)).size).toBe(
      caseStudies.length,
    );
    expect(new Set(caseStudies.map((c) => c.description)).size).toBe(
      caseStudies.length,
    );
  });
});

describe("copy rules", () => {
  // Same house style as the service pages: no long dashes, no hyphenated
  // compounds. Stack entries are tool names, not prose, so they are excluded.
  const prose = caseStudies.flatMap((c) => [
    c.client,
    c.industry,
    c.summary,
    c.title,
    c.description,
    c.headline.lead,
    c.headline.accent,
    ...c.metrics.map((m) => m.label),
    ...c.challenge,
    ...c.approach,
    ...c.built.flatMap((b) => [b.title, b.body]),
    ...c.phases.flatMap((p) => [p.when, p.title, p.detail]),
    ...c.results,
  ]);

  it("contains no em or en dashes", () => {
    expect(prose.filter((p) => /[–—]/.test(p))).toEqual([]);
  });

  it("contains no hyphenated compounds", () => {
    expect(prose.filter((p) => /[A-Za-z]{2,}-[A-Za-z]{2,}/.test(p.replace(/add-ins?/gi, "")))).toEqual(
      [],
    );
  });
});

describe("claims", () => {
  it("leads with FuelSec", () => {
    expect(caseStudies[0]?.slug).toBe("fuelsec-iot-fuel-monitoring");
  });

  it("attributes every revenue figure to whoever reported it", () => {
    for (const c of caseStudies) {
      const lines = [...c.results, ...c.metrics.map((m) => m.label)];
      // A line that puts a number on money earned, as opposed to one that
      // only says the dashboard shows revenue.
      const figure = /PKR|earned|ad spend/i;
      for (const line of lines.filter((l) => figure.test(l))) {
        expect(line, c.slug).toMatch(/reported/i);
      }
    }
  });

  it("never shows a quote without words and a name behind it", () => {
    for (const c of caseStudies) {
      if (!c.quote) continue;
      expect(c.quote.text.trim().length).toBeGreaterThan(0);
      expect(c.quote.name.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("the IELTS Counsel page", () => {
  const study = getCaseStudy("ielts-counsel-writing-checker-online-practice");

  it("is one page, at the address search engines already have", () => {
    expect(study).toBeDefined();
    expect(getCaseStudy("ieltscounsel")).toBeUndefined();
    expect(caseStudies.filter((c) => /ielts/i.test(c.client))).toHaveLength(1);
  });

  it("leads with the result, in PKR and attributed", () => {
    expect(study?.metrics[0].label).toMatch(/reported by the founder/i);
    expect(study?.results[0]).toMatch(/PKR 1M\+.*reported by the founder/);
    const all = JSON.stringify(study);
    expect(all).not.toMatch(/USD|\$|made them earn/i);
  });

  it("gives every study a social card alt of its own", () => {
    for (const c of caseStudies) expect(c.ogAlt).toContain(c.client);
    expect(new Set(caseStudies.map((c) => c.ogAlt)).size).toBe(
      caseStudies.length,
    );
  });
});

describe("with no case studies published", () => {
  it("reports none, so links, nav, sitemap and pages stay hidden", () => {
    expect(hasCaseStudies).toBe(caseStudies.length > 0);
    expect(getCaseStudy("not-a-case-study")).toBeUndefined();
    expect(caseStudiesFor("not-a-service")).toEqual([]);
  });
});

// These need at least one real study to look up.
describe.skipIf(!hasCaseStudies)("lookups", () => {
  it("links every study with a client site to an absolute https URL", () => {
    for (const c of caseStudies) {
      if (c.clientUrl) expect(c.clientUrl).toMatch(/^https:\/\//);
    }
  });

  it("finds a study by slug and 404s an unknown one", () => {
    expect(getCaseStudy(caseStudies[0].slug)?.client).toBe(
      caseStudies[0].client,
    );
    expect(getCaseStudy("not-a-case-study")).toBeUndefined();
  });

  it("never recommends a study as its own read next", () => {
    if (caseStudies.length < 2) {
      for (const c of caseStudies) expect(nextCaseStudy(c)).toBeUndefined();
      return;
    }
    const last = caseStudies[caseStudies.length - 1];
    expect(nextCaseStudy(last)?.slug).toBe(caseStudies[0].slug);
    for (const c of caseStudies) {
      expect(nextCaseStudy(c)?.slug).not.toBe(c.slug);
    }
  });

  it("lists the studies that used a service", () => {
    for (const c of caseStudies) {
      for (const s of c.services) {
        expect(caseStudiesFor(s).map((x) => x.slug)).toContain(c.slug);
      }
    }
    expect(caseStudiesFor("not-a-service")).toEqual([]);
  });
});
