import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";
import type { AIToolRecord, BreadcrumbItem } from "./types";
import type { EditorialEntry } from "./mdx";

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
  noIndex?: boolean;
  noFollow?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  pathname,
  noIndex = false,
  noFollow = false,
  type = "website",
  publishedTime,
  modifiedTime
}: PageSeoOptions): Metadata {
  const canonicalUrl = buildCanonicalUrl(pathname);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const ogImageUrl = buildCanonicalUrl("/og-image.png");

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
      type,
      locale: "en_US",
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: fullTitle
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImageUrl]
    },
    robots: {
      index: !noIndex,
      follow: !noFollow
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
  const rootUrl = buildCanonicalUrl("/", baseUrl);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${rootUrl}#organization`,
        name: SITE_NAME,
        url: rootUrl,
        logo: buildCanonicalUrl("/icon.svg", baseUrl),
        description: SITE_DESCRIPTION
      },
      {
        "@type": "WebSite",
        "@id": `${rootUrl}#website`,
        name: SITE_NAME,
        url: rootUrl,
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

/**
 * Article structured data strictly omitting fabricated ratings.
 */
export function buildArticleJsonLd(
  entry: EditorialEntry,
  pathname: string,
  baseUrl = SITE_URL
) {
  const pageUrl = buildCanonicalUrl(pathname, baseUrl);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.frontmatter.title,
    description: entry.frontmatter.description,
    datePublished: entry.frontmatter.publishedAt,
    dateModified: entry.frontmatter.updatedAt,
    mainEntityOfPage: pageUrl,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: entry.frontmatter.author.name
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: buildCanonicalUrl("/", baseUrl)
    }
  };
}
