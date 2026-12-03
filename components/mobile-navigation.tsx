"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { PRIMARY_NAV } from "@/lib/site";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <nav
      id="mobile-navigation-drawer"
      aria-label="Mobile navigation"
      className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950"
    >
      <ul className="flex flex-col gap-1">
        {PRIMARY_NAV.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onClose}
              className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-white"
            >
              {item.label}
            </Link>
          </li>
        ))}
        <li className="mt-2 border-t border-slate-100 pt-2 dark:border-slate-800">
          <Link
            href="/#hero-search"
            onClick={onClose}
            className="flex min-h-11 items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-900 dark:bg-slate-900 dark:text-white"
          >
            <Search className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>Search Catalog</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
