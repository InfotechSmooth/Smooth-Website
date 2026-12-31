# Smooth Infotech — Final production readiness audit (5 Dec 2026, client-feedback pass)

Environment: Linux sandbox, Chrome headless, **software WebGL (SwiftShader), no GPU**, Lighthouse 13.7 with simulated mobile throttling. No real-device testing was done. The production 3D gate (`lib/gpu.ts`) rejects software renderers, so the shipped build was tested for 3D only with that gate temporarily bypassed in a throw-away build; the delivered `lib/gpu.ts` is the unmodified production version (diff-verified).

## A. Verified and completed
- Sphere: homepage scroll story, all inner pages and product pages show the same Living Data Sphere with their poses; one persistent canvas across 28 navigations, heap stable; scan of desktop+mobile screenshots found 0 reddish/pink pixels; reduced-motion and no-WebGL show no canvas and full content (dark teal gradient). Sphere code unchanged in this pass.
- Routes: 23 sitemap URLs return 200 (12 pages, 5 products, 7 posts) + branded 404 for unknown pages/products/posts. 24 internal links, 0 broken.
- SEO: unique titles/descriptions, absolute canonicals, page-specific OG + Twitter card, sitemap/robots valid. JSON-LD (Organization, WebSite, SoftwareApplication, BreadcrumbList) contains no prices, ratings, reviews or certifications.
- Security: Next 16.4.6; contact API server-side validation, honeypot, 5/min rate limit (429), safe 4xx/5xx messages; security headers present, CSP is Report-Only, no HSTS; no source maps; no secrets in source.
- Lighthouse (3D off / fallback): Desktop home 99, Security 99; Accessibility, Best Practices, SEO 100 on all tested pages.
- Type check clean, ESLint clean, production build clean, no unexpected console errors (only the expected 404 on a bad URL).
- Fixes made in this pass:
  1. Duplicate brand in titles ("… | Smooth Infotech | Smooth Infotech") on Home, Services, Careers.
  2. Contact API returned HTTP 500 for a JSON body of `null`; now 400.
  3. Mobile menu button lacked `aria-expanded` / `aria-controls`.
  4. Homepage client-logo ring loaded three.js and ~2.5 MB of PNGs at page load; it now starts when it is within 300px of the screen (page weight with 3D: 3.1 MB → 0.64–0.71 MB). Appearance unchanged.
  5. Mobile hero fact list sat under the floating buttons; added right padding on phones.
- Final-checks pass (this version):
  6. /security (mobile): the "How we handle your data" list now keeps clear of the WhatsApp button (right padding on phones only).
  7. "Find your product" launcher: it was see-through (the space theme set every `surface-navy` background to transparent), so page text showed through it on desktop and mobile. It is now the intended solid navy (same as the footer); size, position, label and behaviour are unchanged.
  8. `public/planet/` (6 Earth textures + README) confirmed unreferenced anywhere in source/config and deleted; production build re-verified (24 routes 200, old texture URLs now 404). README and ASSET-LICENSES.md updated.

- Client-feedback pass (this version):
  9. "From spreadsheet payroll to something you can trust" is now a click-through carousel (same four stages and copy): step list, Previous/Next, dots, swipe, Left/Right keys, auto-advance every 7 s that pauses on hover/focus and has a Pause button; reduced-motion users still get the static section. Page is shorter (desktop 8625 → 5845 px).
  10. Product-page 3D backgrounds replaced by particle-built motifs in the sphere's visual language (cloud, desktop, shield, bars, photo strip), generated in code; no textures/models/new dependencies. Motifs soften on scroll so body text stays legible. Old scene files removed; no-WebGL/reduced-motion fallbacks unchanged.
  11. "Trusted across every sector" heading is now uppercase.
  13. Sanity removed (see B2); blog read directly from `lib/blog-data.ts`. Four new posts added (7 → 11 posts, 27 sitemap URLs incl. 4 new): compliance calendar, pre-payroll checklist, audit-ready records, multi-branch payroll. They are drafts without statutory rates or dates; have the compliance team review before publishing.
  12. Contact form switched from Resend to Hiox SMTP (`nodemailer`; `resend` removed). Enquiries go to info@smoothinfotech.com with the visitor as Reply-To.
  Re-verified: tsc, ESLint and production build clean; 23 sitemap routes 200, no duplicate titles/descriptions, 404s intact; gate `lib/gpu.ts` diff-verified as production version.

## B. Remaining defects / observations
- **New-scene limits:** over bright motif areas a few body lines measured below 4.5:1 in the automated check (e.g. "Manage multiple branches and departments" on SmartPayroll Desktop 4.1:1) and two home eyebrow labels over the sphere measured 2.6–3.5:1 ("Our flagship product", "Our product suite"; pre-existing design colour, not changed). On phones the product motif sits below the hero text. Colours were not changed.
- **Mobile Lighthouse Performance is 81–83 (3D off), not 99–100.** Observed LCP is ~0.5 s; the score is driven by Lighthouse's simulated slow-phone model (LCP element is the hero headline; fonts are swapped without preload). Same reading as before the sphere, so not a sphere regression. Fonts/preload deliberately not touched.
- **Fixed floating buttons (known cosmetic, not fixable without redesign):** page text scrolls underneath the two fixed buttons (WhatsApp, Find your product) as it does on any site with fixed controls; on phones my automated contrast check will flag whichever line happens to sit under a button at a given scroll position (different lines on different runs). The two buttons are now opaque, so text no longer shows through the launcher. Desktop/mobile contrast samples also vary by a few tenths with the animated background; a few small subtitle texts on Services/Products/Contact/Careers measured 3.8–4.5:1 over bright sphere areas (colours not changed per instruction).
- Contact rate limiter is in-memory per server instance (resets on serverless cold starts).

## B2. Sanity — removed (resolved)
Sanity was not going to be used (the client wants monthly updates supplied as code). `sanity`, `@sanity/vision`, `next-sanity`, `@sanity/image-url`, `@portabletext/react` and `styled-components` (only a Sanity peer) were uninstalled, the `sanity/` folder, `sanity.config.ts` and `lib/sanity-posts.ts` deleted, and Sanity hosts removed from the CSP report-only header and image config. The 24 audit findings tied to Sanity are gone; 4 remain (1 critical `cross-spawn`, 2 moderate, 1 low) in build/lint tooling only (ESLint, Tailwind typography), not shipped to visitors and not reachable from the website at runtime. Blogs now come only from `lib/blog-data.ts`.

## C. Needs production access / external configuration
- Email delivery: contact form now sends through the client's Hiox mailbox over SMTP (`SMTP_HOST`, `SMTP_PORT`=465, `SMTP_USER`, `SMTP_PASS`, optional `SMTP_FROM`); Resend removed. Without SMTP settings the production build answers 502 with a safe message. Tested only against a local dummy mail server; a real send to Hiox must be tested on the preview URL.
- Real Sanity project/dataset content and cover images; live HTTPS/HSTS readiness for www and subdomains; hosting-level caching/compression.
- Real social-share banner (currently the logo is used).

## D. Needs your explicit approval
- Font preloading / `next/font` change for mobile LCP.
- Enabling HSTS or enforcing CSP (deliberately not done).
- Moving Sanity packages to devDependencies or upgrading Sanity (see B2).

## E. Could not be tested here
- Any real-device or GPU performance (WebGL Lighthouse runs on SwiftShader show TBT of 14–24 s and Performance ~43–59 because the CPU renders the particles; this is not representative of GPU devices, and real devices without a usable GPU receive the no-3D fallback via the gate).
- Real email delivery; Sanity live content; live-site headers/redirects; real mobile browsers/Safari.
