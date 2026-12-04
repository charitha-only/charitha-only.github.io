import type { MetadataRoute } from "next";
import { AI_TOOLS } from "@/lib/catalog";
import { getAllEditorialEntries } from "@/lib/mdx";
import { buildCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  "/",
  "/tools/",
  "/compare/",
  "/free-tools/",
  "/guides/",
  "/reviews/",
  "/about/",
  "/contact/",
  "/editorial-policy/",
  "/privacy-policy/",
  "/terms/",
  "/disclaimer/"
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseModified = new Date("2026-12-03T00:00:00.000Z");

  const coreEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified: baseModified,
    changeFrequency:
      route === "/" || route === "/tools/" || route === "/free-tools/"
        ? "weekly"
        : "monthly",
    priority: route === "/" ? 1 : route === "/tools/" || route === "/free-tools/" ? 0.9 : 0.7
  }));

  const toolEntries: MetadataRoute.Sitemap = AI_TOOLS.filter(
    (tool) =>
      tool.editorial_status === "published" &&
      (tool.verification_status === "verified" ||
        tool.verification_status === "partially-verified")
  ).map((tool) => ({
    url: buildCanonicalUrl(`/tools/${tool.slug}/`),
    lastModified: new Date(`${tool.last_verified}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.8
  }));

  // Only include fact-checked MDX guides/reviews in XML sitemap
  const guideEntries: MetadataRoute.Sitemap = getAllEditorialEntries("guide")
    .filter((entry) => entry.frontmatter.factChecked)
    .map((entry) => ({
      url: buildCanonicalUrl(`/guides/${entry.slug}/`),
      lastModified: new Date(`${entry.frontmatter.updatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.8
    }));

  const reviewEntries: MetadataRoute.Sitemap = getAllEditorialEntries("review")
    .filter((entry) => entry.frontmatter.factChecked)
    .map((entry) => ({
      url: buildCanonicalUrl(`/reviews/${entry.slug}/`),
      lastModified: new Date(`${entry.frontmatter.updatedAt}T00:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.8
    }));

  return [...coreEntries, ...toolEntries, ...guideEntries, ...reviewEntries];
}
