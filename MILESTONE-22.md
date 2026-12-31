# Milestone 22 — Focused security fixes

> Historical handover. Milestone 22.1 restores the original screenshots following the owner’s confirmation that all employee records shown are fictitious. All other fixes and the firewall setup below still apply. See MILESTONE-22.1.md.
30 December 2026

This package is based on Milestone 21.1. Only the requested critical/high priorities, input validation and framework-header removal were addressed. All approved branding, visual design, animations, products, service pages, client logos, CTA flows, SEO and GA4 configuration are retained.

## Changes
- Next.js and eslint-config-next 16.4.6 → 16.5.2 (patched version for the advisories identified in the audit).
- cross-spawn 7.0.6 → 7.1.1 via a compatible npm override; generated lockfile.
- Contact API: bound actual request bytes at 16 KiB, JSON content type, strict strings/lengths, valid single email, phone with 7–15 digits, product/employee/project allowlists, no control characters in one-line fields, existing HTML escaping retained. A valid multiline message is still supported.
- Bounded in-memory counters: 5 requests/IP/minute, 60 requests total/minute and 5 concurrent mail sends per running instance, periodic expiry and HTTP 429 + Retry-After. These are deliberately a local fallback, not a replacement for platform rate limiting.
- The existing SMTP configuration, recipient, DNS/MX, domain, Vercel environment variables and GA4 integration are unchanged. Reply-To now uses one validated address. No new secrets or storage service.
- Disabled the framework X-Powered-By response header.
- Removed old employee-facing screenshot assets. Public product previews now use irreversible opaque redaction and fictional example records; the original payslip is replaced with a clearly illustrative layout. Unused composite with payroll details was removed. Image URLs have changed to avoid reusing cached originals. The old project/deployments and Git history are not modified; if any previous deployment exposed real employee data, remove that exposure and investigate separately.

## One required Vercel step for high-priority distributed abuse protection
Open the existing **Smooth Website** project in the client's Vercel account. Go to **Firewall → Configure → New Rule**.
- Name: Contact form rate limit
- Match: Request path **equals /api/contact** AND request method **equals POST**
- Action: Rate Limit; count by IP; fixed window **60 seconds**, **5 requests**
- If the UI asks for the mitigation action: Deny/block (HTTP 429), not challenge. Save and publish.
- Existing free/Hobby projects include one rate-limiting rule and 1,000,000 allowed requests; confirm plan and remaining quota before publishing. If a rule already exists, coordinate rather than overwrite it.
- No new account, environment variable, DNS setting, paid database or email routing change is required. This is a path-specific rate limit, not a global quota across every region/IP. Do not apply a blanket rule to the website or product subdomains.
- Official instructions: https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting

**Status:** Local limiter is implemented and tested. The Vercel WAF rule is not yet enabled or verified because the project belongs to the client. It must be applied on the project before calling this finding fully addressed.

## Deployment
Extract into a new folder. Use npm ci, npm run build, and npm run start (or npm run dev). Keep existing Vercel environment variables and domain. Upload the complete source package; remove the old public screenshot assets instead of leaving stale copies in the repository. Do not upload node_modules, .next, .env or credentials. Prefer a Git branch/preview deployment and verify a genuine enquiry to the intended inbox, analytics consent and website navigation before promoting to production.

Deferred by request: other moderate dependency updates; CSP enforcement, broader security/privacy hardening, global distributed rate limits beyond the platform rule, performance changes, live penetration tests and new PageSpeed measurements.

## Local verification
- Production build: passed (41 static pages generated, contact API dynamic).
- TypeScript: passed; ESLint: no errors, two pre-existing unused-variable warnings in DataSphere.ts.
- Full npm audit: 0 critical, 0 high, 4 moderate (deferred as requested).
- 77 local HTTP assertions passed, including all sitemap URLs, removal of X-Powered-By, valid form routing to disabled SMTP, validation errors, request size with/without Content-Length, honeypot, per-IP and per-instance limits, removed source image URLs and replacement assets.
- SMTP was intentionally disabled in tests. Actual delivery, Vercel firewall configuration, deployed PageSpeed and live security scans have not been verified.
