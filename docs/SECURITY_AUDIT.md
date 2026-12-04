# Security & Privacy Audit — AI Compass

*Audit Date: December 4, 2026*

---

## 1. Security & Privacy Review Summary

| Area | Findings & Controls Implemented | Status |
| --- | --- | --- |
| **User Input & Form Validation** | Contact composer (`components/contact-composer.tsx`) validates minimum length, applies `maxLength` guards (`100` name, `150` subject, `3000` message), and URL-encodes values cleanly inside `mailto:`. Free Tools (`lib/free-tools.ts`) strictly validate positive numeric bounds in Aspect Ratio Calculator and restrict UTM Builder strictly to `http:` / `https:` URLs (blocking `javascript:` and malformed URIs). | Verified & Hardened |
| **External Links** | All external vendor URLs across `ToolCard`, `/tools/[slug]/`, `/compare/`, and MDX `<a />` links (`components/mdx-components.tsx`) enforce `target="_blank" rel="noopener noreferrer"`, and catalog schema tests verify `^https://` URLs. | Verified |
| **Local File Handling (`/free-tools/`)** | YouTube Thumbnail Preview runs 100% locally via `URL.createObjectURL` with zero server upload. Hardened in Phase 05 (`components/free-tools-lab.tsx`) to enforce a **raster-only MIME allowlist** (`image/png`, `image/jpeg`, `image/webp`, `image/avif` — excluding SVG upload risk) and a **15 MB size limit**, with clean `URL.revokeObjectURL()` cleanup on replacement/unmount. | Hardened |
| **Environment Variables & Secrets** | Static export runs with zero API keys or server secrets. Only public configuration (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_ADSENSE_*`) exists. | Verified |
| **Third-Party Scripts** | Zero third-party trackers or ad scripts load in pre-approval state. When AdSense is explicitly configured later, `adsenseClientId` is validated strictly against `^ca-pub-\d{10,20}$`. | Verified |
| **Static Security Headers (`public/_headers`)** | Added Cloudflare Pages `_headers` config (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`) because Next.js runtime `headers()` is ignored by `output: "export"`. | Added |
| **User Privacy & Minimal Storage** | Zero user accounts, tracking cookies, or backend PII storage. `localStorage` stores only `ai-compass-theme` (`light`/`dark`) and `ai-compass-compare-slugs` (selected tool slugs). | Verified |

---

## 2. Residual Notes & Future Safeguards
1. **Inline JSON-LD & Theme Scripts (`dangerouslySetInnerHTML`):** Limited strictly to serialized static schema objects (`JSON.stringify` of local static records) and a static constant theme-init snippet with zero user-supplied interpolation.
2. **CSP & Future Workers/Forms:** If Cloudflare Workers + D1 or Turnstile is introduced in a future phase for contact submissions or bookmarks, pair it with strict Content-Security-Policy headers and server-side input sanitization.
3. **Header Verification on Cloudflare Pages:** Confirm `public/_headers` takes effect via `curl -I` once deployed to Cloudflare Pages (not enforced by local `next dev` / static file servers).
