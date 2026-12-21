import type { Metadata } from "next";

import { openGraphDefaults, site } from "./site";

/**
 * One place that builds a page's search metadata, so every page ships the
 * same set: title, description, keywords, canonical, Open Graph and Twitter
 * card. Titles stay under 60 characters with the site name appended by the
 * layout template; descriptions stay between 70 and 160 characters.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const full = `${title} | ${site.name}`;
  return {
    title,
    description,
    keywords: [...keywords, "Revit automation", "BIM automation", "CoreFinity Tech"],
    alternates: { canonical: path },
    openGraph: { ...openGraphDefaults, title: full, description, url: path },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
