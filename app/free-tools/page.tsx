import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FreeToolsLab } from "@/components/free-tools-lab";
import { LoadingState } from "@/components/loading-state";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Free Online AI & Creator Tools Lab",
  description:
    "Six privacy-first browser utilities requiring zero login or API fees: Prompt Builder, Prompt Formatter, Video Aspect Ratio Calculator, YouTube Thumbnail Preview, UTM Builder, and Social Image Sizes.",
  pathname: "/free-tools/"
});

export default function FreeToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Free Tools Lab", href: "/free-tools/" }
        ]}
      />

      <header className="mb-8 max-w-3xl border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
          Browser Utilities &middot; Zero Login
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Free Tools Lab
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Practical browser-side calculators, link builders, and formatting tools for creators,
          marketers, and freelancers. Everything runs locally on your device without server uploads
          or hidden paywalls.
        </p>
      </header>

      <Suspense fallback={<LoadingState cards={4} label="Loading Free Tools Lab..." />}>
        <FreeToolsLab />
      </Suspense>
    </div>
  );
}
