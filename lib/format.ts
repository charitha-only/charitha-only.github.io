import type { PricingType } from "./types";

export const PRICING_LABELS: Record<PricingType, string> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
  "open-source": "Open Source",
  "not-verified": "Not Verified"
};

export const COMPARE_STORAGE_KEY = "ai-compass-compare-slugs";
export const MAX_COMPARE_TOOLS = 3;
