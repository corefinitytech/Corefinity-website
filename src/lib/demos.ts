/**
 * Demonstration library and benchmark records.
 *
 * Add a recording here and it appears on /demonstrations and on its product
 * page, with no component changes. Everything in these lists must be real:
 * a recording of the software running, or a measured result with its method.
 * Concept art is never a demo. An empty list renders an honest empty state.
 */

/** Where a piece of evidence comes from. Never present one as another. */
export type EvidenceType =
  | "internal-controlled"
  | "project-pilot"
  | "approved-case-study";

export const evidenceLabel: Record<EvidenceType, string> = {
  "internal-controlled": "Controlled internal demonstration",
  "project-pilot": "Real project pilot",
  "approved-case-study": "Approved customer case study",
};

export type Demo = {
  id: string;
  /** Product slug from products.ts. */
  product: string;
  title: string;
  kind: "recording" | "screenshot" | "before-after";
  evidence: EvidenceType;
  /** What the demonstration covers, and what it leaves out. */
  scope: string;
  input: string;
  output: string;
  limitations: string[];
  /** Self hosted under /public/demos, or a privacy friendly embed URL. */
  src: string;
  poster: string;
  /** WebVTT captions, when there are any. */
  captions?: string;
  transcript?: string;
  recordedOn: string;
  softwareVersion: string;
};

export type Benchmark = {
  id: string;
  product: string;
  softwareVersion: string;
  testDate: string;
  fixture: string;
  complexity: string;
  elementCount?: number;
  /** All times in minutes, measured, never estimated. */
  manualMinutes: number;
  processingMinutes: number;
  reviewMinutes: number;
  correctionMinutes: number;
  setupMinutes: number;
  method: string;
  dimensionalAccuracy?: string;
  completeness?: string;
  limitations: string[];
  evidence: EvidenceType;
};

/**
 * Total time for the automated route. Setup, review and corrections count,
 * because the manual route they are compared with includes them too.
 */
export function automatedTotal(b: Benchmark) {
  return b.setupMinutes + b.processingMinutes + b.reviewMinutes + b.correctionMinutes;
}

export const demos: Demo[] = [];

export const benchmarks: Benchmark[] = [];

export function demosFor(product: string) {
  return demos.filter((d) => d.product === product);
}

export function benchmarksFor(product: string) {
  return benchmarks.filter((b) => b.product === product);
}
