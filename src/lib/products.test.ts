import { describe, expect, it } from "vitest";

import { products, productCta } from "./products";
import { processSteps } from "./process";
import { services } from "./services";
import { site } from "./site";

const prose = (p: (typeof products)[number]) => [
  p.name,
  p.title,
  p.description,
  p.summary,
  p.lead,
  ...p.input.items,
  ...p.output.items,
  ...p.steps.flatMap((s) => [s.title, s.body]),
  ...p.limits,
  ...p.faqs.flatMap((f) => [f.q, f.a]),
];

describe("products", () => {
  it("has the six products from the brief, with unique slugs", () => {
    expect(products).toHaveLength(6);
    expect(new Set(products.map((p) => p.slug)).size).toBe(6);
  });

  it("keeps titles and descriptions inside what Google shows", () => {
    for (const p of products) {
      expect(p.title.length, p.slug).toBeLessThanOrEqual(42);
      // The site name is appended by the layout template.
      expect(`${p.title} | ${site.name}`.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.description.length, p.slug).toBeGreaterThan(70);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
    }
  });

  it("gives every product steps, limits, a FAQ and related products that exist", () => {
    for (const p of products) {
      expect(p.steps.length, p.slug).toBeGreaterThanOrEqual(3);
      expect(p.limits.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(2);
      for (const r of p.related) expect(products.some((x) => x.slug === r), r).toBe(true);
    }
  });

  it("uses the agreed call to action", () => {
    expect(productCta).toBe("Run a pilot on one of your drawings");
  });

  it("follows the house copy rules", () => {
    const text = [
      ...products.flatMap(prose),
      ...services.flatMap((s) => [s.name, s.summary, s.body, ...s.examples]),
      ...processSteps.flatMap((s) => [s.lead, s.body, s.you, s.we]),
    ];
    expect(text.filter((t) => /[–—]/.test(t))).toEqual([]);
    expect(
      text.filter((t) => /[A-Za-z]{2,}-[A-Za-z]{2,}/.test(t.replace(/add-ins?/gi, ""))),
    ).toEqual([]);
  });
});
