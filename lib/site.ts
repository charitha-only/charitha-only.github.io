export const SITE_NAME = "AI Compass";
export const SITE_TAGLINE = "Discover AI. Learn Faster. Create More.";
export const SITE_DESCRIPTION =
  "AI Compass is an independent global AI discovery and learning platform helping creators, developers, students, freelancers, and small businesses evaluate AI tools with transparent verification standards.";

const DEFAULT_SITE_URL = "https://aicompass.example.com";
const DEFAULT_CONTACT_EMAIL = "editorial@aicompass.example.com";

export function normalizeSiteUrl(rawUrl?: string): string {
  const candidate = (rawUrl || DEFAULT_SITE_URL).trim();
  return candidate.endsWith("/") ? candidate.slice(0, -1) : candidate;
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const CONTACT_EMAIL =
  (process.env.NEXT_PUBLIC_CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL).trim();

/**
 * Google AdSense remains strictly disabled unless explicitly enabled
 * AND configured with a genuine AdSense publisher ID (ca-pub-...).
 */
export function isAdSenseConfigured(
  enabledFlag = process.env.NEXT_PUBLIC_ADSENSE_ENABLED,
  clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID
): boolean {
  if (enabledFlag !== "true") {
    return false;
  }
  const cleanId = (clientId || "").trim();
  return /^ca-pub-\d{10,20}$/.test(cleanId);
}

export const ADSENSE_CLIENT_ID =
  (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "").trim();

export const PRIMARY_NAV = [
  { label: "Explore AI", href: "/#featured" },
  { label: "Categories", href: "/#categories" },
  { label: "Compare", href: "/#comparisons" },
  { label: "Guides", href: "/#tutorials" },
  { label: "Free Tools", href: "/#free-tools" }
] as const;

export const FOOTER_DISCOVERY_LINKS = [
  { label: "Explore AI Tools", href: "/#featured" },
  { label: "Popular Categories", href: "/#categories" },
  { label: "Recently Verified", href: "/#recently-verified" },
  { label: "Popular Comparisons", href: "/#comparisons" },
  { label: "Latest Tutorials", href: "/#tutorials" },
  { label: "Free Online Tools", href: "/#free-tools" }
] as const;

export const FOOTER_GOVERNANCE_LINKS = [
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms/" },
  { label: "Editorial Policy", href: "/editorial-policy/" },
  { label: "Disclaimer", href: "/disclaimer/" }
] as const;
