import { EditorialPageShell } from "@/components/editorial-page-shell";
import { createPageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "How AI Compass handles browser storage, server logs, static hosting privacy, and future Google AdSense cookie disclosures.",
  pathname: "/privacy-policy/"
});

export default function PrivacyPolicyPage() {
  return (
    <EditorialPageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Privacy Policy", href: "/privacy-policy/" }
      ]}
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      lead={`${SITE_NAME} operates on a static-first architecture designed to minimize personal data collection. This policy describes what technical data is processed when you read our site.`}
      lastUpdated="December 3, 2026"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          1. Information We Collect Directly
        </h2>
        <p>
          In our initial static release, AI Compass does not require user accounts, logins, or
          server-side profile databases. Client-side search queries run locally inside your browser
          and are not transmitted to an AI Compass database.
        </p>
        <p>
          If you choose to email us via our Contact page, we receive your email address and message
          solely to respond to your inquiry or correction request.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          2. Local Browser Storage
        </h2>
        <p>
          We use browser <code className="font-mono text-xs">localStorage</code> strictly for
          functional display preferences—specifically remembering whether you selected Light or Dark
          theme (<code className="font-mono text-xs">ai-compass-theme</code>). This preference never
          tracks you across third-party websites.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          3. Infrastructure &amp; Hosting Logs
        </h2>
        <p>
          Static assets are delivered through global edge CDN infrastructure (Cloudflare Pages),
          which may temporarily process standard network metadata such as IP address, browser user
          agent, and requested URL for DDoS protection, security, and reliability.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          4. Future Advertising &amp; Google AdSense Disclosure
        </h2>
        <p>
          Google AdSense advertising scripts are currently <strong>inactive</strong> during initial
          site rollout. Once enabled following formal AdSense approval, third-party vendors
          including Google may use cookies to serve ads based on a user&apos;s prior visits to this
          or other websites. When active, users may opt out of personalized advertising by visiting
          Google Ads Settings.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-950 dark:text-white">
          5. Privacy Contact
        </h2>
        <p>
          Questions or data requests can be addressed to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </EditorialPageShell>
  );
}
