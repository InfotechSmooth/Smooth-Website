# Milestone 21 — Design showcase and office location card

**Historical milestone:** Milestone 21.1 removed the live demos and replaced their previews with static homepage concept mockups. The office card remains unchanged.

Built from Milestone 20.3, preserving the approved off-white/royal-indigo design and all previous functionality.

## Office location

The Contact page replaces the previous text-only office block and Google Maps iframe with a rounded location card: original office address, locally hosted illustrative map artwork, an accessible map marker, and a Get Directions link opening Google Maps in a separate tab. The destination uses coordinates 19.1909777, 72.8306064 from the previous embedded map. The visual is explicitly labelled illustrative; it is **not** a geographically accurate street map or an office photograph. No maps API key, Google Maps iframe, additional browser script or third-party map request is needed to render the card. Email/phone/support details and the contact form remain in place.

## Website design showcase

On `/services/custom-website-development#design-showcase`, six responsive preview cards link to independent static HTML documents under `public/demos/`. The service page's hero has a link to this section.

| Fictional concept | Category | Demonstration |
|---|---|---|
| Veyra Reserve | Luxury hospitality | Stay planner |
| Terrace Atelier | Real estate | Property enquiry preview |
| Form & Field | E-commerce | Sample shopping bag |
| Northline Advisory | Corporate/B2B | Interactive service selection and consultation preview |
| Saffron & Ember | Restaurant | Menu selection and reservation preview |
| Alba Health | Healthcare | Appointment-interface preview |

Each concept is clearly labelled fictional, with simulated actions only. No actual bookings, orders, payments, medical services or submissions occur. Demos use native HTML, CSS and small vanilla JavaScript, not Next.js hydration, external animation libraries, third-party fonts or analytics. Reduced-motion preferences are respected. All demos specify noindex/nofollow; none is included in the production sitemap. The back link returns to the design showcase. Their static files are served by the same Vercel deployment in separate documents, so no second Vercel project is required.

Performance measures:
- Six precompressed WebP preview images total 108,022 bytes (~108 KB); lazy-loaded, with reserved aspect ratios.
- Illustrative office map is approximately 30 KB, loaded lazily.
- No embedded iframes or demo animation scripts in the main website; standard new-tab anchors do not trigger Next.js route prefetch.
- No changes to package.json, package-lock.json or deployment configuration. No new npm dependencies.

## Verified

- Next.js production build passed (41 generated static pages; TypeScript completed).
- Lint passed with zero errors and the two pre-existing unused-variable warnings in DataSphere.ts.
- Local production HTTP checks for the Contact page, Web Development page, homepage, six demo URLs and local assets passed.
- Original office address, directions coordinates, external target and no map iframe verified in rendered Contact HTML.
- All demo links open in a new tab; preview images are lazy-loaded. Home HTML does not reference the new demo assets or thumbnails. Main showcase HTML has no demo asset script/stylesheet/image imports.
- Demo markup anchors, IDs, ARIA references, noindex tags, assets and simulated form targets checked. JS syntax and CSS parsing checked.
- Sitemap preserves all 35 original URLs with no fictional demo entries.
- Contact API, ContactForm, analytics consent, SEO helpers, robots, sitemap, Next.js config, and dependency manifest/lockfile are byte-for-byte unchanged.

## Remaining checks before public deployment

A browser executable was unavailable in the build environment; visual layout, responsive interaction and live Lighthouse scores have not been measured. Preview-deploy on the existing Vercel project, review on desktop and mobile, click all six demo interactions and Get Directions, and run PageSpeed Insights. Keep existing Vercel environment variables/domain and verify one controlled real contact submission and GA4. No live email was sent during this implementation.

No changes were pushed to GitHub or Vercel.
