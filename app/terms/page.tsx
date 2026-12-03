import { EditorialPageShell } from "@/components/editorial-page-shell";
import { createPageMetadata } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms governing acceptable use of AI Compass guides, interactive browser utilities, third-party trademarks, and external links.",
  pathname: "/terms/"
});

export default function TermsPage() {
  return (
    <EditorialPageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Terms & Conditions", href: "/terms/" }
      ]}
      eyebrow="Legal & Governance"
      title="Terms and Conditions"
      lead={`By accessing ${SITE_NAME}, you agree to these standard editorial and acceptable-use terms.`}
      lastUpdated="December 3, 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          1. Educational &amp; Informational Purpose
        </h2>
        <p>
          Content published on AI Compass is provided for general informational and educational
          purposes. Before adopting any software for commercial, medical, legal, or regulated
          production workloads, consult the vendor&apos;s official terms, security documentation, and
          qualified advisors.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          2. Intellectual Property &amp; Third-Party Trademarks
        </h2>
        <p>
          Original editorial copy, taxonomy structures, tutorials, and software components authored
          by AI Compass belong to AI Compass unless otherwise licensed. Product names, company
          names, and external trademarks referenced in our directory remain the property of their
          respective owners and are used strictly for descriptive identification.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          3. External Websites
        </h2>
        <p>
          Directory entries link to official third-party vendor websites. AI Compass does not
          control external websites and is not responsible for their uptime, privacy policies,
          pricing modifications, or terms of service.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          4. Acceptable Use &amp; Limitation of Liability
        </h2>
        <p>
          You agree not to scrape, overload, or misuse this site in ways that disrupt normal service.
          AI Compass is provided &ldquo;as is&rdquo; without warranties of merchantability, fitness
          for a particular purpose, or uninterrupted availability.
        </p>
      </section>
    </EditorialPageShell>
  );
}
