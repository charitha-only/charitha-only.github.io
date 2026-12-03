# Website Information Architecture & Sitemap — AI Compass

## 1. Navigation & URL Philosophy
- **Clean, flat, predictable URLs** with trailing slashes (`trailingSlash: true`) for Cloudflare Pages static hosting compatibility.
- **Phase-Gated Publishing:** Top navigation only links to live, substantive pages. Planned Phase 2–5 modules appear clearly in the roadmap/overview until implemented so visitors and crawlers never encounter thin "Under Construction" pages.

---

## 2. Complete Target Sitemap (All 14 Product Modules)

### Core Discovery & Directory
- `/` — **Homepage**: Editorial positioning, live directory quick-search, priority categories, latest tutorials/comparisons highlights, free utility shortcuts.
- `/tools/` — **AI Tools Directory**: Full searchable, filterable catalog (category, pricing type, verification status, platform, target audience) with explicit reset/empty states.
- `/tools/[slug]/` — **Individual AI Tool Pages**: Official summary, verification badge & check date, documented features, honest limitations/caveats, pricing model explanation + official link, supported platforms, related comparisons & tutorials.
- `/categories/` — **AI Categories Hub**: Overview of primary verticals and sub-workflows.
- `/categories/[slug]/` — **Category Landing Pages**: Curated tools inside that vertical (e.g., `/categories/writing-and-editing/`, `/categories/coding-and-developer-tools/`, `/categories/audio-and-voice/`, `/categories/image-and-design/`, `/categories/search-and-knowledge/`, `/categories/automation-and-workflows/`).

### Evaluation, Education & Organic Utilities
- `/compare/` — **AI Tools Comparison Hub**: Interactive browser-side tool selector + links to curated head-to-head guides.
- `/compare/[slug]/` — **Comparison Pages**: Side-by-side structured matrix evaluating workflow fit, evaluation criteria, tradeoffs, and verification notes (e.g., `/compare/claude-vs-chatgpt/`).
- `/learn/` — **Tutorials & Learning Hub**: Filterable library of practical guides organized by audience and skill level.
- `/learn/[slug]/` — **Tutorial Articles (MDX/Markdown)**: Step-by-step walkthroughs with table of contents, estimated reading time, and cross-linked tools.
- `/reviews/` — **Editorial Reviews Hub**: Index of tools that have undergone documented hands-on or structured evaluation.
- `/reviews/[slug]/` — **Individual Review Pages**: Methodology, test scope, date tested, observed strengths, observed weaknesses, and alternatives.
- `/free-tools/` — **Free Online AI Tools Hub**: Collection of zero-login browser utilities.
- `/free-tools/[slug]/` — **Individual Free Utilities**: e.g., `/free-tools/prompt-builder/`, `/free-tools/token-estimator/`, `/free-tools/workflow-roi-calculator/`.

### Governance, Trust & Compliance
- `/about/` — **About**: Mission, target audiences, independence guarantees.
- `/contact/` — **Contact**: Editorial desk email, correction/tool-submission workflow, static-safe inquiry composer.
- `/editorial-policy/` — **Editorial Policy**: 3-tier verification definitions, anti-fabrication rules, corrections process.
- `/privacy-policy/` — **Privacy Policy**: Local storage disclosure, static hosting logs, future AdSense cookie disclosure.
- `/terms/` — **Terms & Conditions**: Educational disclaimer, trademark ownership, external links, acceptable use.
- `/disclaimer/` — **Disclaimer**: AI hallucination risk, pricing volatility notice, non-endorsement statement.

### System & Crawler Routes
- `/sitemap.xml` — Build-time XML sitemap listing all static & `generateStaticParams` URLs.
- `/robots.txt` — Crawler directives pointing to `/sitemap.xml`.
- `/404/` — Accessible custom Not Found recovery page.

---

## 3. Navigation Structure

### Desktop / Mobile Primary Header
- **Phase 1 (Active):** `Directory Preview` (`/#directory`), `Categories` (`/#categories`), `Platform Modules` (`/#modules`), `Editorial Policy` (`/editorial-policy/`), `About` (`/about/`), `Contact` (`/contact/`).
- **Target Full Release (Phases 2–5):** `Tools` (`/tools/`), `Categories` (`/categories/`), `Compare` (`/compare/`), `Learn` (`/learn/`), `Reviews` (`/reviews/`), `Free Tools` (`/free-tools/`).

### Footer Navigation (3 Columns)
1. **Discovery & Tools:** Homepage, Tools Directory, Categories, Comparisons, Free Online Tools
2. **Learning & Editorial:** Tutorials Hub, AI Reviews, About AI Compass, Contact Editorial Desk
3. **Policies & Compliance:** Editorial Policy, Privacy Policy, Terms & Conditions, Disclaimer
