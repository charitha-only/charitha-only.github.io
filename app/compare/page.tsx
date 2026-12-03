import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CompareWorkbench } from "@/components/compare-workbench";
import { ComparisonCard } from "@/components/comparison-card";
import { LoadingState } from "@/components/loading-state";
import { SectionHeading } from "@/components/section-heading";
import { AI_TOOLS, POPULAR_COMPARISONS } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Compare AI Tools Side-by-Side",
  description:
    "Compare up to three AI tools across category fit, pricing model, supported platforms, documented capabilities, and real limitations.",
  pathname: "/compare/"
});

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Compare AI Tools", href: "/compare/" }
        ]}
      />

      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Interactive Evaluation Matrix
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            Compare AI Tools Side-by-Side
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Select up to three tools to contrast verified capabilities, platforms, pricing
            structures, and documented caveats. Selections persist locally in your browser.
          </p>
        </div>

        <Link href="/tools/" className="ac-btn-secondary shrink-0 text-xs sm:text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Directory
        </Link>
      </header>

      <Suspense fallback={<LoadingState cards={2} label="Loading comparison workbench..." />}>
        <CompareWorkbench tools={AI_TOOLS} />
      </Suspense>

      <section className="mt-14 border-t border-slate-200 pt-10 dark:border-slate-800">
        <SectionHeading
          eyebrow="Comparison Index"
          title="Editorial Head-to-Head Briefs"
          description="Structured tradeoff summaries across popular workflow pairs with zero fabricated numerical scores."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {POPULAR_COMPARISONS.map((cmp) => (
            <ComparisonCard key={cmp.id} comparison={cmp} />
          ))}
        </div>
      </section>
    </div>
  );
}
