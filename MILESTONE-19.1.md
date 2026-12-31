# Milestone 19.1 — Blueprint entrance loading fix

Based on the directors-approved Milestone 19 source. This is a narrow patch, not a redesign.

## Changes
- Render the home entrance before the site shell, as a stable fixed overlay from the first server-rendered HTML. It no longer moves into a portal and restarts its animation after hydration.
- The entrance title is present from the beginning; the mesh still builds as designed. The original emblem is served directly rather than waiting for a first-time image optimization request.
- Show the entrance on a fresh homepage document load, including a regular browser refresh. It is no longer suppressed by the prior tab's sessionStorage flag. Internal Next.js navigation does not replay it.
- Keep the existing 10-second automatic hold after hydration, followed by the original 950ms exit. Click to enter, Skip introduction and Escape are supported.
- Keep keyboard focus inside the entrance; make site siblings inert while open, and restore them when it closes. The existing SmartQuote announcement still waits until the intro has gone.
- Respect reduced-motion settings and keep the homepage accessible when JavaScript is disabled.

## Scope
Only `components/GlassEntrance.tsx`, `app/globals.css`, `app/layout.tsx`, `app/(site)/layout.tsx` and `app/(site)/page.tsx` are changed. All other M19 content, neural-workflow and constellation code, product pages, structured data, analytics, contact API, package and Vercel configuration are unchanged.

## Verification
- Production Next.js build passed (36 generated entries), TypeScript passed; ESLint reported no errors and only the existing two inactive DataSphere warnings.
- All 30 sitemap content pages returned successfully and retained their canonical, H1 and intended workflow markup.
- Chromium verified the Blueprint fills the first render with JavaScript intentionally delayed; artwork and emblem visible, overlay node unchanged during hydration, keyboard focus and background lock active.
- Manual entry restores the page; SmartQuote still opens after the entrance; a full reload shows the entrance even before hydration; Skip works after refresh.

- Mobile Chromium: the automatic timed exit passed; the homepage interaction lock was removed.

## Local run
Extract into a fresh folder. In PowerShell, from that folder:
```powershell
npm ci
npm run dev
```
Open http://localhost:3000. Refresh the homepage to test the entrance again. Users with reduced-motion enabled skip the animated entrance by design.

Milestone 19 remains the rollback package. No deployment or GitHub changes have been made.
