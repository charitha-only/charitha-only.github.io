# AI Compass — Technical Architecture

## 1. Architectural Principles
- **Static-First Generation:** The entire site compiles to static HTML/CSS/JS inside `out/` (`output: "export"`), ensuring instant edge delivery on Cloudflare Pages free tier, predictable caching, and zero runtime server costs.
- **No Unnecessary Backend:** All Phase 1–5 discovery, filtering, search, and browser-side AI utilities execute in the browser over statically generated data and Markdown content.
- **Strict Type Boundaries:** Domain schemas in `lib/types.ts` prevent accidental fabrication of numeric ratings or untested claims at compile time.

## 2. Directory Structure
```text
app/
  globals.css               # Tailwind CSS v4 + light/dark editorial design tokens
  layout.tsx                # Fonts (next/font/google), base metadata, theme hydration script
  page.tsx                  # Homepage (Hero, Categories, Featured, Comparisons, Guides, Free Tools)
  tools/
    page.tsx                # AI Tools Directory (/tools/) with Suspense LoadingState
    [slug]/page.tsx         # Static individual tool profiles (/tools/[slug]/)
  compare/page.tsx          # Interactive comparison workbench + Comparison Index (/compare/)
  free-tools/page.tsx       # 6-tool browser-side Free Tools Lab (/free-tools/)
  guides/
    page.tsx                # Guides & Tutorials Index (/guides/)
    [slug]/page.tsx         # Statically compiled MDX tutorial articles (/guides/[slug]/)
  reviews/
    page.tsx                # Reviews Index (/reviews/)
    [slug]/page.tsx         # Statically compiled MDX review pages (/reviews/[slug]/)
  about/page.tsx            # Mission, independence model, audience
  contact/page.tsx          # Editorial desk details + static-safe mailto inquiry composer
  editorial-policy/page.tsx # Verification tiers (Verified, Partially Verified, Unverified, Draft)
  privacy-policy/page.tsx   # Privacy posture, local theme storage, AdSense disclosure
  terms/page.tsx            # Usage terms & trademark notices
  disclaimer/page.tsx       # AI limitation & non-endorsement notice
  not-found.tsx             # Accessible 404 route
  robots.ts                 # Static robots.txt (force-static)
  sitemap.ts                # Static XML sitemap (force-static, includes verified tools/guides)
content/
  guides/*.mdx              # Initial editorial tutorial drafts
  reviews/*.mdx             # Initial software review drafts
components/
  ad-slot.tsx               # Future AdSense wrapper (inert/null until real config active)
  article-card.tsx          # Tutorial card with expandable takeaways & guide link
  article-layout.tsx        # Reusable MDX article template (TOC, author, fact-check banner)
  brand-logo.tsx            # Text logo + compass vector mark
  breadcrumbs.tsx           # Semantic breadcrumb nav + BreadcrumbList JSON-LD
  category-card.tsx         # Interactive category card
  compare-workbench.tsx     # Up-to-3-tool side-by-side matrix (desktop table + mobile cards)
  comparison-card.tsx       # Comparison highlight card
  contact-composer.tsx      # Accessible client-side mailto & copyable brief builder
  editorial-index.tsx       # Shared searchable/filterable MDX index for Guides & Reviews
  editorial-page-shell.tsx  # Shared layout for editorial/policy pages
  empty-state.tsx           # Accessible filter/search recovery state
  footer.tsx                # Publication footer + compliance navigation
  free-tools-lab.tsx        # Full 6-tool interactive browser Free Tools Lab
  free-tools-workbench.tsx  # Homepage 3-tool preview workbench
  header.tsx                # Sticky masthead + desktop nav + search jump + theme toggle
  homepage-explorer.tsx     # Homepage search, 8 category cards, featured & verified feeds
  loading-state.tsx         # Accessible skeleton loader
  mdx-components.tsx        # Styled MDX elements & custom Callout with heading anchor IDs
  mobile-navigation.tsx     # Keyboard-escapable mobile drawer
  search-bar.tsx            # Accessible search input with clear button
  section-heading.tsx       # Eyebrow + heading + description layout primitive
  theme-toggle.tsx          # Light/Dark editorial theme selector
  tool-card.tsx             # Tool card with verification badge, compare toggle & links
  tools-directory.tsx       # /tools search, faceted filter, sort, pagination & compare bar
  verification-badge.tsx    # Explicit verification tier pill
lib/
  catalog.ts                # Curated AI tools, categories, comparisons, tutorials & lookup helpers
  format.ts                 # Pricing labels & compare storage constants
  free-tools.ts             # Pure browser utility logic (prompts, ratios, UTM, image sizes)
  mdx.ts                    # Build-time gray-matter loader, TOC extractor & reading time calculator
  seo.ts                    # Canonical URL helpers, OG/Twitter builders, JSON-LD generators
  site.ts                   # Site constants, env-driven URL, navigation, AdSense gate
  types.ts                  # Shared strict TypeScript types
tests/
  catalog.test.ts           # Integrity & anti-fabrication validation for catalog data
  free-tools.test.ts        # Prompt, ratio, UTM validation & size helper unit tests
  mdx.test.ts               # MDX loader, heading anchor & reading time tests
  site.test.ts              # Navigation, tagline, and AdSense safety checks
```

## 3. Theme System Architecture
- Default surface is **Light Editorial** (`:root` in `app/globals.css`) optimized for long-form reading and high clarity.
- Optional **Dark Mode** applies `data-theme="dark"` on `<html>`.
- A tiny inline script in `app/layout.tsx` synchronizes `localStorage["ai-compass-theme"]` or `prefers-color-scheme` prior to first paint to prevent Cumulative Layout Shift (CLS) or flash of unstyled theme.

## 4. SEO & Structured Data Strategy
- Every page exports `metadata` built through `createPageMetadata()`, guaranteeing unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, and Twitter Card metadata.
- Breadcrumbs emit `schema.org/BreadcrumbList` JSON-LD synchronized with visible links.
- Homepage emits `schema.org/WebSite` and `schema.org/Organization`.
- `AggregateRating` and `Review` rating schemas are intentionally omitted until genuine first-party reviews with verified criteria exist.

## 5. Cloudflare Pages Deployment Limitations & Notes
- Image optimization (`next/image` server loader) is disabled (`images: { unoptimized: true }`) because static export serves assets directly from Cloudflare CDN. Supply crisp, pre-sized WebP/SVG assets in `public/`.
- Contact submissions do not hit a server API route in Phase 1 (`output: "export"` constraint). The inquiry composer constructs standard `mailto:` links and copyable briefs cleanly. A dedicated Cloudflare Worker + Turnstile endpoint can be added cleanly in a future phase if needed.
