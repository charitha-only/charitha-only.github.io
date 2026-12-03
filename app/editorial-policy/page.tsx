import { EditorialPageShell } from "@/components/editorial-page-shell";
import { VerificationBadge } from "@/components/verification-badge";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Editorial & Verification Policy",
  description:
    "How AI Compass classifies tools as Verified, Partially Verified, Unverified, or Draft, and prevents fabricated claims or ratings.",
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
      lead="Our verification labels explicitly separate documentation-confirmed specifications from partial listings or unverified entries, while forbidding fake hands-on testing claims."
      lastUpdated="December 3, 2026"
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Standardized Verification Statuses
        </h2>
        <p>
          Every tool listed on AI Compass displays one of four standardized verification statuses.
          Whenever pricing details, free-tier caps, or features remain uncertain or gated behind
          custom sales quotes, we display that uncertainty openly instead of guessing.
        </p>

        <div className="grid gap-4 pt-2 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="verified" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Official website URL, category scope, supported platforms, pricing structure, and core
              capabilities cross-checked against public vendor documentation on the stated verification
              date. Does not imply an independent benchmark unless testing notes explicitly state so.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="partially-verified" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Official domain and core product overview confirmed, while specific tier limits,
              regional rollouts, or enterprise fee structures remain subject to account verification.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="unverified" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Cataloged from initial public product overview; full vendor documentation, pricing
              structure, and free plan caps have not yet been audited by an editor.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <VerificationBadge status="draft" />
            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Internal working entry undergoing editorial validation prior to public directory
              publication.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Strict Anti-Fabrication Rules
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>We never invent product features, pricing figures, or free-plan quotas.</li>
          <li>We never publish synthetic user reviews, star ratings, or estimated user counts.</li>
          <li>
            We never state or imply hands-on benchmark testing unless real documented evaluation
            took place.
          </li>
          <li>
            When pricing cannot be confirmed cleanly without contacting sales or regional billing,
            listings are tagged <strong>Not Verified</strong> and link directly to the vendor.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Corrections &amp; Commercial Separation
        </h2>
        <p>
          Advertising revenue (such as future Google AdSense units) is strictly separated from
          editorial content. Readers and vendors can submit official documentation links to request
          a verification update or factual correction through our Contact page at any time.
        </p>
      </section>
    </EditorialPageShell>
  );
}
