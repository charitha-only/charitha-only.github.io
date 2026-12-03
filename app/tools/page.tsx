import { Suspense } from "react";
import Link from "next/link";
import { Scale } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LoadingState } from "@/components/loading-state";
import { ToolsDirectory } from "@/components/tools-directory";
import { AI_TOOLS, CATEGORIES } from "@/lib/catalog";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Tools Directory",
  description:
    "Search, filter, and sort verified AI tools across Video, Image, Audio, Writing, Marketing, Coding, Productivity, and Automation.",
  pathname: "/tools/"
});

export default function ToolsDirectoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "AI Tools Directory", href: "/tools/" }
        ]}
      />

      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Directory &amp; Discovery
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            AI Tools Directory
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Filter AI software by category, pricing model, and platform. Every entry displays an
            explicit verification status and last-checked date with zero fabricated ratings.
          </p>
        </div>

        <Link href="/compare/" className="ac-btn-secondary shrink-0 text-xs sm:text-sm">
          <Scale className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
          Open Comparison Tool
        </Link>
      </header>

      <Suspense fallback={<LoadingState cards={6} label="Loading AI tools directory..." />}>
        <ToolsDirectory tools={AI_TOOLS} categories={CATEGORIES} />
      </Suspense>
    </div>
  );
}
