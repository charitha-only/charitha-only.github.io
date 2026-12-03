import { EditorialPageShell } from "@/components/editorial-page-shell";
import { VerificationBadge } from "@/components/verification-badge";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Editorial & Verification Policy",
  description:
    "How AI Compass verifies AI product documentation, distinguishes tested tools from cataloged listings, and prevents fabricated ratings.",
  pathname: "/editorial-policy/"
});

export default function EditorialPolicyPage() {
  return (
    <EditorialPageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Editorial Policy", href: "/editorial-policy/" }
      ]}
      eyebrow="Methodology & Standards"
      title="Editorial & Verification Policy"
      lead="Our verification labels strictly separate products checked only against official vendor documentation from software that has undergone recorded hands-on evaluation."
      lastUpdated="December 3, 2026"
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Three-Tier Verification Framework
        </h2>
        <p>
          Every tool listed on AI Compass displays one of three standardized verification badges.
          We never claim hands-on testing unless test notes and execution dates are explicitly
          recorded.
        </p>

        <div className="grid gap-4 pt-2 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="cataloged" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              High-level catalog listing created from public vendor positioning. Detailed
              capabilities and caveats have not yet been audited against full documentation.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="official-docs-verified" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Official domain, platform support, pricing tier model, and core capabilities verified
              against vendor documentation on the stated review date.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="hands-on-tested" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Directly exercised on real tasks by an editor with documented inputs, observed
              failures, and reproducible criteria.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Strict Anti-Fabrication Rules
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>We do not generate synthetic user reviews, testimonials, or traffic counts.</li>
          <li>
            We do not attach arbitrary numerical scores (such as 4.9/5 or 97/100) without documented
            methodology and hands-on testing.
          </li>
          <li>
            Because vendor subscription fees change frequently, pricing badges indicate the tier
            structure (Free, Freemium, Paid, Open Source) and direct readers to the vendor&apos;s
            official pricing page for exact current rates.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Corrections &amp; Commercial Separation
        </h2>
        <p>
          Advertising revenue (such as future Google AdSense units) is strictly separated from
          editorial content. Sponsored content, if ever introduced, would carry an unmistakable
          &ldquo;Sponsored&rdquo; label. Readers can report factual discrepancies through our
          Contact page at any time.
        </p>
      </section>
    </EditorialPageShell>
  );
}
