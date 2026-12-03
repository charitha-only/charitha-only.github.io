# Design System & Reusable Component Guide — AI Compass

**Tagline:** `Discover AI. Learn Faster. Create More.`

---

## 1. Visual Tokens (`app/globals.css`)

### Color Palette (Light Default + Dark Mode)
| Token | Light Mode | Dark Mode (`[data-theme="dark"]`) | Usage |
| --- | --- | --- | --- |
| `--surface-canvas` | `#f8fafc` | `#020617` | Page background |
| `--surface-card` | `#ffffff` | `#0f172a` | Cards, header, footer |
| `--surface-subtle` | `#f1f5f9` | `#1e293b` | Secondary surfaces, tags |
| `--border-hairline` | `#e2e8f0` | `#1e293b` | Default card borders |
| `--border-strong` | `#cbd5e1` | `#334155` | Interactive hover/input borders |
| `--ink-primary` | `#0f172a` | `#f8fafc` | Headings, primary copy |
| `--ink-secondary` | `#475569` | `#cbd5e1` | Descriptions, metadata |
| `--ink-muted` | `#64748b` | `#94a3b8` | Captions, dates |
| `--brand-primary` | `#1d4ed8` | `#3b82f6` | Eyebrows, focus outlines, accents |
| `--status-verified` | `#047857` | `#34d399` | Verification badges |

### Typography & Spacing
- **Sans Font:** `Plus Jakarta Sans` (`--font-plus-jakarta`)
- **Monospace Font:** `JetBrains Mono` (`--font-jetbrains-mono`) for status chips, verification stamps, reading times, and eyebrows.
- **Container Grid:** `max-w-6xl` (`1152px`), generous `py-14` (`56px`) section rhythm, `16px`/`20px` card padding.
- **Buttons:** `.ac-btn-primary` (min-height `42px` accessible target), `.ac-btn-secondary`.
- **Motion:** Subtle `150ms–180ms` CSS transitions with global `@media (prefers-reduced-motion: reduce)` override.

---

## 2. Reusable Component Catalog

| Component | File | Purpose |
| --- | --- | --- |
| `BrandLogo` | `components/brand-logo.tsx` | Text-based `AI Compass` lockup paired with custom geometric compass SVG mark |
| `Header` | `components/header.tsx` | Sticky accessible masthead (`Explore AI`, `Categories`, `Compare`, `Guides`, `Free Tools`, Search shortcut, `ThemeToggle`, mobile trigger) |
| `MobileNavigation` | `components/mobile-navigation.tsx` | Keyboard-escapable responsive drawer with 44px+ touch targets |
| `Footer` | `components/footer.tsx` | Three-column publication footer covering discovery + all 6 required trust/legal routes |
| `SearchBar` | `components/search-bar.tsx` | Accessible search field with instant clear button and keyboard submit handler |
| `SectionHeading` | `components/section-heading.tsx` | Consistent eyebrow, display heading, supporting lead, and optional right action |
| `CategoryCard` | `components/category-card.tsx` | Interactive category card (`aria-pressed`) filtering tools across the 8 homepage categories |
| `ToolCard` | `components/tool-card.tsx` | Tool card displaying pricing type, `VerificationBadge`, check date, official site link, and expandable features/limitations |
| `ArticleCard` | `components/article-card.tsx` | Tutorial guide card with category pill, reading time, audience fit, and expandable Key Takeaways |
| `ComparisonCard` | `components/comparison-card.tsx` | Side-by-side comparison card listing compared tools, audience fit, evaluation criteria, and collapsible matrix |
| `Breadcrumbs` | `components/breadcrumbs.tsx` | Accessible breadcrumb bar synchronized with `BreadcrumbList` JSON-LD |
| `EmptyState` | `components/empty-state.tsx` | Polite recovery state (`role="status"`) with explicit reset control when filters return zero items |
| `LoadingState` | `components/loading-state.tsx` | Accessible skeleton placeholder cards respecting `prefers-reduced-motion` |
| `VerificationBadge` | `components/verification-badge.tsx` | Displays explicit `cataloged`, `official-docs-verified`, or `hands-on-tested` tier |
| `ThemeToggle` | `components/theme-toggle.tsx` | Light/Dark mode switcher persisted cleanly in `localStorage` |
| `AdSlot` | `components/ad-slot.tsx` | Disabled-by-default AdSense slot boundary (`null` until real configuration active) |
| `FreeToolsWorkbench` | `components/free-tools-workbench.tsx` | Functional browser-side utilities (`Prompt Builder`, `Token Estimator`, `Subscription Calculator`) |
