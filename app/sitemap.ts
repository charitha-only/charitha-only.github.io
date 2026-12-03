import type { MetadataRoute } from "next";
import { AI_TOOLS } from "@/lib/catalog";
import { buildCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  "/",
  "/tools/",
  "/compare/",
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
      route === "/" || route === "/tools/" || route === "/compare/"
        ? "weekly"
        : "monthly",
    priority: route === "/" ? 1 : route === "/tools/" ? 0.9 : 0.7
  }));

  const toolEntries: MetadataRoute.Sitemap = AI_TOOLS.filter(
    (tool) => tool.editorial_status === "published"
  ).map((tool) => ({
    url: buildCanonicalUrl(`/tools/${tool.slug}/`),
    lastModified: new Date(`${tool.last_verified}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.8
  }));

  return [...coreEntries, ...toolEntries];
}
