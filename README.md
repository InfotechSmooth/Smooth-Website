# Smooth Infotech — Indigo Intelligence (Milestone 20.3)

Next.js App Router website for Smooth Infotech Pvt. Ltd. Deployment: existing Vercel project and production domain https://www.smoothinfotech.com.

## Run locally (Windows PowerShell)

Extract the ZIP into a new folder and open PowerShell in that folder.

```powershell
npm ci
npm run build
npm run start
```

Then open http://localhost:3000. For development, use `npm run dev`.

## Milestone 21.1 static design showcase

The web development service page now presents six premium illustrated website homepage mockups in a two-column desktop gallery with mobile stacking. Live demo buttons, routes, scripts and assets have been removed. The mockups are fictional concepts, not completed client work. The approved contact location card and all other features remain unchanged. See `MILESTONE-21.1.md`.

## Milestone 21 design showcase and office location (historical)

The Contact page has a lightweight illustrative map card with the same office details and Google Maps directions. The web development page showcases six fictional standalone interactive site concepts (hospitality, real estate, e-commerce, B2B, restaurant and healthcare). Each opens separately and does not load its animation on the main website. See `MILESTONE-21.md` for checks and remaining verification.

## Milestone 20.3 Flutter developer opening

Careers now specifies one Flutter Mobile App Developer (Android & iOS) vacancy, using Flutter and Dart with experience on both platforms. Separate native Kotlin/Swift skills are no longer listed as requirements. All other openings, site code and configuration remain unchanged. See `MILESTONE-20.3.md`.

## Milestone 20.2 combined mobile developer opening

Careers now has one Mobile App Developer (Android & iOS) position requiring hands-on skills on both platforms. The other five openings and all previous changes remain intact. See `MILESTONE-20.2.md`.

## Milestone 20.1 careers, technology stack and enquiry layout

The new service page includes a technology stack section and its enquiry text and form scroll together (no sticky positioning). Careers includes mobile development, Digital Marketing Executive, and Client Relations & Front Desk Executive (mobile roles combined in 20.2). Existing application email and contact delivery configuration are unchanged. See `MILESTONE-20.1.md`.

## Milestone 20 custom web development service

The dedicated `/services/custom-website-development` page introduces eight project categories, a responsive visual concept, the interactive development workflow, process and buyer FAQs. The homepage, services directory, desktop/mobile navigation and footer link to it. The general contact form and dedicated enquiry form now support website/app project types and follow the same server-side SMTP/GA4 rules. See `MILESTONE-20.md`. All previous milestones, 24 client logos and 16 articles are retained.

## Milestone 19.3 client showcase update

Sai Palace Hotels, Jankidevi Public School and TriStar join the existing client showcase, bringing it to 24 distinct clients. Their supplied logos appear in the existing 3D ring and lightweight fallback. See `MILESTONE-19.3.md`.

## Milestone 19.2 content and spacing update

The About page now has a compact gap between its introduction and following paragraph (32px mobile, 48px desktop). Four new buyer-focused articles have been added to Resources, bringing the total to 16. Their related product links, metadata, Article schema and sitemap entries are included. See `MILESTONE-19.2.md`.

## Milestone 19.1 entrance fix

The Blueprint entrance now renders in a stable position before hydration and plays on a fresh homepage document load or refresh, rather than once per tab session. Internal page navigation does not replay it. See `MILESTONE-19.1.md` for the patch details.

## What changed in Milestone 19

- Interactive manual-versus-connected workflow on the homepage and six product pages: product-specific colours, animated neural-brain assembly, flowing connections, drag/replay controls, mobile diagrams, and reduced-motion support.
- Dedicated SmartQuote coming-soon page: planned capabilities, FAQs, metadata, canonical, and sitemap entry; linked from the home announcement, catalogue, navigation and footer.
- No new dependencies, no changes to production configuration, and no incident statement. See `MILESTONE-19.md` for verification and deployment notes.

## Inherited from Milestone 18

- Off-white and royal indigo theme across the existing site.
- Shared lightweight, cursor-responsive 2D constellation backdrop; pauses when hidden and respects reduced motion. The former WebGL sphere and planet scenes are no longer mounted as site backgrounds.
- Existing Blueprint home introduction, adapted to the theme; manual skip or automatic exit after 10 seconds on a fresh homepage document load (updated in 19.1).
- SmartQuote launch announcement, once per session after the introduction; coming-soon entry on the product catalogue, now linking to the dedicated page.
- Product-specific titles, meta descriptions, H1s, answers, related guide links and software schema. Resources have relevant product links and contextual buyer guidance.
- Existing client assets, page routes, GA4 consent, contact API, security headers and dependency versions preserved.

## Configuration and deployment

Do not commit local secrets or build output. Use the existing Vercel project and the same production environment variables; do not create a new project or change domain settings.

- See `GA4-SETUP.md` for the existing GA4 configuration.
- Keep all current contact email/SMTP/lead configuration environment variables in Vercel.
- Use a preview deployment before merging to production. Confirm the home intro and announcement, five products, navigation, contact form (with a controlled test enquiry), analytics consent, sitemap and mobile rendering.
- Re-test PageSpeed Insights on the deployed preview/production URL and submit the sitemap via Google Search Console. A previously measured score is not guaranteed after a redesign.

The archived milestone and design documents describe earlier versions; `MILESTONE-19.1.md` is the entrance-fix handover; `MILESTONE-19.md` records the main redesign.


## Milestone 22

See `MILESTONE-22.md` for the focused security changes, the one-time Vercel Firewall step, and remaining verification.

## Milestone 22.1

See `MILESTONE-22.1.md`: original demonstration screenshots restored with all other Milestone 22 security improvements retained.
