import type { ReactNode } from "react";
import Link from "next/link";
import { AlertTriangle, Info } from "lucide-react";

function flattenNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(flattenNodeText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return flattenNodeText(props?.children);
  }
  return "";
}

function toId(node: ReactNode): string {
  return flattenNodeText(node)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

interface CalloutProps {
  type?: "info" | "warning";
  title?: string;
  children: ReactNode;
}

export function MdxCallout({
  type = "info",
  title,
  children
}: CalloutProps) {
  const isWarning = type === "warning";
  return (
    <div
      className={`my-6 rounded-xl border p-4 text-sm leading-relaxed ${
        isWarning
          ? "border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100"
          : "border-blue-200 bg-blue-50/70 text-blue-950 dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-100"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isWarning ? (
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
        ) : (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
        )}
        <div className="space-y-1">
          {title && <p className="font-bold">{title}</p>}
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}

export const mdxComponents = {
  MdxCallout,
  h2: ({ children }: { children?: ReactNode }) => (
    <h2
      id={toId(children)}
      className="mt-10 scroll-mt-24 border-t border-slate-200 pt-6 text-2xl font-bold tracking-tight text-slate-950 dark:border-slate-800 dark:text-white"
    >
      {children}
    </h2>
  ),
  h3: ({ children }: { children?: ReactNode }) => (
    <h3
      id={toId(children)}
      className="mt-6 scroll-mt-24 text-lg font-bold tracking-tight text-slate-950 dark:text-white"
    >
      {children}
    </h3>
  ),
  p: ({ children }: { children?: ReactNode }) => (
    <p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">{children}</p>
  ),
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
      {children}
    </ul>
  ),
  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="mt-4 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300">
      {children}
    </ol>
  ),
  li: ({ children }: { children?: ReactNode }) => (
    <li className="leading-7">{children}</li>
  ),
  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="my-5 border-l-4 border-blue-600 pl-4 italic text-slate-600 dark:text-slate-300">
      {children}
    </blockquote>
  ),
  pre: ({ children }: { children?: ReactNode }) => (
    <pre className="my-5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs leading-relaxed text-slate-100 dark:border-slate-800">
      {children}
    </pre>
  ),
  code: ({ children }: { children?: ReactNode }) => (
    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-slate-900 dark:bg-slate-800 dark:text-slate-100">
      {children}
    </code>
  ),
  table: ({ children }: { children?: ReactNode }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }: { children?: ReactNode }) => (
    <th className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
      {children}
    </th>
  ),
  td: ({ children }: { children?: ReactNode }) => (
    <td className="border-b border-slate-100 px-4 py-2.5 text-slate-700 dark:border-slate-800/80 dark:text-slate-300">
      {children}
    </td>
  ),
  a: ({
    href = "",
    children
  }: {
    href?: string;
    children?: ReactNode;
  }) => {
    const isInternal = href.startsWith("/");
    if (isInternal) {
      return (
        <Link
          href={href}
          className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 dark:text-blue-400 dark:decoration-blue-700 dark:hover:text-blue-300"
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 dark:text-blue-400 dark:decoration-blue-700 dark:hover:text-blue-300"
      >
        {children}
      </a>
    );
  }
};
