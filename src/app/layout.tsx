import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";
import {
  graph,
  organizationSchema,
  serviceSchema,
  websiteSchema,
} from "@/lib/schema";
import { openGraphDefaults, site, siteUrl, verification } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // Every relative URL below resolves against this, canonicals included.
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    // Page titles read "Get a Quote | CoreFinity Tech" without repeating the brand.
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "software development company",
    "software engineers",
    "custom software development",
    "web development",
    "web app development",
    "mobile app development",
    "backend development",
    "API development",
    "automation experts",
    "business process automation",
    "Revit automation",
    "IoT development",
    "firmware development",
    "software company Pakistan",
  ],
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphDefaults,
    title: site.title,
    description: site.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
  verification: {
    google: verification.google,
    other: verification.bing ? { "msvalidate.01": verification.bing } : {},
  },
};

export const viewport: Viewport = {
  themeColor: "#14161a",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      {/* Browser extensions (ColorZilla, Grammarly, password managers) inject
          attributes onto <body> before React hydrates. suppressHydrationWarning
          applies to this element only, so real mismatches inside the tree still
          surface. */}
      <body
        className="bg-white font-sans text-ink antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[13px] focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <CookieConsent />
        <Analytics />
        <JsonLd
          schema={graph(organizationSchema(), websiteSchema(), serviceSchema())}
        />
      </body>
    </html>
  );
}
