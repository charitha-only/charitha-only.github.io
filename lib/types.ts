export type VerificationStatus =
  | "cataloged"
  | "official-docs-verified"
  | "hands-on-tested";

export type PricingType =
  | "free"
  | "freemium"
  | "free-trial"
  | "paid"
  | "open-source"
  | "enterprise";

export type EditorialStatus =
  | "draft"
  | "in-review"
  | "published"
  | "needs-update"
  | "archived";

export type AudienceSegment =
  | "Content Creators"
  | "YouTubers"
  | "Freelancers"
  | "Small Businesses"
  | "Digital Marketers"
  | "Students"
  | "Developers"
  | "AI Beginners";

export type CategoryIconName =
  | "video"
  | "image"
  | "pen-tool"
  | "mic"
  | "megaphone"
  | "code-2"
  | "zap"
  | "workflow";

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: CategoryIconName;
  priority_tier: "Core Pillar" | "Creator & Growth" | "Engineering & Ops";
}

export interface AIToolRecord {
  id: string;
  name: string;
  slug: string;
  vendor: string;
  description: string;
  category: string; // Category slug
  category_name: string;
  official_url: string;
  pricing_type: PricingType;
  pricing_note: string;
  supported_platforms: string[];
  audiences: AudienceSegment[];
  features: string[];
  limitations: string[];
  last_verified: string; // YYYY-MM-DD
  verification_status: VerificationStatus;
  editorial_status: EditorialStatus;
  verification_note: string;
  featured?: boolean;
  recently_verified?: boolean;
}

export interface EvaluationCriterion {
  criterion: string;
  summary: string;
}

export interface ComparisonRecord {
  id: string;
  title: string;
  slug: string;
  summary: string;
  compared_tools: string[];
  focus_audience: string;
  evaluation_criteria: EvaluationCriterion[];
  verdict_note: string;
  last_verified: string;
}

export interface ArticleRecord {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  audience: string;
  reading_time_minutes: number;
  published_at: string;
  updated_at: string;
  key_takeaways: string[];
  status: EditorialStatus;
}

export interface FreeUtilityItem {
  id: "prompt-builder" | "token-estimator" | "roi-calculator";
  title: string;
  summary: string;
  badge: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}
