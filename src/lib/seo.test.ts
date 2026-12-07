
import { describe, expect, it } from "vitest";

import { faqs } from "./faqs";
import { buildLlmsTxt } from "./llms";
import { guides } from "./guides";
import { posts } from "./blog";
import { caseStudies } from "./caseStudies";
import { organizationSchema } from "./schema";
import { services } from "./services";
import { address, legal, site } from "./site";

/**
 * Search and answer engine rules that span the whole site. The per page rules
 * for services and case studies live next to their data.
 */

describe("homepage metadata", () => {
  it("fits the title Google shows without truncation", () => {
    expect(site.title.length).toBeLessThanOrEqual(60);
    // The brand leads, so a search for the name matches the start of the title.
    expect(site.title.startsWith(site.name)).toBe(true);
  });

  it("fits the description Google shows without truncation", () => {
    expect(site.description.length).toBeGreaterThan(70);
    expect(site.description.length).toBeLessThanOrEqual(160);
  });
});

describe("brand entity", () => {
  it("uses the Google Business Profile name, with other spellings as alternates", () => {
    const org = organizationSchema();
    expect(org.name).toBe("CoreFinity Tech");
    expect(org.alternateName).toContain("Corefinity Tech");
  });

  it("publishes the office address the Business Profile shows", () => {
    const org = organizationSchema();
    expect(org.address.addressLocality).toBe("Islamabad");
    expect(org.address.addressCountry).toBe("PK");
    expect(org.address.postalCode).toBe(address.postalCode);
  });

  it("tells engines it is not the unrelated corefinity.com", () => {
    expect(organizationSchema().disambiguatingDescription).toContain(
      "not affiliated with corefinity.com",
    );
  });

  it("uses a square logo, which is what search engines crop to", () => {
    const { width, height } = organizationSchema().logo;
    expect(width).toBe(height);
    expect(width).toBeGreaterThanOrEqual(112);
  });
});

describe("answer engine FAQs", () => {
  // Every FAQ on the site, homepage and service pages. Answer engines lift
  // these one at a time, so each has to make sense with nothing around it.
  const all = [...faqs, ...services.flatMap((s) => s.faqs)];

  it("phrases every question as a complete question", () => {
    for (const f of all) expect(f.q.endsWith("?"), f.q).toBe(true);
  });

  it("answers in three sentences or fewer", () => {
    for (const f of all) {
      const sentences = f.a.split(/(?<=[.!?])\s+/).filter(Boolean);
      expect(sentences.length, f.q).toBeLessThanOrEqual(3);
    }
  });

  it("never opens an answer with a word that needs the question for context", () => {
    // "It happens regularly." or "You do." mean nothing once lifted out.
    const opener = /^(It|That|This|They|These|You do|Often\.|Usually\.)\b/;
    expect(all.filter((f) => opener.test(f.a)).map((f) => f.q)).toEqual([]);
  });

  it("keeps questions unique so each maps to one answer", () => {
    const qs = all.map((f) => f.q);
    expect(new Set(qs).size).toBe(qs.length);
  });

  it("follows the house copy rules", () => {
    const prose = all.flatMap((f) => [f.q, f.a]);
    expect(prose.filter((p) => /[–—]/.test(p))).toEqual([]);
    expect(prose.filter((p) => /[A-Za-z]{2,}-[A-Za-z]{2,}/.test(p.replace(/add-ins?/gi, "")))).toEqual([]);
  });
});

describe("legal dates", () => {
  it("keeps the readable and ISO effective dates in step", () => {
    const [y, m, d] = legal.effectiveDateIso.split("-").map(Number);
    const readable = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(
      "en-GB",
      { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
    );
    expect(readable).toBe(legal.effectiveDate);
  });
});

describe("llms.txt", () => {
  const llms = buildLlmsTxt();

  it("carries every homepage FAQ word for word", () => {
    // Assistants that read llms.txt should get the same answer as the page.
    for (const f of faqs) {
      expect(llms, f.q).toContain(f.q);
      expect(llms, f.q).toContain(f.a);
    }
  });

  it("names the business the way the Business Profile does", () => {
    expect(llms).toContain("CoreFinity Tech");
    expect(llms).toContain("not affiliated with corefinity.com");
  });

  it("links every service page, case study and blog post", () => {
    for (const s of services) {
      expect(llms).toContain(`https://corefinity.tech/services/${s.slug}`);
    }
    for (const c of caseStudies) {
      expect(llms).toContain(`https://corefinity.tech/case-studies/${c.slug}`);
    }
    for (const p of posts) {
      expect(llms).toContain(`https://corefinity.tech/blog/${p.slug}`);
    }
  });
});

describe("guides", () => {
  it("has unique slugs and a description Google will not truncate", () => {
    const slugs = guides.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const g of guides) {
      expect(g.description.length, g.slug).toBeGreaterThan(70);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(160);
    }
  });

  it("follows the house copy rules", () => {
    const text = guides.flatMap((g) => [
      g.title,
      g.description,
      g.excerpt,
      ...g.blocks.flatMap((b) => (b.type === "list" ? b.items : [b.text])),
    ]);
    expect(text.filter((t) => /[–—]/.test(t))).toEqual([]);
    expect(
      text.filter((t) => /[A-Za-z]{2,}-[A-Za-z]{2,}/.test(t.replace(/add-ins?/gi, ""))),
    ).toEqual([]);
  });
});
