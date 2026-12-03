# AI Compass — Project Progress Log

## Current Status
- **Completed Phases:**
  - Phase 01 — Business Research, Competitor Analysis, SEO Framework & Architecture (`docs/*`)
  - Phase 02 — Brand Identity, Editorial Design System & Complete Homepage Development
  - Phase 03 — AI Tools Directory (`/tools`), Static Tool Profiles (`/tools/[slug]`), and Side-by-Side Comparison Engine (`/compare`)
  - Phase 04 — Free Tools Lab (`/free-tools`) & MDX Editorial Publishing System (`/guides`, `/guides/[slug]`, `/reviews`, `/reviews/[slug]`)
- **Active Branch:** `feat/ai-compass` (synced to GitHub `origin/feat/ai-compass`)

---

## Phase 04 Log (Free Tools Lab & MDX Editorial System)
### Implemented
1. **Free Tools Lab (`/free-tools/`, `components/free-tools-lab.tsx`, `lib/free-tools.ts`):**
   - **AI Prompt Builder:** Task category, output style, task description, and requirements builder with live copy and blank-input validation.
   - **AI Prompt Formatter:** Rule-based local organizer structuring rough prompts into Objective, Context, Instructions, Constraints, and Output Format (explicitly disclosed as deterministic formatting with no AI model).
   - **Video Aspect Ratio Calculator:** Computes exact simplified ratio (`GCD`), decimal ratio, matches standard formats (`16:9`, `9:16`, `1:1`, `4:5`, `4:3`, `21:9`), recommends export presets, and validates invalid inputs.
   - **YouTube Thumbnail Preview:** 100% browser-local file picker (`URL.createObjectURL` with clean memory revocation, zero server upload), live 16:9 canvas + mock title feed, `1280 × 720` reference frame & timestamp safe-zone overlay, replace/clear controls, and MIME error handling.
   - **UTM Link Builder:** Strict `http:`/`https:` URL validator, required `utm_source`/`utm_medium`/`utm_campaign` + optional `term`/`content`, `URLSearchParams` encoding, and one-click copy.
   - **Social Media Image Size Helper:** Filterable dimensions guide across YouTube, Instagram, X, LinkedIn, TikTok, and Facebook with one-click dimension copying.
2. **MDX Publishing System (`lib/mdx.ts`, `components/mdx-components.tsx`, `components/article-layout.tsx`, `components/editorial-index.tsx`):**
   - Build-time compilation with `gray-matter`, `@mdx-js/mdx`, and `remark-gfm` (`output: "export"` compatible).
   - Automatic reading-time estimation, `h2`/`h3` Table of Contents extraction with matching heading anchor IDs, author profile card, last-updated metadata, related directory tools, and reusable `<MdxCallout>` component.
   - Routes: `/guides/`, `/guides/[slug]/`, `/reviews/`, `/reviews/[slug]/`, plus Comparison Index integration on `/compare/`.
3. **Initial Editorial Drafts (`content/guides/*.mdx`, `content/reviews/*.mdx`):**
   - 4 category guide drafts (`AI Writing & Productivity`, `AI Video & Image`, `AI Digital Marketing`, `AI Coding & Automation`) and 2 honest review drafts (`Claude`, `Cursor`).
   - Every draft carries `factChecked: false` (`Fact-Check Pending`), `robots: { index: false, follow: true }` until verified, and explicit human fact-checking checklists without fabricated test claims.

### Phase 04 Verification Results (Observed)
- `npm run typecheck`: **Passed** (`0` errors)
- `npm run test`: **Passed** (`16/16` tests passed across catalog, free-tools, mdx, and site suites)
- `npm run lint`: **Passed** (`✔ No ESLint warnings or errors`)
- `npm run build`: **Passed** (`38/38` static pages exported to `out/`, including `/free-tools` `10.5 kB`, `/guides`, 4 `/guides/[slug]`, `/reviews`, 2 `/reviews/[slug]`, and `sitemap.xml`)
