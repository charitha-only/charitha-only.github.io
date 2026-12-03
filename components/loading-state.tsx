interface LoadingStateProps {
  cards?: number;
  label?: string;
}

export function LoadingState({
  cards = 4,
  label = "Loading results..."
}: LoadingStateProps) {
  return (
    <div role="status" aria-label={label} className="space-y-4">
      <span className="sr-only">{label}</span>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: cards }).map((_, index) => (
          <div
            key={index}
            className="ac-card p-5"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="h-3 w-28 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-5 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="mt-3 h-5 w-44 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-3 space-y-2">
              <div className="h-3.5 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
              <div className="h-3.5 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
            </div>
            <div className="mt-5 flex gap-2">
              <div className="h-6 w-16 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
              <div className="h-6 w-16 animate-pulse rounded bg-slate-100 dark:bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
