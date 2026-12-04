# Performance & Bundle Architecture Audit — AI Compass

*Audit Date: December 4, 2026 | Static Production Build (`npm run build`)*

> **Honesty Note:** Core Web Vitals (LCP, INP, CLS) and Lighthouse scores are **not reported as measured figures** because automated headless Chrome DevTools (`DevToolsActivePort`) was unavailable in this local environment. Below are **actual Next.js build bundle sizes**, asset audits, and architectural optimizations verified directly from build output.

---

## 1. Observed Production Bundle Sizes (`next build`)

- **Shared First Load JS across all routes:** `103 kB`
- **Route-level JavaScript deltas:**
  - Static legal/editorial pages (`/about`, `/privacy-policy`, `/terms`, `/disclaimer`, `/editorial-policy`): `161 B – 172 B` (`106 – 107 kB` total First Load JS)
  - Build-time compiled MDX pages (`/guides/[slug]`, `/reviews/[slug]`): `122 B – 123 B` (`110 kB` total First Load JS — MDX compilation executes purely at build time with zero client MDX runtime shipped)
  - Tool Detail pages (`/tools/[slug]`): `1.46 kB` (`110 kB` First Load JS)
  - Interactive Compare Matrix (`/compare`): `5.47 kB` (`112 kB` First Load JS)
  - AI Tools Directory (`/tools`): `6.2 kB` (`113 kB` First Load JS)
  - Homepage (`/`): `8.94 kB` (`118 kB` First Load JS)
  - 6-Tool Free Tools Lab (`/free-tools`): `10.6 kB` (`117 kB` First Load JS)

---

## 2. Performance Engineering Applied

1. **Zero Heavy Animation Runtime:** Removed `framer-motion` from client bundles in favor of GPU-friendly CSS transitions (`150ms–180ms`) and native `@media (prefers-reduced-motion: reduce)` handling (`app/globals.css`).
2. **Self-Hosted Optimized Fonts (`next/font/google`):** `Plus Jakarta Sans` and `JetBrains Mono` are subsetted (`latin`) and pre-bundled at build time with `display: "swap"` in `app/layout.tsx`, avoiding external third-party Google Fonts stylesheet waterfalls.
3. **Zero Blocking Third-Party Scripts:** Google AdSense script stays completely unmounted until `NEXT_PUBLIC_ADSENSE_ENABLED="true"` with a valid publisher ID. Zero analytics/tracking bloat.
4. **Minimal Images & Asset Discipline:**
   - Homepage and UI icons use inline crisp `lucide-react` SVGs and a compact geometric `<svg>` brand mark (`BrandLogo`).
   - Browser thumbnail previews (`/free-tools/`) enforce a `15 MB` client-side file cap and `URL.revokeObjectURL` cleanup to prevent browser memory bloat.
5. **Cloudflare Pages Static Caching:** Pre-rendered HTML in `out/` + `public/_headers` caching rules for `/robots.txt` and `/sitemap.xml`.

---

## 3. Recommended Live Measurements (Post-Deploy / Chrome Local Check)
1. Run Chrome Lighthouse (Mobile & Desktop presets) against the deployed Cloudflare Pages preview URL to measure real **LCP**, **INP**, and **CLS** scores.
2. Verify `CLS === 0` during light/dark theme hydration (confirming the inline head theme script executes prior to first paint without layout shift).
3. Monitor `CLS` after future AdSense integration by inspecting real ad container heights across `390px` mobile and `1280px` desktop viewports.
