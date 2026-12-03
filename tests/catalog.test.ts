import test from "node:test";
import assert from "node:assert/strict";
import {
  AI_TOOLS,
  CATEGORIES,
  FREE_UTILITIES,
  LATEST_TUTORIALS,
  POPULAR_COMPARISONS
} from "../lib/catalog.ts";

test("categories cover all 8 required pillars with unique slugs", () => {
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

test("all AI tools have unique ids/slugs, valid https URLs, and valid alternatives", () => {
  const ids = new Set(AI_TOOLS.map((t) => t.id));
  const slugs = new Set(AI_TOOLS.map((t) => t.slug));
  const categorySlugs = new Set(CATEGORIES.map((c) => c.slug));

  assert.equal(ids.size, AI_TOOLS.length);
  assert.equal(slugs.size, AI_TOOLS.length);

  for (const tool of AI_TOOLS) {
    assert.match(tool.official_url, /^https:\/\//);
    assert.ok(categorySlugs.has(tool.category), `Invalid category for ${tool.slug}`);
    assert.ok(tool.overview.length > 30, `Missing overview for ${tool.slug}`);
    assert.ok(tool.features.length >= 2, `Missing features for ${tool.slug}`);
    assert.ok(tool.limitations.length >= 1, `Missing limitations for ${tool.slug}`);
    assert.ok(tool.advantages.length >= 1, `Missing advantages for ${tool.slug}`);
    assert.ok(tool.disadvantages.length >= 1, `Missing disadvantages for ${tool.slug}`);
    assert.match(tool.last_verified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(
      ["verified", "partially-verified", "unverified", "draft"].includes(
        tool.verification_status
      )
    );
    for (const altSlug of tool.alternatives) {
      assert.ok(
        slugs.has(altSlug),
        `Unknown alternative slug "${altSlug}" on tool ${tool.slug}`
      );
    }
  }
});

test("directory covers all five pricing filter categories transparently", () => {
  const pricingTypes = new Set(AI_TOOLS.map((t) => t.pricing_type));
  for (const expected of ["free", "freemium", "paid", "open-source", "not-verified"]) {
    assert.ok(
      pricingTypes.has(expected as (typeof AI_TOOLS)[number]["pricing_type"]),
      `Expected at least one tool representing pricing type "${expected}"`
    );
  }
});

test("comparisons, tutorials, and free utilities contain valid curated entries", () => {
  assert.ok(POPULAR_COMPARISONS.length >= 3);
  assert.ok(LATEST_TUTORIALS.length >= 3);
  assert.equal(FREE_UTILITIES.length, 3);
});
