import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EditorialIndex, type EditorialIndexItem } from "@/components/editorial-index";
import { getAllEditorialEntries } from "@/lib/mdx";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Guides & Tutorials Hub",
  description:
    "Step-by-step AI workflows and tutorials covering prompt structuring, YouTube research, digital marketing guardrails, and developer setups.",
  pathname: "/guides/"
});

export default function GuidesIndexPage() {
  const entries = getAllEditorialEntries("guide");
  const indexItems: EditorialIndexItem[] = entries.map((entry) => ({
    slug: entry.slug,
    href: `/guides/${entry.slug}/`,
    readingTimeMinutes: entry.readingTimeMinutes,
    frontmatter: entry.frontmatter
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides/" }
        ]}
      />

      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Learning Hub &middot; MDX Editorial
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            AI Guides &amp; Tutorials
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Original workflow guides organized by real search intent. Draft entries clearly flag
            pending human fact-checking before final publication.
          </p>
        </div>

        <Link href="/reviews/" className="ac-btn-secondary shrink-0 text-xs sm:text-sm">
          Browse Tool Reviews
        </Link>
      </header>

      <EditorialIndex
        items={indexItems}
        emptyTitle="No guides matched your filter"
        emptyDescription="Clear your search term or category selection to view all editorial guides."
      />
    </div>
  );
}
