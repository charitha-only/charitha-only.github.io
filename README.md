# AI Compass

**Tagline:** *Discover AI. Learn Faster. Create More.*

An independent global AI discovery, comparison, tutorial, and browser-utility platform built for organic search discovery and long-term Google AdSense readiness.

## Tech Stack
- **Framework:** Next.js 15 (App Router, `output: "export"`, `trailingSlash: true`)
- **UI & Styling:** React 19, TypeScript (strict), Tailwind CSS v4, Lucide Icons
- **Editorial Publishing:** Build-time MDX (`gray-matter`, `@mdx-js/mdx`, `remark-gfm`)
- **Hosting Target:** Cloudflare Pages (static `out/` bundle, zero paid APIs or runtime DB)

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Build & Verification Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `npm run dev` | Start Next.js local development server |
| `lint` | `npm run lint` | Run ESLint (`next/core-web-vitals` + `next/typescript`) |
| `typecheck` | `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `test` | `npm run test` | Run Node unit tests across catalog, directory, free tools, MDX & site rules (`19` tests) |
| `build` | `npm run build` | Generate static production bundle inside `out/` (`38` Next.js static pages) |
| `verify:export` | `npm run verify:export` | Audit `out/` HTML landmarks, single `<h1>`, meta tags, security files, and internal link integrity |
| `check` | `npm run check` | Run `lint`, `typecheck`, `test`, `build`, and `verify:export` sequentially |

## Environment Variables

See [`.env.example`](./.env.example):

| Variable | Required? | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended for Prod | Production origin URL for canonical tags, OG links, `robots.txt`, and `sitemap.xml` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended for Prod | Editorial desk contact email on Footer and `/contact/` |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | Keep `"false"` pre-approval | Enables AdSense `<script>` and `<AdSlot />` rendering only when `"true"` |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Keep empty pre-approval | Publisher ID matching `^ca-pub-\d{10,20}$` |

## Cloudflare Pages Deployment
1. Connect `charitha-only/charitha-only.github.io` (`main` branch) to Cloudflare Pages.
2. **Build command:** `npm run build`
3. **Build output directory:** `out`
4. Set `NODE_VERSION=22` and production `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_CONTACT_EMAIL`.
5. Keep `NEXT_PUBLIC_ADSENSE_ENABLED=false` until Google AdSense approves the domain.

Full step-by-step instructions and limitations: [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Documentation Index
- [AGENTS.md](./AGENTS.md) — Engineering, verification, and AdSense rules
- [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) — Phased roadmap status
- [PROGRESS.md](./PROGRESS.md) — Complete build, QA, and verification history
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) — Cloudflare Pages release runbook & limitations
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Static-first architecture & module map
- [docs/TECHNICAL_SEO_AUDIT.md](./docs/TECHNICAL_SEO_AUDIT.md) — SEO, JSON-LD, and `noindex` register
- [docs/ADSENSE_READINESS.md](./docs/ADSENSE_READINESS.md) — Compliance matrix & activation playbook
- [docs/PERFORMANCE_AUDIT.md](./docs/PERFORMANCE_AUDIT.md) — Observed bundle sizes & CWV plan
- [docs/SECURITY_AUDIT.md](./docs/SECURITY_AUDIT.md) — Input, file handling, privacy & header audit
