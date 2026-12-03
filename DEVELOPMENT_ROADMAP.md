# AI Compass — Development Roadmap

## Overview
Phased delivery plan for **AI Compass** using Next.js App Router (`output: "export"`), React, TypeScript strict mode, Tailwind CSS v4, Lucide Icons, local static data + MDX, and Cloudflare Pages free-tier deployment.

---

## Phase 01 — Business Research, Architecture & Technical Foundation (Completed)
- [x] Competitor analysis across TAAFT, Futurepedia, Toolify, Future Tools, Easy With AI, and Product Hunt (`docs/COMPETITOR_ANALYSIS.md`).
- [x] Audience segmentation, 4-pillar niche prioritization, monetization readiness & risks (`docs/BUSINESS_STRATEGY.md`).
- [x] Keyword research spreadsheet framework & technical SEO plan (`docs/SEO_STRATEGY.md`).
- [x] Full 14-module sitemap & information architecture (`docs/SITEMAP.md`).
- [x] Canonical TypeScript data structures & static/MDX architecture (`docs/DATA_ARCHITECTURE.md`).
- [x] Next.js static export foundation (`output: "export"`), Tailwind CSS v4, ESLint, strict TS, unit tests, homepage starter catalog, and complete Governance & Legal Trust Suite (`/about`, `/contact`, `/editorial-policy`, `/privacy-policy`, `/terms`, `/disclaimer`, `sitemap.xml`, `robots.txt`).

---

## Recommended Implementation Sequence (Phases 02–06)

### Phase 02 — AI Tools Directory, Categories & Tool Detail Pages
- Expand `lib/types.ts` to the full `AIToolRecord` & `CategoryRecord` interfaces.
- Build `/tools/`, `/categories/`, `/categories/[slug]/`, and `/tools/[slug]/` with `generateStaticParams()`.
- Implement searchable, filterable directory (category, pricing model, platform, verification status) with accessible reset/empty states and complete sitemap updates.
- Populate initial 4 priority niches (Writing & Productivity, Digital Marketing, Video & Image, Coding & Automation) with factual, documentation-verified entries and honest limitations.

### Phase 03 — AI Tools Comparison Engine & Editorial Reviews
- Build `/compare/` (interactive side-by-side matrix selector) and static `/compare/[slug]/` comparison guides based on explicit `evaluation_criteria`.
- Build `/reviews/` and `/reviews/[slug]/` enforcing transparent hands-on testing dates and methodology (never fabricating numerical scores).

### Phase 04 — Tutorials & Learning Hub (MDX / Markdown Pipeline)
- Build build-time Markdown/MDX loader (`content/tutorials/*.mdx`, `lib/mdx.ts`) implementing `ArticleRecord`.
- Launch `/learn/` (filterable by audience and topic cluster) and `/learn/[slug]/` with TOC, reading time, breadcrumbs, `Article` JSON-LD, and internal links to directory tools.

### Phase 05 — Free Browser-Side AI Utility Tools (Organic Growth Engines)
- Build `/free-tools/` and dedicated interactive browser utilities requiring zero API keys or logins:
  - `/free-tools/prompt-builder/` — Structured Prompt Architect (Role, Task, Context, Constraints, Output Format).
  - `/free-tools/token-estimator/` — Multi-model Token & Context Window Estimator (clearly documented local heuristic).
  - `/free-tools/workflow-roi-calculator/` — AI Time & Subscription Cost Evaluator.

### Phase 06 — Performance Audit, Pre-AdSense Compliance & Cloudflare Pages Launch
- Verify Lighthouse / Core Web Vitals (LCP, CLS, INP, Accessibility >= 95, SEO = 100).
- Replace placeholder branding/assets (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `og-image.png`, `favicon.ico`) for final production domain.
- Complete pre-AdSense audit (no thin pages, broken links, or deceptive ad placement) and deploy `out/` to Cloudflare Pages.
