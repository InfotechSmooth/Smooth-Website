# Milestone 18 — Indigo Intelligence
28 December 2026

## Reference
Based on the supplied Milestone 17 source. The deployed website and GitHub repository were not modified.

## Implementation
- Off-white (#F8F7F4) and royal indigo (#312E81) design, light product panels, dark indigo trust bands and footer, retained client logos and product screenshots.
- Shared 2D canvas constellation background on site routes: density capped, DPR capped at 1.5, animation capped ~30 FPS, pointer highlights on fine pointers, no motion on reduced-motion setting, stops in hidden tabs. The former site-wide WebGL sphere/background is no longer instantiated. The existing client carousel has its own implementation.
- Blueprint introduction: indigo theme, skip button, 10-second auto transition, session-scoped. No-JavaScript fallback. Reduced motion skips the intro.
- SmartQuote coming-soon announcement: native modal, Home only, shows about 3.5 seconds after the introduction has exited, dismissible, once per browsing session, links to product catalogue. SmartQuote is not presented as available or for sale; no launch date, price, signup collection or download added.
- Home and five available product pages have focused metadata and answer-first content. 20 total visible FAQ entries: 3 homepage, 17 across products. FAQs are native disclosure elements; do not promise FAQ rich results.
- Per-product SoftwareApplication schema, organization/site identity, catalogue collection, breadcrumbs and Article markup. No fabricated ratings, offers, reviews, certifications or company founding year.
- Buyer-oriented links in resources and five product pages, four expanded guides and a new photo lab management article. Sitemap now includes 29 public content URLs. Existing canonical domain preserved. robots.txt unchanged.
- Removed unsupported quantified uptime and absolute security claims; retained company-provided 30+ years of expertise and existing 500+ clients claim (company must substantiate these). No incident announcement added.
- Existing GA4 consent implementation (only a lint comment added), API/contact, Vercel headers and dependencies preserved.

## SEO recommendations and 90-day follow-through
- Days 1–30: deploy to Vercel preview, validate desktop/mobile, form delivery and GA4 consent using test traffic. Check GSC ownership, inspect all five product URLs, submit the sitemap and establish baseline search queries, impressions, clicks and conversions. Confirm feature details, existing client permissions and company proof claims. Compliance/HR team should review pre-existing dated statutory articles against current official guidance, not rely on their original drafting dates.
- Days 31–60: publish reviewed buyer guides and product FAQs as needed; add genuine named author/reviewer information only with permission. Gather documented customer stories and outcome measures with consent. Maintain consistent business name, address and contact details on company-controlled profiles; work on relevant legitimate industry and client links.
- Days 61–90: use actual GSC/GA4 query and landing-page data to refine content and calls to action. Measure qualified enquiries, organic clicks/impressions, indexed pages, query coverage and relevant AI citations with repeatable prompts; do not treat an internal rubric as a measured ranking.

No search volumes, ranking guarantees, backlink counts, review scores or AI visibility metrics have been invented. External SEO authority and real-user metrics require access to Search Console/Analytics and verified company evidence.

## Local quality checks
- Dependency install: npm ci succeeded.
- Production build: compiled and generated 35 static entries (29 sitemap content URLs, plus framework/technical entries).
- HTTP/SEO: all 29 sitemap URLs returned 200, unique titles, nonempty descriptions, a canonical matching the sitemap URL (root trailing slash normalized), one H1, valid JSON-LD syntax. All server-rendered internal links/anchors checked against generated pages and public assets: no broken destinations found. Unknown contact input returned HTTP 400; no real enquiry sent.
- Browser: desktop home, introduction skip, SmartQuote popup arrival, Escape dismissal and reload session persistence tested; each of five product FAQ interactions tested. Screenshots captured using local Chromium. Final build: automatic intro exit and SmartQuote catalogue CTA passed; all 29 public pages had no horizontal document overflow at the 390px mobile viewport. No-JavaScript fallback passed; zero uncaught JavaScript errors were captured in the final browser session. Auto exit uses a 10-second timer after hydration plus its exit animation; the local test was 14.2 seconds from DOM-ready in this environment.
- npm audit --omit=dev: zero known vulnerabilities reported at the time of the check; this is not a security guarantee.
- ESLint: zero errors; two unused-parameter warnings in retained inactive legacy DataSphere code. Targeted lint comments preserve the existing intentional SSR hydration and standard GA dataLayer behavior.
- Live Vercel domain redirects, GA4 delivery, contact email delivery, Lighthouse/PageSpeed scores, real-user data and off-site authority have not been re-measured in this local build. The earlier PSI 100/100/100/100 is the prior deployed version's supplied result, not a measurement of this redesign.

## Deployment
Extract in a new directory. Run `npm ci`, `npm run build`, and `npm run start`. Test at localhost:3000. Create a single Git commit containing the source changes; preserve the Git repository, Vercel project, all production environment variables, domains and deployment settings. Never upload node_modules, .next, .env files or credentials. Deploy preview first, then promote only after validation. Keep Milestone 17 as rollback.
