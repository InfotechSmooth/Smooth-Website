# Milestone 19 — Neural Intelligence
29 December 2026

## Scope
This source package extends Milestone 18, retaining the off-white / royal-indigo design, site-wide constellation background, Blueprint entry, SmartQuote announcement, prior SEO/AEO/GEO content, client assets and existing contact / GA4 consent behaviour. The ransomware incident statement is not included. Neither the deployed site nor the GitHub repository was modified.

## Interactive workflows
Seven pages have original manual-versus-connected visual comparisons: homepage (royal indigo), SmartPayroll Cloud (electric indigo), SmartPayroll Desktop (sapphire), SmartPFESIC (emerald), SmartFA (champagne gold), SmartPLS (amethyst), SmartQuote (ruby rose). Each shows distinct inputs, intermediate manual tasks and outputs specific to the product. The original approved illustration is recoloured per product. The brain forms from up to 1,600 particles on desktop or 850 on mobile, with a fine connection mesh, flowing path pulses and subtle depth motion. This is **2.5D canvas artwork**, not a real 3D or medical model, and not a claim of artificial intelligence in the products.

The comparison supports manual/connected buttons, dragging across the diagram, native keyboard-accessible range control and replay. The layout reflows vertically on smaller screens; the diagram includes an accessible text alternative. The animation module and artwork load when the workflow is visible, with capped pixel density (1.5) and approximately 30 FPS; canvas and line motion stop offscreen or in hidden tabs. Reduced motion shows the static formed brain. No JavaScript or canvas support leaves an illustrative static fallback. No packages or external graphics services were added.

## SmartQuote
The new route is `/products/smartquote`. It has a descriptive H1, title/meta description, canonical, social metadata, breadcrumb and WebPage JSON-LD, visible FAQs, a planned workflow, and enquiry CTA. Catalogue, footer, mobile/desktop navigation and announcement link to it. It is clearly labelled coming soon; the five available products remain distinct. Planned features include client details, product/services, pricing, GST and discounts, quotations, PDF proposals and status tracking. No announced release date, price, download or purchase is implied; no SoftwareApplication offer or rating schema was created. The existing catalogue anchor remains available for old links.

## Verification
- Production build passed, including TypeScript and all 36 generated static entries.
- ESLint: zero errors, two existing unused-parameter warnings in inactive DataSphere code.
- npm audit --omit=dev reported zero known vulnerabilities at the time of this check; this is not a security guarantee.
- All 30 sitemap content URLs returned HTTP 200 with unique titles, nonempty descriptions, matching canonical URLs, one H1, valid JSON-LD syntax and working server-rendered internal links/anchors. The seven intended pages contain the workflow; other pages do not.
- Chromium desktop: all seven neural canvases formed (1,600 sampled particles with non-blank raster content), all seven manual/connected buttons and replay worked; homepage drag and keyboard slider passed. SmartQuote popup opened and linked to the new page.
- Chromium mobile (390px): all seven neural canvases formed (850 sampled particles), vertical SVG layout verified, all 30 pages had no horizontal document overflow. Desktop homepage and mobile SmartQuote screenshots visually inspected.
- Reduced-motion controls and static no-JavaScript artwork fallback passed on the SmartQuote page.
- No new dependencies; package-lock, next.config.ts, existing contact API and analytics code unchanged.

## Deployment
Extract into a new directory. Run `npm ci`, `npm run build`, `npm run start` and check localhost:3000. Commit the new source together in the existing Git repository. Do not change or delete the Vercel project, domain settings, existing production environment variables or GA4 property; retain the Git history. Never upload node_modules, .next, local .env files, credentials, or private keys. Deploy to a Vercel preview first and retest real production GA4, form/email delivery, PageSpeed and mobile devices before promotion. Milestone 18 is the rollback package. The previous deployed PageSpeed 100/100/100/100 result is not a measurement of this milestone.
