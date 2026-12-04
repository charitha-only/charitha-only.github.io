import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { ArticleLayout } from "@/components/article-layout";
import { mdxComponents } from "@/components/mdx-components";
import { getAllEditorialEntries, getEditorialEntryBySlug } from "@/lib/mdx";
import { createPageMetadata } from "@/lib/seo";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllEditorialEntries("guide").map((entry) => ({
    slug: entry.slug
  }));
}

export async function generateMetadata({
  params
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getEditorialEntryBySlug("guide", slug);

  if (!entry) {
    return createPageMetadata({
      title: "Guide Not Found",
      pathname: `/guides/${slug}/`
    });
  }

  return createPageMetadata({
    title: entry.frontmatter.title,
    description: entry.frontmatter.description,
    pathname: `/guides/${entry.slug}/`,
    type: "article",
    publishedTime: entry.frontmatter.publishedAt,
    modifiedTime: entry.frontmatter.updatedAt,
    noIndex: !entry.frontmatter.factChecked
  });
}

export default async function GuideArticlePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const entry = getEditorialEntryBySlug("guide", slug);

  if (!entry) {
    notFound();
  }

  const { default: MdxContent } = await evaluate(entry.content, {
    ...runtime,
    remarkPlugins: [remarkGfm]
  });

  const allGuides = getAllEditorialEntries("guide");
  const relatedGuides = (entry.frontmatter.relatedGuideSlugs || [])
    .map((relSlug) => allGuides.find((g) => g.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <ArticleLayout
      entry={entry}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Guides", href: "/guides/" },
        { label: entry.frontmatter.title, href: `/guides/${entry.slug}/` }
      ]}
      relatedGuides={relatedGuides}
    >
      <MdxContent components={mdxComponents} />
    </ArticleLayout>
  );
}
