"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck } from "lucide-react";
import type { AIToolRecord, CategoryRecord } from "@/lib/types";
import { CategoryCard } from "@/components/category-card";
import { EmptyState } from "@/components/empty-state";
import { SearchBar } from "@/components/search-bar";
import { SectionHeading } from "@/components/section-heading";
import { ToolCard } from "@/components/tool-card";
import { SITE_TAGLINE } from "@/lib/site";

interface HomepageExplorerProps {
  categories: CategoryRecord[];
  tools: AIToolRecord[];
}

export function HomepageExplorer({ categories, tools }: HomepageExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const toolCountsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tool of tools) {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    }
    return counts;
  }, [tools]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCat =
        selectedCategory === "all" || tool.category === selectedCategory;
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.vendor.toLowerCase().includes(q) ||
        tool.category_name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.audiences.some((aud) => aud.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory, tools]);

  const isFiltering = query.trim().length > 0 || selectedCategory !== "all";

  const featuredTools = useMemo(() => {
    if (isFiltering) return filteredTools;
    return tools.filter((t) => t.featured);
  }, [filteredTools, isFiltering, tools]);

  const recentlyVerifiedTools = useMemo(
    () => tools.filter((t) => t.recently_verified).slice(0, 4),
    [tools]
  );

  const handleSelectCategory = (slug: string) => {
    setSelectedCategory((prev) => (prev === slug ? "all" : slug));
    const el = document.getElementById("featured");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleHeroSearchSubmit = () => {
    const el = document.getElementById("featured");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
  };

  const activeCategoryName =
    categories.find((c) => c.slug === selectedCategory)?.name ?? "";

  return (
    <>
      {/* 2. Hero Section */}
      <section
        id="hero-search"
        className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <Compass className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>{SITE_TAGLINE}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.1] dark:text-white">
              Discover the right AI tools without hype or guesswork.
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              An independent global publication helping creators, YouTubers, freelancers,
              developers, students, and small businesses compare tools, learn workflows, and inspect
              real product limitations.
            </p>

            {/* Main Search Field & Browse Categories Action */}
            <div className="mt-8 space-y-3">
              <SearchBar
                id="hero-main-search"
                value={query}
                onChange={setQuery}
                onSubmit={handleHeroSearchSubmit}
                buttonLabel="Find Tools"
              />
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#categories"
                  className="ac-btn-secondary min-h-10 px-4 py-2 text-xs sm:text-sm"
                >
                  Browse Categories
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href={query.trim() ? `/tools/?q=${encodeURIComponent(query.trim())}` : "/tools/"}
                  className="ac-btn-primary min-h-10 px-4 py-2 text-xs sm:text-sm"
                >
                  Open Full Directory
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {tools.length} tools across {categories.length} categories
                </span>
              </div>
            </div>
          </div>

          {/* Integrity Micro-Bar */}
          <div className="mt-12 grid gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3 dark:border-slate-800">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-semibold text-slate-950 dark:text-white">
                  Transparent Verification Status
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Clearly distinguishes documentation checks from hands-on testing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-semibold text-slate-950 dark:text-white">
                  Zero Fabricated Reviews
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  No invented 5-star scores, fake testimonials, or pay-to-rank listings.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Layers
                className="mt-0.5 h-5 w-5 shrink-0 text-slate-700 dark:text-slate-300"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-semibold text-slate-950 dark:text-white">
                  Honest Pricing Tier Labels
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Direct links to vendor pricing pages instead of stale guessed fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Popular Categories (All 8 Pillars) */}
      <section id="categories" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Popular Categories"
          title="Browse AI by Workflow"
          description="Select any category to filter matching tools below, or clear the active filter anytime."
          action={
            selectedCategory !== "all" ? (
              <button
                type="button"
                onClick={resetFilters}
                className="ac-btn-secondary text-xs"
              >
                Clear category ({activeCategoryName})
              </button>
            ) : null
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              toolCount={toolCountsByCategory[category.slug] || 0}
              isSelected={selectedCategory === category.slug}
              onSelect={handleSelectCategory}
            />
          ))}
        </div>
      </section>

      {/* 4. Featured AI Tools / Live Filtered Results */}
      <section
        id="featured"
        className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={isFiltering ? "Search & Filter Results" : "Featured AI Tools"}
            title={
              isFiltering
                ? `Matching Tools (${featuredTools.length})`
                : "Essential Platforms Across Core Workflows"
            }
            description={
              isFiltering
                ? "Filtered live from the verified catalog. Expand any tool card to inspect features, limitations, and verification dates."
                : "Widely adopted tools evaluated against official vendor documentation with explicit pricing structures and caveats."
            }
            action={
              <div className="flex flex-wrap items-center gap-2">
                {isFiltering && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="ac-btn-secondary text-xs"
                  >
                    Show Featured Tools
                  </button>
                )}
                <Link href="/tools/" className="ac-btn-secondary text-xs">
                  View all {tools.length} tools
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            }
          />

          {featuredTools.length === 0 ? (
            <EmptyState
              title="No matching AI tools found"
              description="No tools matched your current search term or selected category. Reset filters to view all cataloged tools."
              onReset={resetFilters}
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Recently Verified Tools */}
      <section id="recently-verified" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Verification Log"
          title="Recently Verified Tools"
          description="Entries recently audited against official documentation for current platform availability, free-tier rules, and caveats."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {recentlyVerifiedTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} compact />
          ))}
        </div>
      </section>
    </>
  );
}
