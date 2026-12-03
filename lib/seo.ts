import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";
import type { AIToolRecord, BreadcrumbItem } from "./types";

export function buildCanonicalUrl(pathname: string, baseUrl = SITE_URL): string {
  const cleanBase = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
  if (!pathname || pathname === "/") {
    return `${cleanBase}/`;
  }
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const hasFileExtension = /\.[a-z0-9]+$/i.test(normalizedPath);
  if (hasFileExtension) {
    return `${cleanBase}${normalizedPath}`;
  }
  const withTrailingSlash = normalizedPath.endsWith("/")
    ? normalizedPath
    : `${normalizedPath}/`;
  return `${cleanBase}${withTrailingSlash}`;
}

interface PageSeoOptions {
  title: string;
  description?: string;
  pathname: string;
}

export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  pathname
}: PageSeoOptions): Metadata {
  const canonicalUrl = buildCanonicalUrl(pathname);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US"
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description
    }
  };
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  baseUrl = SITE_URL
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: buildCanonicalUrl(item.href, baseUrl)
    }))
  };
}

export function buildWebSiteJsonLd(baseUrl = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${buildCanonicalUrl("/", baseUrl)}#organization`,
        name: SITE_NAME,
        url: buildCanonicalUrl("/", baseUrl),
        description: SITE_DESCRIPTION
      },
      {
        "@type": "WebSite",
        "@id": `${buildCanonicalUrl("/", baseUrl)}#website`,
        name: SITE_NAME,
        url: buildCanonicalUrl("/", baseUrl),
        description: SITE_DESCRIPTION,
        inLanguage: "en"
      }
    ]
  };
}

/**
 * SoftwareApplication structured data strictly omitting fabricated
 * aggregateRating, fake review scores, or guessed dollar prices.
 */
export function buildToolJsonLd(tool: AIToolRecord, baseUrl = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    applicationCategory: tool.category_name,
    operatingSystem: tool.supported_platforms.join(", "),
    url: buildCanonicalUrl(`/tools/${tool.slug}/`, baseUrl),
    sameAs: tool.official_url,
    publisher: {
      "@type": "Organization",
      name: tool.vendor
    }
  };
}
