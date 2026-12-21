import { faqs } from "./faqs";
import { products } from "./products";
import { services } from "./services";
import {
  address,
  disambiguation,
  founders,
  foundersPublic,
  sameAs,
  site,
  siteUrl,
  whatsapp,
} from "./site";

/**
 * Schema.org graph for the site.
 *
 * Everything below is a fact the site can stand behind. No invented review
 * scores, no social profiles that do not exist yet, no employee counts. Search
 * engines and language models both penalise structured data that disagrees
 * with the page, so this file only ever restates what a visitor can read.
 */

const organizationId = `${siteUrl}/#organization`;

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: address.streetAddress,
    addressLocality: address.addressLocality,
    addressRegion: address.addressRegion,
    postalCode: address.postalCode,
    addressCountry: address.addressCountry,
  };
}
const websiteId = `${siteUrl}/#website`;

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    alternateName: site.alternateNames,
    legalName: site.legalName,
    url: siteUrl,
    email: site.email,
    telephone: whatsapp.e164,
    description: site.description,
    disambiguatingDescription: disambiguation,
    slogan: site.tagline,
    address: postalAddress(),
    // Square mark: Google shows the logo in a square frame, where the wide
    // wordmark on its navy ground would be cropped to nothing legible.
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/logo/mark-512.png`,
      width: 512,
      height: 512,
      caption: site.name,
    },
    ...(foundersPublic
      ? { founder: founders.map((f) => ({ "@type": "Person", name: f.name })) }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: whatsapp.e164,
        availableLanguage: ["English"],
        url: `${siteUrl}/contact`,
      },
    ],
    knowsAbout: [
      "Revit automation",
      "BIM automation",
      "Autodesk Revit",
      "Building information modelling",
      "DWG to Revit conversion",
      "Scan to BIM",
      "Point cloud modelling",
      "HVAC design automation",
      "ASHRAE 62.1",
      "Revit API",
      "Dynamo",
      "pyRevit",
      "Revit families",
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    // Google reads name and alternateName here for the site name it shows
    // above each result, in place of the bare domain.
    url: `${siteUrl}/`,
    name: site.name,
    alternateName: site.alternateNames,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
}

/** Products listed with their honest status; the page says what is in development. */
export const offered = products;

export function serviceSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#service`,
    name: site.name,
    url: siteUrl,
    email: site.email,
    telephone: whatsapp.e164,
    description: site.description,
    address: postalAddress(),
    provider: { "@id": organizationId },
    // Stated as worldwide because delivery is remote, which is true.
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Place", name: "Worldwide" },
    ],
    serviceType: [
      ...offered.map((p) => p.name),
      ...services.map((s) => s.name),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Revit and BIM automation",
      itemListElement: [
        ...offered.map((p) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: p.name,
            description: p.summary,
            url: `${siteUrl}/products/${p.slug}`,
          },
        })),
        ...services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            description: s.summary,
            url: `${siteUrl}/services#${s.slug}`,
          },
        })),
      ],
    },
  };
}

/** The home page itself: what it is about, and which parts to read aloud. */
export function homePageSchema() {
  return {
    "@type": "WebPage",
    "@id": `${siteUrl}/#webpage`,
    url: `${siteUrl}/`,
    name: site.title,
    description: site.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": organizationId },
    inLanguage: "en",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#what-we-do"],
    },
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/** Wraps nodes into one @graph so the page ships a single script tag. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
