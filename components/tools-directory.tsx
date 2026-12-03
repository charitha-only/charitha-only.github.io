"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown, RotateCcw, Scale, X } from "lucide-react";
import { COMPARE_STORAGE_KEY, MAX_COMPARE_TOOLS, PRICING_LABELS } from "@/lib/format";
import type { AIToolRecord, CategoryRecord, PricingType } from "@/lib/types";
import { EmptyState } from "@/components/empty-state";
import { SearchBar } from "@/components/search-bar";
import { ToolCard } from "@/components/tool-card";

interface ToolsDirectoryProps {
  tools: AIToolRecord[];
  categories: CategoryRecord[];
}

type SortOption = "featured" | "name-asc" | "verified-desc" | "pricing";

const PAGE_SIZE = 6;

const PRICING_FILTER_OPTIONS: { value: PricingType; label: string }[] = [
  { value: "free", label: "Free" },
  { value: "freemium", label: "Freemium" },
  { value: "paid", label: "Paid" },
  { value: "open-source", label: "Open Source" },
  { value: "not-verified", label: "Not Verified" }
];

export function ToolsDirectory({ tools, categories }: ToolsDirectoryProps) {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPricing, setSelectedPricing] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  // Hydrate URL query parameters (?q=...&category=...) cleanly in static export
  useEffect(() => {
    const paramQ = searchParams.get("q");
    const paramCat = searchParams.get("category");
    const paramPricing = searchParams.get("pricing");

    if (paramQ) setQuery(paramQ);
    if (paramCat && categories.some((c) => c.slug === paramCat)) {
      setSelectedCategory(paramCat);
    }
    if (
      paramPricing &&
      PRICING_FILTER_OPTIONS.some((p) => p.value === paramPricing)
    ) {
      setSelectedPricing(paramPricing);
    }
  }, [searchParams, categories]);

  // Hydrate persisted comparison selection from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COMPARE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed
            .filter((s): s is string => typeof s === "string")
            .filter((s) => tools.some((t) => t.slug === s))
            .slice(0, MAX_COMPARE_TOOLS);
          setCompareSlugs(valid);
        }
      }
    } catch {
      // Ignore storage failures
    }
  }, [tools]);

  const updateCompareSlugs = (nextSlugs: string[]) => {
    setCompareSlugs(nextSlugs);
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(nextSlugs));
    } catch {
      // Ignore storage failures
    }
  };

  const handleToggleCompare = (slug: string) => {
    if (compareSlugs.includes(slug)) {
      updateCompareSlugs(compareSlugs.filter((s) => s !== slug));
      return;
    }
    if (compareSlugs.length >= MAX_COMPARE_TOOLS) {
      return;
    }
    updateCompareSlugs([...compareSlugs, slug]);
  };

  const allPlatforms = useMemo(() => {
    const set = new Set<string>();
    for (const tool of tools) {
      for (const platform of tool.supported_platforms) {
        set.add(platform);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [tools]);

  const filteredAndSortedTools = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = tools.filter((tool) => {
      if (selectedCategory !== "all" && tool.category !== selectedCategory) {
        return false;
      }
      if (selectedPricing !== "all" && tool.pricing_type !== selectedPricing) {
        return false;
      }
      if (
        selectedPlatform !== "all" &&
        !tool.supported_platforms.includes(selectedPlatform)
      ) {
        return false;
      }
      if (!q) return true;

      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.vendor.toLowerCase().includes(q) ||
        tool.category_name.toLowerCase().includes(q)
      );
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "verified-desc") {
        const statusOrder = {
          verified: 0,
          "partially-verified": 1,
          unverified: 2,
          draft: 3
        };
        const diff = statusOrder[a.verification_status] - statusOrder[b.verification_status];
        if (diff !== 0) return diff;
        return b.last_verified.localeCompare(a.last_verified);
      }
      if (sortBy === "pricing") {
        const pricingOrder: Record<PricingType, number> = {
          free: 0,
          "open-source": 1,
          freemium: 2,
          paid: 3,
          "not-verified": 4
        };
        return pricingOrder[a.pricing_type] - pricingOrder[b.pricing_type];
      }
      // Default: featured first, then verified, then alphabetical
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDiff !== 0) return featDiff;
      return a.name.localeCompare(b.name);
    });

    return sorted;
  }, [query, selectedCategory, selectedPricing, selectedPlatform, sortBy, tools]);

  const visibleTools = filteredAndSortedTools.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSortedTools.length;

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== "all" ||
    selectedPricing !== "all" ||
    selectedPlatform !== "all" ||
    sortBy !== "featured";

  const resetAllFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedPricing("all");
    setSelectedPlatform("all");
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-6">
      {/* Search, Filters & Sort Panel */}
      <div className="ac-card p-4 sm:p-6">
        <SearchBar
          id="directory-search"
          value={query}
          onChange={(next) => {
            setQuery(next);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search AI tools by name or description..."
          label="Search AI tools directory"
        />

        {/* Category Filter Pills */}
        <div className="mt-4">
          <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Categories
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setVisibleCount(PAGE_SIZE);
              }}
              aria-pressed={selectedCategory === "all"}
              className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              }`}
            >
              All ({tools.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(active ? "all" : cat.slug);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  aria-pressed={active}
                  className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  {cat.name.replace(/^AI\s+/, "")}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing, Platform & Sort Controls */}
        <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3 dark:border-slate-800">
          <div>
            <label
              htmlFor="dir-pricing-filter"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Pricing Model
            </label>
            <select
              id="dir-pricing-filter"
              value={selectedPricing}
              onChange={(e) => {
                setSelectedPricing(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="all">All Pricing Models</option>
              {PRICING_FILTER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="dir-platform-filter"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Supported Platform
            </label>
            <select
              id="dir-platform-filter"
              value={selectedPlatform}
              onChange={(e) => {
                setSelectedPlatform(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="all">All Platforms</option>
              {allPlatforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="dir-sort-by"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Sort Order
            </label>
            <select
              id="dir-sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              <option value="featured">Featured First</option>
              <option value="verified-desc">Verification Priority</option>
              <option value="name-asc">Alphabetical (A–Z)</option>
              <option value="pricing">Pricing Tier (Free First)</option>
            </select>
          </div>
        </div>

        {/* Status Bar & Active Reset */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
          <p aria-live="polite">
            Showing{" "}
            <strong className="font-semibold text-slate-950 dark:text-white">
              {visibleTools.length}
            </strong>{" "}
            of{" "}
            <strong className="font-semibold text-slate-950 dark:text-white">
              {filteredAndSortedTools.length}
            </strong>{" "}
            matching tools
            {selectedPricing !== "all" ? ` · Pricing: ${PRICING_LABELS[selectedPricing as PricingType]}` : ""}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-8 items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Live Comparison Selection Bar */}
      {compareSlugs.length > 0 && (
        <div
          aria-live="polite"
          className="flex flex-col justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/80 p-4 sm:flex-row sm:items-center dark:border-blue-900/70 dark:bg-blue-950/40"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-blue-900 dark:text-blue-200">
              <Scale className="h-4 w-4" aria-hidden="true" />
              Compare ({compareSlugs.length}/{MAX_COMPARE_TOOLS}):
            </span>
            {compareSlugs.map((slug) => {
              const t = tools.find((item) => item.slug === slug);
              if (!t) return null;
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => handleToggleCompare(slug)}
                  aria-label={`Remove ${t.name} from comparison`}
                  className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 hover:border-red-300 hover:text-red-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span>{t.name}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateCompareSlugs([])}
              className="text-xs font-medium text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              Clear
            </button>
            <Link
              href={`/compare/?tools=${encodeURIComponent(compareSlugs.join(","))}`}
              className="ac-btn-primary min-h-9 px-4 py-1.5 text-xs"
            >
              Compare Side-by-Side
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      {/* Results Grid or Empty State */}
      {visibleTools.length === 0 ? (
        <EmptyState
          title="No AI tools matched those filters"
          description="Try clearing your search term, category, pricing model, or platform filter to browse all cataloged tools."
          actionLabel="Reset all filters"
          onReset={resetAllFilters}
        />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                isCompared={compareSlugs.includes(tool.slug)}
                compareDisabled={compareSlugs.length >= MAX_COMPARE_TOOLS}
                onToggleCompare={handleToggleCompare}
              />
            ))}
          </div>

          {/* Accessible Load-More Pagination */}
          {hasMore && (
            <div className="flex flex-col items-center gap-2 pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="ac-btn-secondary px-6"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                <span>
                  Load more tools ({filteredAndSortedTools.length - visibleTools.length} remaining)
                </span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
