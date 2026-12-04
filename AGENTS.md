# AGENTS.md — AI Compass Engineering & Editorial Rules

This file governs all AI agents and contributors working in the **AI Compass** repository.

## 1. Mission & Quality Standard
AI Compass is an independent global AI discovery, comparison, tutorial, and browser-utility publication designed for organic search traffic and sustainable future Google AdSense monetization. Every decision must hold up to serious international technology publication standards.

## 2. Non-Negotiable Integrity & AdSense Guardrails
1. **No fabricated ratings or reviews:** Never invent numerical scores (e.g., "4.8/5"), user review quotes, or traffic statistics.
2. **Strict verification labeling:** Every tool entry must declare an explicit `verification_status`:
   - `verified` — Official URL, category, platforms, pricing model, and documented features verified against public vendor documentation with date recorded.
   - `partially-verified` — Official site and core workflow verified while regional limits or tier quotas remain subject to change.
   - `unverified` — Initial overview only; held `noindex` and excluded from `sitemap.xml` until verified.
   - `draft` — Internal work-in-progress record; not published to directory index.
3. **No deceptive testing claims:** Never state "we tested X" or "best overall in our lab" unless documented testing actually took place.
4. **Pricing accuracy:** Because AI pricing changes frequently, state pricing tiers qualitatively (`Free`, `Freemium`, `Paid`, `Open Source`, `Enterprise`) and direct users to the official vendor pricing page rather than guessing exact dollar amounts that may become stale.
5. **AdSense discipline:**
   - Advertisement components (`components/ad-slot.tsx`) MUST remain disabled (`NEXT_PUBLIC_ADSENSE_ENABLED=false` without a valid `ca-pub-...` client ID) until real Google AdSense approval exists.
   - Never render fake Google AdSense markup, placeholder ad boxes masquerading as ads, or deceptive clickable elements.
   - Always maintain clear visual and DOM separation between future ad containers and interactive controls.

## 3. Architecture & Static-First Rules
- **Static Export Target:** `next.config.ts` uses `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }` so the `out/` bundle deploys cleanly to Cloudflare Pages free tier without a Node server runtime.
- **No accidental server runtime:** Do NOT add Next.js API routes (`app/api/**`), Server Actions, middleware, or runtime DB calls unless explicitly approved for a Cloudflare Workers + D1 phase.
- **Static metadata routes:** `app/sitemap.ts` and `app/robots.ts` MUST declare `export const dynamic = "force-static";`.
- **Zero-secret builds:** All Phase 1–5 features run without paid third-party APIs or hidden API keys.
- **TypeScript strict mode:** `tsconfig.json` enforces `"strict": true`. Fix all type errors rather than silencing them with `any` or `@ts-ignore`.

## 4. UI/UX & Accessibility Rules
- Light editorial mode is the default; dark mode is supported cleanly via `html[data-theme="dark"]` with no FOUC.
- Maintain WCAG AA color contrast in both themes.
- Avoid excessive decorative gradients, giant background graphics, cluttered cards, and noisy animations.
- Respect `prefers-reduced-motion`.
- Provide explicit empty states and reset controls for all search and filter views.

## 5. Verification Workflow (Mandatory Before Reporting Completion)
For every phase:
1. Inspect existing relevant files before editing.
2. Explain the phase plan clearly.
3. Implement clean, modular code.
4. Run `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`.
5. Fix any failures without silently skipping checks.
6. Update `PROGRESS.md`, `DEVELOPMENT_ROADMAP.md`, and `docs/ARCHITECTURE.md` if architecture or scope changed.
