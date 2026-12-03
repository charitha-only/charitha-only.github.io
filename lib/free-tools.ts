export interface PromptBuilderInput {
  category: string;
  outputStyle: string;
  taskDescription: string;
  requirements: string;
}

export interface FormattedPromptSections {
  objective: string;
  context: string;
  instructions: string[];
  constraints: string[];
  outputFormat: string;
  rendered: string;
}

export interface AspectRatioResult {
  width: number;
  height: number;
  simplifiedRatio: string;
  decimalRatio: string;
  orientation: "Landscape" | "Portrait" | "Square";
  matchedPreset: string;
  recommendedDimensions: { label: string; dimensions: string }[];
}

export interface UtmInput {
  websiteUrl: string;
  source: string;
  medium: string;
  campaign: string;
  term?: string;
  content?: string;
}

export interface SocialImageSize {
  id: string;
  platform: "YouTube" | "Instagram" | "X (Twitter)" | "LinkedIn" | "TikTok" | "Facebook";
  imageType: string;
  width: number;
  height: number;
  aspectRatio: string;
  notes: string;
}

export const PROMPT_CATEGORIES = [
  "AI Writing & Editing",
  "AI Video & YouTube",
  "AI Image Generation",
  "AI Digital Marketing",
  "AI Coding & Debugging",
  "AI Research & Study",
  "AI Workflow Automation"
] as const;

export const OUTPUT_STYLES = [
  "Structured Bullet Points",
  "Step-by-Step Tutorial",
  "Side-by-Side Comparison Table",
  "Concise Executive Summary",
  "Actionable Checklist",
  "Clean JSON Schema"
] as const;

export const SOCIAL_IMAGE_SIZES: SocialImageSize[] = [
  {
    id: "yt-thumbnail",
    platform: "YouTube",
    imageType: "Video Thumbnail",
    width: 1280,
    height: 720,
    aspectRatio: "16:9",
    notes: "Standard HD preview size; keep key text clear of bottom-right timestamp corner."
  },
  {
    id: "yt-banner",
    platform: "YouTube",
    imageType: "Channel Banner",
    width: 2560,
    height: 1440,
    aspectRatio: "16:9",
    notes: "Keep logo and critical text centered inside the 1546 × 423 safe area."
  },
  {
    id: "yt-shorts",
    platform: "YouTube",
    imageType: "Shorts Vertical Frame",
    width: 1080,
    height: 1920,
    aspectRatio: "9:16",
    notes: "Vertical mobile format; keep bottom title and right icon zones clear."
  },
  {
    id: "ig-portrait",
    platform: "Instagram",
    imageType: "Feed Portrait Post",
    width: 1080,
    height: 1350,
    aspectRatio: "4:5",
    notes: "Tallest recommended static feed format for vertical mobile screen space."
  },
  {
    id: "ig-square",
    platform: "Instagram",
    imageType: "Square Carousel / Post",
    width: 1080,
    height: 1080,
    aspectRatio: "1:1",
    notes: "Balanced format compatible with profile grid previews."
  },
  {
    id: "ig-reel",
    platform: "Instagram",
    imageType: "Reels / Story Frame",
    width: 1080,
    height: 1920,
    aspectRatio: "9:16",
    notes: "Leave ~14% margin top and bottom for story UI and captions."
  },
  {
    id: "x-post",
    platform: "X (Twitter)",
    imageType: "Single Feed Image",
    width: 1200,
    height: 675,
    aspectRatio: "16:9",
    notes: "Crisp horizontal preview avoiding automatic timeline cropping."
  },
  {
    id: "x-header",
    platform: "X (Twitter)",
    imageType: "Profile Header Banner",
    width: 1500,
    height: 500,
    aspectRatio: "3:1",
    notes: "Bottom-left corner is covered by profile avatar on desktop and mobile."
  },
  {
    id: "li-post",
    platform: "LinkedIn",
    imageType: "Feed Share / Link Image",
    width: 1200,
    height: 627,
    aspectRatio: "1.91:1",
    notes: "Standard Open Graph and horizontal LinkedIn link preview size."
  },
  {
    id: "li-cover",
    platform: "LinkedIn",
    imageType: "Personal Profile Banner",
    width: 1584,
    height: 396,
    aspectRatio: "4:1",
    notes: "Keep key brand tagline to the right so profile avatar does not overlap."
  },
  {
    id: "tt-cover",
    platform: "TikTok",
    imageType: "Video & Cover Frame",
    width: 1080,
    height: 1920,
    aspectRatio: "9:16",
    notes: "Vertical full-screen canvas; reserve right side and bottom caption areas."
  },
  {
    id: "fb-og",
    platform: "Facebook",
    imageType: "Link & Open Graph Share",
    width: 1200,
    height: 630,
    aspectRatio: "1.91:1",
    notes: "Recommended 1200 × 630 target for clean cross-platform link cards."
  }
];

export function buildStructuredPrompt(input: PromptBuilderInput): {
  prompt?: string;
  error?: string;
} {
  const task = input.taskDescription.trim();
  if (!task) {
    return { error: "Enter a task description to generate a structured prompt." };
  }

  const reqLines = input.requirements
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);

  const lines: string[] = [
    `# Role & Domain`,
    `Act as an experienced specialist in ${input.category}.`,
    "",
    `# Primary Task`,
    task,
    "",
    `# Requirements & Guardrails`,
    ...(reqLines.length > 0
      ? reqLines.map((item) => `- ${item}`)
      : ["- State assumptions explicitly and avoid inventing unverified facts."]),
    "",
    `# Output Format`,
    `Present the response cleanly as: ${input.outputStyle}.`
  ];

  return { prompt: lines.join("\n") };
}

/**
 * Rule-based local prompt organizer. Does not invoke any AI model.
 */
export function formatRoughPrompt(roughText: string): {
  sections?: FormattedPromptSections;
  error?: string;
} {
  const cleaned = roughText.trim();
  if (!cleaned) {
    return { error: "Paste or write a rough prompt first before formatting." };
  }

  const rawChunks = cleaned
    .split(/\r?\n+|(?<=[.!?])\s+/)
    .map((part) => part.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);

  const contextLines: string[] = [];
  const constraintLines: string[] = [];
  const formatHints: string[] = [];
  const instructionLines: string[] = [];

  for (const chunk of rawChunks) {
    const lower = chunk.toLowerCase();
    if (
      /\b(avoid|never|don't|do not|without|no |must not|limit|max |under |words|tone)\b/.test(
        lower
      )
    ) {
      constraintLines.push(chunk);
    } else if (
      /\b(format|table|bullet|json|markdown|list|headline|outline|step-by-step)\b/.test(
        lower
      )
    ) {
      formatHints.push(chunk);
    } else if (
      /\b(audience|background|context|working on|i am|we are|our product|for a )\b/.test(
        lower
      )
    ) {
      contextLines.push(chunk);
    } else {
      instructionLines.push(chunk);
    }
  }

  const objective =
    instructionLines[0] || contextLines[0] || rawChunks[0] || cleaned;
  const remainingInstructions =
    instructionLines.length > 1
      ? instructionLines.slice(1)
      : ["Break down the deliverable clearly and verify logical consistency."];
  const context =
    contextLines.length > 0
      ? contextLines.join(" ")
      : "No explicit background context detected — add target audience or input source details here.";
  const constraints =
    constraintLines.length > 0
      ? constraintLines
      : [
          "Avoid generic filler or unverified statistics.",
          "State uncertainties clearly if information is missing."
        ];
  const outputFormat =
    formatHints.length > 0
      ? formatHints.join(" ")
      : "Use clear headings and concise bullet points.";

  const rendered = [
    `## Objective`,
    objective,
    "",
    `## Context`,
    context,
    "",
    `## Instructions`,
    ...remainingInstructions.map((line, i) => `${i + 1}. ${line}`),
    "",
    `## Constraints`,
    ...constraints.map((line) => `- ${line}`),
    "",
    `## Output Format`,
    outputFormat
  ].join("\n");

  return {
    sections: {
      objective,
      context,
      instructions: remainingInstructions,
      constraints,
      outputFormat,
      rendered
    }
  };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  return x || 1;
}

const KNOWN_RATIOS: {
  name: string;
  ratio: number;
  label: string;
  presets: { label: string; dimensions: string }[];
}[] = [
  {
    name: "16:9",
    ratio: 16 / 9,
    label: "16:9 — Landscape Widescreen (YouTube, Desktop, TV)",
    presets: [
      { label: "HD 720p (YouTube Thumbnails)", dimensions: "1280 × 720" },
      { label: "Full HD 1080p", dimensions: "1920 × 1080" },
      { label: "4K UHD", dimensions: "3840 × 2160" }
    ]
  },
  {
    name: "9:16",
    ratio: 9 / 16,
    label: "9:16 — Vertical Short-Form (Shorts, Reels, TikTok)",
    presets: [
      { label: "Standard Vertical HD", dimensions: "720 × 1280" },
      { label: "Full HD Vertical", dimensions: "1080 × 1920" }
    ]
  },
  {
    name: "1:1",
    ratio: 1,
    label: "1:1 — Square Format (Social Feeds & Avatars)",
    presets: [
      { label: "Standard Square", dimensions: "1080 × 1080" },
      { label: "High-Res Square", dimensions: "2048 × 2048" }
    ]
  },
  {
    name: "4:5",
    ratio: 4 / 5,
    label: "4:5 — Vertical Portrait Feed (Instagram / LinkedIn)",
    presets: [
      { label: "Feed Portrait Standard", dimensions: "1080 × 1350" },
      { label: "Web Export", dimensions: "864 × 1080" }
    ]
  },
  {
    name: "4:3",
    ratio: 4 / 3,
    label: "4:3 — Classic Presentation / Tablet Format",
    presets: [
      { label: "Presentation Standard", dimensions: "1440 × 1080" },
      { label: "High-Res 4:3", dimensions: "2048 × 1536" }
    ]
  },
  {
    name: "21:9",
    ratio: 21 / 9,
    label: "21:9 — Ultrawide Cinematic Frame",
    presets: [
      { label: "Ultrawide HD", dimensions: "2560 × 1080" },
      { label: "Ultrawide 1440p", dimensions: "3440 × 1440" }
    ]
  }
];

export function calculateAspectRatio(
  rawWidth: number | string,
  rawHeight: number | string
): { result?: AspectRatioResult; error?: string } {
  const width = typeof rawWidth === "number" ? rawWidth : Number(rawWidth);
  const height = typeof rawHeight === "number" ? rawHeight : Number(rawHeight);

  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return {
      error: "Enter positive numeric dimensions greater than 0 for both width and height."
    };
  }

  if (width > 100000 || height > 100000) {
    return {
      error: "Enter realistic pixel dimensions up to 100,000 px."
    };
  }

  const intW = Math.round(width);
  const intH = Math.round(height);
  const divisor = gcd(intW, intH);
  const simW = intW / divisor;
  const simH = intH / divisor;
  const decimal = intW / intH;

  let closest = KNOWN_RATIOS[0];
  let smallestDiff = Math.abs(decimal - KNOWN_RATIOS[0].ratio);
  for (const candidate of KNOWN_RATIOS.slice(1)) {
    const diff = Math.abs(decimal - candidate.ratio);
    if (diff < smallestDiff) {
      smallestDiff = diff;
      closest = candidate;
    }
  }

  const isExactOrClose = smallestDiff <= 0.04;
  const orientation: AspectRatioResult["orientation"] =
    intW === intH ? "Square" : intW > intH ? "Landscape" : "Portrait";

  return {
    result: {
      width: intW,
      height: intH,
      simplifiedRatio: `${simW}:${simH}`,
      decimalRatio: decimal.toFixed(2),
      orientation,
      matchedPreset: isExactOrClose
        ? closest.label
        : `Custom ${orientation} Ratio (nearest standard: ${closest.name})`,
      recommendedDimensions: closest.presets
    }
  };
}

export function buildUtmUrl(input: UtmInput): {
  url?: string;
  error?: string;
} {
  const rawBase = input.websiteUrl.trim();
  if (!rawBase) {
    return { error: "Enter a destination website URL (including https://)." };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawBase);
  } catch {
    return {
      error: "Enter a valid URL starting with https:// or http:// (for example, https://example.com/guide)."
    };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { error: "Only http:// and https:// URLs are supported." };
  }

  const source = input.source.trim();
  const medium = input.medium.trim();
  const campaign = input.campaign.trim();

  if (!source || !medium || !campaign) {
    return {
      error: "Source, Medium, and Campaign are required to generate a valid UTM link."
    };
  }

  parsed.searchParams.set("utm_source", source);
  parsed.searchParams.set("utm_medium", medium);
  parsed.searchParams.set("utm_campaign", campaign);

  if (input.term?.trim()) {
    parsed.searchParams.set("utm_term", input.term.trim());
  }
  if (input.content?.trim()) {
    parsed.searchParams.set("utm_content", input.content.trim());
  }

  return { url: parsed.toString() };
}
