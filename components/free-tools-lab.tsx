"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  Copy,
  Image as ImageIcon,
  Layers,
  Link2,
  Maximize2,
  Ratio,
  Replace,
  Sparkles,
  Terminal,
  Trash2,
  Upload
} from "lucide-react";
import {
  OUTPUT_STYLES,
  PROMPT_CATEGORIES,
  SOCIAL_IMAGE_SIZES,
  buildStructuredPrompt,
  buildUtmUrl,
  calculateAspectRatio,
  formatRoughPrompt
} from "@/lib/free-tools";

type LabTabId =
  | "prompt-builder"
  | "prompt-formatter"
  | "aspect-ratio"
  | "thumbnail-preview"
  | "utm-builder"
  | "social-sizes";

const TABS: { id: LabTabId; label: string; shortLabel: string; icon: typeof Terminal }[] = [
  { id: "prompt-builder", label: "1. AI Prompt Builder", shortLabel: "Prompt Builder", icon: Terminal },
  { id: "prompt-formatter", label: "2. AI Prompt Formatter", shortLabel: "Formatter", icon: Sparkles },
  { id: "aspect-ratio", label: "3. Aspect Ratio Calc", shortLabel: "Aspect Ratio", icon: Ratio },
  { id: "thumbnail-preview", label: "4. YouTube Thumbnail", shortLabel: "Thumbnail", icon: ImageIcon },
  { id: "utm-builder", label: "5. UTM Link Builder", shortLabel: "UTM Builder", icon: Link2 },
  { id: "social-sizes", label: "6. Social Image Sizes", shortLabel: "Social Sizes", icon: Layers }
];

export function FreeToolsLab() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<LabTabId>("prompt-builder");

  // Shared clipboard feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  useEffect(() => {
    const paramTool = searchParams.get("tool");
    if (paramTool && TABS.some((t) => t.id === paramTool)) {
      setActiveTab(paramTool as LabTabId);
    }
  }, [searchParams]);

  // 1. AI Prompt Builder state
  const [pbCategory, setPbCategory] = useState<string>(PROMPT_CATEGORIES[0]);
  const [pbStyle, setPbStyle] = useState<string>(OUTPUT_STYLES[0]);
  const [pbTask, setPbTask] = useState(
    "Create a clear beginner checklist for evaluating an AI note-taking tool before adopting it for client meetings."
  );
  const [pbReqs, setPbReqs] = useState(
    "Focus on privacy and export portability\nKeep tone practical and direct\nAvoid buzzwords"
  );
  const pbResult = useMemo(
    () =>
      buildStructuredPrompt({
        category: pbCategory,
        outputStyle: pbStyle,
        taskDescription: pbTask,
        requirements: pbReqs
      }),
    [pbCategory, pbStyle, pbTask, pbReqs]
  );

  // 2. AI Prompt Formatter state
  const [roughPrompt, setRoughPrompt] = useState(
    "I am building a YouTube script about local open-source AI models for developers. Avoid fake benchmarks. Give me an outline as markdown bullet points with an engaging non-clickbait hook."
  );
  const formattedResult = useMemo(
    () => formatRoughPrompt(roughPrompt),
    [roughPrompt]
  );

  // 3. Video Aspect Ratio Calculator state
  const [arWidth, setArWidth] = useState("1920");
  const [arHeight, setArHeight] = useState("1080");
  const arResult = useMemo(
    () => calculateAspectRatio(arWidth, arHeight),
    [arWidth, arHeight]
  );

  // 4. YouTube Thumbnail Preview state (purely browser local URL)
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [thumbUrl, setThumbUrl] = useState<string | null>(null);
  const [thumbName, setThumbName] = useState<string>("");
  const [thumbDims, setThumbDims] = useState<{ w: number; h: number } | null>(null);
  const [thumbError, setThumbError] = useState<string>("");
  const [thumbTitle, setThumbTitle] = useState(
    "How I Build Clean Documentation Workflows Without AI Slop"
  );
  const [showRefFrame, setShowRefFrame] = useState(true);

  useEffect(() => {
    return () => {
      if (thumbUrl) {
        URL.revokeObjectURL(thumbUrl);
      }
    };
  }, [thumbUrl]);

  const ALLOWED_THUMB_TYPES = new Set([
    "image/png",
    "image/jpeg",
    "image/webp",
    "image/avif"
  ]);
  const MAX_THUMB_BYTES = 15 * 1024 * 1024;

  const handleThumbFile = (file: File | undefined) => {
    if (!file) return;
    if (!ALLOWED_THUMB_TYPES.has(file.type)) {
      setThumbError("Please select a PNG, JPG, WebP, or AVIF raster image.");
      return;
    }
    if (file.size > MAX_THUMB_BYTES) {
      setThumbError("File exceeds 15 MB local preview limit. Choose a smaller image.");
      return;
    }
    if (thumbUrl) {
      URL.revokeObjectURL(thumbUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setThumbError("");
    setThumbName(file.name);
    setThumbDims(null);
    setThumbUrl(nextUrl);
  };

  const clearThumbnail = () => {
    if (thumbUrl) {
      URL.revokeObjectURL(thumbUrl);
    }
    setThumbUrl(null);
    setThumbName("");
    setThumbDims(null);
    setThumbError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // 5. UTM Link Builder state
  const [utmUrl, setUtmUrl] = useState("https://aicompass.example.com/guides/");
  const [utmSource, setUtmSource] = useState("youtube");
  const [utmMedium, setUtmMedium] = useState("video_description");
  const [utmCampaign, setUtmCampaign] = useState("creator_workflow_guide");
  const [utmTerm, setUtmTerm] = useState("");
  const [utmContent, setUtmContent] = useState("pinned_comment");

  const utmOutput = useMemo(
    () =>
      buildUtmUrl({
        websiteUrl: utmUrl,
        source: utmSource,
        medium: utmMedium,
        campaign: utmCampaign,
        term: utmTerm,
        content: utmContent
      }),
    [utmUrl, utmSource, utmMedium, utmCampaign, utmTerm, utmContent]
  );

  // 6. Social Media Image Size Helper state
  const [socialFilter, setSocialFilter] = useState<string>("All");
  const socialPlatforms = ["All", "YouTube", "Instagram", "X (Twitter)", "LinkedIn", "TikTok", "Facebook"];
  const visibleSizes = useMemo(
    () =>
      socialFilter === "All"
        ? SOCIAL_IMAGE_SIZES
        : SOCIAL_IMAGE_SIZES.filter((item) => item.platform === socialFilter),
    [socialFilter]
  );

  return (
    <div className="space-y-6">
      {/* Accessible Tool Tab Navigation */}
      <div
        role="tablist"
        aria-label="Free Browser Tools"
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`flex min-h-12 flex-col items-start justify-center gap-1 rounded-xl border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                active
                  ? "border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-600/15 dark:border-blue-500 dark:bg-blue-950/60 dark:text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${active ? "text-blue-700 dark:text-blue-400" : "text-slate-500 dark:text-slate-400"}`}
                aria-hidden="true"
              />
              <span className="text-xs font-semibold leading-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tool Panel */}
      <div role="tabpanel" className="ac-card p-5 sm:p-8">
        {/* ============================================================
            TOOL 1: AI PROMPT BUILDER
           ============================================================ */}
        {activeTab === "prompt-builder" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  1. AI Prompt Builder
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Combine category role, objective, constraints, and output style into a reusable prompt template.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pb-cat"
                    className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                  >
                    Task Category
                  </label>
                  <select
                    id="pb-cat"
                    value={pbCategory}
                    onChange={(e) => setPbCategory(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {PROMPT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="pb-style"
                    className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                  >
                    Output Style
                  </label>
                  <select
                    id="pb-style"
                    value={pbStyle}
                    onChange={(e) => setPbStyle(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  >
                    {OUTPUT_STYLES.map((style) => (
                      <option key={style} value={style}>
                        {style}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="pb-desc"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Task Description
                </label>
                <textarea
                  id="pb-desc"
                  rows={3}
                  value={pbTask}
                  onChange={(e) => setPbTask(e.target.value)}
                  placeholder="Describe clearly what you want the AI tool to produce..."
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="pb-reqs"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Requirements &amp; Constraints (One Per Line)
                </label>
                <textarea
                  id="pb-reqs"
                  rows={4}
                  value={pbReqs}
                  onChange={(e) => setPbReqs(e.target.value)}
                  placeholder="Add word limits, exclusions, audience level, or verification rules..."
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-3 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Generated Structured Prompt
                  </p>
                  {pbResult.prompt && (
                    <button
                      type="button"
                      onClick={() => copyText(pbResult.prompt || "", "pb")}
                      className="ac-btn-secondary min-h-9 px-3 py-1 text-xs"
                    >
                      {copiedKey === "pb" ? (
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
                  )}
                </div>

                {pbResult.error ? (
                  <div
                    role="alert"
                    className="mt-3 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{pbResult.error}</span>
                  </div>
                ) : (
                  <pre className="mt-3 min-h-[260px] overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs leading-relaxed whitespace-pre-wrap text-slate-100 dark:border-slate-800">
                    {pbResult.prompt}
                  </pre>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TOOL 2: AI PROMPT FORMATTER (Explicitly Non-AI Local Rule Engine)
           ============================================================ */}
        {activeTab === "prompt-formatter" && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  2. Prompt Section Formatter
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Organizes unformatted text into Objective, Context, Instructions, Constraints, and Output Format.
                </p>
              </div>
              <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                Rule-Based Local Formatter &middot; Does Not Use an AI Model
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <label
                  htmlFor="pf-rough"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Paste Rough Prompt
                </label>
                <textarea
                  id="pf-rough"
                  rows={10}
                  value={roughPrompt}
                  onChange={(e) => setRoughPrompt(e.target.value)}
                  placeholder="Write sentences describing what you want, who it is for, rules to avoid, and preferred format..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400">
                    Formatted Output
                  </p>
                  {formattedResult.sections && (
                    <button
                      type="button"
                      onClick={() => copyText(formattedResult.sections?.rendered || "", "pf")}
                      className="ac-btn-secondary min-h-9 px-3 py-1 text-xs"
                    >
                      {copiedKey === "pf" ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Formatted
                        </>
                      )}
                    </button>
                  )}
                </div>

                {formattedResult.error ? (
                  <div
                    role="alert"
                    className="mt-1.5 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formattedResult.error}</span>
                  </div>
                ) : (
                  <pre className="mt-1.5 min-h-[245px] overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 text-xs leading-relaxed whitespace-pre-wrap text-slate-100 dark:border-slate-800">
                    {formattedResult.sections?.rendered}
                  </pre>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TOOL 3: VIDEO ASPECT RATIO CALCULATOR
           ============================================================ */}
        {activeTab === "aspect-ratio" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  3. Video &amp; Media Aspect Ratio Calculator
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Compute exact simplified aspect ratios, match creator formats (16:9, 9:16, 1:1, 4:5), and get export presets.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="ar-w"
                    className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                  >
                    Width (px)
                  </label>
                  <input
                    id="ar-w"
                    type="number"
                    min="1"
                    value={arWidth}
                    onChange={(e) => setArWidth(e.target.value)}
                    className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ar-h"
                    className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                  >
                    Height (px)
                  </label>
                  <input
                    id="ar-h"
                    type="number"
                    min="1"
                    value={arHeight}
                    onChange={(e) => setArHeight(e.target.value)}
                    className="mt-1 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Quick Test Presets
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "16:9 (1920×1080)", w: "1920", h: "1080" },
                    { label: "9:16 (1080×1920)", w: "1080", h: "1920" },
                    { label: "1:1 (1080×1080)", w: "1080", h: "1080" },
                    { label: "4:5 (1080×1350)", w: "1080", h: "1350" }
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setArWidth(p.w);
                        setArHeight(p.h);
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {arResult.error ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{arResult.error}</span>
                </div>
              ) : arResult.result ? (
                <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg bg-white p-3 text-center shadow-2xs dark:bg-slate-900">
                      <p className="font-mono text-2xl font-extrabold text-blue-700 dark:text-blue-400">
                        {arResult.result.simplifiedRatio}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">Aspect Ratio</p>
                    </div>
                    <div className="rounded-lg bg-white p-3 text-center shadow-2xs dark:bg-slate-900">
                      <p className="font-mono text-2xl font-extrabold text-slate-950 dark:text-white">
                        {arResult.result.decimalRatio}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">W / H Ratio</p>
                    </div>
                    <div className="rounded-lg bg-white p-3 text-center shadow-2xs dark:bg-slate-900">
                      <p className="font-mono text-lg font-bold text-slate-950 dark:text-white">
                        {arResult.result.orientation}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">Orientation</p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Matched Format: {arResult.result.matchedPreset}
                  </p>

                  <div>
                    <p className="mb-2 font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                      Recommended Export Dimensions
                    </p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {arResult.result.recommendedDimensions.map((rec) => (
                        <div
                          key={rec.dimensions}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <p className="font-mono text-xs font-bold text-slate-950 dark:text-white">
                            {rec.dimensions}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {rec.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* ============================================================
            TOOL 4: YOUTUBE THUMBNAIL PREVIEW (100% Local Browser File API)
           ============================================================ */}
        {activeTab === "thumbnail-preview" && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  4. YouTube Thumbnail Preview (1280 &times; 720 Frame)
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Test composition and bottom-right timestamp clearance locally. Files stay strictly in your browser and are never uploaded.
                </p>
              </div>
              <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-[11px] font-medium text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300">
                100% Local &middot; Zero Server Upload
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <input
                  ref={fileInputRef}
                  id="thumb-file-input"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  onChange={(e) => handleThumbFile(e.target.files?.[0])}
                  className="sr-only"
                />

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="ac-btn-primary text-xs"
                  >
                    {thumbUrl ? (
                      <>
                        <Replace className="h-4 w-4" aria-hidden="true" />
                        Replace Thumbnail Image
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" aria-hidden="true" />
                        Choose Local Image
                      </>
                    )}
                  </button>

                  {thumbUrl && (
                    <button
                      type="button"
                      onClick={clearThumbnail}
                      className="ac-btn-secondary text-xs"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Clear
                    </button>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="thumb-title-input"
                    className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                  >
                    Preview Video Title
                  </label>
                  <input
                    id="thumb-title-input"
                    type="text"
                    value={thumbTitle}
                    onChange={(e) => setThumbTitle(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={showRefFrame}
                    onChange={(e) => setShowRefFrame(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600"
                  />
                  Show 1280 &times; 720 reference frame &amp; timestamp safe-zone overlay
                </label>

                {thumbError && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {thumbError}
                  </p>
                )}

                {thumbName && thumbDims && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <p>
                      <strong>File:</strong> {thumbName}
                    </p>
                    <p>
                      <strong>Detected Dimensions:</strong> {thumbDims.w} &times; {thumbDims.h} px
                      {thumbDims.w < 1280 || thumbDims.h < 720
                        ? " (Below YouTube recommended 1280 × 720 minimum)"
                        : " (Meets HD thumbnail baseline)"}
                    </p>
                  </div>
                )}
              </div>

              {/* 16:9 Live Preview Canvas */}
              <div className="lg:col-span-7">
                <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-slate-900">
                    {thumbUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={thumbUrl}
                        alt="Local YouTube thumbnail preview"
                        onLoad={(e) => {
                          const img = e.currentTarget;
                          setThumbDims({ w: img.naturalWidth, h: img.naturalHeight });
                        }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-slate-300 hover:bg-slate-800/70"
                      >
                        <Maximize2 className="h-7 w-7 text-blue-400" aria-hidden="true" />
                        <span className="text-sm font-semibold text-white">
                          1280 &times; 720 (16:9) Reference Canvas
                        </span>
                        <span className="text-xs text-slate-400">
                          Click to load an image locally from your device
                        </span>
                      </button>
                    )}

                    {/* Reference Frame Overlay */}
                    {showRefFrame && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                      >
                        <div className="absolute inset-3 rounded border border-dashed border-white/60" />
                        <span className="absolute top-4 left-4 rounded bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-white">
                          1280 &times; 720 SAFE FRAME
                        </span>
                        <span className="absolute right-2.5 bottom-2.5 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                          12:34
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Mock Feed Title Row */}
                  <div className="mt-3 flex items-start gap-3 px-1">
                    <div className="h-9 w-9 shrink-0 rounded-full bg-blue-600/20" />
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-bold text-slate-950 dark:text-white">
                        {thumbTitle || "Your YouTube Video Title"}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Creator Channel &middot; Preview context
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            TOOL 5: UTM LINK BUILDER
           ============================================================ */}
        {activeTab === "utm-builder" && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                5. UTM Campaign Link Builder
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Validate destination URLs and assemble cleanly encoded Google Analytics / campaign tracking parameters.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2 lg:col-span-3">
                <label
                  htmlFor="utm-url"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Website URL (Required)
                </label>
                <input
                  id="utm-url"
                  type="url"
                  value={utmUrl}
                  onChange={(e) => setUtmUrl(e.target.value)}
                  placeholder="https://example.com/landing-page"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="utm-source"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Source (`utm_source`) *
                </label>
                <input
                  id="utm-source"
                  type="text"
                  value={utmSource}
                  onChange={(e) => setUtmSource(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="utm-medium"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Medium (`utm_medium`) *
                </label>
                <input
                  id="utm-medium"
                  type="text"
                  value={utmMedium}
                  onChange={(e) => setUtmMedium(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="utm-campaign"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Campaign (`utm_campaign`) *
                </label>
                <input
                  id="utm-campaign"
                  type="text"
                  value={utmCampaign}
                  onChange={(e) => setUtmCampaign(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="utm-term"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Term (`utm_term`, Optional)
                </label>
                <input
                  id="utm-term"
                  type="text"
                  value={utmTerm}
                  onChange={(e) => setUtmTerm(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="utm-content"
                  className="block font-mono text-[11px] font-semibold uppercase text-slate-600 dark:text-slate-400"
                >
                  Content (`utm_content`, Optional)
                </label>
                <input
                  id="utm-content"
                  type="text"
                  value={utmContent}
                  onChange={(e) => setUtmContent(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-950 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>

            {utmOutput.error ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{utmOutput.error}</span>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-semibold uppercase text-slate-500">
                    Encoded Campaign URL
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText(utmOutput.url || "", "utm")}
                    className="ac-btn-primary min-h-9 px-3.5 py-1.5 text-xs"
                  >
                    {copiedKey === "utm" ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        URL Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Encoded URL
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2 break-all font-mono text-xs text-blue-700 dark:text-blue-400">
                  {utmOutput.url}
                </p>
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            TOOL 6: SOCIAL MEDIA IMAGE SIZE HELPER
           ============================================================ */}
        {activeTab === "social-sizes" && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                  6. Social Media Image Size Helper
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Quick-copy recommended pixel dimensions across YouTube, Instagram, X, LinkedIn, TikTok, and Facebook.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by platform">
                {socialPlatforms.map((plat) => (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => setSocialFilter(plat)}
                    aria-pressed={socialFilter === plat}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      socialFilter === plat
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSizes.map((item) => {
                const copyValue = `${item.width}x${item.height}`;
                const isCopied = copiedKey === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                          {item.platform}
                        </span>
                        <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {item.aspectRatio}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-bold text-slate-950 dark:text-white">
                        {item.imageType}
                      </h3>
                      <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100">
                        {item.width} &times; {item.height} px
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.notes}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => copyText(copyValue, item.id)}
                      className="ac-btn-secondary mt-4 min-h-9 w-full justify-center py-1.5 text-xs"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          Copied ({copyValue})
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy {copyValue}
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
