"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  id?: string;
  value: string;
  onChange: (nextValue: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  label?: string;
  buttonLabel?: string;
}

export function SearchBar({
  id = "ai-compass-search",
  value,
  onChange,
  onSubmit,
  placeholder = "Search AI tools, workflows, or categories (e.g. Claude, YouTube, coding)...",
  label = "Search AI Compass",
  buttonLabel = "Search"
}: SearchBarProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      role="search"
      aria-label={label}
      className="flex flex-col gap-2 sm:flex-row"
    >
      <div className="relative flex-1">
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-12 w-full rounded-xl border border-slate-300 bg-white pr-10 pl-10 text-sm text-slate-950 shadow-xs transition-colors placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500"
        />
        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search query"
            className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {onSubmit && (
        <button type="submit" className="ac-btn-primary h-12 shrink-0 px-6">
          {buttonLabel}
        </button>
      )}
    </form>
  );
}
