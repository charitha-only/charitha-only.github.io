# Cloudflare Pages Deployment Guide — AI Compass

## 1. Static Export Architecture Summary
- `next.config.ts` sets `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`.
- `npm run build` generates a pure static bundle inside **`out/`** with zero Node.js server runtime required.
- All dynamic routes use `generateStaticParams()` (`/tools/[slug]/`, `/guides/[slug]/`, `/reviews/[slug]/`).
- `app/sitemap.ts` and `app/robots.ts` use `export const dynamic = "force-static"`.
- HTTP security headers and cache directives are configured in `public/_headers` (copied automatically to `out/_headers` for Cloudflare Pages).

---

## 2. Cloudflare Pages Setup Steps

1. **Create Project:** Log in to Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. **Select Repository:** Pick `charitha-only/charitha-only.github.io` and production branch `main`.
3. **Configure Build Settings:**
   - **Framework preset:** `Next.js (Static HTML Export)` or `None`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. **Environment Variables (Production & Preview):**
   - `NODE_VERSION` = `22`
   - `NEXT_PUBLIC_SITE_URL` = `https://your-production-domain.com` (no trailing slash)
   - `NEXT_PUBLIC_CONTACT_EMAIL` = `editorial@your-production-domain.com`
   - `NEXT_PUBLIC_ADSENSE_ENABLED` = `false`
   - `NEXT_PUBLIC_ADSENSE_CLIENT_ID` = *(leave blank until approved)*
5. **Custom Domain & SSL:** Bind your domain under **Custom domains** in Cloudflare Pages and enable Full (strict) SSL/TLS.
6. **Post-Deploy Verification:**
   - Check `/robots.txt` and `/sitemap.xml` point to your production domain (not `aicompass.example.com`).
   - Run `curl -I https://your-domain/` to confirm `public/_headers` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) are active on edge responses.
   - Run Google Lighthouse (Mobile & Desktop) and submit `/sitemap.xml` to Google Search Console once drafts are fact-checked.

---

## 3. Known Limitations & Architecture Boundaries
1. **Static Contact Form:** `/contact/` uses client-side validation + `mailto:` / clipboard draft composition (`components/contact-composer.tsx`) because `output: "export"` does not execute server API routes. Adding server submissions later requires a Cloudflare Worker + Turnstile endpoint.
2. **Unindexed Draft Content:** All 6 initial MDX drafts (`/guides/*`, `/reviews/*`) and unverified tool `/tools/glean/` carry `noindex, follow` until human fact-checking sets `factChecked: true` / `verification_status: "verified"`.
3. **Interactive Visual Browser Audit Pending:** Automated Chrome DevTools rendering was unavailable locally (`DevToolsActivePort` missing). Run responsive visual & Lighthouse checks across mobile (`375px`–`430px`), tablet (`768px`), and desktop (`1280px`+) on your Cloudflare Pages preview URL before promoting to broad promotion.
4. **AdSense Inactive:** Keep `NEXT_PUBLIC_ADSENSE_ENABLED=false` and omit `public/ads.txt` until real Google AdSense approval exists.
