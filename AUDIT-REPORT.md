# Smooth Infotech — Final production readiness audit (5 Dec 2026, final pass)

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

## B. Remaining defects / observations
- **Mobile Lighthouse Performance is 81–83 (3D off), not 99–100.** Observed LCP is ~0.5 s; the score is driven by Lighthouse's simulated slow-phone model (LCP element is the hero headline; fonts are swapped without preload). Same reading as before the sphere, so not a sphere regression. Fonts/preload deliberately not touched.
- **Fixed floating buttons (known cosmetic, not fixable without redesign):** page text scrolls underneath the two fixed buttons (WhatsApp, Find your product) as it does on any site with fixed controls; on phones my automated contrast check will flag whichever line happens to sit under a button at a given scroll position (different lines on different runs). The two buttons are now opaque, so text no longer shows through the launcher. Desktop/mobile contrast samples also vary by a few tenths with the animated background; a few small subtitle texts on Services/Products/Contact/Careers measured 3.8–4.5:1 over bright sphere areas (colours not changed per instruction).
- Contact rate limiter is in-memory per server instance (resets on serverless cold starts).

## B2. Sanity audit findings (24: 14 moderate, 9 high, 1 critical) — assessment, no upgrade done
- **What they are:** all sit in the Sanity Studio / command-line tooling chain pulled in by the `sanity` and `@sanity/vision` packages: `@sanity/cli` (+ `-core`, `-build`, `-setup`), `@sanity/runtime-cli`, `@sanity/workbench-cli`, `@sanity/blueprints`, `@sanity/workflows-cli`, `@oclif/*`, `skills`, `@module-federation/vite` + `dts-plugin`, `@vercel/frameworks`, and transitive `tar`, `ws`, `js-yaml` (3.13.1), `minimatch`, `smol-toml`, and the single critical, `cross-spawn` (Windows-only command/argument injection). None of Next.js, React, three, framer-motion, resend, next-sanity or @sanity/image-url is affected.
- **In the production dependency tree?** Yes, by declaration: `sanity` and `@sanity/vision` are listed under `dependencies`, so `npm audit` labels these "production". A deploy that runs `npm install --omit=dev` will install them.
- **Used at runtime?** No. The site's runtime Sanity code uses only `next-sanity` (`createClient`) and `@sanity/image-url`; `sanity` is imported for types only (erased at build). The built server and client bundles contain no Studio, CLI, `defineType` or `structureTool` code, and there is no `/studio` route in the app. `sanity.config.ts` and the schema files are not imported by any page.
- **Relevant exposure:** low. These are developer/build-time CLI and Studio-server flaws that need untrusted input (a malicious tarball/YAML/TOML file, a hostile WebSocket peer, or a Windows shell) to be triggered; this app does not process such input at runtime. The practical exposure is limited to whoever runs the Sanity CLI/Studio locally or in CI.
- **Remediation (needs your approval):** a major Sanity upgrade, or moving `sanity` / `@sanity/vision` to `devDependencies` / a separate Studio project so they are not installed in production. Not done.

## C. Needs production access / external configuration
- Email delivery: `RESEND_API_KEY`, verified sender domain (`RESEND_FROM`) — without a key the production build correctly answers 502 with a safe message.
- Real Sanity project/dataset content and cover images; live HTTPS/HSTS readiness for www and subdomains; hosting-level caching/compression.
- Real social-share banner (currently the logo is used).

## D. Needs your explicit approval
- Font preloading / `next/font` change for mobile LCP.
- Enabling HSTS or enforcing CSP (deliberately not done).
- Moving Sanity packages to devDependencies or upgrading Sanity (see B2).

## E. Could not be tested here
- Any real-device or GPU performance (WebGL Lighthouse runs on SwiftShader show TBT of 14–24 s and Performance ~43–59 because the CPU renders the particles; this is not representative of GPU devices, and real devices without a usable GPU receive the no-3D fallback via the gate).
- Real email delivery; Sanity live content; live-site headers/redirects; real mobile browsers/Safari.
