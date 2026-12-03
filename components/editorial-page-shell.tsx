import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { BreadcrumbItem } from "@/lib/types";

interface EditorialPageShellProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  lead: string;
  lastUpdated: string;
  children: ReactNode;
}

export function EditorialPageShell({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  lastUpdated,
  children
}: EditorialPageShellProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={breadcrumbs} />

      <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
          {eyebrow}
        </p>
        <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {lead}
        </p>
        <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
          Effective &amp; Last Reviewed: {lastUpdated}
        </p>
      </header>

      <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700 sm:text-base dark:text-slate-300">
        {children}
      </div>
    </div>
  );
}
