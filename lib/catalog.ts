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
      "Prompt-based illustration, open-source node pipelines, thumbnail concepts, and visual asset studios.",
    icon: "image",
    priority_tier: "Creator & Growth"
  },
  {
    id: "cat-ai-writing",
    name: "AI Writing",
    slug: "ai-writing",
    description:
      "Long-context drafting, technical editing, research synthesis, and structured writing assistants.",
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
      "Content briefs, campaign messaging variations, visual resizing, and SEO planning workflows.",
    icon: "megaphone",
    priority_tier: "Core Pillar"
  },
  {
    id: "cat-ai-coding",
    name: "AI Coding",
    slug: "ai-coding",
    description:
      "Repository-aware code editors, IDE assistants, and local open-source model runners.",
    icon: "code-2",
    priority_tier: "Engineering & Ops"
  },
  {
    id: "cat-ai-productivity",
    name: "AI Productivity",
    slug: "ai-productivity",
    description:
      "Citation-backed answer engines, source-grounded notebooks, and workplace search systems.",
    icon: "zap",
    priority_tier: "Core Pillar"
  },
  {
    id: "cat-ai-automation",
    name: "AI Automation",
    slug: "ai-automation",
    description:
      "Trigger-action workflow builders connecting spreadsheets, forms, APIs, and LLM steps.",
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
      "Conversational AI assistant for drafting, file analysis, web retrieval, voice mode, and code explanation.",
    overview:
      "ChatGPT is OpenAI's flagship conversational workspace spanning web, desktop, and mobile apps. It combines general language reasoning with document uploads, spreadsheet inspection, image input/generation, and live web browsing across supported tiers.",
    category: "ai-writing",
    category_name: "AI Writing",
    official_url: "https://chatgpt.com",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Offers a no-cost tier plus individual, team, and enterprise subscriptions published on openai.com.",
    free_plan_limits:
      "Free accounts receive capped access to flagship models, file uploads, and image generation before temporarily falling back to lighter models.",
    supported_platforms: ["Web", "iOS", "Android", "macOS", "Windows"],
    audiences: ["AI Beginners", "Students", "Content Creators", "Freelancers", "Small Businesses"],
    features: [
      "Document uploads, chart reading, and conversational web retrieval",
      "Canvas side-by-side workspace for iterative writing and code editing",
      "Cross-platform sync across browser, desktop, and mobile voice apps"
    ],
    limitations: [
      "Outputs require manual fact-checking because plausible phrasing can mask factual errors",
      "Dynamic message rate limits apply on free and standard tiers"
    ],
    advantages: [
      "Broad multimodal toolset inside a single consumer interface",
      "Low learning curve for non-technical beginners"
    ],
    disadvantages: [
      "Usage quotas fluctuate during peak demand windows",
      "Default tone often needs explicit style prompting to avoid generic phrasing"
    ],
    screenshots: [],
    alternatives: ["claude", "perplexity", "notebooklm"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Official OpenAI documentation and tier overview checked.",
    featured: true,
    recently_verified: true
  },
  {
    id: "claude",
    name: "Claude",
    slug: "claude",
    vendor: "Anthropic",
    description:
      "Long-context AI assistant recognized for clear technical writing, code refactoring, and Artifacts previews.",
    overview:
      "Claude is Anthropic's AI workspace focused on thoughtful prose, large-document comprehension, and software engineering collaboration. Users can organize reference materials in Projects and inspect generated code or diagrams in a live Artifacts side panel.",
    category: "ai-writing",
    category_name: "AI Writing",
    official_url: "https://claude.ai",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Free tier available with session limits; Pro, Max, Team, and Enterprise plans listed on claude.ai.",
    free_plan_limits:
      "Free accounts use rolling five-hour message quotas that reset based on conversation length and attachment size.",
    supported_platforms: ["Web", "iOS", "Android", "macOS", "Windows"],
    audiences: ["Developers", "Freelancers", "Content Creators", "Small Businesses"],
    features: [
      "Large context window suited for multi-page briefs and codebase snippets",
      "Artifacts pane for previewing structured documents, SVGs, and interactive UI drafts",
      "Projects feature for keeping persistent reference files and custom instructions"
    ],
    limitations: [
      "Long conversations consume context window quota faster under rolling rate caps",
      "Built-in video or photorealistic image generation is outside core product scope"
    ],
    advantages: [
      "Natural editorial writing cadence with minimal filler when prompted well",
      "Strong structured reasoning over dense technical documents"
    ],
    disadvantages: [
      "Rolling usage caps can pause long coding or research sessions unexpectedly",
      "Requires external tools for image or audio generation"
    ],
    screenshots: [],
    alternatives: ["chatgpt", "cursor", "perplexity"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Verified against Anthropic official product documentation.",
    featured: true,
    recently_verified: true
  },
  {
    id: "cursor",
    name: "Cursor",
    slug: "cursor",
    vendor: "Anysphere",
    description:
      "AI-native code editor built on VS Code ergonomics with repository indexing and multi-file diff review.",
    overview:
      "Cursor forks Visual Studio Code to embed repository-scale AI assistance directly into the editing workflow. Developers retain existing VS Code extensions and keybindings while using inline edits, multi-file composer workflows, and codebase semantic search.",
    category: "ai-coding",
    category_name: "AI Coding",
    official_url: "https://www.cursor.com",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Hobby free tier plus Pro and Business subscriptions published on cursor.com.",
    free_plan_limits:
      "Hobby tier provides limited starter completions and slow/capped premium model requests.",
    supported_platforms: ["macOS", "Windows", "Linux"],
    audiences: ["Developers", "Freelancers"],
    features: [
      "Full codebase indexing for repository-aware context retrieval",
      "Inline multi-file diff previews keeping developer approval in control",
      "Compatible with standard VS Code themes, settings, and extensions"
    ],
    limitations: [
      "Generated code still demands automated tests, linting, and security review",
      "Fast flagship model usage counts against monthly plan allowances"
    ],
    advantages: [
      "Familiar desktop IDE ergonomics minimize migration friction from VS Code",
      "Tight integration between file diffs, terminal errors, and chat context"
    ],
    disadvantages: [
      "Cloud model routing requires reviewing enterprise privacy settings for sensitive codebases",
      "Heavy agentic sessions quickly exhaust monthly fast-request pools"
    ],
    screenshots: [],
    alternatives: ["github-copilot", "claude", "ollama"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Checked against Cursor public documentation and pricing overview.",
    featured: true,
    recently_verified: true
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    slug: "github-copilot",
    vendor: "GitHub",
    description:
      "AI pair programmer integrated inside VS Code, JetBrains, Xcode, Neovim, and GitHub pull requests.",
    overview:
      "GitHub Copilot brings inline code completion, IDE chat, CLI suggestions, and pull-request review assistance directly into existing developer environments without requiring a fork or IDE switch.",
    category: "ai-coding",
    category_name: "AI Coding",
    official_url: "https://github.com/features/copilot",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Copilot Free tier plus Pro, Business, and Enterprise plans published on github.com.",
    free_plan_limits:
      "Copilot Free includes capped monthly code completions and chat messages.",
    supported_platforms: ["VS Code", "JetBrains", "Web", "CLI"],
    audiences: ["Developers", "Students", "Freelancers"],
    features: [
      "Native extensions across major IDEs without replacing your editor",
      "Multi-model selection inside IDE chat and pull-request summaries",
      "Verified free student/open-source maintainer eligibility programs via GitHub"
    ],
    limitations: [
      "Cross-IDE feature parity varies slightly between VS Code and JetBrains plugins",
      "Inline suggestions still require manual correctness and license checks"
    ],
    advantages: [
      "Zero disruption to existing JetBrains, Neovim, or VS Code setups",
      "Native GitHub repository, issue, and pull request integration"
    ],
    disadvantages: [
      "Enterprise policy controls require Business or Enterprise organization plans",
      "Some multi-file editing workflows mature faster in VS Code than other IDEs"
    ],
    screenshots: [],
    alternatives: ["cursor", "claude", "ollama"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Verified against GitHub Copilot public feature and plan documentation.",
    featured: false,
    recently_verified: true
  },
  {
    id: "ollama",
    name: "Ollama",
    slug: "ollama",
    vendor: "Ollama",
    description:
      "Open-source local runtime for downloading and running open-weight LLMs directly on your own computer.",
    overview:
      "Ollama packages open-weight models into a simple CLI and desktop runtime with a local REST API, letting developers, students, and privacy-focused teams experiment offline without per-token cloud API fees.",
    category: "ai-coding",
    category_name: "AI Coding",
    official_url: "https://ollama.com",
    pricing_type: "open-source",
    pricing_verified: true,
    pricing_info:
      "MIT-licensed open-source software free to install and run locally on personal hardware.",
    free_plan_limits:
      "No SaaS usage quotas; performance and context length depend strictly on your local RAM/GPU.",
    supported_platforms: ["macOS", "Windows", "Linux", "Self-Hosted"],
    audiences: ["Developers", "Students", "Freelancers"],
    features: [
      "Single-command local setup for open-weight coding and chat models",
      "OpenAI-compatible local API endpoint for offline apps and editors",
      "Complete local data privacy with zero external cloud telemetry required"
    ],
    limitations: [
      "Larger high-capability models require substantial unified memory or VRAM",
      "Smaller local models typically trail top cloud frontier models on complex reasoning"
    ],
    advantages: [
      "Zero recurring subscription fee and full offline execution",
      "Ideal sandbox for learning API integration without cloud API bills"
    ],
    disadvantages: [
      "Hardware constraints limit speed on older laptops without dedicated GPUs",
      "Requires basic command-line comfort for custom model configuration"
    ],
    screenshots: [],
    alternatives: ["cursor", "github-copilot", "n8n"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Verified against Ollama GitHub repository and official documentation.",
    featured: false,
    recently_verified: true
  },
  {
    id: "perplexity",
    name: "Perplexity",
    slug: "perplexity",
    vendor: "Perplexity AI",
    description:
      "Citation-backed AI answer engine combining live web retrieval with concise readable summaries.",
    overview:
      "Perplexity replaces multi-tab search sifting with synthesized answers linked to numbered source citations. Users can focus searches on academic literature or public web discussions and ask follow-up questions in context.",
    category: "ai-productivity",
    category_name: "AI Productivity",
    official_url: "https://www.perplexity.ai",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Free search tier available; Pro subscriptions expand Pro Search runs and file analysis.",
    free_plan_limits:
      "Standard web search is unlimited; Pro multi-step deep research searches are limited daily on free accounts.",
    supported_platforms: ["Web", "iOS", "Android", "macOS"],
    audiences: ["Students", "Digital Marketers", "YouTubers", "Content Creators"],
    features: [
      "Inline numbered source links alongside every synthesized claim",
      "Search focus toggles for academic papers, social threads, and web sources",
      "Shareable thread summaries for quick team research handoffs"
    ],
    limitations: [
      "Summary accuracy still reflects the quality of retrieved public web pages",
      "Primary sources must be opened before citing figures in published articles"
    ],
    advantages: [
      "Faster initial literature and topic discovery than opening ten browser tabs",
      "Immediate visibility into cited source domains"
    ],
    disadvantages: [
      "Can occasionally misinterpret paywalled or nuanced statistics from snippets",
      "Less suited for long-form creative fiction than dedicated writing models"
    ],
    screenshots: [],
    alternatives: ["notebooklm", "chatgpt", "claude"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Checked against Perplexity public documentation and FAQ.",
    featured: true,
    recently_verified: true
  },
  {
    id: "notebooklm",
    name: "NotebookLM",
    slug: "notebooklm",
    vendor: "Google",
    description:
      "Source-grounded AI research notebook answering strictly from your uploaded PDFs, docs, and links.",
    overview:
      "Google NotebookLM creates dedicated research notebooks bound to user-supplied materials such as lecture slides, research papers, and transcripts. Every answer includes inline passage citations and optional Audio Overviews.",
    category: "ai-productivity",
    category_name: "AI Productivity",
    official_url: "https://notebooklm.google.com",
    pricing_type: "free",
    pricing_verified: true,
    pricing_info:
      "Available free with a Google account; expanded Workspace/Plus limits offered separately.",
    free_plan_limits:
      "Subject to per-notebook source count and daily audio overview generation limits published in Google help docs.",
    supported_platforms: ["Web"],
    audiences: ["Students", "YouTubers", "Content Creators", "AI Beginners"],
    features: [
      "Passage-level citations jumping directly to exact sections inside uploaded sources",
      "Automated study guides, FAQs, timelines, and two-host Audio Overviews",
      "Keeps answers anchored inside your reference notebook"
    ],
    limitations: [
      "Not designed as an open-web discovery engine for breaking news",
      "No dedicated offline mode; requires an active Google account"
    ],
    advantages: [
      "Significantly lowers open-web hallucination risk when studying supplied documents",
      "Strong value for students and YouTubers digesting long source packets"
    ],
    disadvantages: [
      "Web-only experience without standalone desktop installers",
      "Audio Overviews still need verification against primary notes"
    ],
    screenshots: [],
    alternatives: ["perplexity", "claude", "glean"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Verified against Google NotebookLM official help documentation.",
    featured: false,
    recently_verified: true
  },
  {
    id: "glean",
    name: "Glean",
    slug: "glean",
    vendor: "Glean Technologies",
    description:
      "Enterprise AI workplace search and assistant indexing company docs, tickets, and chat tools with permissions.",
    overview:
      "Glean connects across enterprise knowledge repositories such as Slack, Google Workspace, Jira, and Confluence to provide permission-aware answers for larger organizations.",
    category: "ai-productivity",
    category_name: "AI Productivity",
    official_url: "https://www.glean.com",
    pricing_type: "not-verified",
    pricing_verified: false,
    supported_platforms: ["Web", "Enterprise Cloud"],
    audiences: ["Small Businesses", "Developers"],
    features: [
      "Permission-aware enterprise connectors across SaaS knowledge tools",
      "Unified company search paired with Q&A synthesis"
    ],
    limitations: [
      "Public self-serve pricing and trial limits are not published without enterprise sales contact",
      "Targeted at organizations rather than individual beginners or solo creators"
    ],
    advantages: [
      "Designed around enterprise access-control inheritance across workplace apps"
    ],
    disadvantages: [
      "Pricing transparency is limited because quotes depend on seat count and deployment scope",
      "Overkill for solo freelancers or personal study workflows"
    ],
    screenshots: [],
    alternatives: ["notebooklm", "perplexity"],
    last_verified: "2026-12-03",
    verification_status: "unverified",
    editorial_status: "published",
    verification_note:
      "Listed from public overview; pricing and feature depth remain unverified due to custom enterprise quoting.",
    featured: false,
    recently_verified: false
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    slug: "elevenlabs",
    vendor: "ElevenLabs",
    description:
      "Speech synthesis, voice dubbing, and audio cleanup suite tailored for narration and video localization.",
    overview:
      "ElevenLabs enables creators, educators, and media teams to generate natural-cadence voiceovers, translate spoken tracks across languages, isolate clean vocals, and fine-tune script delivery inside a multi-track Projects workspace.",
    category: "ai-audio",
    category_name: "AI Audio",
    official_url: "https://elevenlabs.io",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Free monthly character allowance; paid Creator, Pro, and Scale tiers unlock commercial licensing.",
    free_plan_limits:
      "Free tier excludes commercial use, requires attribution per vendor terms, and restricts instant voice cloning.",
    supported_platforms: ["Web", "API"],
    audiences: ["YouTubers", "Content Creators", "Digital Marketers"],
    features: [
      "Expressive multilingual text-to-speech and automatic video dubbing",
      "Long-form Projects studio for chapter pacing and single-line retakes",
      "Voice Isolator and text-to-sound-effects generator"
    ],
    limitations: [
      "Re-generating tricky pronunciations consumes character credits repeatedly",
      "YouTubers must upgrade off the free plan for commercial monetization rights"
    ],
    advantages: [
      "Realistic conversational cadence and pacing controls for long tutorials",
      "Fast multi-language localization workflow for global audiences"
    ],
    disadvantages: [
      "Credit-based billing makes heavy iteration noticeably expensive",
      "Strict consent verification rules rightly limit arbitrary voice replication"
    ],
    screenshots: [],
    alternatives: ["descript", "runway"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Checked against ElevenLabs official platform docs and commercial terms.",
    featured: true,
    recently_verified: true
  },
  {
    id: "midjourney",
    name: "Midjourney",
    slug: "midjourney",
    vendor: "Midjourney",
    description:
      "Generative image studio acclaimed for editorial illustration quality, lighting coherence, and moodboards.",
    overview:
      "Midjourney generates stylized illustrations, concept environments, and photographic aesthetics through both its dedicated Web Editor and Discord interface, offering granular style references, region variation, and upscaling.",
    category: "ai-image",
    category_name: "AI Image",
    official_url: "https://www.midjourney.com",
    pricing_type: "paid",
    pricing_verified: true,
    pricing_info:
      "Subscription-only tiers (Basic through Mega) listed on midjourney.com; no ongoing free tier.",
    supported_platforms: ["Web", "Discord"],
    audiences: ["Content Creators", "YouTubers", "Digital Marketers"],
    features: [
      "Strong lighting, framing, and stylistic cohesion across creative prompts",
      "Web canvas editor supporting inpainting, pan/zoom, and style references",
      "Moodboard collections for repeating a consistent visual aesthetic"
    ],
    limitations: [
      "Requires a paid subscription before generating images",
      "Detailed text lettering or precise brand logos still require external design tools"
    ],
    advantages: [
      "High out-of-the-box visual composition quality with concise prompts",
      "Browser editor removes the need to rely solely on Discord bot commands"
    ],
    disadvantages: [
      "No free evaluation plan for casual experimentation",
      "Generated images on lower plans may default to public gallery visibility unless Stealth Mode tier is purchased"
    ],
    screenshots: [],
    alternatives: ["comfyui", "canva-magic-studio", "runway"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Verified against Midjourney public subscription documentation.",
    featured: true,
    recently_verified: false
  },
  {
    id: "comfyui",
    name: "ComfyUI",
    slug: "comfyui",
    vendor: "Comfy Org",
    description:
      "Open-source node-based workflow engine for running Stable Diffusion, Flux, and local media pipelines.",
    overview:
      "ComfyUI provides an extensible node graph architecture for local image and video diffusion models, allowing creators and technical artists to chain ControlNet, upscalers, LoRAs, and reproducible JSON workflows on their own hardware.",
    category: "ai-image",
    category_name: "AI Image",
    official_url: "https://www.comfy.org",
    pricing_type: "open-source",
    pricing_verified: true,
    pricing_info:
      "GPL-licensed open-source software free to run locally; optional third-party cloud GPU hosting exists separately.",
    free_plan_limits:
      "No software paywalls; generation speed and resolution depend strictly on local GPU VRAM.",
    supported_platforms: ["Windows", "macOS", "Linux", "Self-Hosted"],
    audiences: ["Developers", "Content Creators"],
    features: [
      "Shareable node graphs capturing exact seeds, samplers, and conditioning steps",
      "Supports ControlNet, LoRAs, inpainting, and modern open-weight image/video models",
      "Local execution without cloud subscription lock-in"
    ],
    limitations: [
      "Steeper node-graph learning curve for non-technical AI beginners",
      "Requires compatible local GPU hardware or manual cloud GPU setup"
    ],
    advantages: [
      "Complete reproducibility and deep pipeline control at zero software cost",
      "Vast community node ecosystem supporting newly released open weights rapidly"
    ],
    disadvantages: [
      "Intimidating visual wiring interface compared to consumer web tools",
      "Custom community nodes can create Python dependency conflicts if unpinned"
    ],
    screenshots: [],
    alternatives: ["midjourney", "canva-magic-studio"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Checked against ComfyUI public repository and docs.",
    featured: false,
    recently_verified: true
  },
  {
    id: "runway",
    name: "Runway",
    slug: "runway",
    vendor: "Runway AI",
    description:
      "Browser-based generative video suite offering text-to-video, image-to-video, and AI motion tools.",
    overview:
      "Runway pairs generative video models with a multi-track browser editor, helping filmmakers and YouTube creators generate B-roll clips, control camera movement, remove backgrounds, and stylize shots.",
    category: "ai-video",
    category_name: "AI Video",
    official_url: "https://runwayml.com",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "One-time starter credits on free signup; monthly credit tiers scale output resolution and watermark removal.",
    free_plan_limits:
      "Starter free credits are non-renewing and exports include resolution/watermark restrictions.",
    supported_platforms: ["Web", "iOS"],
    audiences: ["YouTubers", "Content Creators", "Digital Marketers"],
    features: [
      "Text-to-video and image-to-video generation with motion/camera controls",
      "Video background removal, inpainting, and audio lip-sync utilities",
      "Web-based multi-track editor eliminating heavy desktop installs"
    ],
    limitations: [
      "High-definition video generations burn credits quickly during trial iterations",
      "Free starter credits do not renew monthly"
    ],
    advantages: [
      "Combines generative clips and practical post-production cleanup in one browser tab",
      "Helpful camera control presets for short creator B-roll"
    ],
    disadvantages: [
      "Multi-take prompt tuning can inflate real monthly costs beyond entry plans",
      "Complex human hand/object physics still degrade across longer shots"
    ],
    screenshots: [],
    alternatives: ["descript", "midjourney"],
    last_verified: "2026-12-03",
    verification_status: "partially-verified",
    editorial_status: "published",
    verification_note:
      "Core capabilities verified via Runway help center; exact per-second model credit burn rates vary by model release.",
    featured: false,
    recently_verified: true
  },
  {
    id: "descript",
    name: "Descript",
    slug: "descript",
    vendor: "Descript",
    description:
      "Text-driven video and podcast editor featuring transcript editing, filler-word removal, and eye-contact correction.",
    overview:
      "Descript transcribes recorded footage into an editable document so creators can trim pauses, delete filler words, mix audio tracks, and publish captioned social clips as easily as editing a text doc.",
    category: "ai-video",
    category_name: "AI Video",
    official_url: "https://www.descript.com",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Free tier with limited monthly transcription hours; paid Creator and Business plans on descript.com.",
    free_plan_limits:
      "Free accounts cap monthly transcription minutes, export resolution (720p), and watermark-free exports.",
    supported_platforms: ["Web", "macOS", "Windows"],
    audiences: ["YouTubers", "Content Creators", "Digital Marketers", "Freelancers"],
    features: [
      "Edit video and audio timelines directly by deleting words in the transcript",
      "One-click filler-word removal and Studio Sound vocal enhancement",
      "Automated dynamic social captions and clip framing"
    ],
    limitations: [
      "Precision color grading and complex VFX remain stronger in dedicated NLEs",
      "Free plan exports carry resolution/watermark limitations"
    ],
    advantages: [
      "Dramatically speeds up rough cuts for talking-head YouTube videos and podcasts",
      "Low learning curve compared to traditional timeline editors"
    ],
    disadvantages: [
      "Cloud transcription sync requires reliable internet connectivity",
      "Heavy timeline projects can occasionally feel sluggish in browser mode"
    ],
    screenshots: [],
    alternatives: ["runway", "elevenlabs"],
    last_verified: "2026-12-03",
    verification_status: "partially-verified",
    editorial_status: "published",
    verification_note:
      "Product workflow and tier bounds checked against Descript docs; free-tier export rules subject to vendor updates.",
    featured: false,
    recently_verified: false
  },
  {
    id: "canva-magic-studio",
    name: "Canva Magic Studio",
    slug: "canva-magic-studio",
    vendor: "Canva",
    description:
      "Marketing and visual layout platform integrating brand templates with AI resizing, copy, and photo edits.",
    overview:
      "Canva Magic Studio brings AI design tools—such as Magic Resize, Background Remover, Magic Write, and image generation—directly inside Canva's drag-and-drop template workspace built for non-designers and marketing teams.",
    category: "ai-marketing",
    category_name: "AI Marketing",
    official_url: "https://www.canva.com/magic/",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Core design templates are free; most Magic Studio AI features require Canva Pro or Teams.",
    free_plan_limits:
      "Free accounts receive strictly limited lifetime trial uses of Magic Write and select AI media tools.",
    supported_platforms: ["Web", "iOS", "Android", "macOS", "Windows"],
    audiences: ["Small Businesses", "Digital Marketers", "YouTubers", "AI Beginners"],
    features: [
      "Instant channel resizing across YouTube thumbnails, Instagram, and LinkedIn layouts",
      "Non-destructive background removal, magic eraser, and brand-font kits",
      "Collaborative comment and approval workflows for small marketing teams"
    ],
    limitations: [
      "Most high-utility AI editing actions sit behind Canva Pro paywalls",
      "Less suited for custom vector illustration compared to Figma or Illustrator"
    ],
    advantages: [
      "Fastest path from raw idea to publish-ready marketing graphics for beginners",
      "Crisp editable typography solves AI image generators' text weaknesses"
    ],
    disadvantages: [
      "Heavy template reliance requires customization to stand out visually",
      "Free-tier AI generation allowances deplete quickly"
    ],
    screenshots: [],
    alternatives: ["midjourney", "comfyui"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Checked against Canva Magic Studio official feature documentation.",
    featured: false,
    recently_verified: false
  },
  {
    id: "n8n",
    name: "n8n",
    slug: "n8n",
    vendor: "n8n GmbH",
    description:
      "Source-available visual workflow automation tool linking APIs, webhooks, databases, and LLM nodes.",
    overview:
      "n8n lets technical freelancers, developers, and operations teams connect hundreds of SaaS tools with AI agent/LLM steps via an intuitive node canvas—either self-hosted on your own server or via managed n8n Cloud.",
    category: "ai-automation",
    category_name: "AI Automation",
    official_url: "https://n8n.io",
    pricing_type: "freemium",
    pricing_verified: true,
    pricing_info:
      "Free self-hostable Community Edition (Fair-Code license); managed cloud subscriptions on n8n.io.",
    free_plan_limits:
      "Self-hosted Community Edition is unlimited by execution count on your own infrastructure; cloud trials are time-limited.",
    supported_platforms: ["Web", "Docker", "Self-Hosted"],
    audiences: ["Developers", "Small Businesses", "Freelancers"],
    features: [
      "400+ prebuilt integrations paired with custom JavaScript/Python code nodes",
      "Native AI LangChain/LLM nodes for routing, summarization, and structured JSON extraction",
      "Full self-hosting control over credentials and execution logs"
    ],
    limitations: [
      "Self-hosting requires basic Docker/VPS administration",
      "Autonomous multi-step AI chains require strict fallback handling and API spend caps"
    ],
    advantages: [
      "Far lower recurring execution cost at scale when self-hosted compared to per-task SaaS tools",
      "Blends visual flows seamlessly with real code when edge cases arise"
    ],
    disadvantages: [
      "Steeper initial setup for non-technical small business owners",
      "Fair-Code Sustainable Use License restricts reselling n8n as a hosted multi-tenant SaaS"
    ],
    screenshots: [],
    alternatives: ["ollama", "cursor"],
    last_verified: "2026-12-03",
    verification_status: "verified",
    editorial_status: "published",
    verification_note: "Verified against official n8n docs and Sustainable Use License overview.",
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
    compared_tool_slugs: ["claude", "chatgpt"],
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
    verdict_note: "Comparison reflects official feature matrices; timed head-to-head benchmarks scheduled for Phase 4.",
    last_verified: "2026-12-03"
  },
  {
    id: "cmp-perplexity-notebooklm",
    title: "Perplexity vs. NotebookLM",
    slug: "perplexity-vs-notebooklm",
    summary:
      "When to choose live citation-backed web discovery versus strict source-grounded analysis over your own uploaded files.",
    compared_tools: ["Perplexity", "NotebookLM"],
    compared_tool_slugs: ["perplexity", "notebooklm"],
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
    compared_tool_slugs: ["midjourney", "canva-magic-studio"],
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
    related_tool_slugs: ["chatgpt", "claude", "cursor"],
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
    related_tool_slugs: ["perplexity", "notebooklm", "elevenlabs", "descript", "runway"],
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
    related_tool_slugs: ["canva-magic-studio", "chatgpt", "n8n", "midjourney"],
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

export function getToolBySlug(slug: string): AIToolRecord | undefined {
  return AI_TOOLS.find((tool) => tool.slug === slug);
}

export function getAlternativeTools(tool: AIToolRecord): AIToolRecord[] {
  const fromExplicit = tool.alternatives
    .map((slug) => getToolBySlug(slug))
    .filter((entry): entry is AIToolRecord => Boolean(entry));
  if (fromExplicit.length > 0) {
    return fromExplicit;
  }
  return AI_TOOLS.filter(
    (candidate) => candidate.category === tool.category && candidate.slug !== tool.slug
  ).slice(0, 3);
}

export function getRelatedComparisons(tool: AIToolRecord): ComparisonRecord[] {
  return POPULAR_COMPARISONS.filter((cmp) =>
    cmp.compared_tool_slugs.includes(tool.slug)
  );
}

export function getRelatedTutorials(tool: AIToolRecord): ArticleRecord[] {
  return LATEST_TUTORIALS.filter((article) =>
    article.related_tool_slugs.includes(tool.slug)
  );
}
