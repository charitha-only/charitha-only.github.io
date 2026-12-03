import test from "node:test";
import assert from "node:assert/strict";
import {
  estimateReadingTime,
  extractHeadings,
  getAllEditorialEntries,
  slugifyHeading
} from "../lib/mdx.ts";

test("MDX collections load guides and reviews cleanly with explicit fact-check flags", () => {
  const guides = getAllEditorialEntries("guide");
  const reviews = getAllEditorialEntries("review");

  assert.ok(guides.length >= 4, "Expected at least 4 initial guide drafts");
  assert.ok(reviews.length >= 2, "Expected at least 2 initial review drafts");

  for (const entry of [...guides, ...reviews]) {
    assert.ok(entry.frontmatter.title.length > 5);
    assert.ok(entry.frontmatter.description.length > 20);
    assert.ok(entry.frontmatter.searchIntent.length > 5);
    assert.ok(entry.frontmatter.author.name.length > 2);
    assert.ok(entry.readingTimeMinutes >= 1);
    assert.ok(entry.headings.length >= 2, `Expected TOC headings in ${entry.slug}`);
    assert.equal(
      entry.frontmatter.factChecked,
      false,
      `Draft ${entry.slug} should remain flagged for human fact-checking`
    );
  }
});

test("extractHeadings extracts h2 and h3 headings while ignoring code blocks", () => {
  const sample = [
    "## First Section",
    "```bash",
    "## Not a heading inside bash block",
    "```",
    "### Sub Section Detail"
  ].join("\n");

  const headings = extractHeadings(sample);
  assert.equal(headings.length, 2);
  assert.deepEqual(headings[0], {
    id: "first-section",
    text: "First Section",
    level: 2
  });
  assert.deepEqual(headings[1], {
    id: "sub-section-detail",
    text: "Sub Section Detail",
    level: 3
  });
});

test("slugifyHeading and estimateReadingTime produce deterministic results", () => {
  assert.equal(slugifyHeading("Why It Works: Part 1!"), "why-it-works-part-1");
  assert.ok(estimateReadingTime("word ".repeat(440)) >= 2);
});
