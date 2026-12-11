import type { NextConfig } from "next";
import path from "node:path";

// Security headers applied to every response
const securityHeaders = [
  // Force HTTPS for 2 years, include subdomains, enable preload
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  // X-Frame-Options removed in favor of CSP frame-ancestors below, which
  // allows specifying multiple permitted origins. The legacy header only
  // supports DENY/SAMEORIGIN and would override frame-ancestors in some
  // browsers, blocking the Blok Blok Studio portfolio embed.
  // Prevent MIME sniffing
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  // Limit referrer information leaked to third parties
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  // Restrict dangerous browser features
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(self)",
  },
  // Cross-origin isolation hardening
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "Cross-Origin-Resource-Policy",
    value: "same-origin",
  },
  // Content Security Policy, allows Google Fonts, Google Calendar (funnel embed),
  // Stripe buy.stripe.com payment links, Vercel analytics, Next.js inline scripts.
  // 'unsafe-inline' on style is required by Tailwind/Next; 'unsafe-inline' on script
  // is needed for Next.js hydration payloads.
  // Google tag hosts follow Google's CSP guide for GA4 + Ads. GA4 sends hits to
  // regional hosts such as region1.google-analytics.com, so the wildcard matters:
  // allowing only www.google-analytics.com silently dropped every GA4 hit.
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://*.googletagmanager.com https://www.googleadservices.com https://googleads.g.doubleclick.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      "media-src 'self' https:",
      "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://maps.googleapis.com https://maps.gstatic.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.googleadservices.com",
      "frame-src 'self' https://calendar.google.com https://www.google.com https://maps.google.com https://buy.stripe.com https://js.stripe.com https://td.doubleclick.net https://www.googletagmanager.com",
      "frame-ancestors 'self' https://blokblokstudio.com https://www.blokblokstudio.com https://*.vercel.app",
      "form-action 'self' https://buy.stripe.com",
      "base-uri 'self'",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  // Pin Turbopack to this directory so it doesn't pick up the parent home
  // directory's stray package-lock.json as the workspace root.
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Hide the `X-Powered-By: Next.js` header (information disclosure)
  poweredByHeader: false,

  // Apply security headers to every route
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },

  // The sewer landing page was renamed from /services/sewer-repair to
  // /services/sewer-line-repair on 2026-08-28, to match the phrase people
  // actually search. The old path was live and indexed, so it has to keep
  // resolving. Permanent so Search Console transfers the page rather than
  // reporting a soft 404.
  async redirects() {
    return [
      {
        source: "/services/sewer-repair",
        destination: "/services/sewer-line-repair",
        permanent: true,
      },
      // The blog was removed on 2026-08-28. Both articles were indexed, so the
      // paths redirect home rather than 404. Google may report these as soft
      // 404s because the homepage is not equivalent content. That is expected
      // and preferable to dead URLs in Search Console.
      {
        source: "/blog",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blog/:slug*",
        destination: "/",
        permanent: true,
      },
    ];
  },

  // Image optimization, only allow our own assets + known-good CDNs
  images: {
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512],
  },
};

export default nextConfig;
