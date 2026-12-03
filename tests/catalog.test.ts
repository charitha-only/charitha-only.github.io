import test from "node:test";
import assert from "node:assert/strict";
import {
  AI_TOOLS,
  CATEGORIES,
  FREE_UTILITIES,
  LATEST_TUTORIALS,
  POPULAR_COMPARISONS
} from "../lib/catalog.ts";

test("categories cover all 8 required homepage pillars with unique slugs", () => {
  const slugs = new Set(CATEGORIES.map((c) => c.slug));
  assert.equal(CATEGORIES.length, 8);
  assert.equal(slugs.size, 8);
  for (const requiredSlug of [
    "ai-video",
    "ai-image",
    "ai-writing",
    "ai-audio",
    "ai-marketing",
    "ai-coding",
    "ai-productivity",
    "ai-automation"
  ]) {
    assert.ok(slugs.has(requiredSlug), `Missing category slug: ${requiredSlug}`);
  }
});

test("all AI tools have unique ids/slugs, valid https official URLs, and honest metadata", () => {
  const ids = new Set(AI_TOOLS.map((t) => t.id));
  const slugs = new Set(AI_TOOLS.map((t) => t.slug));
  const categorySlugs = new Set(CATEGORIES.map((c) => c.slug));

  assert.equal(ids.size, AI_TOOLS.length);
  assert.equal(slugs.size, AI_TOOLS.length);

  for (const tool of AI_TOOLS) {
    assert.match(tool.official_url, /^https:\/\//);
    assert.ok(categorySlugs.has(tool.category), `Invalid category for ${tool.slug}`);
    assert.ok(tool.features.length >= 2, `Missing features for ${tool.slug}`);
    assert.ok(tool.limitations.length >= 1, `Missing limitations for ${tool.slug}`);
    assert.match(tool.last_verified, /^\d{4}-\d{2}-\d{2}$/);
    assert.notEqual(
      tool.verification_status,
      "hands-on-tested",
      `Tool ${tool.slug} must not claim hands-on testing without recorded evaluation`
    );
  }
});

test("comparisons, tutorials, and free utilities contain valid curated entries", () => {
  assert.ok(POPULAR_COMPARISONS.length >= 3);
  assert.ok(LATEST_TUTORIALS.length >= 3);
  assert.equal(FREE_UTILITIES.length, 3);
});
