# Data & Technical Architecture — AI Compass

## 1. Storage & Content Strategy (Static-First, Zero-Cost)
For the initial release (Phases 1–5), AI Compass uses **structured local TypeScript data modules (`data/*.ts` / `lib/*.ts`) + file-based Markdown/MDX (`content/**/*.mdx`)** compiled at build time into Cloudflare Pages static assets (`out/`).

### Why No Database Initially?
- **Zero hosting cost & zero cold starts:** Cloudflare CDN serves pre-rendered HTML directly from edge nodes worldwide.
- **Git-reviewed editorial integrity:** Every tool update, verification timestamp, or correction goes through Git commit history—preventing unvetted crowdsourced spam.
- **Seamless future upgrade path:** If dynamic user submissions, saved bookmarks, or search telemetry are genuinely needed later, this static schema maps 1:1 onto **Cloudflare Workers + Cloudflare D1 (SQLite)** tables.

---

## 2. Canonical TypeScript Interfaces (Phase 2+ Target Schema)

> Note: Phase 1 currently implements a starter subset in `lib/types.ts` (`AITool`, `AICategory`, `RoadmapModule`, `BreadcrumbItem`) powering the homepage preview. Phase 2–4 will expand `lib/types.ts` cleanly to the full canonical schema below.

```typescript
export type PricingType =
  | "free"
  | "freemium"
  | "free-trial"
  | "paid"
  | "open-source"
  | "enterprise";

export type VerificationStatus =
  | "cataloged"
  | "official-docs-verified"
  | "hands-on-tested";

export type EditorialStatus =
  | "draft"
  | "in-review"
  | "published"
  | "needs-update"
  | "archived";

export interface ToolScreenshot {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface AIToolRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  vendor: string;
  category: string; // References CategoryRecord.slug
  official_url: string;
  pricing_type: PricingType;
  pricing_summary: string; // Qualitative tier explanation (no stale guessed fees)
  supported_platforms: string[];
  features: string[];
  limitations: string[];
  screenshots: ToolScreenshot[];
  last_verified: string; // ISO YYYY-MM-DD
  verification_status: VerificationStatus;
  editorial_status: EditorialStatus;
  verification_note: string;
}

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string; // Lucide icon identifier
}

export interface ArticleRecord {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string; // Compiled MDX/Markdown body
  category: string;
  author: string;
  published_at: string; // ISO YYYY-MM-DD
  updated_at: string; // ISO YYYY-MM-DD
  status: EditorialStatus;
  related_tools?: string[]; // Tool slugs for internal linking
  reading_time_minutes?: number;
}

export interface EvaluationCriterion {
  criterion: string;
  description: string;
  observations: Record<string, string>; // Keyed by tool slug — factual notes, no fake numbers
}

export interface ComparisonRecord {
  id: string;
  title: string;
  slug: string;
  description: string;
  compared_tools: string[]; // Ordered array of AIToolRecord.slug
  evaluation_criteria: EvaluationCriterion[];
  verdict_summary: string;
  last_verified: string;
  status: EditorialStatus;
}
```

---

## 3. Content & Directory Layout

```text
app/                      # Next.js App Router (output: "export")
components/               # Reusable UI, navigation, AdSlot boundary, interactive tools
data/                     # Structured JSON/TS records (Phase 2: tools, categories, comparisons)
content/                  # Markdown / MDX tutorials & editorial reviews (Phase 3-4)
  tutorials/
  reviews/
lib/
  catalog.ts              # Phase 1 starter catalog + Phase 2 query helpers
  mdx.ts                  # Phase 4 build-time frontmatter & Markdown/MDX loader
  seo.ts                  # Canonical URL, OG/Twitter, Breadcrumb/WebSite/Article JSON-LD
  site.ts                 # Env config, navigation, AdSense readiness gate
  types.ts                # Canonical TypeScript interfaces
docs/                     # Strategy, SEO, competitor, sitemap, and architecture documentation
tests/                    # Node test suites validating catalog integrity & SEO helpers
```

---

## 4. Theme, Accessibility & AdSense Boundaries
- **Theme System:** Default Light editorial palette (`:root`), optional Dark theme (`html[data-theme="dark"]`) persisted via `localStorage["ai-compass-theme"]` and synced prior to first paint via inline head script in `app/layout.tsx`.
- **AdSense Boundary:** `components/ad-slot.tsx` renders `null` whenever `NEXT_PUBLIC_ADSENSE_ENABLED !== "true"` or `NEXT_PUBLIC_ADSENSE_CLIENT_ID` does not match `^ca-pub-\d{10,20}$`.
- **Static Deployment Constraints:**
  - Every dynamic route (`tools/[slug]`, `categories/[slug]`, `compare/[slug]`, `learn/[slug]`, `reviews/[slug]`) MUST implement `generateStaticParams()`.
  - `sitemap.ts` and `robots.ts` MUST export `dynamic = "force-static"`.
  - Browser-side free utilities (`/free-tools/*`) execute 100% locally in client JS with zero external paid APIs.
