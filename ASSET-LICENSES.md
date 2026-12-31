# Asset and licence register

Reviewed December 2026. "Verified" means I read the licence text or the package's declared licence.
"Unverified" means I could not confirm it from the build environment (network allow-list blocked the sources).

## Code and fonts (npm packages, self-hosted at build time)
| Asset | Licence | Commercial use | Notes |
|---|---|---|---|
| three (+ examples/jsm used: EffectComposer, RenderPass, UnrealBloomPass, ShaderPass) | MIT | Yes | Keep copyright notice (ships inside the package). Verified. |
| @fontsource/inter, @fontsource/plus-jakarta-sans | SIL OFL 1.1 | Yes | Self-hosted. Do not sell the fonts on their own. Verified (package metadata). |
| lucide-react (icons) | ISC | Yes | Verified. |
| framer-motion, next, react | MIT | Yes | Verified. |

## 3D scenes added in this release
All page scenes in `components/scenes/` (the five product particle motifs) and the Living Data Sphere are generated in code. They use **no downloaded models, textures,
images or fonts**, so nothing in them needs a licence or attribution. The "photos" in the SmartPLS scene are plain
colour gradients. The interface panels are illustrative drawings, not screenshots.

## Earth textures — removed
The home-page Earth was replaced by the Living Data Sphere, which is generated entirely in code. The former `public/planet/` Earth textures (licence never verified) were confirmed unreferenced and have been deleted from the project, so no licence question remains for them.

## Company, customer and product imagery — ownership/usage confirmation needed
I have not changed, removed or replaced any of these.
| Files | What they are | What needs confirming |
|---|---|---|
| `public/client-logos/*` (18 logos: e.g. The Leela, Fugro, EBCO, Gopal Ice Cream, Manba Finance and others) | Customer logos shown in the home-page ring and marquee | Written permission from each customer to display its logo, and that the logo files are the customers' current approved versions. |
| `public/product-images/pfesic-banner.png`, `fa-banner.png`, `pls-banner.png`, `cloud-*.jpg/png`, `desktop-tablet-ai.jpg`, `pfesic-*.jpg` | Product banners/illustrations. They look AI-generated or agency-made; origin is not recorded. | Who made them, and the licence or generation terms. The SmartPFESIC banner shows the text "SMART PF/ESI SOFTWARE" inside the picture; I did not edit it. |
| `public/images/*` (16 photos used on pricing, services, about) | Stock-style photographs | Source and licence (stock site, commissioned, or AI-generated). Not recorded in the repository. |
| `public/product-screenshots/*` | Product screenshots and phone-app screens | Confirm they are the company's own screens and show no real employee data (the payslip is captioned as illustrative). |
| `public/logo.png`, `logo-icon.png` | Smooth Infotech logo | Company-owned; confirm. |

## Not used
The original GLB planet from the design brief was not reachable and is not included.

## Milestone 19 neural workflow artwork
`public/images/neural-brain.webp` is the original AI-generated anatomical-style illustration from the approved Smooth Infotech prototype, compressed to a transparent WebP (840 × 560). The canvas recolouring, particle assembly, network paths and controls are original code. No third-party anatomical model or downloaded texture is used. The illustration is a workflow metaphor, not a medical model or a claim of AI product features.


## Milestone 19.3 — additional client logos

Sai Palace Hotels (`public/client-logos/sai-palace-hotels.png`), Jankidevi Public School (`public/client-logos/jankidevi-public-school.webp`) and TriStar (`public/client-logos/tristar.webp`) use the original files supplied by the project requester. Client names and inclusion were directed by the requester; Smooth Infotech is responsible for confirming permission to display the respective trademarks. No new third-party assets were sourced.


## Milestone 21 — fictional design concepts

The Veyra Reserve resort image and five other concept photographs (architecture, lifestyle product, advisory team, dining and clinic interior), along with the decorative schematic map, were generated specifically for this project using AI image generation. They depict fictional businesses and an illustrative, non-geographic map. Compressed WebP copies reside under `public/demos/assets/`, `public/images/showcase/` and `public/images/office-location-map.webp`. No third-party map tiles, real office photo or external image URL is used. The demo names, text and sample prices are fictional, not customer claims; review names and imagery before public release.


## Milestone 21.1 — static homepage mockups

The six WebP files in `public/images/showcase/` are original AI-generated visual website concept mockups for fictional brands, not screenshots of existing client websites. All former independent live-demo HTML, CSS, JavaScript and demo-specific images under `public/demos/` have been removed. The existing illustrative office map is unchanged.
