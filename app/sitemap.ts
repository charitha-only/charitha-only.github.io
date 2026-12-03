import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/seo";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  "/",
  "/about/",
  "/contact/",
  "/editorial-policy/",
  "/privacy-policy/",
  "/terms/",
  "/disclaimer/"
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-03T00:00:00.000Z");

  return STATIC_ROUTES.map((route) => ({
    url: buildCanonicalUrl(route),
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7
  }));
}
