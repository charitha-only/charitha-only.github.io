import type { ReactNode } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Clock,
  ListTree,
  UserCheck
} from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ToolCard } from "@/components/tool-card";
import { getToolBySlug } from "@/lib/catalog";
import type { EditorialEntry } from "@/lib/mdx";
import { buildArticleJsonLd } from "@/lib/seo";
import type { AIToolRecord, BreadcrumbItem } from "@/lib/types";

interface ArticleLayoutProps {
  entry: EditorialEntry;
  breadcrumbs: BreadcrumbItem[];
  relatedGuides?: EditorialEntry[];
  children: ReactNode;
}

export function ArticleLayout({
  entry,
  breadcrumbs,
  relatedGuides = [],
  children
}: ArticleLayoutProps) {
  const { frontmatter, readingTimeMinutes, headings } = entry;

  const relatedTools = frontmatter.relatedToolSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is AIToolRecord => Boolean(tool));

  const reviewedTool = frontmatter.reviewedToolSlug
    ? getToolBySlug(frontmatter.reviewedToolSlug)
    : undefined;

  const articlePathname =
    frontmatter.kind === "review"
      ? `/reviews/${entry.slug}/`
      : `/guides/${entry.slug}/`;
  const articleJsonLd = buildArticleJsonLd(entry, articlePathname);

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Breadcrumbs items={breadcrumbs} />

      {/* Explicit Draft / Fact-Check Warning Banner */}
      {(!frontmatter.factChecked ||
        frontmatter.reviewStatus === "fact-check-pending") && (
        <div
          role="note"
          className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-100"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-mono font-bold uppercase tracking-wider">
                Editorial Draft &middot; Human Fact-Check Required Before Final Publication
              </p>
              <p className="mt-1">{frontmatter.factCheckNotes}</p>
            </div>
          </div>
        </div>
      )}

      {/* Article Masthead */}
      <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            {frontmatter.category}
          </span>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {frontmatter.kind === "review" ? "Editorial Review" : "Practical Guide"}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {readingTimeMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-slate-500 dark:text-slate-400">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Last updated: {frontmatter.updatedAt}
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {frontmatter.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {frontmatter.description}
        </p>

        {/* Author Metadata */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-xs font-bold text-white dark:bg-blue-600">
              {frontmatter.author.name
                .split(" ")
                .map((p) => p[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-bold text-slate-950 dark:text-white">
                {frontmatter.author.name}{" "}
                <span className="font-normal text-slate-500 dark:text-slate-400">
                  &middot; {frontmatter.author.role}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                {frontmatter.author.bio}
              </p>
            </div>
          </div>

          <div className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <span className="block">Audience: {frontmatter.audience}</span>
            <span className="block">Intent: {frontmatter.searchIntent}</span>
          </div>
        </div>
      </header>

      {/* Main Content + Sidebar Table of Contents */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <div className="max-w-none">{children}</div>

          <AdSlot slotId={`article-${entry.slug}`} />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {/* Table of Contents */}
            {headings.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="ac-card p-5"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                  <ListTree className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <span>On This Page</span>
                </div>
                <ul className="mt-3 space-y-2 border-l border-slate-200 pl-3 text-xs dark:border-slate-800">
                  {headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.level === 3 ? "pl-3" : ""}
                    >
                      <a
                        href={`#${heading.id}`}
                        className="block py-0.5 text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Editorial Review Status Card */}
            <div className="ac-card space-y-2.5 p-5 text-xs">
              <div className="flex items-center gap-2 font-mono font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                <UserCheck className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <span>Editorial Review Info</span>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Status:</strong>{" "}
                {frontmatter.factChecked
                  ? "Verified & Published"
                  : "Draft — Requires Human Fact-Check"}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Published:</strong> {frontmatter.publishedAt} &middot;{" "}
                <strong>Updated:</strong> {frontmatter.updatedAt}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Read our{" "}
                <Link
                  href="/editorial-policy/"
                  className="font-semibold text-blue-700 underline underline-offset-2 dark:text-blue-400"
                >
                  Editorial Policy
                </Link>
                .
              </p>
              {reviewedTool && (
                <Link
                  href={`/tools/${reviewedTool.slug}/`}
                  className="ac-btn-secondary mt-2 w-full justify-center py-1.5 text-xs"
                >
                  Inspect {reviewedTool.name} Directory Profile
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            {/* Free Tools Shortcut */}
            <div className="ac-card p-5 text-xs">
              <p className="font-mono font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Free Creator Utilities
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-400">
                Need to structure prompts, preview a YouTube thumbnail, or build UTM links?
              </p>
              <Link
                href="/free-tools/"
                className="mt-3 inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400"
              >
                Open Free Tools Lab <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Directory Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Mentioned &amp; Related AI Tools
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} compact />
            ))}
          </div>
        </section>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            More Editorial Guides
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}/`}
                className="ac-card ac-card-interactive block p-5"
              >
                <span className="font-mono text-[11px] font-semibold uppercase text-blue-700 dark:text-blue-400">
                  {g.frontmatter.category} &middot; {g.readingTimeMinutes} min read
                </span>
                <h3 className="mt-1.5 text-base font-bold text-slate-950 dark:text-white">
                  {g.frontmatter.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {g.frontmatter.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
