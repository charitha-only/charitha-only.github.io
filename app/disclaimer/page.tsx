import { EditorialPageShell } from "@/components/editorial-page-shell";
import { createPageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Disclaimer",
  description:
    "Important disclosures regarding AI model limitations, pricing changes, non-endorsement, and independent editorial coverage on AI Compass.",
  pathname: "/disclaimer/"
});

export default function DisclaimerPage() {
  return (
    <EditorialPageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Disclaimer", href: "/disclaimer/" }
      ]}
      eyebrow="Transparency"
      title="Editorial Disclaimer"
      lead={`Please review these practical limitations before relying on third-party AI systems featured on ${SITE_NAME}.`}
      lastUpdated="December 3, 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          AI Output Accuracy &amp; Human Verification
        </h2>
        <p>
          Generative AI tools produce probabilistic outputs that can contain factual errors,
          outdated APIs, fabricated citations, or licensing risks. Readers remain responsible for
          reviewing, fact-checking, and testing outputs before publishing or shipping code.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          Pricing &amp; Feature Volatility
        </h2>
        <p>
          AI software plans, rate limits, and feature availability change frequently. While each
          entry displays a &ldquo;Last Checked&rdquo; date, always confirm current pricing, data
          retention rules, and commercial rights on the official vendor website prior to purchase.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          No Endorsement or Professional Advice
        </h2>
        <p>
          Listing a product on AI Compass does not represent official sponsorship, certification,
          legal advice, financial advice, or security auditing by AI Compass.
        </p>
      </section>
    </EditorialPageShell>
  );
}
