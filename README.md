This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## 3D scenes (website-wide)
- Home: realistic Earth (`components/PlanetScene.tsx`).
- Every other route has its own scene in `components/scenes/` (one file per scene, loaded only for that route).
  Route-to-scene mapping, fallback tint and readability veil live in `components/scenes/registry.ts`.
  Shared render loop / clean-up: `components/scenes/SceneCanvas.tsx`; shared drawing helpers: `components/scenes/kit.ts`.
- `lib/gpu.ts` decides whether 3D runs (real GPU, no reduced motion, not a weak/low-data device); otherwise a tinted static gradient is shown.
- Asset licences: see `ASSET-LICENSES.md` (Earth textures need confirming before client launch).


## 3D visual direction (final iteration)
- The Earth is the signature of the whole site. `PlanetScene` stays mounted across pages and glides between poses (`home`, `horizon`, `left`, `right`, defined in `PlanetScene.tsx`) chosen per route in `components/scenes/registry.ts`. It sinks and swings with scroll and follows the pointer slightly.
- Product pages (SmartPayroll Cloud, SmartPayroll Desktop, SmartPFESIC, SmartFA, SmartPLS) load their own product scene from `components/scenes/`, each sitting on a curved planet horizon so it stays tied to the Earth identity.
- General pages (products hub, services, about, security, resources, careers, contact, pricing, others) use the Earth only; the earlier object scenes for these pages were retired (copies kept outside the project).
- Dev-only tooling (not part of the website): `.claude/`, `.claude-tools/`, `.mcp.json`. Exclude from deployment.
