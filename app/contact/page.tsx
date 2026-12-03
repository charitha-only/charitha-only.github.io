import Link from "next/link";
import { ContactComposer } from "@/components/contact-composer";
import { EditorialPageShell } from "@/components/editorial-page-shell";
import { createPageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact Editorial Desk",
  description:
    "Contact AI Compass to report factual corrections, suggest official AI tools for review, or inquire about editorial and privacy notices.",
  pathname: "/contact/"
});

export default function ContactPage() {
  return (
    <EditorialPageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Contact", href: "/contact/" }
      ]}
      eyebrow="Contact"
      title="Contact the Editorial Desk"
      lead="Report inaccurate documentation, suggest an AI product for cataloging, or reach out regarding privacy and compliance notices."
      lastUpdated="December 3, 2026"
    >
      <ContactComposer />

      <section className="grid gap-6 pt-2 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-950 dark:text-white">
            Corrections &amp; Fact Checks
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            AI tools update pricing tiers and feature sets rapidly. If a listed tool page or summary
            is out of date, send the official documentation link to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-950 dark:text-white">
            Tool Submissions
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            We accept submissions strictly with an official product domain and public documentation.
            Inclusion in the catalog never guarantees endorsement. See our{" "}
            <Link
              href="/editorial-policy/"
              className="font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-400"
            >
              Editorial Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </EditorialPageShell>
  );
}
