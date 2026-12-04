import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  ExternalLink,
  ImageOff,
  Scale,
  ThumbsDown,
  ThumbsUp
} from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { ArticleCard } from "@/components/article-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ComparisonCard } from "@/components/comparison-card";
import { ToolCard } from "@/components/tool-card";
import { VerificationBadge } from "@/components/verification-badge";
import {
  AI_TOOLS,
  getAlternativeTools,
  getRelatedComparisons,
  getRelatedTutorials,
  getToolBySlug
} from "@/lib/catalog";
import { PRICING_LABELS } from "@/lib/format";
import { buildToolJsonLd, createPageMetadata } from "@/lib/seo";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return AI_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return createPageMetadata({
      title: "Tool Not Found",
      description: "The requested AI tool profile could not be located.",
      pathname: `/tools/${slug}/`
    });
  }

  const isReadyForIndex =
    tool.verification_status === "verified" ||
    tool.verification_status === "partially-verified";

  return createPageMetadata({
    title: `${tool.name} — Features, Pricing Model & Caveats`,
    description: `${tool.description} Verification status: ${tool.verification_status} (${tool.last_verified}).`,
    pathname: `/tools/${tool.slug}/`,
    noIndex: !isReadyForIndex
  });
}

export default async function ToolDetailPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const alternatives = getAlternativeTools(tool);
  const relatedComparisons = getRelatedComparisons(tool);
  const relatedTutorials = getRelatedTutorials(tool);
  const jsonLd = buildToolJsonLd(tool);

  const officialHostname = (() => {
    try {
      return new URL(tool.official_url).hostname.replace(/^www\./, "");
    } catch {
      return tool.official_url;
    }
  })();

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "AI Tools", href: "/tools/" },
          { label: tool.name, href: `/tools/${tool.slug}/` }
        ]}
      />

      {/* Profile Header */}
      <header className="ac-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/tools/?category=${encodeURIComponent(tool.category)}`}
                className="rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-800 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
              >
                {tool.category_name}
              </Link>
              <VerificationBadge status={tool.verification_status} />
              <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Last verified: {tool.last_verified}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {tool.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              Developer / Vendor: {tool.vendor}
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {tool.overview}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
            <a
              href={tool.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="ac-btn-primary"
            >
              <span>Visit Official Website ({officialHostname})</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href={`/compare/?tools=${encodeURIComponent(tool.slug)}`}
              className="ac-btn-secondary"
            >
              <Scale className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span>Compare {tool.name}</span>
            </Link>
          </div>
        </div>

        <p className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
          <strong className="text-slate-900 dark:text-slate-200">Editorial transparency:</strong>{" "}
          {tool.verification_note} Read our{" "}
          <Link
            href="/editorial-policy/"
            className="font-semibold text-blue-700 underline underline-offset-2 dark:text-blue-400"
          >
            Verification Policy
          </Link>
          .
        </p>
      </header>

      {/* Key Specs Grid: Pricing, Free Plan Limits, Platforms */}
      <section className="mt-8 grid gap-4 md:grid-cols-3" aria-label="Specifications summary">
        <div className="ac-card p-5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Pricing Structure
          </h2>
          <p className="mt-2 text-lg font-bold text-slate-950 dark:text-white">
            {PRICING_LABELS[tool.pricing_type]}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {tool.pricing_verified && tool.pricing_info
              ? tool.pricing_info
              : "Pricing structure is not independently verified. Confirm current plans directly on the official vendor page."}
          </p>
        </div>

        <div className="ac-card p-5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Free Plan Limitations
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {tool.free_plan_limits
              ? tool.free_plan_limits
              : tool.pricing_type === "paid"
                ? "Vendor currently requires a paid subscription with no ongoing free plan."
                : "Free plan limits have not been independently verified — check official vendor documentation."}
          </p>
        </div>

        <div className="ac-card p-5">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Supported Platforms
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {tool.supported_platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {platform}
              </span>
            ))}
          </div>
          <p className="mt-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Primary audiences: {tool.audiences.join(", ")}
          </p>
        </div>
      </section>

      {/* Key Features & Limitations */}
      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="ac-card p-6">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">
            Documented Key Features
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {tool.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ac-card p-6">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">
            Known Limitations &amp; Caveats
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {tool.limitations.map((limitation) => (
              <li key={limitation} className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-1 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Advantages & Disadvantages */}
      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="ac-card p-6">
          <div className="flex items-center gap-2">
            <ThumbsUp
              className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Practical Advantages
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {tool.advantages.map((adv) => (
              <li key={adv}>{adv}</li>
            ))}
          </ul>
        </div>

        <div className="ac-card p-6">
          <div className="flex items-center gap-2">
            <ThumbsDown
              className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Tradeoffs &amp; Disadvantages
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
            {tool.disadvantages.map((disadv) => (
              <li key={disadv}>{disadv}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Authorized Screenshots Section */}
      <section className="mt-8">
        <div className="ac-card p-6">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">
            Product Screenshots
          </h2>
          {tool.screenshots.some((s) => s.authorized) ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {tool.screenshots
                .filter((s) => s.authorized)
                .map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={shot.src} alt={shot.alt} className="h-auto w-full" />
                    {shot.caption && (
                      <figcaption className="px-3 py-2 text-xs text-slate-600 dark:text-slate-400">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
            </div>
          ) : (
            <div className="mt-3 flex items-start gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
              <ImageOff className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Authorized vendor screenshots pending
                </p>
                <p className="mt-1">
                  To respect trademark and copyright rules, AI Compass only displays screenshots from
                  authorized press kits or recorded original reviews. Visit{" "}
                  <a
                    href={tool.official_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-blue-700 underline underline-offset-2 dark:text-blue-400"
                  >
                    {officialHostname}
                  </a>{" "}
                  for current interface previews.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <AdSlot slotId={`tool-detail-${tool.slug}`} />

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Alternatives to {tool.name}
            </h2>
            <Link
              href={`/compare/?tools=${encodeURIComponent(
                [tool.slug, ...alternatives.slice(0, 2).map((a) => a.slug)].join(",")
              )}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400"
            >
              <span>Compare all in matrix</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {alternatives.map((alt) => (
              <ToolCard key={alt.id} tool={alt} compact />
            ))}
          </div>
        </section>
      )}

      {/* Related Comparisons */}
      {relatedComparisons.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Related Comparisons
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedComparisons.map((cmp) => (
              <ComparisonCard key={cmp.id} comparison={cmp} />
            ))}
          </div>
        </section>
      )}

      {/* Related Tutorials */}
      {relatedTutorials.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            Related Tutorials &amp; Guides
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {relatedTutorials.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
