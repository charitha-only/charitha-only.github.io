import Link from "next/link";
import {
  CONTACT_EMAIL,
  FOOTER_DISCOVERY_LINKS,
  FOOTER_GOVERNANCE_LINKS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE
} from "@/lib/site";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <BrandLogo showSubtext={false} />
            <p className="mt-2 font-mono text-xs font-medium text-blue-700 dark:text-blue-400">
              {SITE_TAGLINE}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {SITE_DESCRIPTION}
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
              Editorial desk:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline decoration-slate-300 underline-offset-4 hover:text-slate-950 dark:decoration-slate-700 dark:hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          {/* Discovery Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-950 dark:text-slate-200">
              Discover &amp; Learn
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_DISCOVERY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance & Trust */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-950 dark:text-slate-200">
              Trust &amp; Legal
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1">
              {FOOTER_GOVERNANCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip (Zero fake social links) */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>
            &copy; {year} {SITE_NAME}. Built with transparent editorial verification standards.
          </p>
          <p>
            No paid rankings. Product trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
