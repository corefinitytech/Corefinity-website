/**
 * Single source of truth for anything that has to agree across metadata,
 * sitemap, robots, structured data and llms.txt. Change a value here and every
 * surface that quotes it follows.
 */

const fallbackUrl = "https://corefinity.tech";

/** Set NEXT_PUBLIC_SITE_URL on preview deployments so canonicals stay honest. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl
).replace(/\/$/, "");

export const site = {
  name: "CoreFinity Tech",
  legalName: "CoreFinity Tech",
  url: siteUrl,
  email: "hello@corefinity.tech",
  founded: "2024",
  /** Used as the default <title> and in structured data. */
  title: "CoreFinity Tech | BIM & Revit Automation Partner for AEC Firms",
  /**
   * Other spellings people search for. The brand is "CoreFinity Tech" (as on
   * the Google Business Profile and social profiles); these variants let
   * search engines connect lower case and short forms to the same entity.
   */
  alternateNames: ["Corefinity Tech", "CoreFinity", "Corefinity"],
  tagline: "Your dedicated BIM automation partner",
  description:
    "CoreFinity Tech is a BIM automation partner for AEC firms worldwide: Revit automation for modelling, documentation and QA, built around your own standards.",
  /** Short form for cards and structured data where long copy gets clipped. */
  shortDescription:
    "CoreFinity Tech is a dedicated BIM automation partner. Revit automation for repetitive modelling, documentation and QA, maintained and improved by subscription.",
  locale: "en_US",
  twitter: "@corefinity",
  /** Bump when page content changes; feeds sitemap lastModified. */
  contentUpdated: "2026-12-22",
} as const;

/**
 * Open Graph fields every page shares. Next replaces the layout's openGraph
 * wholesale when a page sets its own, so pages spread this first; without it
 * og:site_name, which search engines read as a site name signal, goes missing.
 * Pages that are articles override type after the spread.
 */
export const openGraphDefaults = {
  type: "website",
  siteName: site.name,
  locale: site.locale,
} as const;

/**
 * Official profiles, emitted as sameAs in the Organization schema. This is how
 * search engines tie the brand's profiles to one entity. Only list profiles
 * that exist and are controlled by CoreFinity Tech; an empty list emits nothing.
 */
export const sameAs: string[] = [
  // LinkedIn has not been renamed yet; the slug really is missing an "i".
  "https://www.linkedin.com/company/corefintytech",
  "https://www.instagram.com/corefinitytech/",
  "https://www.facebook.com/corefinity.tech/",
  "https://github.com/corefinitytech",
];

/**
 * WhatsApp Business line. Also published as the schema telephone, so it should
 * match the number on the Google Business Profile.
 */
export const whatsapp = {
  display: "+92 307 9783476",
  e164: "+923079783476",
  href: "https://wa.me/923079783476",
} as const;

/** Profiles shown in the footer, one per network. */
export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/corefintytech" },
  { label: "Instagram", href: "https://www.instagram.com/corefinitytech/" },
  { label: "Facebook", href: "https://www.facebook.com/corefinity.tech/" },
  { label: "GitHub", href: "https://github.com/corefinitytech" },
  { label: "WhatsApp", href: whatsapp.href },
] as const;

/**
 * Office address, written to match the Google Business Profile ("CoreFinity Tech
 * Tech", Islamabad). Search engines match the business profile to this site
 * partly by comparing these details, so change both together or not at all.
 */
/**
 * The company is in stealth, so founder names are kept here but not published:
 * the About page team section, the Organization schema founder field and
 * llms.txt all stay silent while this is false. Flip it to name them again
 * (and restore the founder lines in public/llms.txt).
 */
export const foundersPublic = false;

export const founders = [
  { name: "Maarij Bukhari" },
  { name: "Muhammad Sohaib" },
  { name: "Syed M Taha" },
] as const;

export const address = {
  streetAddress:
    "Office no 08, Royal Inn Plaza, Basement, Kohistan Rd, F-8 Markaz",
  addressLocality: "Islamabad",
  addressRegion: "Islamabad Capital Territory",
  postalCode: "44000",
  addressCountry: "PK",
  countryName: "Pakistan",
} as const;

/**
 * An unrelated UK hosting company trades as Corefinity at corefinity.com.
 * Stated in structured data and llms.txt so search engines and assistants
 * stop merging the two businesses.
 */
export const disambiguation =
  "CoreFinity Tech at corefinity.tech is a Revit and BIM automation company based in Islamabad, Pakistan. It is not affiliated with corefinity.com, a UK cloud hosting company.";

/**
 * Search engine ownership tokens. Set these in the environment once each
 * property is verified; unset values are simply omitted from the head.
 *
 * Bing matters beyond its own search share: its index is what ChatGPT browsing
 * and Microsoft Copilot retrieve from, so being crawled by Bing is how this
 * site becomes quotable by assistants at all.
 */
export const verification = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
  /** Any random 32 char hex string; it is served at /<key>.txt for IndexNow. */
  indexNowKey: process.env.INDEXNOW_KEY,
} as const;

/** Compatibility and commercial facts quoted across the site. */
export const compatibility = {
  /** Default range. Each product states its own in products.ts. */
  revit: "Revit 2024 to 2027",
  /** The commercial model: an ongoing subscription, not a support window. */
  support: "Maintained and improved under a subscription",
  cta: "Book an Assessment",
} as const;

/**
 * Analytics. Google Analytics 4 sets cookies and processes personal data, so
 * it is gated behind the analytics consent category and named explicitly on
 * the cookie policy. Changing this tool means changing that page too.
 */
export const analytics = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
} as const;

/**
 * Details the legal pages quote. Anything here appears verbatim in a binding
 * document, so placeholders are marked rather than guessed at.
 */
export const legal = {
  /** Replace once the business is formally registered. */
  entity: "CoreFinity Tech",
  country: "Pakistan",
  governingLaw: "the laws of the Islamic Republic of Pakistan",
  courts: "the courts of Pakistan",
  /** Update when a page is materially changed. */
  effectiveDate: "21 December 2026",
  /** Same date, machine readable, for the sitemap. Keep the two in step. */
  effectiveDateIso: "2026-12-21",
  /** Days a client has to raise an invoice dispute. */
  paymentTermDays: 14,
} as const;
