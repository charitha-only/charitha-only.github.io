import Link from "next/link";
import { EditorialPageShell } from "@/components/editorial-page-shell";
import { createPageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About AI Compass",
  description:
    "Learn about AI Compass, our editorial mission, independence standards, and commitment to clear, hype-free AI education.",
  pathname: "/about/"
});

export default function AboutPage() {
  return (
    <EditorialPageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about/" }
      ]}
      eyebrow="About The Publication"
      title={`About ${SITE_NAME}`}
      lead="AI Compass is an independent global technology publication built to help creators, freelancers, developers, students, and small businesses discover and evaluate AI software honestly."
      lastUpdated="December 3, 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Why We Built AI Compass
        </h2>
        <p>
          Most AI directories today suffer from the same problems: recycled marketing blurbs,
          invented five-star scores, outdated pricing claims, and pay-to-rank listings disguised as
          editorial recommendations. Beginners and busy teams deserve clearer guidance before
          adopting a new tool into their workflow.
        </p>
        <p>
          AI Compass focuses on verifiable facts, explicit scope labels, plain-English explanations,
          and practical browser-side utilities that work without gated logins.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Who We Write For
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Content Creators &amp; YouTubers:</strong> Script workflows, voice localization,
            research synthesis, and visual ideation tools with clear licensing caveats.
          </li>
          <li>
            <strong>Freelancers &amp; Digital Marketers:</strong> Productivity tradeoffs and realistic
            expectations so client deliverables remain accurate and original.
          </li>
          <li>
            <strong>Developers &amp; Technical Teams:</strong> Repository-aware editors, documentation
            workflows, and transparent capability boundaries.
          </li>
          <li>
            <strong>Students, Small Businesses &amp; AI Beginners:</strong> Accessible onboarding
            without opaque jargon or upsell traps.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Sustainability &amp; Independence
        </h2>
        <p>
          Our long-term sustainability plan relies on reader-first organic search traffic supported
          by future Google AdSense display advertising once editorial coverage matures. Vendors
          cannot pay to alter a verification label, suppress documented limitations, or buy favorable
          editorial placement.
        </p>
        <p>
          Read our{" "}
          <Link
            href="/editorial-policy/"
            className="font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-400"
          >
            Editorial &amp; Verification Policy
          </Link>{" "}
          or reach our editorial desk at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono font-medium underline underline-offset-4"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </EditorialPageShell>
  );
}
