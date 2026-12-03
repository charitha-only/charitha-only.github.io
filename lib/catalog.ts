import type {
  AIToolRecord,
  ArticleRecord,
  CategoryRecord,
  ComparisonRecord,
  FreeUtilityItem
} from "./types";

export const CATEGORIES: CategoryRecord[] = [
  {
    id: "cat-ai-video",
    name: "AI Video",
    slug: "ai-video",
    description:
      "Text-to-video, storyboard generation, timeline editing, and creator captioning workflows.",
    icon: "video",
    priority_tier: "Creator & Growth"
  },
  {
    id: "cat-ai-image",
    name: "AI Image",
    slug: "ai-image",
    description:
      "Prompt-based illustration, thumbnail concepts, mockup studios, and visual asset editors.",
    icon: "image",
    priority_tier: "Creator & Growth"
  },
  {
    id: "cat-ai-writing",
    name: "AI Writing",
    slug: "ai-writing",
    description:
      "Long-context drafting, technical editing, research synthesis, and source-grounded study aids.",
    icon: "pen-tool",
    priority_tier: "Core Pillar"
  },
  {
    id: "cat-ai-audio",
    name: "AI Audio",
    slug: "ai-audio",
    description:
      "Multilingual narration, dubbing, speech cleanup, and podcast audio production suites.",
    icon: "mic",
    priority_tier: "Creator & Growth"
  },
  {
    id: "cat-ai-marketing",
    name: "AI Marketing",
    slug: "ai-marketing",
    description:
      "Content briefs, campaign messaging variations, audience research, and SEO planning tools.",
    icon: "megaphone",
    priority_tier: "Core Pillar"
  },
  {
    id: "cat-ai-coding",
    name: "AI Coding",
    slug: "ai-coding",
    description:
      "Repository-aware editors, multi-file refactoring assistants, and code explanation companions.",
    icon: "code-2",
    priority_tier: "Engineering & Ops"
  },
  {
    id: "cat-ai-productivity",
    name: "AI Productivity",
    slug: "ai-productivity",
    description:
      "Answer engines with citations, meeting note assistants, and document organization tools.",
    icon: "zap",
    priority_tier: "Core Pillar"
  },
  {
    id: "cat-ai-automation",
    name: "AI Automation",
    slug: "ai-automation",
    description:
      "Trigger-action workflow builders connecting spreadsheets, forms, emails, and LLM steps.",
    icon: "workflow",
    priority_tier: "Engineering & Ops"
  }
];

export const AI_TOOLS: AIToolRecord[] = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    slug: "chatgpt",
    vendor: "OpenAI",
    description:
      "General-purpose conversational assistant for structured drafting, document analysis, voice queries, and code explanations.",
    category: "ai-writing",
    category_name: "AI Writing",
    official_url: "https://chatgpt.com",
    pricing_type: "freemium",
    pricing_note: "Free tier available with usage caps; paid personal and business plans on openai.com.",
    supported_platforms: ["Web", "iOS", "Android", "macOS", "Windows"],
    audiences: ["AI Beginners", "Students", "Content Creators", "Freelancers", "Small Businesses"],
    features: [
      "Document uploads, data table interpretation, and conversational web search",
      "Side-by-side canvas workflow for iterative writing and code edits",
      "Multimodal image analysis and voice interaction on supported apps"
    ],
    limitations: [
      "Outputs require human fact-checking because errors can sound authoritative",
      "Rate limits apply dynamically during peak demand on lower tiers"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Capabilities and plan tiers cross-checked against OpenAI public documentation.",
    featured: true,
    recently_verified: true
  },
  {
    id: "claude",
    name: "Claude",
    slug: "claude",
    vendor: "Anthropic",
    description:
      "Long-context AI assistant recognized for clear technical writing, code refactoring, and live Artifacts previews.",
    category: "ai-writing",
    category_name: "AI Writing",
    official_url: "https://claude.ai",
    pricing_type: "freemium",
    pricing_note: "Free tier with daily caps; Pro, Max, and Team tiers published by Anthropic.",
    supported_platforms: ["Web", "iOS", "Android", "macOS", "Windows"],
    audiences: ["Developers", "Freelancers", "Content Creators", "Small Businesses"],
    features: [
      "Large context window suited for reviewing multi-page specifications and briefs",
      "Interactive Artifacts pane for previewing structured documents and UI prototypes",
      "Project folders to reuse style guides and reference files across sessions"
    ],
    limitations: [
      "Strict message limits reset on rolling windows for long conversations",
      "Built-in image or video generation is not the product's core focus"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Product capabilities aligned with Anthropic official documentation.",
    featured: true,
    recently_verified: true
  },
  {
    id: "cursor",
    name: "Cursor",
    slug: "cursor",
    vendor: "Anysphere",
    description:
      "AI-native code editor built around VS Code workflows with full-repository indexing and multi-file diff review.",
    category: "ai-coding",
    category_name: "AI Coding",
    official_url: "https://www.cursor.com",
    pricing_type: "freemium",
    pricing_note: "Hobby free tier with usage limits; Pro and Business subscriptions on cursor.com.",
    supported_platforms: ["macOS", "Windows", "Linux"],
    audiences: ["Developers", "Freelancers"],
    features: [
      "Codebase-wide semantic indexing for context-aware multi-file changes",
      "Familiar VS Code keybindings, extensions, and inline diff approval",
      "Terminal command suggestions and targeted bug explanation"
    ],
    limitations: [
      "AI-generated code still requires unit tests, type checks, and security review",
      "Fast premium model requests count against monthly tier allowances"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Checked against Cursor public product documentation.",
    featured: true,
    recently_verified: true
  },
  {
    id: "perplexity",
    name: "Perplexity",
    slug: "perplexity",
    vendor: "Perplexity AI",
    description:
      "Real-time answer engine pairing synthesized topic summaries with clickable inline web citations.",
    category: "ai-productivity",
    category_name: "AI Productivity",
    official_url: "https://www.perplexity.ai",
    pricing_type: "freemium",
    pricing_note: "Free search access; Pro plans increase research query limits and file tools.",
    supported_platforms: ["Web", "iOS", "Android", "macOS"],
    audiences: ["Students", "Digital Marketers", "YouTubers", "Content Creators"],
    features: [
      "Numbered inline citations linking directly back to source web pages",
      "Focused search scopes for academic papers and public discussions",
      "Threaded follow-up questions that preserve search context"
    ],
    limitations: [
      "Answer quality mirrors the reliability of indexed public web sources",
      "Always inspect primary citations directly before quoting figures"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Reviewed against official Perplexity product documentation.",
    featured: true,
    recently_verified: true
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    slug: "notebooklm",
    vendor: "Google",
    description:
      "Source-grounded research notebook answering exclusively from uploaded PDFs, docs, transcripts, and slides.",
    category: "ai-productivity",
    category_name: "AI Productivity",
    official_url: "https://notebooklm.google.com",
    pricing_type: "free",
    pricing_note: "Free with a Google account; expanded enterprise quotas via Workspace tiers.",
    supported_platforms: ["Web"],
    audiences: ["Students", "YouTubers", "Content Creators", "AI Beginners"],
    features: [
      "Passage-level citations pointing straight to your uploaded documents",
      "Study guide generation, briefing outlines, and Audio Overviews",
      "Reduces open-web hallucination drift when studying private materials"
    ],
    limitations: [
      "Not built for live open-web discovery across unuploaded sources",
      "Feature rollout and workspace limits vary by Google account type"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Cross-checked against Google NotebookLM help documentation.",
    featured: false,
    recently_verified: true
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    slug: "elevenlabs",
    vendor: "ElevenLabs",
    description:
      "Speech synthesis, multilingual dubbing, and voice cleanup suite for video narration and audio creators.",
    category: "ai-audio",
    category_name: "AI Audio",
    official_url: "https://elevenlabs.io",
    pricing_type: "freemium",
    pricing_note: "Free evaluation tier; commercial publishing rights require paid creator or higher plans.",
    supported_platforms: ["Web", "API"],
    audiences: ["YouTubers", "Content Creators", "Digital Marketers"],
    features: [
      "Natural-cadence narration and multi-language video dubbing tools",
      "Script-level Studio timeline for regenerating single paragraphs cleanly",
      "Audio isolation and custom sound effects generation"
    ],
    limitations: [
      "Free tier carries attribution rules and excludes commercial rights",
      "Re-takes consume monthly character credits rapidly on long scripts"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Checked against ElevenLabs official documentation and licensing FAQ.",
    featured: true,
    recently_verified: true
  },
  {
    id: "midjourney",
    name: "Midjourney",
    slug: "midjourney",
    vendor: "Midjourney",
    description:
      "Visual generation studio focused on stylized editorial art, moodboards, and consistent concept illustration.",
    category: "ai-image",
    category_name: "AI Image",
    official_url: "https://www.midjourney.com",
    pricing_type: "paid",
    pricing_note: "Subscription-only plans (Basic through Mega) listed on midjourney.com; no permanent free tier.",
    supported_platforms: ["Web", "Discord"],
    audiences: ["Content Creators", "YouTubers", "Digital Marketers"],
    features: [
      "High aesthetic coherence for editorial art direction and lighting styles",
      "Web editor supporting region inpainting, style references, and upscaling",
      "Moodboard and character consistency reference controls"
    ],
    limitations: [
      "Requires a paid subscription to generate images",
      "Exact legible typography inside images can still require external design polish"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Checked against Midjourney public documentation and subscription docs.",
    featured: true,
    recently_verified: false
  },
  {
    id: "runway",
    name: "Runway",
    slug: "runway",
    vendor: "Runway AI",
    description:
      "Generative video creation and browser-based motion editing platform for creators and short-form storytelling.",
    category: "ai-video",
    category_name: "AI Video",
    official_url: "https://runwayml.com",
    pricing_type: "freemium",
    pricing_note: "Starter credits on free signup; monthly credit subscriptions scale by resolution and exports.",
    supported_platforms: ["Web", "iOS"],
    audiences: ["YouTubers", "Content Creators", "Digital Marketers"],
    features: [
      "Text-to-video and image-to-video generation with camera motion controls",
      "Browser tools for background removal, object erasing, and lip-sync",
      "Integrated timeline workspace alongside generative clips"
    ],
    limitations: [
      "High-resolution video generations consume credits quickly on entry tiers",
      "Complex physical motion across long takes often requires several regenerations"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Overview verified against Runway public help documentation.",
    featured: false,
    recently_verified: true
  },
  {
    id: "canva-magic-studio",
    name: "Canva Magic Studio",
    slug: "canva-magic-studio",
    vendor: "Canva",
    description:
      "Accessible visual design and marketing suite integrating template layouts with AI resize, copy, and image edits.",
    category: "ai-marketing",
    category_name: "AI Marketing",
    official_url: "https://www.canva.com/magic/",
    pricing_type: "freemium",
    pricing_note: "Core Canva templates are free; many Magic Studio AI tools require Canva Pro or Teams.",
    supported_platforms: ["Web", "iOS", "Android", "macOS", "Windows"],
    audiences: ["Small Businesses", "Digital Marketers", "YouTubers", "AI Beginners"],
    features: [
      "One-click social format resizing and brand-kit typography enforcement",
      "AI background removal, object erase, and quick social caption drafting",
      "Low learning curve suited for non-designers and small business teams"
    ],
    limitations: [
      "Most advanced AI editing features sit behind Canva Pro subscriptions",
      "Less granular vector control than dedicated professional illustration suites"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Checked against Canva official Magic Studio feature documentation.",
    featured: false,
    recently_verified: false
  },
  {
    id: "n8n",
    name: "n8n",
    slug: "n8n",
    vendor: "n8n GmbH",
    description:
      "Source-available workflow automation canvas linking webhooks, SaaS apps, and custom AI model nodes.",
    category: "ai-automation",
    category_name: "AI Automation",
    official_url: "https://n8n.io",
    pricing_type: "freemium",
    pricing_note: "Self-hostable Community Edition available; managed n8n Cloud offers paid workflow plans.",
    supported_platforms: ["Web", "Docker", "Self-Hosted"],
    audiences: ["Developers", "Small Businesses", "Freelancers"],
    features: [
      "Visual node canvas combining HTTP APIs, databases, and LLM chains",
      "Supports self-hosting for strict control over internal data and API keys",
      "Native JavaScript/Python code nodes when visual blocks aren't enough"
    ],
    limitations: [
      "Self-hosting requires basic server/Docker maintenance knowledge",
      "Multi-step agent loops need careful error handling and budget guardrails"
    ],
    last_verified: "2026-12-03",
    verification_status: "official-docs-verified",
    editorial_status: "published",
    verification_note:
      "Verified against official n8n documentation and licensing overview.",
    featured: false,
    recently_verified: true
  }
];

export const POPULAR_COMPARISONS: ComparisonRecord[] = [
  {
    id: "cmp-claude-chatgpt",
    title: "Claude vs. ChatGPT",
    slug: "claude-vs-chatgpt",
    summary:
      "Practical differences in long-document clarity, iterative coding artifacts, multimodal inputs, and free-tier session constraints.",
    compared_tools: ["Claude", "ChatGPT"],
    focus_audience: "Writers, Freelancers & Developers",
    evaluation_criteria: [
      {
        criterion: "Long-Document & Spec Drafting",
        summary: "Claude excels on coherent structured prose; ChatGPT adds built-in canvas & web search."
      },
      {
        criterion: "Ecosystem & Multimodality",
        summary: "ChatGPT bundles image generation and voice broadly; Claude emphasizes text/code Artifacts."
      },
      {
        criterion: "Pricing Tier Structure",
        summary: "Both offer capped free tiers and comparable paid individual plans on vendor sites."
      }
    ],
    verdict_note: "Comparison reflects official feature matrices; timed head-to-head benchmarks scheduled for Phase 3.",
    last_verified: "2026-12-03"
  },
  {
    id: "cmp-perplexity-notebooklm",
    title: "Perplexity vs. NotebookLM",
    slug: "perplexity-vs-notebooklm",
    summary:
      "When to choose live citation-backed web discovery versus strict source-grounded analysis over your own uploaded files.",
    compared_tools: ["Perplexity", "NotebookLM"],
    focus_audience: "Students, Researchers & YouTubers",
    evaluation_criteria: [
      {
        criterion: "Source Scope",
        summary: "Perplexity searches the live web; NotebookLM strictly grounds answers in your uploads."
      },
      {
        criterion: "Hallucination Guardrails",
        summary: "NotebookLM minimizes open-web drift; Perplexity highlights inline external URLs to verify."
      },
      {
        criterion: "Accessibility & Cost",
        summary: "NotebookLM is free with a Google account; Perplexity offers free search + optional Pro tier."
      }
    ],
    verdict_note: "Use both sequentially: gather candidate sources with Perplexity, then synthesize notes inside NotebookLM.",
    last_verified: "2026-12-03"
  },
  {
    id: "cmp-midjourney-canva",
    title: "Midjourney vs. Canva Magic Studio",
    slug: "midjourney-vs-canva-magic-studio",
    summary:
      "Choosing between bespoke illustrative depth for creative concepts and template-ready marketing deliverables.",
    compared_tools: ["Midjourney", "Canva Magic Studio"],
    focus_audience: "Designers, Marketers & Small Businesses",
    evaluation_criteria: [
      {
        criterion: "Art Direction Quality",
        summary: "Midjourney leads on atmospheric concept illustration; Canva focuses on clean commercial layouts."
      },
      {
        criterion: "Typography & Brand Kits",
        summary: "Canva handles crisp editable fonts and social resizing directly without extra tooling."
      },
      {
        criterion: "Entry Cost",
        summary: "Canva includes a free tier with optional Pro upgrades; Midjourney requires a paid subscription."
      }
    ],
    verdict_note: "Many creators generate hero artwork in Midjourney and assemble final social thumbnails inside Canva.",
    last_verified: "2026-12-03"
  }
];

export const LATEST_TUTORIALS: ArticleRecord[] = [
  {
    id: "tut-structured-prompting",
    title: "How to Structure AI Prompts for Reliable, Repeatable Outputs",
    slug: "structured-prompting-for-consistent-outputs",
    description:
      "A framework separating Role, Context, Hard Constraints, and Output Format so beginners stop getting vague generic drafts.",
    category: "AI Writing",
    audience: "AI Beginners & Freelancers",
    reading_time_minutes: 6,
    published_at: "2026-12-03",
    updated_at: "2026-12-03",
    key_takeaways: [
      "Separate background facts from explicit negative constraints (what to avoid).",
      "Specify exact output structure (bullet count, markdown table, or JSON keys).",
      "Provide one concrete input/output example instead of writing longer vague adjectives."
    ],
    status: "published"
  },
  {
    id: "tut-youtube-research-pipeline",
    title: "Building a Fact-Checked YouTube Script Workflow Without AI Slop",
    slug: "youtube-script-research-workflow",
    description:
      "Combine Perplexity source discovery, NotebookLM grounding, and manual fact checks before generating voiceovers or visuals.",
    category: "AI Video",
    audience: "YouTube Creators",
    reading_time_minutes: 7,
    published_at: "2026-12-03",
    updated_at: "2026-12-03",
    key_takeaways: [
      "Collect primary documentation and official studies first before asking an AI to outline.",
      "Keep human voice and genuine opinion in the hook rather than generic listicle intros.",
      "Check commercial audio/image licensing terms on free tiers before monetizing uploads."
    ],
    status: "published"
  },
  {
    id: "tut-marketing-safeguards",
    title: "Small Business AI Marketing: Quality Guardrails & Cost Control",
    slug: "small-business-ai-marketing-guardrails",
    description:
      "How small teams adopt AI copy, social resize, and email workflows safely without sounding automated or overspending on tools.",
    category: "AI Marketing",
    audience: "Small Businesses & Marketers",
    reading_time_minutes: 5,
    published_at: "2026-12-03",
    updated_at: "2026-12-03",
    key_takeaways: [
      "Audit one repetitive bottleneck first instead of buying five overlapping subscriptions.",
      "Maintain a one-page brand voice checklist to edit raw AI drafts before publishing.",
      "Verify pricing limits and data-training opt-outs for any customer-facing workflow."
    ],
    status: "published"
  }
];

export const FREE_UTILITIES: FreeUtilityItem[] = [
  {
    id: "prompt-builder",
    title: "Structured Prompt Builder",
    summary:
      "Assemble clean Role, Task, Context, and Constraint prompts ready to copy into ChatGPT, Claude, or Cursor.",
    badge: "No Login · Browser Tool"
  },
  {
    id: "token-estimator",
    title: "Token & Context Estimator",
    summary:
      "Estimate approximate word, character, and token counts locally before pasting long briefs into an AI model.",
    badge: "Local Heuristic"
  },
  {
    id: "roi-calculator",
    title: "Subscription Sanity Calculator",
    summary:
      "Compare monthly AI subscription fees against estimated weekly hours saved to spot tool bloat early.",
    badge: "Privacy-First"
  }
];
