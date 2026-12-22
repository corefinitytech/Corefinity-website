import { describe, expect, it } from "vitest";

import { products, productCta, statusLabel } from "./products";
import { automatedTotal, benchmarks, demos } from "./demos";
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
  it("has the seven products, with unique slugs", () => {
    expect(products).toHaveLength(7);
    expect(new Set(products.map((p) => p.slug)).size).toBe(7);
  });

  it("keeps existing product URLs, which carry search history", () => {
    for (const slug of [
      "sketch-to-bim",
      "dwg-to-revit",
      "hvac-builder",
      "scan-to-bim",
      "family-generator",
      "module-automation",
    ]) {
      expect(products.some((p) => p.slug === slug), slug).toBe(true);
    }
  });

  it("records who approved every status, and labels every status", () => {
    for (const p of products) {
      expect(p.statusApproved.by, p.slug).toBeTruthy();
      expect(p.statusApproved.on, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(statusLabel[p.status], p.slug).toBeTruthy();
      expect(p.revitVersions, p.slug).toMatch(/^Revit \d{4}/);
    }
  });

  it("puts CAD to BIM first and HVAC next among the flagships", () => {
    const flagships = products
      .filter((p) => p.featured)
      .sort((a, b) => a.featured! - b.featured!)
      .map((p) => p.slug);
    expect(flagships).toEqual(["dwg-to-revit", "hvac-builder", "hvac-qa-qc"]);
  });

  it("keeps the DWG plan only limit while multi view is still planned", () => {
    const dwg = products.find((p) => p.slug === "dwg-to-revit")!;
    const multiView = dwg.capabilities?.find((c) => /elevation/i.test(c.label));
    if (multiView?.state === "planned") {
      expect(dwg.limits.some((l) => /plan drawings only/i.test(l))).toBe(true);
    }
  });

  it("never mentions the old 30 day support window", () => {
    expect(products.flatMap(prose).filter((t) => /30 days/i.test(t))).toEqual([]);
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
    expect(productCta).toBe("Book an Assessment");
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

describe("demonstrations and benchmarks", () => {
  it("only references products that exist", () => {
    for (const x of [...demos, ...benchmarks]) {
      expect(products.some((p) => p.slug === x.product), x.id).toBe(true);
    }
  });

  it("states method and limits for every benchmark", () => {
    for (const b of benchmarks) {
      expect(b.method.trim(), b.id).not.toBe("");
      expect(b.limitations.length, b.id).toBeGreaterThan(0);
    }
  });

  it("counts setup, review and corrections in the automated total", () => {
    const b = {
      setupMinutes: 5,
      processingMinutes: 2,
      reviewMinutes: 10,
      correctionMinutes: 8,
    } as Parameters<typeof automatedTotal>[0];
    expect(automatedTotal(b)).toBe(25);
  });
});
