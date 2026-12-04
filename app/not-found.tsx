import Link from "next/link";
import { Compass } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Page Not Found",
  description: "The requested AI Compass page could not be located.",
  pathname: "/404/",
  noIndex: true,
  noFollow: true
});

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
        <Compass className="h-6 w-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      </span>
      <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
        Page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        The requested URL could not be found or has moved. Browse verified tools, editorial guides,
        or free utilities using the shortcuts below.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="ac-btn-primary text-xs sm:text-sm">
          Homepage
        </Link>
        <Link href="/tools/" className="ac-btn-secondary text-xs sm:text-sm">
          AI Tools Directory
        </Link>
        <Link href="/guides/" className="ac-btn-secondary text-xs sm:text-sm">
          Guides
        </Link>
        <Link href="/free-tools/" className="ac-btn-secondary text-xs sm:text-sm">
          Free Tools Lab
        </Link>
      </div>
    </div>
  );
}
