import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

/**
 * Content Security Policy.
 *
 * script-src keeps 'unsafe-inline' because Next inlines its hydration
 * bootstrap into every statically prerendered page. The stricter option is a
 * per request nonce set from middleware, but that forces every page to render
 * dynamically and gives up the static prerendering this site depends on.
 * Given the site renders no user supplied HTML and its only third party script
 * is the opt-in Google Analytics tag, the trade is worth making. Revisit if
 * either of those changes.
 */
// React uses eval() in development to rebuild server error stacks in the
// browser. It never does in production, so the allowance is dev only.
const isDev = process.env.NODE_ENV === "development";

// Google Analytics 4 loads gtag.js from googletagmanager.com, then sends hits
// (fetch, with an image beacon as fallback) to whichever collector it picks:
// analytics.google.com, www.google.com, the regional google-analytics.com
// hosts, or stats.g.doubleclick.net when Google signals is on. This is
// Google's documented GA4 list. Note *.analytics.google.com does not cover
// analytics.google.com itself, which is why *.google.com is listed. The hosts
// let it run for visitors who opt in. It is inert for everyone else, because
// the tag is never rendered.
const gaScript = "https://*.googletagmanager.com";
const gaCollect = [
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.googletagmanager.com",
  "https://*.g.doubleclick.net",
  "https://*.google.com",
].join(" ");

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${gaScript}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${gaCollect}`,
  "font-src 'self' data:",
  `connect-src 'self' ${gaCollect}`,
  // The FuelSec film plays from YouTube's privacy enhanced domain on click.
  "frame-src https://www.youtube-nocookie.com",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  {
    // Two years, and eligible for the preload list.
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Superseded by frame-ancestors above, kept for browsers that predate it.
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "camera=()",
      "geolocation=()",
      "gyroscope=()",
      "magnetometer=()",
      "microphone=()",
      "payment=()",
      "usb=()",
      "interest-cohort=()",
    ].join(", "),
  },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Strip the header that announces the framework and version.
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return [
      // Service pages from earlier versions of the site, moved to the page
      // that now covers the same work.
      { source: "/services/ai-development", destination: "/services/automation", permanent: true },
      { source: "/services/python-automation", destination: "/services/automation", permanent: true },
      { source: "/services/systems-integration", destination: "/services/backend-api-development", permanent: true },
      { source: "/services/cloud-deployment", destination: "/services/backend-api-development", permanent: true },
      { source: "/services/seo", destination: "/services/web-development", permanent: true },
      { source: "/services/ui-ux-design", destination: "/services/web-development", permanent: true },
      { source: "/services/revit-automation", destination: "/services/automation", permanent: true },
      { source: "/services/:slug(revit-addins|dynamo-pyrevit|cad-to-bim|documentation-automation|model-checking|tender-mep-clash-detection|custom-requests|process-automation|excel-reporting-automation|ai-automation|custom-automation)", destination: "/services/automation", permanent: true },
      { source: "/work", destination: "/case-studies", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Fingerprinted by the build, so it can be cached indefinitely.
        source: "/logo/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
    ];
  },
};

/** Run `npm run analyze` to open the treemap for the client and server bundles. */
const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(nextConfig);
