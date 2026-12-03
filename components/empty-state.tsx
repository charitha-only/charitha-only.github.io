import { AlertCircle, RotateCcw } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onReset?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel = "Reset filters",
  onReset
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900"
    >
      <AlertCircle className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
      <h3 className="mt-3 text-base font-semibold text-slate-950 dark:text-white">
        {title}
      </h3>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400">
        {description}
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="ac-btn-primary mt-5"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}
