"use client";

import { useMemo, useState } from "react";
import { Calculator, Check, Copy, FileText, Terminal } from "lucide-react";
import { FREE_UTILITIES } from "@/lib/catalog";
import type { FreeUtilityItem } from "@/lib/types";

export function FreeToolsWorkbench() {
  const [activeTool, setActiveTool] = useState<FreeUtilityItem["id"]>("prompt-builder");

  // 1. Prompt Builder state
  const [role, setRole] = useState("Senior Technical Editor");
  const [task, setTask] = useState("Summarize an official software release note into practical takeaways");
  const [constraints, setConstraints] = useState("Keep under 150 words. Cite only stated facts. No hype.");
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // 2. Token Estimator state
  const [sampleText, setSampleText] = useState(
    "Paste any brief, script, or documentation snippet here to estimate word and approximate token length locally in your browser."
  );

  // 3. ROI Calculator state
  const [monthlyFee, setMonthlyFee] = useState("20");
  const [hoursSavedPerMonth, setHoursSavedPerMonth] = useState("6");
  const [hourlyRate, setHourlyRate] = useState("25");

  const assembledPrompt = useMemo(() => {
    return [
      `Role: ${role.trim() || "Helpful Assistant"}`,
      `Task: ${task.trim() || "Complete the requested task clearly."}`,
      `Constraints: ${constraints.trim() || "Be accurate, concise, and avoid guessing."}`
    ].join("\n\n");
  }, [role, task, constraints]);

  const tokenStats = useMemo(() => {
    const trimmed = sampleText.trim();
    const chars = sampleText.length;
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    // Standard English LLM heuristic (~4 characters per token)
    const approxTokens = trimmed ? Math.max(1, Math.ceil(chars / 4)) : 0;
    return { chars, words, approxTokens };
  }, [sampleText]);

  const roiStats = useMemo(() => {
    const fee = Math.max(0, Number(monthlyFee) || 0);
    const hours = Math.max(0, Number(hoursSavedPerMonth) || 0);
    const rate = Math.max(0, Number(hourlyRate) || 0);
    const grossValue = hours * rate;
    const netMonthlyValue = grossValue - fee;
    return { fee, hours, grossValue, netMonthlyValue };
  }, [monthlyFee, hoursSavedPerMonth, hourlyRate]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCopiedPrompt(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Selector Cards */}
      <div className="space-y-3 lg:col-span-5" role="tablist" aria-label="Free browser AI tools">
        {FREE_UTILITIES.map((tool) => {
          const isActive = activeTool === tool.id;
          const Icon =
            tool.id === "prompt-builder"
              ? Terminal
              : tool.id === "token-estimator"
                ? FileText
                : Calculator;

          return (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTool(tool.id)}
              className={`ac-card flex w-full items-start gap-3.5 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isActive
                  ? "border-blue-600 bg-blue-50/40 ring-2 ring-blue-600/15 dark:border-blue-500 dark:bg-blue-950/30"
                  : "hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <span
                className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                    {tool.title}
                  </h3>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {tool.badge}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {tool.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Interactive Browser Tool Panel */}
      <div className="ac-card p-5 sm:p-6 lg:col-span-7" role="tabpanel">
        {activeTool === "prompt-builder" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Structured Prompt Builder
              </h3>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="ac-btn-secondary min-h-9 px-3 py-1.5 text-xs"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Prompt
                  </>
                )}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pb-role"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Role
                </label>
                <input
                  id="pb-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="pb-task"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Core Task
                </label>
                <input
                  id="pb-task"
                  type="text"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="pb-constraints"
                className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
              >
                Constraints &amp; Output Format
              </label>
              <input
                id="pb-constraints"
                type="text"
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                Generated Prompt Preview
              </p>
              <pre className="mt-1.5 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 p-3.5 text-xs leading-relaxed whitespace-pre-wrap text-slate-100 dark:border-slate-800">
                {assembledPrompt}
              </pre>
            </div>
          </div>
        )}

        {activeTool === "token-estimator" && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-950 dark:text-white">
              Local Token &amp; Context Estimator
            </h3>
            <div>
              <label htmlFor="te-input" className="sr-only">
                Text to analyze
              </label>
              <textarea
                id="te-input"
                rows={5}
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="font-mono text-lg font-bold text-slate-950 dark:text-white">
                  {tokenStats.words}
                </p>
                <p className="font-mono text-[11px] text-slate-500">Words</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-950">
                <p className="font-mono text-lg font-bold text-slate-950 dark:text-white">
                  {tokenStats.chars}
                </p>
                <p className="font-mono text-[11px] text-slate-500">Characters</p>
              </div>
              <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3 text-center dark:border-blue-900 dark:bg-blue-950/50">
                <p className="font-mono text-lg font-bold text-blue-700 dark:text-blue-400">
                  ~{tokenStats.approxTokens}
                </p>
                <p className="font-mono text-[11px] text-blue-800 dark:text-blue-300">
                  Approx. Tokens
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Note: Uses standard ~4 characters/token English approximation locally; exact tokenizer
              counts vary slightly across models.
            </p>
          </div>
        )}

        {activeTool === "roi-calculator" && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-950 dark:text-white">
              Subscription Sanity Calculator
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="roi-fee"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Monthly Fee ($)
                </label>
                <input
                  id="roi-fee"
                  type="number"
                  min="0"
                  value={monthlyFee}
                  onChange={(e) => setMonthlyFee(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label
                  htmlFor="roi-hours"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Hours Saved / Mo
                </label>
                <input
                  id="roi-hours"
                  type="number"
                  min="0"
                  value={hoursSavedPerMonth}
                  onChange={(e) => setHoursSavedPerMonth(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div>
                <label
                  htmlFor="roi-rate"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Time Value ($/hr)
                </label>
                <input
                  id="roi-rate"
                  type="number"
                  min="0"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Estimated gross monthly time value:{" "}
                <strong className="font-mono text-slate-950 dark:text-white">
                  ${roiStats.grossValue.toFixed(0)}
                </strong>
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                Net monthly benefit after subscription:{" "}
                <span
                  className={`font-mono ${
                    roiStats.netMonthlyValue >= 0
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-amber-700 dark:text-amber-400"
                  }`}
                >
                  {roiStats.netMonthlyValue >= 0 ? "+" : "-"}$
                  {Math.abs(roiStats.netMonthlyValue).toFixed(0)} / month
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
