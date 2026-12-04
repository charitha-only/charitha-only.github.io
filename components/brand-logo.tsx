import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

interface BrandLogoProps {
  showSubtext?: boolean;
  href?: string;
}

export function BrandLogo({ showSubtext = true, href = "/" }: BrandLogoProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
    >
      {/* Geometric Compass Brand Icon */}
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white shadow-xs transition-transform duration-150 group-hover:scale-[1.03] dark:bg-blue-600">
        <svg
          width="20"
          height="20"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="11" stroke="#94A3B8" strokeWidth="1.75" />
          <path
            d="M21.2 10.8L18.2 18.2L10.8 21.2L13.8 13.8L21.2 10.8Z"
            fill="#3B82F6"
            stroke="#F8FAFC"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="1.5" fill="#F8FAFC" />
        </svg>
      </span>

      {/* Text-Based Logo Lockup */}
      <span className="flex flex-col leading-none">
        <span className="text-base font-extrabold tracking-tight text-slate-950 dark:text-white">
          {SITE_NAME}
        </span>
        {showSubtext && (
          <span className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-widest text-slate-600 dark:text-slate-400">
            AI Discovery
          </span>
        )}
      </span>
    </Link>
  );
}
