import test from "node:test";
import assert from "node:assert/strict";
import { AI_TOOLS } from "../lib/catalog.ts";
import {
  collectSupportedPlatforms,
  filterAndSortTools
} from "../lib/directory.ts";

test("directory search filters by tool name and description", () => {
  const byName = filterAndSortTools(AI_TOOLS, {
    query: "Claude",
    category: "all",
    pricing: "all",
    platform: "all",
    sortBy: "featured"
  });
  assert.ok(byName.some((t) => t.slug === "claude"));

  const byDesc = filterAndSortTools(AI_TOOLS, {
    query: "uploaded PDFs",
    category: "all",
    pricing: "all",
    platform: "all",
    sortBy: "featured"
  });
  assert.ok(byDesc.some((t) => t.slug === "notebooklm"));
});

test("directory pricing and category filters match expected records and empty state", () => {
  const openSource = filterAndSortTools(AI_TOOLS, {
    query: "",
    category: "all",
    pricing: "open-source",
    platform: "all",
    sortBy: "name-asc"
  });
  assert.ok(openSource.some((t) => t.slug === "ollama"));
  assert.ok(openSource.some((t) => t.slug === "comfyui"));

  const notVerified = filterAndSortTools(AI_TOOLS, {
    query: "",
    category: "all",
    pricing: "not-verified",
    platform: "all",
    sortBy: "featured"
  });
  assert.equal(notVerified.length, 1);
  assert.equal(notVerified[0]?.slug, "glean");

  const empty = filterAndSortTools(AI_TOOLS, {
    query: "nonexistent-ai-tool-xyz",
    category: "all",
    pricing: "all",
    platform: "all",
    sortBy: "featured"
  });
  assert.equal(empty.length, 0);
});

test("directory platform filter and sorting behave deterministically", () => {
  const platforms = collectSupportedPlatforms(AI_TOOLS);
  assert.ok(platforms.includes("Web"));
  assert.ok(platforms.includes("Linux"));

  const linuxTools = filterAndSortTools(AI_TOOLS, {
    query: "",
    category: "all",
    pricing: "all",
    platform: "Linux",
    sortBy: "name-asc"
  });
  assert.ok(linuxTools.length >= 3);
  for (let i = 1; i < linuxTools.length; i++) {
    assert.ok(
      linuxTools[i - 1].name.localeCompare(linuxTools[i].name) <= 0,
      "Expected alphabetical order"
    );
  }
});
