# Milestone 20 — Custom website & web application development

Based on the approved Milestone 19.3 full source package. Business positioning and the eight service categories were approved by the requester on 30 December 2026. No live deployment performed.

## New service and design
- Dedicated, statically generated route: `/services/custom-website-development`. Includes eight service categories: corporate websites, e-commerce, custom web applications, SaaS platforms, business portals/dashboards, interactive 3D web experiences, redesign/modernisation and maintenance/optimisation.
- Off-white and royal-indigo theme, CSS-only illustrative desktop/mobile website concept, existing constellation background and existing approved layout components. The illustration represents a hypothetical website design, not a customer project or manufactured screenshot.
- Added a project-specific variant of the existing interactive neural workflow comparison: unstructured vs coordinated project, input and deliverable nodes, replay/drag/range controls and reduced-motion rules. The existing product and homepage workflow defaults are unchanged.
- Six phases of delivery: discover, design, develop, validate, launch and support.
- Eight answer-first FAQs. Scope, pricing, timeline, third-party integration costs, hosting/maintenance and deliverables are agreed individually. No fabricated client projects, reviews, traffic, pricing or guarantees of rankings, AI citations or PageSpeed scores.
- Homepage service introduction after the product suite, prominent link on the Services index, accessible desktop Services dropdown, mobile direct link and footer link. Existing payroll title, product pages, 16 blog posts and all 24 logos remain.

## Enquiries and technical SEO
- A web-development option is available in the general contact form, and the dedicated service-page form preselects that service. A project type and project brief are required for web projects. The eight service categories and “Not sure yet” are available choices. Original payroll/demo form behaviour and product choices remain.
- Server-side validation accepts only known project types for the new service, preserves existing contact limits, honeypot, rate limiting, HTML escaping and SMTP error behaviour. Emails distinguish web development enquiries and product demo requests. Existing SMTP settings and GA4 consent-gated `generate_lead` event are unchanged; no contact details are sent to GA4.
- Added canonical, descriptive title/meta description, Open Graph/Twitter metadata, BreadcrumbList, WebPage, Service/OfferCatalog and FAQPage JSON-LD (visible FAQs match data). The service is included in sitemap; now 35 public URLs. Existing site title remains payroll-led, and organization description and home/services/contact descriptions reflect the new offering. Structured data does not guarantee search features or AI citations.

## Local verification
- Next.js 16.4.6 production build compiled, TypeScript passed, all 41 generated entries completed. The subsequent apostrophe lint correction is text-equivalent (HTML entity); final ESLint reports 0 errors, 2 existing DataSphere unused-parameter warnings.
- All 35 sitemap URLs returned HTTP 200 from production server; each has one H1, matching canonical (root trailing slash normalized), unique title, nonempty meta description and parseable JSON-LD.
- Verified the new route has eight service categories and eight FAQs, corresponding Service catalog/FAQ schema, workflow identifier, valid service anchors, footer and directory links, default selected web service and nine project choices. Existing 16 articles and 24 distinct client logos retained.
- Local SMTP test catcher (dummy credentials and invalid-domain recipient; no actual emails sent to Smooth Infotech): both new web enquiry and existing product demo request delivered successfully, correct subjects, labels, project type and escaped message content; invalid email, invalid project type, missing project brief and bot honeypot handled. Actual production SMTP delivery and GA4 conversion reporting require a controlled test on the preview/production environment.
- No new packages, third-party scripts, external images or dependency version changes. No modifications to production Vercel/Git configuration, existing consent rules, domain settings or entrance animation.
- A usable local browser executable was unavailable. Actual visual/mobile rendering, workflow interaction in a browser and live Lighthouse/PageSpeed measurements were not completed. Review the Vercel preview on a real desktop and mobile before production. Renewed commercial claims and support arrangements should be confirmed by the company; no legal terms/contract changes were made.

## Deployment
Extract the complete ZIP to a separate folder. Run `npm ci`, then `npm run dev` to review locally; `npm run build` and `npm run start` for a production-mode test. The new page is at `http://localhost:3000/services/custom-website-development`.

Keep the existing Git repository, domain and Vercel project and their environment variables. Create a new branch from the currently deployed code, replace the old source with the full Milestone 20 source and commit deletions/additions together. Review the preview deployment (including both enquiry types using an authorized test recipient), mobile and desktop rendering, workflow animation, analytics consent and PageSpeed. Merge only after sign-off. No need to deploy intermediate milestones.
