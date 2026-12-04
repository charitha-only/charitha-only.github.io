import type { AIToolRecord, PricingType, VerificationStatus } from "./types";

export type DirectorySortOption = "featured" | "name-asc" | "verified-desc" | "pricing";

export interface DirectoryFilterCriteria {
  query: string;
  category: string;
  pricing: string;
  platform: string;
  sortBy: DirectorySortOption;
}

const VERIFICATION_ORDER: Record<VerificationStatus, number> = {
  verified: 0,
  "partially-verified": 1,
  unverified: 2,
  draft: 3
};

const PRICING_ORDER: Record<PricingType, number> = {
  free: 0,
  "open-source": 1,
  freemium: 2,
  paid: 3,
  "not-verified": 4
};

export function collectSupportedPlatforms(tools: AIToolRecord[]): string[] {
  const set = new Set<string>();
  for (const tool of tools) {
    for (const platform of tool.supported_platforms) {
      set.add(platform);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function filterAndSortTools(
  tools: AIToolRecord[],
  criteria: DirectoryFilterCriteria
): AIToolRecord[] {
  const q = criteria.query.trim().toLowerCase();

  const filtered = tools.filter((tool) => {
    if (criteria.category !== "all" && tool.category !== criteria.category) {
      return false;
    }
    if (criteria.pricing !== "all" && tool.pricing_type !== criteria.pricing) {
      return false;
    }
    if (
      criteria.platform !== "all" &&
      !tool.supported_platforms.includes(criteria.platform)
    ) {
      return false;
    }
    if (!q) return true;

    return (
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.vendor.toLowerCase().includes(q) ||
      tool.category_name.toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (criteria.sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    if (criteria.sortBy === "verified-desc") {
      const diff =
        VERIFICATION_ORDER[a.verification_status] -
        VERIFICATION_ORDER[b.verification_status];
      if (diff !== 0) return diff;
      return b.last_verified.localeCompare(a.last_verified);
    }
    if (criteria.sortBy === "pricing") {
      const diff =
        PRICING_ORDER[a.pricing_type] - PRICING_ORDER[b.pricing_type];
      if (diff !== 0) return diff;
      return a.name.localeCompare(b.name);
    }
    const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featDiff !== 0) return featDiff;
    return a.name.localeCompare(b.name);
  });

  return sorted;
}
