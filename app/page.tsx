import Link from "next/link";
import {
  ArrowRight,
  Compass,
  FileCheck2,
  Scale,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { ComparisonCard } from "@/components/comparison-card";
import { FreeToolsWorkbench } from "@/components/free-tools-workbench";
import { HomepageExplorer } from "@/components/homepage-explorer";
import { SectionHeading } from "@/components/section-heading";
import {
  AI_TOOLS,
  CATEGORIES,
  LATEST_TUTORIALS,
  POPULAR_COMPARISONS
} from "@/lib/catalog";
import { buildWebSiteJsonLd, createPageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const metadata = createPageMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description:
    "Discover, compare, and learn AI tools with transparent verification badges, honest product limitations, practical tutorials, and free browser-side utilities.",
  pathname: "/"
});

const WHY_PILLARS = [
  {
    icon: FileCheck2,
    title: "Documentation-First Verification",
    body: "Every listed product shows its exact verification state—never claiming hands-on benchmark runs unless an editor recorded reproducible test notes."
  },
  {
    icon: Scale,
    title: "Balanced Limitations Included",
    body: "Instead of copying vendor hype, every card states realistic caveats, free-tier quotas, and commercial licensing checks upfront."
  },
  {
    icon: ShieldCheck,
    title: "Zero Pay-to-Rank Bias",
    body: "Listings cannot be bought into featured positions. Future AdSense slots stay strictly separated from editorial content and controls."
  },
  {
    icon: Sparkles,
    title: "Practical Free Browser Utilities",
    body: "Use lightweight tools like our Prompt Builder and Token Estimator immediately in your browser—no login walls or hidden paywalls."
  }
];

export default function HomePage() {
  const jsonLd = buildWebSiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Sections 2-5: Hero Search, 8 Popular Categories, Featured & Recently Verified Tools */}
      <HomepageExplorer categories={CATEGORIES} tools={AI_TOOLS} />

      {/* Disabled cleanly until genuine AdSense approval */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotId="homepage-mid-directory" />
      </div>

      {/* 6. Popular Comparisons */}
      <section
        id="comparisons"
        className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Side-by-Side"
            title="Popular AI Comparisons"
            description="Structured tradeoff comparisons built around real user workflows rather than arbitrary 5-star scores."
            action={
              <Link href="/compare/" className="ac-btn-secondary text-xs">
                Open Comparison Tool
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <div className="grid gap-4 lg:grid-cols-3">
            {POPULAR_COMPARISONS.map((comparison) => (
              <ComparisonCard key={comparison.id} comparison={comparison} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Latest Tutorials */}
      <section id="tutorials" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning Hub"
          title="Latest Practical Guides"
          description="Clear, repeatable workflows designed for creators, YouTubers, freelancers, small businesses, and beginners."
          action={
            <div className="flex flex-wrap gap-2">
              <Link href="/guides/" className="ac-btn-secondary text-xs">
                All Guides
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link href="/reviews/" className="ac-btn-secondary text-xs">
                Reviews
              </Link>
            </div>
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          {LATEST_TUTORIALS.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* 8. Free Tools Section (Interactive Browser Workbench) */}
      <section
        id="free-tools"
        className="border-y border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/30"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Free Browser Tools"
            title="Zero-Login AI Utilities"
            description="Practical calculators and prompt tools running 100% locally in your browser with zero external tracking or account gates."
            action={
              <Link href="/free-tools/" className="ac-btn-primary text-xs">
                Open Full 6-Tool Lab
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          <FreeToolsWorkbench />
        </div>
      </section>

      {/* 9. Why AI Compass Section (10. Newsletter omitted cleanly because no backend subscription exists) */}
      <section id="why-ai-compass" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end dark:border-slate-800">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Why AI Compass</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Built as a serious technology publication, not a wrapper list.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Before recommending or contrasting any software, we check primary documentation,
                publish clear limitations, and keep our methodology open for reader scrutiny.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/editorial-policy/" className="ac-btn-primary text-xs sm:text-sm">
                Editorial Policy
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/about/" className="ac-btn-secondary text-xs sm:text-sm">
                About Us
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="space-y-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
