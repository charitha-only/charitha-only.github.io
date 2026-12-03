"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  ExternalLink,
  Plus,
  RotateCcw,
  Trash2,
  X
} from "lucide-react";
import { COMPARE_STORAGE_KEY, MAX_COMPARE_TOOLS, PRICING_LABELS } from "@/lib/format";
import type { AIToolRecord } from "@/lib/types";
import { EmptyState } from "@/components/empty-state";
import { VerificationBadge } from "@/components/verification-badge";

interface CompareWorkbenchProps {
  tools: AIToolRecord[];
}

const DEFAULT_COMPARE_PAIR = ["claude", "chatgpt"];

export function CompareWorkbench({ tools }: CompareWorkbenchProps) {
  const searchParams = useSearchParams();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(DEFAULT_COMPARE_PAIR);
  const [pickerSlug, setPickerSlug] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  // Hydrate initial selection: URL query ?tools=a,b,c takes precedence over localStorage
  useEffect(() => {
    const queryTools = searchParams.get("tools");
    if (queryTools) {
      const validFromQuery = Array.from(
        new Set(
          queryTools
            .split(",")
            .map((s) => s.trim())
            .filter((s) => tools.some((t) => t.slug === s))
        )
      ).slice(0, MAX_COMPARE_TOOLS);

      if (validFromQuery.length > 0) {
        setSelectedSlugs(validFromQuery);
        try {
          window.localStorage.setItem(
            COMPARE_STORAGE_KEY,
            JSON.stringify(validFromQuery)
          );
        } catch {
          // Ignore storage error
        }
        setHydrated(true);
        return;
      }
    }

    try {
      const savedRaw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw);
        if (Array.isArray(parsed)) {
          const validSaved = Array.from(
            new Set(
              parsed.filter(
                (s): s is string =>
                  typeof s === "string" && tools.some((t) => t.slug === s)
              )
            )
          ).slice(0, MAX_COMPARE_TOOLS);
          if (validSaved.length > 0) {
            setSelectedSlugs(validSaved);
          }
        }
      }
    } catch {
      // Ignore storage error
    }
    setHydrated(true);
  }, [searchParams, tools]);

  const persistSelection = (nextSlugs: string[]) => {
    setSelectedSlugs(nextSlugs);
    if (hydrated) {
      try {
        window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(nextSlugs));
      } catch {
        // Ignore storage error
      }
    }
  };

  const selectedTools = useMemo(
    () =>
      selectedSlugs
        .map((slug) => tools.find((t) => t.slug === slug))
        .filter((t): t is AIToolRecord => Boolean(t)),
    [selectedSlugs, tools]
  );

  const availableToAdd = useMemo(
    () => tools.filter((t) => !selectedSlugs.includes(t.slug)),
    [selectedSlugs, tools]
  );

  const handleAddTool = () => {
    const slugToAdd = pickerSlug || availableToAdd[0]?.slug;
    if (!slugToAdd || selectedSlugs.length >= MAX_COMPARE_TOOLS) return;
    if (selectedSlugs.includes(slugToAdd)) return;
    persistSelection([...selectedSlugs, slugToAdd]);
    setPickerSlug("");
  };

  const handleRemoveTool = (slug: string) => {
    persistSelection(selectedSlugs.filter((s) => s !== slug));
  };

  const applyPreset = (slugs: string[]) => {
    persistSelection(
      slugs.filter((s) => tools.some((t) => t.slug === s)).slice(0, MAX_COMPARE_TOOLS)
    );
  };

  return (
    <div className="space-y-6">
      {/* Tool Selector Controls */}
      <div className="ac-card p-4 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex-1 space-y-2">
            <label
              htmlFor="compare-tool-picker"
              className="block font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
            >
              Add Tool to Comparison (Up to {MAX_COMPARE_TOOLS})
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                id="compare-tool-picker"
                value={pickerSlug || availableToAdd[0]?.slug || ""}
                disabled={selectedSlugs.length >= MAX_COMPARE_TOOLS || availableToAdd.length === 0}
                onChange={(e) => setPickerSlug(e.target.value)}
                className="h-10 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                {availableToAdd.length === 0 ? (
                  <option value="">All cataloged tools already selected</option>
                ) : (
                  availableToAdd.map((tool) => (
                    <option key={tool.slug} value={tool.slug}>
                      {tool.name} ({tool.category_name} · {PRICING_LABELS[tool.pricing_type]})
                    </option>
                  ))
                )}
              </select>

              <button
                type="button"
                onClick={handleAddTool}
                disabled={selectedSlugs.length >= MAX_COMPARE_TOOLS || availableToAdd.length === 0}
                className="ac-btn-primary min-h-10 px-4 text-xs disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Tool</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Quick pairs:
            </span>
            <button
              type="button"
              onClick={() => applyPreset(["claude", "chatgpt"])}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Claude vs ChatGPT
            </button>
            <button
              type="button"
              onClick={() => applyPreset(["perplexity", "notebooklm"])}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Perplexity vs NotebookLM
            </button>
            <button
              type="button"
              onClick={() => applyPreset(["cursor", "github-copilot", "ollama"])}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Coding Trio
            </button>
          </div>
        </div>

        {/* Active Chips */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Selected ({selectedTools.length}/{MAX_COMPARE_TOOLS}):
            </span>
            {selectedTools.map((tool) => (
              <span
                key={tool.slug}
                className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200"
              >
                <span>{tool.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveTool(tool.slug)}
                  aria-label={`Remove ${tool.name}`}
                  className="rounded-full p-0.5 hover:bg-blue-200/70 dark:hover:bg-blue-900"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>

          {selectedTools.length > 0 && (
            <button
              type="button"
              onClick={() => persistSelection([])}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-red-700 dark:text-slate-400 dark:hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Empty State or Comparison Matrix */}
      {selectedTools.length === 0 ? (
        <EmptyState
          title="No tools selected for comparison"
          description="Choose up to three AI tools from the dropdown above or load a curated comparison pair."
          actionLabel="Load Claude vs ChatGPT"
          onReset={() => applyPreset(DEFAULT_COMPARE_PAIR)}
        />
      ) : (
        <>
          {/* DESKTOP SIDE-BY-SIDE COMPARISON TABLE (md+) */}
          <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white md:block dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <th
                    scope="col"
                    className="w-44 p-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
                  >
                    Attribute
                  </th>
                  {selectedTools.map((tool) => (
                    <th key={tool.slug} scope="col" className="p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/tools/${tool.slug}/`}
                            className="text-base font-bold text-slate-950 hover:text-blue-700 dark:text-white dark:hover:text-blue-400"
                          >
                            {tool.name}
                          </Link>
                          <p className="mt-0.5 font-mono text-[11px] font-normal text-slate-500 dark:text-slate-400">
                            {tool.vendor}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveTool(tool.slug)}
                          aria-label={`Remove ${tool.name} from table`}
                          className="rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Category
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top font-medium text-slate-900 dark:text-slate-100">
                      {tool.category_name}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Verification Status
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top">
                      <VerificationBadge status={tool.verification_status} />
                      <p className="mt-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Checked {tool.last_verified}
                      </p>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Pricing Type
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top">
                      <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                        {PRICING_LABELS[tool.pricing_type]}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {tool.pricing_verified && tool.pricing_info
                          ? tool.pricing_info
                          : "Pricing unverified — confirm on official website."}
                      </p>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Key Capabilities
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top">
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {tool.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-1.5">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Platforms
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {tool.supported_platforms.map((platform) => (
                          <span
                            key={platform}
                            className="rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-700 dark:border-slate-700 dark:text-slate-300"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Limitations
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top">
                      <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {tool.limitations.map((limit) => (
                          <li key={limit} className="flex items-start gap-1.5">
                            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                            <span>{limit}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 align-top font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    Official Website
                  </th>
                  {selectedTools.map((tool) => (
                    <td key={tool.slug} className="p-4 align-top">
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={tool.official_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ac-btn-secondary min-h-9 px-3 py-1.5 text-xs"
                        >
                          <span>Official Site</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <Link
                          href={`/tools/${tool.slug}/`}
                          className="inline-flex min-h-9 items-center px-2 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          Full profile
                        </Link>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* MOBILE STACKED COMPARISON VIEW (< md) */}
          <div className="space-y-4 md:hidden" aria-label="Mobile comparison cards">
            {selectedTools.map((tool) => (
              <article key={tool.slug} className="ac-card space-y-4 p-5">
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <div>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {tool.vendor} &middot; {tool.category_name}
                    </span>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      <Link href={`/tools/${tool.slug}/`}>{tool.name}</Link>
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveTool(tool.slug)}
                    aria-label={`Remove ${tool.name}`}
                    className="rounded-lg border border-slate-200 p-1.5 text-slate-500 dark:border-slate-700 dark:text-slate-300"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <VerificationBadge status={tool.verification_status} />
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    {PRICING_LABELS[tool.pricing_type]}
                  </span>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                    Key Capabilities
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {tool.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                    Platforms
                  </h4>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                    {tool.supported_platforms.join(" · ")}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase text-slate-500">
                    Limitations
                  </h4>
                  <ul className="mt-1.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {tool.limitations.map((limit) => (
                      <li key={limit} className="flex items-start gap-1.5">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <Link
                    href={`/tools/${tool.slug}/`}
                    className="text-xs font-semibold text-blue-700 dark:text-blue-400"
                  >
                    Full profile
                  </Link>
                  <a
                    href={tool.official_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ac-btn-secondary min-h-9 px-3 py-1.5 text-xs"
                  >
                    <span>Official Site</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => applyPreset(DEFAULT_COMPARE_PAIR)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset to default comparison
            </button>
          </div>
        </>
      )}
    </div>
  );
}
