import test from "node:test";
import assert from "node:assert/strict";
import {
  SOCIAL_IMAGE_SIZES,
  buildStructuredPrompt,
  buildUtmUrl,
  calculateAspectRatio,
  formatRoughPrompt
} from "../lib/free-tools.ts";

test("buildStructuredPrompt validates blank task and builds structured sections", () => {
  const invalid = buildStructuredPrompt({
    category: "AI Writing & Editing",
    outputStyle: "Structured Bullet Points",
    taskDescription: "   ",
    requirements: ""
  });
  assert.ok(invalid.error);

  const valid = buildStructuredPrompt({
    category: "AI Video & YouTube",
    outputStyle: "Step-by-Step Tutorial",
    taskDescription: "Outline a 5-minute explainer video script",
    requirements: "Avoid hype\nKeep reading level clear"
  });
  assert.ok(valid.prompt);
  assert.match(valid.prompt, /# Role & Domain/);
  assert.match(valid.prompt, /- Avoid hype/);
  assert.match(valid.prompt, /Step-by-Step Tutorial/);
});

test("formatRoughPrompt splits constraints and formatting instructions deterministically", () => {
  const empty = formatRoughPrompt("   ");
  assert.ok(empty.error);

  const formatted = formatRoughPrompt(
    "Write a product FAQ for freelancers. Avoid buzzwords. Present as markdown bullet points."
  );
  assert.ok(formatted.sections);
  assert.match(formatted.sections.rendered, /## Objective/);
  assert.match(formatted.sections.rendered, /## Constraints/);
  assert.match(formatted.sections.rendered, /Avoid buzzwords/);
  assert.match(formatted.sections.rendered, /## Output Format/);
});

test("calculateAspectRatio detects standard 16:9, 9:16, 4:5, and rejects invalid input", () => {
  const hd = calculateAspectRatio(1920, 1080);
  assert.equal(hd.result?.simplifiedRatio, "16:9");
  assert.equal(hd.result?.orientation, "Landscape");

  const portrait = calculateAspectRatio(1080, 1350);
  assert.equal(portrait.result?.simplifiedRatio, "4:5");
  assert.equal(portrait.result?.orientation, "Portrait");

  const vertical = calculateAspectRatio(1080, 1920);
  assert.equal(vertical.result?.simplifiedRatio, "9:16");

  const badZero = calculateAspectRatio(0, 720);
  assert.ok(badZero.error);

  const badText = calculateAspectRatio("abc", "720");
  assert.ok(badText.error);
});

test("buildUtmUrl encodes parameters cleanly and blocks invalid/unsafe URLs", () => {
  const badProtocol = buildUtmUrl({
    websiteUrl: "javascript:alert(1)",
    source: "youtube",
    medium: "video",
    campaign: "launch"
  });
  assert.ok(badProtocol.error);

  const missingCampaign = buildUtmUrl({
    websiteUrl: "https://example.com/guide",
    source: "youtube",
    medium: "video",
    campaign: ""
  });
  assert.ok(missingCampaign.error);

  const valid = buildUtmUrl({
    websiteUrl: "https://example.com/guide?ref=top",
    source: "youtube",
    medium: "video description",
    campaign: "q4 launch",
    term: "ai tools",
    content: "cta-top"
  });
  assert.ok(valid.url);
  assert.match(valid.url, /ref=top/);
  assert.match(valid.url, /utm_source=youtube/);
  assert.match(valid.url, /utm_medium=video\+description/);
  assert.match(valid.url, /utm_content=cta-top/);
});

test("social media image size helper includes YouTube 1280x720 and core formats", () => {
  const ytThumb = SOCIAL_IMAGE_SIZES.find((s) => s.id === "yt-thumbnail");
  assert.ok(ytThumb);
  assert.equal(ytThumb.width, 1280);
  assert.equal(ytThumb.height, 720);
  assert.ok(SOCIAL_IMAGE_SIZES.length >= 10);
});
