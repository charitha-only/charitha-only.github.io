import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type EditorialReviewStatus =
  | "fact-check-pending"
  | "docs-checked"
  | "verified";

export interface AuthorProfile {
  name: string;
  role: string;
  bio: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface EditorialFrontmatter {
  title: string;
  description: string;
  category: string;
  kind: "guide" | "review";
  searchIntent: string;
  audience: string;
  author: AuthorProfile;
  publishedAt: string;
  updatedAt: string;
  factChecked: boolean;
  reviewStatus: EditorialReviewStatus;
  factCheckNotes: string;
  relatedToolSlugs: string[];
  relatedGuideSlugs?: string[];
  reviewedToolSlug?: string;
}

export interface EditorialEntry {
  slug: string;
  frontmatter: EditorialFrontmatter;
  content: string;
  readingTimeMinutes: number;
  headings: TocHeading[];
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractHeadings(markdownSource: string): TocHeading[] {
  const lines = markdownSource.split(/\r?\n/);
  const headings: TocHeading[] = [];
  let inCodeFence = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const h2 = /^##\s+(.+)$/.exec(trimmed);
    if (h2) {
      const clean = h2[1].replace(/`/g, "").trim();
      headings.push({ id: slugifyHeading(clean), text: clean, level: 2 });
      continue;
    }

    const h3 = /^###\s+(.+)$/.exec(trimmed);
    if (h3) {
      const clean = h3[1].replace(/`/g, "").trim();
      headings.push({ id: slugifyHeading(clean), text: clean, level: 3 });
    }
  }

  return headings;
}

export function estimateReadingTime(markdownSource: string): number {
  const plainText = markdownSource
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>\[\]()-]/g, " ");
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function getCollectionDir(kind: "guide" | "review"): string {
  return path.join(CONTENT_ROOT, kind === "guide" ? "guides" : "reviews");
}

export function getAllEditorialEntries(kind: "guide" | "review"): EditorialEntry[] {
  const dir = getCollectionDir(kind);
  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const entries = files.map((fileName) => {
    const slug = fileName.replace(/\.(mdx|md)$/, "");
    const rawFile = fs.readFileSync(path.join(dir, fileName), "utf8");
    const { data, content } = matter(rawFile);

    const frontmatter: EditorialFrontmatter = {
      title: String(data.title || slug),
      description: String(data.description || ""),
      category: String(data.category || "AI Guides"),
      kind,
      searchIntent: String(data.searchIntent || "Informational"),
      audience: String(data.audience || "Creators & AI Beginners"),
      author: {
        name: String(data.author?.name || "AI Compass Editorial Team"),
        role: String(data.author?.role || "Editorial Contributor"),
        bio: String(
          data.author?.bio ||
            "Researches AI tools using primary vendor documentation and transparent review checklists."
        )
      },
      publishedAt: String(data.publishedAt || "2026-12-03"),
      updatedAt: String(data.updatedAt || "2026-12-03"),
      factChecked: Boolean(data.factChecked),
      reviewStatus: (data.reviewStatus as EditorialReviewStatus) || "fact-check-pending",
      factCheckNotes: String(
        data.factCheckNotes ||
          "Draft requires human editorial fact-checking and vendor documentation check before sign-off."
      ),
      relatedToolSlugs: Array.isArray(data.relatedToolSlugs)
        ? data.relatedToolSlugs.map(String)
        : [],
      relatedGuideSlugs: Array.isArray(data.relatedGuideSlugs)
        ? data.relatedGuideSlugs.map(String)
        : [],
      reviewedToolSlug: data.reviewedToolSlug
        ? String(data.reviewedToolSlug)
        : undefined
    };

    return {
      slug,
      frontmatter,
      content,
      readingTimeMinutes: estimateReadingTime(content),
      headings: extractHeadings(content)
    };
  });

  return entries.sort((a, b) =>
    b.frontmatter.updatedAt.localeCompare(a.frontmatter.updatedAt)
  );
}

export function getEditorialEntryBySlug(
  kind: "guide" | "review",
  slug: string
): EditorialEntry | undefined {
  return getAllEditorialEntries(kind).find((entry) => entry.slug === slug);
}
