"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, Clock } from "lucide-react";
import type { ArticleRecord } from "@/lib/types";

interface ArticleCardProps {
  article: ArticleRecord;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const [showOutline, setShowOutline] = useState(false);

  return (
    <article className="ac-card ac-card-interactive flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {article.reading_time_minutes} min read
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-950 dark:text-white">
          <Link
            href={`/guides/${article.slug}/`}
            className="transition-colors hover:text-blue-700 dark:hover:text-blue-400"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {article.description}
        </p>

        {showOutline && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Key Guide Takeaways
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {article.key_takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-5 space-y-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            For {article.audience}
          </span>
          <button
            type="button"
            onClick={() => setShowOutline((prev) => !prev)}
            aria-expanded={showOutline}
            className="inline-flex min-h-8 items-center gap-1 rounded-md px-1 text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showOutline ? "Hide summary" : "Quick summary"}</span>
            {showOutline ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        <Link
          href={`/guides/${article.slug}/`}
          className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <span>Open full guide</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
