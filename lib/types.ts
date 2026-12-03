export type VerificationStatus =
  | "verified"
  | "partially-verified"
  | "unverified"
  | "draft";

export type PricingType =
  | "free"
  | "freemium"
  | "paid"
  | "open-source"
  | "not-verified";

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

export interface ToolScreenshot {
  src: string;
  alt: string;
  caption?: string;
  authorized: boolean;
}

export interface AIToolRecord {
  id: string;
  name: string;
  slug: string;
  vendor: string;
  description: string;
  overview: string;
  category: string; // CategoryRecord.slug
  category_name: string;
  official_url: string;
  pricing_type: PricingType;
  pricing_verified: boolean;
  pricing_info?: string;
  free_plan_limits?: string;
  supported_platforms: string[];
  audiences: AudienceSegment[];
  features: string[];
  limitations: string[];
  advantages: string[];
  disadvantages: string[];
  screenshots: ToolScreenshot[];
  alternatives: string[]; // Tool slugs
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
  compared_tools: string[]; // Tool names
  compared_tool_slugs: string[]; // Tool slugs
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
  related_tool_slugs: string[];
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
