import type { NextConfig } from "next";

// --- Security headers --------------------------------------------------
// Enforced immediately (purely additive, cannot break existing scripts,
// forms).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  // Strict-Transport-Security is intentionally NOT enabled yet. Per the
  // audit brief: only turn this on after confirming HTTPS works correctly
  // across www.smoothinfotech.com AND every subdomain in use (e.g. a
  // bare smoothinfotech.com redirect, any app./api. subdomain). Once
  // that's confirmed, uncomment the block below.
  // {
  //   key: "Strict-Transport-Security",
  //   value: "max-age=63072000; includeSubDomains; preload",
  // },
];

// --- Content-Security-Policy (report-only) ------------------------------
// Shipped in Report-Only mode first, as instructed: it logs violations via
// the browser console / report-uri without blocking anything, so nothing
// currently on the site (framer-motion, styled-components' injected
// <style> tags, the JSON-LD blocks, the SMTP-backed contact form, the
// WhatsApp link) can be broken by it. Once the site
// has run with this for a while with no unexpected violations, swap the
// header key below to "Content-Security-Policy" to enforce it.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  // The /contact page embeds a Google Maps iframe — without this, enforcing
  // the policy later would silently blank the map (confirmed via an actual
  // Report-Only violation on that page during this audit).
  "frame-src https://www.google.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
        ],
      },
      // Note: hashed /_next/static/* assets already get a
      // "public, max-age=31536000, immutable" Cache-Control header from
      // Next.js itself — no custom rule needed (and adding one here
      // triggers a dev-server warning, since it also applies under `next
      // dev` where those assets are NOT immutable).
    ];
  },
};

export default nextConfig;
