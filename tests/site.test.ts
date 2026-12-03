import test from "node:test";
import assert from "node:assert/strict";
import {
  FOOTER_DISCOVERY_LINKS,
  FOOTER_GOVERNANCE_LINKS,
  PRIMARY_NAV,
  SITE_TAGLINE,
  isAdSenseConfigured,
  normalizeSiteUrl
} from "../lib/site.ts";

test("brand tagline matches specification", () => {
  assert.equal(SITE_TAGLINE, "Discover AI. Learn Faster. Create More.");
});

test("AdSense stays strictly disabled without explicit flag and valid ca-pub ID", () => {
  assert.equal(isAdSenseConfigured(undefined, undefined), false);
  assert.equal(isAdSenseConfigured("false", "ca-pub-1234567890123456"), false);
  assert.equal(isAdSenseConfigured("true", ""), false);
  assert.equal(isAdSenseConfigured("true", "invalid-id"), false);
  assert.equal(isAdSenseConfigured("true", "ca-pub-1234567890123456"), true);
});

test("normalizeSiteUrl removes trailing slashes", () => {
  assert.equal(normalizeSiteUrl("https://aicompass.org/"), "https://aicompass.org");
  assert.equal(normalizeSiteUrl("https://aicompass.org"), "https://aicompass.org");
});

test("header and footer contain required links without broken or missing trust routes", () => {
  assert.equal(PRIMARY_NAV.length, 5);
  assert.ok(FOOTER_DISCOVERY_LINKS.length >= 4);
  const legalHrefs = new Set<string>(FOOTER_GOVERNANCE_LINKS.map((l) => l.href));
  for (const requiredRoute of [
    "/about/",
    "/contact/",
    "/editorial-policy/",
    "/privacy-policy/",
    "/terms/",
    "/disclaimer/"
  ]) {
    assert.ok(legalHrefs.has(requiredRoute), `Missing required trust route: ${requiredRoute}`);
  }
});
