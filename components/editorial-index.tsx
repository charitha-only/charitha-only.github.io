"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import type { EditorialFrontmatter } from "@/lib/mdx";
import { EmptyState } from "@/components/empty-state";
import { SearchBar } from "@/components/search-bar";

export interface EditorialIndexItem {
  slug: string;
  href: string;
  readingTimeMinutes: number;
  frontmatter: EditorialFrontmatter;
}

interface EditorialIndexProps {
  items: EditorialIndexItem[];
  emptyTitle: string;
  emptyDescription: string;
}

export function EditorialIndex({
  items,
  emptyTitle,
  emptyDescription
}: EditorialIndexProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.frontmatter.category))),
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (
        selectedCategory !== "all" &&
        item.frontmatter.category !== selectedCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.frontmatter.title.toLowerCase().includes(q) ||
        item.frontmatter.description.toLowerCase().includes(q) ||
        item.frontmatter.audience.toLowerCase().includes(q)
      );
    });
  }, [items, query, selectedCategory]);

  const reset = () => {
    setQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className="space-y-6">
      <div className="ac-card p-4 sm:p-5">
        <SearchBar
          id="editorial-search"
          value={query}
          onChange={setQuery}
          placeholder="Filter articles by topic, workflow, or target audience..."
          label="Search articles"
        />

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`min-h-9 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
              selectedCategory === "all"
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            All ({items.length})
          </button>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(active ? "all" : cat)}
                aria-pressed={active}
                className={`min-h-9 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          onReset={reset}
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item) => {
            const { frontmatter, readingTimeMinutes, href } = item;
            const isDraft =
              !frontmatter.factChecked ||
              frontmatter.reviewStatus === "fact-check-pending";

            return (
              <article
                key={item.slug}
                className="ac-card ac-card-interactive flex h-full flex-col justify-between p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                      {frontmatter.category}
                    </span>

                    {isDraft ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                        Draft &middot; Fact-Check Pending
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-xl font-bold leading-snug tracking-tight text-slate-950 dark:text-white">
                    <Link
                      href={href}
                      className="transition-colors hover:text-blue-700 dark:hover:text-blue-400"
                    >
                      {frontmatter.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {frontmatter.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {readingTimeMinutes} min
                    </span>
                    <span>Updated {frontmatter.updatedAt}</span>
                  </div>

                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Read article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
