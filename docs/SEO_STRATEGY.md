# SEO & Keyword Research Framework — AI Compass

*Strict Integrity Rule: This framework contains zero fabricated search volume, CPC, or keyword difficulty numbers. Live numeric metrics must be populated from verified tools (Google Search Console, Google Keyword Planner, Ahrefs Free Tools, Bing Webmaster Tools) during keyword validation.*

---

## 1. SEO Positioning Principles

1. **Search Intent Matching Over Volume Chasing:** Rather than targeting impossible head terms like `"AI tools"` on Day 1, win long-tail **comparison**, **workflow tutorial**, **beginner guide**, and **free utility** queries.
2. **Hub-and-Spoke Topic Clusters:** Every Pillar Category Page links to Tutorial Guides, Side-by-Side Comparisons, Verified Tool Profiles, and relevant Free Browser Tools — passing internal PageRank cleanly across static routes.
3. **Honest Structured Data (E-E-A-T):**
   - Use `WebSite`, `Organization`, `BreadcrumbList`, `Article`, `TechArticle`, and `FAQPage` (where genuine Q&A exists).
   - **Never** inject synthetic `AggregateRating` or fabricated `Review` star scores into JSON-LD.

---

## 2. Keyword Research Spreadsheet Template

Store working keyword sheets as CSV/Markdown using these exact columns before publishing each batch of articles:

| Column | Purpose | Allowed Values / Source |
| --- | --- | --- |
| `Keyword` | Exact target search phrase | Verified autocomplete / Search Console query |
| `Search Intent` | User goal behind query | `Informational` / `Commercial Investigation` / `Transactional-Tool` / `Navigational` |
| `Target Audience` | Primary reader segment | `YouTubers` / `Freelancers` / `Developers` / `Marketers` / `Students` / `Beginners` |
| `Topic Cluster` | Parent content pillar | `Writing & Productivity` / `Digital Marketing` / `Video & Image` / `Coding & Automation` / `Free Utilities` |
| `Suggested Article Format` | Optimal page template | `Comparison Matrix` / `Step-by-Step Tutorial` / `Tool Review` / `Category Hub` / `Interactive Utility` |
| `Competitor Content` | Top ranking competitor URLs observed | Manual SERP inspection (e.g., Futurepedia / TAAFT / official vendor blog) |
| `Ranking Difficulty Research` | Qualitative SERP competition assessment | `Low (forums/thin posts)` / `Medium (mixed guides)` / `High (major SaaS/publishers)` + SERP observations |
| `Search Demand Research` | Evidence of real demand (no guesses) | `Google Suggest` / `People Also Ask` / `Keyword Planner range` / `GSC Impressions` (record exact source & date) |
| `Priority` | Publishing sequence tier | `P1 (Launch)` / `P2 (Growth)` / `P3 (Expansion)` |
| `Internal Link Opportunities` | Inbound & outbound internal URLs | Target `/tools/[slug]`, `/compare/[slug]`, `/learn/[slug]`, `/free-tools/[slug]` |

---

## 3. Initial Starter Keyword Map (Qualitative Research Draft)

| Keyword | Search Intent | Target Audience | Topic Cluster | Suggested Article Format | Competitor Content | Ranking Difficulty Research | Search Demand Research | Priority | Internal Link Opportunities |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `claude vs chatgpt for coding and writing` | Commercial Investigation | Developers, Freelancers | Writing & Productivity | Comparison Matrix (`/compare/claude-vs-chatgpt/`) | Vendor blogs, Futurepedia, tech forums | High on head term; Medium on specific workflow angle | To be verified via Keyword Planner & PAA | P1 | `/tools/claude/`, `/tools/chatgpt/`, `/free-tools/prompt-builder/` |
| `perplexity vs notebooklm for research` | Commercial Investigation | Students, Creators | Writing & Productivity | Comparison Matrix (`/compare/perplexity-vs-notebooklm/`) | YouTube explainers, Reddit threads | Low–Medium (often thin forum answers) | To be verified via Google Suggest & PAA | P1 | `/tools/perplexity/`, `/tools/notebooklm/`, `/learn/` |
| `how to structure prompts for consistent ai output` | Informational | AI Beginners, Marketers | Writing & Productivity | Step-by-Step Tutorial (`/learn/structured-prompting-guide/`) | Prompt blogs, Futurepedia guides | Medium | To be verified via PAA & Suggest | P1 | `/free-tools/prompt-builder/`, `/tools/chatgpt/`, `/tools/claude/` |
| `free ai token counter and context estimator` | Transactional-Tool | Developers, Freelancers | Free Utilities | Interactive Utility (`/free-tools/token-estimator/`) | OpenAI tokenizer, third-party counters | Medium; winnable with multi-model clarity | To be verified via Keyword Planner | P1 | `/tools/claude/`, `/tools/cursor/`, `/learn/` |
| `best ai tools for youtube voiceover and scripts` | Commercial Investigation | YouTube Creators | Video & Image | Curated Workflow Guide (`/learn/youtube-ai-workflow/`) | Easy With AI, Future Tools roundups | High–Medium; differentiate via licensing caveats | To be verified via YouTube & Google Suggest | P2 | `/categories/audio-and-voice/`, `/tools/elevenlabs/` |
| `cursor vs standard vs code workflow for beginners` | Informational / Commercial | Developers, Students | Coding & Automation | Honest Editorial Review (`/reviews/cursor-workflow-review/`) | Developer blogs, YouTube reviews | Medium | To be verified via Dev forums & Suggest | P2 | `/tools/cursor/`, `/categories/coding-and-developer-tools/` |

---

## 4. Technical SEO Checklist (Static Export Compatible)

- [x] `next.config.ts`: `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`
- [x] Static `app/sitemap.ts` and `app/robots.ts` with `export const dynamic = "force-static";`
- [x] Unique `<title>`, meta description, canonical URL, Open Graph, and Twitter metadata per route via `createPageMetadata()`
- [x] Visible breadcrumbs + `BreadcrumbList` JSON-LD on every sub-route
- [ ] Phase 2–5 Expansion: Dynamic `generateStaticParams` sitemap registration for `/tools/[slug]/`, `/categories/[slug]/`, `/compare/[slug]/`, `/learn/[slug]/`, `/reviews/[slug]/`, and `/free-tools/[slug]/`
- [ ] Google Search Console & Bing Webmaster Tools submission immediately after production domain binding
