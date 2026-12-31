# Milestone 19.2 — About spacing and Resources expansion

Based on the directors-approved Milestone 19.1 source. No redesign, new dependency or production deployment.

## About spacing
The shared PageHero had 80px / 96px bottom spacing; the following section added 64px top spacing. Use a compact bottom option on About only, giving 16+16px on mobile (32px) and 24+24px on desktop (48px). The heading, copy, top spacing and design remain intact. All other PageHero users keep the original classes.

## Four new Resources articles
1. Payroll Software Migration Checklist for Indian Businesses — employee data, reconciliation, parallel testing, cutover and acceptance.
2. Attendance to Payroll: How to Reconcile Employee Data Before Salary Processing — approved inputs, missing punches, exception handling and payroll review.
3. Month-End Accounting: A Reconciliation Checklist for Growing Businesses — sales, purchases, inventory, bank reconciliation and reviewing reports.
4. Quotation Management: From Customer Enquiry to Approved Proposal — commercial scope, review, versions, approvals and follow-up; clearly marks SmartQuote coming soon.

Articles use the existing Resources template, published date 29 December 2026, descriptive titles and excerpts, answer-first introductions, meaningful H2 sections, checklists, Article schema, canonical links, related articles and relevant product links in both directions. Resources now has 16 articles. The page heading and description have been broadened to cover accounting and sales workflows; the layout is unchanged. Sitemap includes all 34 public content URLs. No search volumes or search-ranking guarantees, fabricated feature claims, or changing statutory rates/deadlines have been added. The new guides are operational and should be reviewed by the company before publication.

## Local verification
- Next.js production build and TypeScript passed; all 40 generated entries completed.
- ESLint: zero errors; two existing unused-parameter warnings in inactive DataSphere code.
- All 34 sitemap URLs returned HTTP 200; matching canonical, unique title, nonempty description, one H1 and valid JSON-LD checked. All server-rendered internal links and anchors resolved. The entrance and workflow markup was preserved on its intended routes.
- New articles: Article markup, full article copy, Resources listing, relevant product links and reverse links checked.
- Chromium desktop at 1440px and mobile at 390px: measured About paragraph gap 48px and 32px respectively, no horizontal overflow; visual screenshots inspected. All four new articles and Resources listing passed mobile layout checks, with no captured page errors.

## Scope and deployment
Milestone 19.1 entrance behavior, neural workflow animations, constellation, contact/GA4, SmartQuote announcement, environment handling and security configuration remain unchanged. Extract the full ZIP into a separate directory and run `npm ci`, then `npm run dev` to review locally. Keep existing Git/Vercel project and environment variables. Test the Vercel preview and remeasure PageSpeed before deployment; local build checks do not establish live search rankings or PageSpeed scores.
