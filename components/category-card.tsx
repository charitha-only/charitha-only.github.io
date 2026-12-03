import {
  Code2,
  Image as ImageIcon,
  Megaphone,
  Mic,
  PenTool,
  Video,
  Workflow,
  Zap
} from "lucide-react";
import type { CategoryIconName, CategoryRecord } from "@/lib/types";

interface CategoryCardProps {
  category: CategoryRecord;
  toolCount: number;
  isSelected?: boolean;
  onSelect?: (slug: string) => void;
}

const ICONS: Record<CategoryIconName, typeof Video> = {
  video: Video,
  image: ImageIcon,
  "pen-tool": PenTool,
  mic: Mic,
  megaphone: Megaphone,
  "code-2": Code2,
  zap: Zap,
  workflow: Workflow
};

export function CategoryCard({
  category,
  toolCount,
  isSelected = false,
  onSelect
}: CategoryCardProps) {
  const Icon = ICONS[category.icon];

  return (
    <button
      type="button"
      onClick={() => onSelect?.(category.slug)}
      aria-pressed={isSelected}
      className={`ac-card ac-card-interactive flex h-full w-full flex-col justify-between p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
        isSelected
          ? "border-blue-600 ring-2 ring-blue-600/20 dark:border-blue-500"
          : ""
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
              isSelected
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {toolCount} {toolCount === 1 ? "tool" : "tools"}
          </span>
        </div>

        <h3 className="mt-4 text-base font-bold text-slate-950 dark:text-white">
          {category.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {category.description}
        </p>
      </div>

      <span className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
        {isSelected ? "Active filter" : "Filter tools ->"}
      </span>
    </button>
  );
}
