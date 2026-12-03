import { CheckCircle2, Clock, FileWarning, HelpCircle } from "lucide-react";
import type { VerificationStatus } from "@/lib/types";

interface VerificationBadgeProps {
  status: VerificationStatus;
}

const STATUS_META: Record<
  VerificationStatus,
  { label: string; classes: string; icon: typeof CheckCircle2 }
> = {
  verified: {
    label: "Verified",
    classes:
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300",
    icon: CheckCircle2
  },
  "partially-verified": {
    label: "Partially Verified",
    classes:
      "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300",
    icon: Clock
  },
  unverified: {
    label: "Unverified",
    classes:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300",
    icon: HelpCircle
  },
  draft: {
    label: "Draft",
    classes:
      "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300",
    icon: FileWarning
  }
};

export function VerificationBadge({ status }: VerificationBadgeProps) {
  const meta = STATUS_META[status];
  const Icon = meta.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${meta.classes}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}
