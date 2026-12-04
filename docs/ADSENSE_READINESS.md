# Google AdSense Compliance & Readiness Audit — AI Compass

*Audit Date: December 4, 2026 | Current AdSense Status: **Disabled / Pre-Application***

---

## 1. Policy & Structural Readiness Matrix

| Requirement | Current State | Notes |
| --- | --- | --- |
| **Clear Global Navigation** | Ready | Sticky accessible `Header` + `MobileNavigation` + 3-column `Footer` across every page. |
| **Mandatory Trust & Legal Suite** | Ready | Live substantive routes for `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/editorial-policy/`, and `/disclaimer/`. |
| **No Fake Ads or Dummy `ads.txt`** | Verified | Zero fake ad banners; `public/ads.txt` intentionally does **not** exist (`Test-Path public/ads.txt === false`). |
| **Ad Code Disabled Until Approval** | Verified | `isAdSenseConfigured()` in `lib/site.ts` returns `false` unless `NEXT_PUBLIC_ADSENSE_ENABLED="true"` AND `NEXT_PUBLIC_ADSENSE_CLIENT_ID` matches `^ca-pub-\d{10,20}$`. `AdSlot` returns `null` when disabled. |
| **Ad-to-Control DOM Separation** | Ready | `AdSlot` renders inside a separate `<aside aria-label="Advertisement">` with generous vertical padding (`my-10 py-6`) away from buttons and navigation links. |
| **Substantive Original Content** | In Progress | 14 verified/partially-verified directory profiles, 6 interactive browser utilities (`/free-tools/`), and 6 MDX drafts pending human fact-checking before indexing. |

---

## 2. Implementation Playbook (Post-Approval Steps Only)

Do **not** enable ads or submit an AdSense application until a real production domain is live and editorial drafts are fact-checked. When approved by Google AdSense:

1. **Publisher ID (`ca-pub-...`) & Script Activation:**
   - Set environment variables in Cloudflare Pages:
     - `NEXT_PUBLIC_ADSENSE_ENABLED=true`
     - `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX`
   - `app/layout.tsx` automatically injects the official `adsbygoogle.js` script tag cleanly inside `<head>` only when `isAdSenseConfigured()` validates both variables.
2. **Real `ads.txt` Configuration:**
   - Obtain the exact publisher line from your Google AdSense dashboard (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`) and save it at `public/ads.txt`. Rebuild (`npm run build`) so `out/ads.txt` is served at `<domain>/ads.txt`.
3. **Ad Unit Slot IDs (`AdSlot`):**
   - Create responsive display ad units inside your AdSense console and pass real numeric `slotId` strings into `<AdSlot slotId="..." />` instances on `/`, `/tools/[slug]/`, and `ArticleLayout`.
   - Ensure `AdSlot` initializes `(window.adsbygoogle = window.adsbygoogle || []).push({})` safely inside a client wrapper only when live ads are enabled, and reserve min-height safely after measuring real unit sizes to avoid Cumulative Layout Shift (CLS).
4. **Consent Management Platform (CMP) for EEA / UK / Switzerland:**
   - Because Google requires a Google-certified CMP supporting IAB TCF v2.2 for EEA/UK/CH visitors when serving AdSense cookies, enable Google's built-in **Privacy & Messaging (GDPR/CPRA)** consent tool inside your AdSense console (zero additional SaaS cost) prior to serving live ads in covered regions, and link `/privacy-policy/` to reflect active cookies.
5. **Ad Placement Testing:**
   - Inspect live pages on mobile (`390px`) and desktop (`1280px+`) immediately after enabling ads to confirm:
     - Ads never sit directly next to search submit buttons, filter pills, or external "Official Site" CTAs.
     - Above-the-fold mobile viewport is not dominated by ad units.

---

## 3. Remaining Blockers Before AdSense Application
1. Live custom domain configured in `NEXT_PUBLIC_SITE_URL` + real editorial inbox (`NEXT_PUBLIC_CONTACT_EMAIL`).
2. Human fact-check completion (`factChecked: true`) across the 6 initial MDX guides/reviews—plus publishing additional original guides/comparisons (recommended ~15–20 indexed editorial pages alongside `/free-tools/` and `/tools/` prior to submitting).
3. Genuine Google AdSense account creation and domain review (never automated).
