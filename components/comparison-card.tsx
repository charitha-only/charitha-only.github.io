"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Scale } from "lucide-react";
import type { ComparisonRecord } from "@/lib/types";

interface ComparisonCardProps {
  comparison: ComparisonRecord;
}

export function ComparisonCard({ comparison }: ComparisonCardProps) {
  const [showMatrix, setShowMatrix] = useState(true);

  return (
    <article className="ac-card ac-card-interactive flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {comparison.compared_tools.join(" vs ")}
          </span>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {comparison.last_verified}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold tracking-tight text-slate-950 dark:text-white">
          {comparison.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {comparison.summary}
        </p>

        {showMatrix && (
          <dl className="mt-4 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            {comparison.evaluation_criteria.map((row) => (
              <div
                key={row.criterion}
                className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950"
              >
                <dt className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                  {row.criterion}
                </dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {row.summary}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <strong className="text-slate-900 dark:text-slate-200">Editorial takeaway:</strong>{" "}
          {comparison.verdict_note}
        </p>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {comparison.focus_audience}
          </span>
          <button
            type="button"
            onClick={() => setShowMatrix((prev) => !prev)}
            aria-expanded={showMatrix}
            className="inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>{showMatrix ? "Collapse criteria" : "Expand criteria"}</span>
            {showMatrix ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
