# AI Compass

An independent global AI discovery, comparison, tutorial, and browser-utility editorial platform built for organic search discovery and long-term Google AdSense readiness.

## Tech Stack
- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **UI & Styling:** React 19, TypeScript (strict), Tailwind CSS v4, Lucide Icons
- **Hosting Target:** Cloudflare Pages (static export `out/`, zero paid APIs or runtime database required)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run lint` | Run ESLint (`next/core-web-vitals` + `next/typescript`) |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run test` | Run Node unit tests (`tests/*.test.ts`) |
| `npm run build` | Generate static production build inside `out/` |
| `npm run check` | Run lint, typecheck, unit tests, and build sequentially |

## Project Governance & Docs
- [AGENTS.md](./AGENTS.md) — Engineering, integrity, and AdSense rules
- [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) — Phased implementation plan
- [PROGRESS.md](./PROGRESS.md) — Current phase status and verification log
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Static-first architecture & deployment notes

## Cloudflare Pages Deployment
1. Connect repository to Cloudflare Pages.
2. Set build command to `npm run build`.
3. Set build output directory to `out`.
4. Configure `NEXT_PUBLIC_SITE_URL` in Cloudflare Pages environment variables to match your production domain.
5. Keep `NEXT_PUBLIC_ADSENSE_ENABLED=false` until Google AdSense domain approval is granted.
