# Technical SEO & Content Quality Audit — AI Compass

*Audit Date: December 4, 2026 | Target Build: Next.js 15 Static Export (`out/`)*

---

## 1. Technical SEO Checklist

| Check | Status | Implementation & Notes |
| --- | --- | --- |
| **Unique Title Tags & Meta Descriptions** | Passed | Every route defines explicit metadata or dynamic `generateMetadata()` via `createPageMetadata()` (`lib/seo.ts`), templated cleanly with `%s \| AI Compass`. |
| **Canonical URLs & Duplicate Handling** | Passed | `trailingSlash: true` in `next.config.ts` aligned with `buildCanonicalUrl()` (`lib/seo.ts`). File extensions (`/sitemap.xml`) omit trailing slash cleanly. |
| **Open Graph & Twitter Cards** | Fixed & Passed | Upgraded `createPageMetadata()` to always preserve `/og-image.png` (`1200 × 630`) and `summary_large_image` across subpages so Next.js shallow metadata merging does not strip social images. |
| **XML Sitemap (`/sitemap.xml`)** | Passed | Static `app/sitemap.ts` (`force-static`) exports **26 verified indexable URLs** (`out/sitemap.xml`). |
| **Robots Directives (`/robots.txt`)** | Passed | Static `app/robots.ts` (`force-static`) allows crawling and declares `Sitemap: <SITE_URL>/sitemap.xml`. |
| **Semantic HTML & Heading Hierarchy** | Passed | Single `<main id="main-content">` landmark, skip-to-content link, `<header>`, `<nav>`, `<article>`, `<footer>`, and one `<h1>` per page. |
| **Breadcrumbs & Internal Linking** | Passed | Subpages emit visible `<nav aria-label="Breadcrumb">` synced with `BreadcrumbList` JSON-LD; cross-links connect Homepage ↔ Directory ↔ Tool Profiles ↔ Compare ↔ Guides ↔ Free Tools. |
| **404 Error Handling** | Fixed & Passed | `app/not-found.tsx` now explicitly sets `robots: { index: false, follow: false }` (verified in `out/404.html`). |

---

## 2. Structured Data (JSON-LD) Audit

| Schema Type | Pages | Integrity Verification |
| --- | --- | --- |
| `Organization` + `WebSite` | Homepage (`/`) | Emits official site name, URL, language, and vector icon path. |
| `BreadcrumbList` | All subpages (`Breadcrumbs` component) | Mirrors visible breadcrumb items cleanly. |
| `SoftwareApplication` | `/tools/[slug]/` | Emits name, category, OS/platforms, canonical URL, official `sameAs`, and vendor publisher. **Zero fabricated `aggregateRating` or unverified `offers.price`.** |
| `Article` | `/guides/[slug]/`, `/reviews/[slug]/` | Added via `buildArticleJsonLd()` inside `ArticleLayout` (verified `"@type":"Article"` in exported HTML) with `datePublished`, `dateModified`, `author`, and `publisher`. |

---

## 3. Content Quality & Indexability Report (Pages Held as `noindex`)

To prevent Google Helpful Content / thin-content flags and maintain AdSense quality standards, unverified or draft pages are built for preview/workflow review while **deliberately set to `noindex, follow` and excluded from `out/sitemap.xml`**:

| Route | Current Reason for `noindex` | Action Required Before Enabling Indexing |
| --- | --- | --- |
| `/tools/glean/` | `verification_status: "unverified"`, `pricing_type: "not-verified"` (enterprise custom quoting) | Cross-check public capabilities/docs thoroughly and promote `verification_status` to `partially-verified` or `verified`. |
| `/guides/structured-prompting-for-consistent-outputs/` | `factChecked: false` (Initial Editorial Draft) | Human editor verifies OpenAI/Anthropic prompting claims and sets `factChecked: true`. |
| `/guides/youtube-script-research-workflow/` | `factChecked: false` (Initial Editorial Draft) | Human editor verifies ElevenLabs/Runway commercial license terms and sets `factChecked: true`. |
| `/guides/small-business-ai-marketing-guardrails/` | `factChecked: false` (Initial Editorial Draft) | Human editor verifies Canva Pro team terms and marketing guidance, then sets `factChecked: true`. |
| `/guides/ai-coding-and-local-workflows-for-beginners/` | `factChecked: false` (Initial Editorial Draft) | Human editor checks Cursor/Copilot quota terms and n8n Fair-Code details, then sets `factChecked: true`. |
| `/reviews/claude-documentation-overview/` | `factChecked: false` (Draft Review — no hands-on run logged) | Run reproducible writing/coding test prompts, record real outputs/date, and set `factChecked: true`. |
| `/reviews/cursor-code-editor-overview/` | `factChecked: false` (Draft Review — no hands-on run logged) | Run controlled TypeScript refactoring test, log real results, and set `factChecked: true`. |
| `/404/` (`out/404.html`) | System error recovery page (`noindex, nofollow`) | Keep permanently `noindex`. |

---

## 4. Remaining Technical SEO Blockers (Before Submitting to Google Search Console)
1. **Production Domain Binding:** Replace default `NEXT_PUBLIC_SITE_URL=https://aicompass.example.com` with your real production domain before deploying so canonical tags, OG URLs, and `sitemap.xml` point to the live domain.
2. **Draft Fact-Check Pass:** Review and promote the 6 initial MDX drafts (`factChecked: true`) so high-value search articles enter `sitemap.xml`.
3. **Interactive Crawl Verification:** Once deployed to a preview/production URL, submit `sitemap.xml` to Google Search Console & Bing Webmaster Tools and verify rich results with Google's Rich Results Test.
