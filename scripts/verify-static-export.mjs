import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "out");

if (!fs.existsSync(OUT_DIR)) {
  console.error("ERROR: out/ directory does not exist. Run `npm run build` first.");
  process.exit(1);
}

function walkHtmlFiles(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(fullPath, files);
    } else if (entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }
  return files;
}

function resolveInternalHref(rawHref) {
  const withoutHash = rawHref.split("#")[0];
  const cleanPath = withoutHash.split("?")[0];
  if (!cleanPath || cleanPath === "/") {
    return path.join(OUT_DIR, "index.html");
  }
  const trimmed = cleanPath.replace(/^\/+/, "");
  const asDirectFile = path.join(OUT_DIR, trimmed);
  if (fs.existsSync(asDirectFile) && fs.statSync(asDirectFile).isFile()) {
    return asDirectFile;
  }
  const asIndexHtml = path.join(OUT_DIR, trimmed, "index.html");
  if (fs.existsSync(asIndexHtml)) {
    return asIndexHtml;
  }
  const asHtmlFile = path.join(OUT_DIR, `${trimmed}.html`);
  if (fs.existsSync(asHtmlFile)) {
    return asHtmlFile;
  }
  return null;
}

const htmlFiles = walkHtmlFiles(OUT_DIR);
const failures = [];
let checkedInternalLinks = 0;

for (const filePath of htmlFiles) {
  const relPath = path.relative(OUT_DIR, filePath);
  const html = fs.readFileSync(filePath, "utf8");

  if (!html.includes("<main")) {
    failures.push(`${relPath}: missing <main> landmark`);
  }
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) {
    failures.push(`${relPath}: expected exactly 1 <h1>, found ${h1Count}`);
  }
  if (!html.includes("<title>") || !html.includes('name="description"')) {
    failures.push(`${relPath}: missing <title> or meta description`);
  }
  if (!html.includes('rel="canonical"')) {
    failures.push(`${relPath}: missing canonical link`);
  }
  if (html.includes("adsbygoogle.js") || html.includes("class=\"adsbygoogle")) {
    failures.push(`${relPath}: AdSense script/markup must stay disabled in pre-approval build`);
  }

  // Check all internal href="/..." links (excluding _next static assets and mailto)
  const hrefMatches = html.matchAll(/href="(\/[^"]*)"/g);
  for (const match of hrefMatches) {
    const href = match[1];
    if (href.startsWith("/_next/") || href === "/icon.svg" || href === "/favicon.ico") {
      const assetPath = path.join(OUT_DIR, href.replace(/^\/+/, ""));
      if (!fs.existsSync(assetPath)) {
        failures.push(`${relPath}: missing static asset ${href}`);
      }
      continue;
    }
    checkedInternalLinks++;
    const resolved = resolveInternalHref(href);
    if (!resolved) {
      failures.push(`${relPath}: broken internal link "${href}"`);
    }
  }
}

for (const requiredFile of ["sitemap.xml", "robots.txt", "_headers", "og-image.png", "icon.svg"]) {
  if (!fs.existsSync(path.join(OUT_DIR, requiredFile))) {
    failures.push(`Missing required exported file out/${requiredFile}`);
  }
}

if (fs.existsSync(path.join(OUT_DIR, "ads.txt"))) {
  failures.push("Unexpected out/ads.txt found; fake ads.txt is prohibited.");
}

if (failures.length > 0) {
  console.error("Static export verification FAILED:");
  for (const err of failures) {
    console.error(" -", err);
  }
  process.exit(1);
}

console.log(
  `Static export check PASSED: ${htmlFiles.length} HTML files verified, ${checkedInternalLinks} internal links resolved with 0 broken links.`
);
