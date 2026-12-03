import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EditorialIndex, type EditorialIndexItem } from "@/components/editorial-index";
import { getAllEditorialEntries } from "@/lib/mdx";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Tool Reviews Hub",
  description:
    "Transparent software reviews and documentation-audit drafts separating verified specifications from pending hands-on evaluations.",
  pathname: "/reviews/"
});

export default function ReviewsIndexPage() {
  const entries = getAllEditorialEntries("review");
  const indexItems: EditorialIndexItem[] = entries.map((entry) => ({
    slug: entry.slug,
    href: `/reviews/${entry.slug}/`,
    readingTimeMinutes: entry.readingTimeMinutes,
    frontmatter: entry.frontmatter
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Reviews", href: "/reviews/" }
        ]}
      />

      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Transparent Evaluation
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            AI Software Reviews
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            We never invent numerical ratings or pretend hands-on tests happened. Current review
            drafts clearly show pending human test checklists.
          </p>
        </div>

        <Link href="/editorial-policy/" className="ac-btn-secondary shrink-0 text-xs sm:text-sm">
          Read Review Policy
        </Link>
      </header>

      <EditorialIndex
        items={indexItems}
        emptyTitle="No reviews matched your filter"
        emptyDescription="Clear your active filter to view all editorial review records."
      />
    </div>
  );
}
