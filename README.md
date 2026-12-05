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
- Home and general pages: the Living Data Sphere (`components/PlanetScene.tsx` + `components/DataSphere.ts`).
- Product pages draw their own particle motif (cloud, monitor, shield, bars, photo frames) from `components/scenes/motifs.ts`, built on the shared particle engine in `components/scenes/particles.ts`; loaded only for that route.
  Route-to-scene mapping, fallback tint and readability veil live in `components/scenes/registry.ts`.
  Shared render loop / clean-up: `components/scenes/SceneCanvas.tsx`; shared scene types: `components/scenes/kit.ts`.
- `lib/gpu.ts` decides whether 3D runs (real GPU, no reduced motion, not a weak/low-data device); otherwise a tinted static gradient is shown.
- Asset licences: see `ASSET-LICENSES.md` (the scenes are generated in code; no textures or models).


## 3D visual direction (final iteration)
- The **Living Data Sphere** (`components/DataSphere.ts`) is the signature of the whole site. It replaces the earlier realistic Earth: ~26k instanced particles (9k on phones) in one draw call, a fine great-circle connection network, flowing latitude currents, pulses of light travelling through the network, a breathing radius and a soft rim glow. All motion is in shaders.
- `PlanetScene` (kept by name) still owns the renderer, bloom, stars, scroll choreography and per-route poses (`home`, `horizon`, `left`, `right`), chosen in `components/scenes/registry.ts`. Scroll swings and scales the sphere exactly as the Earth did.
- Product pages load their own particle scene (`components/scenes/motifs.ts`), in the same glowing-particle language as the sphere, on a faint curved horizon of dots.
- General pages use the sphere only. The old Earth implementation and its textures have been removed from the project.
- Dev-only tooling (not part of the website): `.claude/`, `.claude-tools/`, `.mcp.json`. Exclude from deployment.
