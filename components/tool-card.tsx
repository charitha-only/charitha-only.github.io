"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Scale
} from "lucide-react";
import { PRICING_LABELS } from "@/lib/format";
import type { AIToolRecord } from "@/lib/types";
import { VerificationBadge } from "@/components/verification-badge";

interface ToolCardProps {
  tool: AIToolRecord;
  compact?: boolean;
  isCompared?: boolean;
  compareDisabled?: boolean;
  onToggleCompare?: (slug: string) => void;
}

export function ToolCard({
  tool,
  compact = false,
  isCompared = false,
  compareDisabled = false,
  onToggleCompare
}: ToolCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="ac-card ac-card-interactive flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {tool.vendor} &middot; {tool.category_name}
            </span>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-slate-950 dark:text-white">
              <Link
                href={`/tools/${tool.slug}/`}
                className="transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:text-blue-400"
              >
                {tool.name}
              </Link>
            </h3>
          </div>
          <VerificationBadge status={tool.verification_status} />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {tool.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            {PRICING_LABELS[tool.pricing_type]}
          </span>
          {!compact &&
            tool.supported_platforms.slice(0, 3).map((platform) => (
              <span
                key={platform}
                className="rounded-md border border-slate-200 px-2 py-1 text-slate-600 dark:border-slate-800 dark:text-slate-400"
              >
                {platform}
              </span>
            ))}
          <span className="ml-auto font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Checked {tool.last_verified}
          </span>
        </div>

        {expanded && (
          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
            <div>
              <p className="font-mono font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Key Features
              </p>
              <ul className="mt-1.5 space-y-1.5 text-slate-600 dark:text-slate-300">
                {tool.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Limitations
              </p>
              <ul className="mt-1.5 space-y-1.5 text-slate-600 dark:text-slate-300">
                {tool.limitations.map((limit) => (
                  <li key={limit} className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{limit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600 dark:bg-slate-950 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-slate-200">Pricing status:</strong>{" "}
              {tool.pricing_verified && tool.pricing_info
                ? tool.pricing_info
                : "Pricing details are not independently verified — confirm directly on official vendor site."}
              <br />
              <strong className="text-slate-900 dark:text-slate-200">Verification:</strong>{" "}
              {tool.verification_note}
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-9 items-center gap-1 rounded-md px-1 text-xs font-semibold text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:text-white"
          >
            {expanded ? (
              <>
                Hide quick notes <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            ) : (
              <>
                Quick notes <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </>
            )}
          </button>

          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(tool.slug)}
              disabled={compareDisabled && !isCompared}
              aria-pressed={isCompared}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                isCompared
                  ? "border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              }`}
            >
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isCompared ? "Selected" : "Compare"}</span>
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <Link
            href={`/tools/${tool.slug}/`}
            className="inline-flex min-h-9 items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>Full profile</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <a
            href={tool.official_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-900 transition-colors hover:border-blue-600 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-blue-500 dark:hover:text-blue-400"
          >
            Official site <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
