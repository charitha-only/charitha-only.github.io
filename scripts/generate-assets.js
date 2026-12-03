const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// 1. Brand Icon SVG (32x32)
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none">
  <rect width="32" height="32" rx="8" fill="#0F172A" />
  <circle cx="16" cy="16" r="10.25" stroke="#94A3B8" stroke-width="1.5" />
  <path d="M20.8 11.2L18 18L11.2 20.8L14 14L20.8 11.2Z" fill="#2563EB" stroke="#F8FAFC" stroke-width="1.2" stroke-linejoin="round" />
  <circle cx="16" cy="16" r="1.4" fill="#F8FAFC" />
</svg>
`;

fs.writeFileSync(path.join(publicDir, "icon.svg"), iconSvg, "utf8");
console.log("Created public/icon.svg");

// 2. Favicon (32x32 PNG-encoded ICO fallback)
sharp(Buffer.from(iconSvg))
  .resize(32, 32)
  .png()
  .toFile(path.join(publicDir, "favicon.ico"))
  .then(() => console.log("Created public/favicon.ico"))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

// 3. Social / Open Graph preview image (1200x630)
const ogSvg = `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg" fill="none">
  <rect width="1200" height="630" fill="#F8FAFC" />
  <rect x="48" y="48" width="1104" height="534" rx="24" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2" />
  <rect x="104" y="110" width="56" height="56" rx="14" fill="#0F172A" />
  <circle cx="132" cy="138" r="18" stroke="#94A3B8" stroke-width="2.5" />
  <path d="M140.5 129.5L135.5 141.5L123.5 146.5L128.5 134.5L140.5 129.5Z" fill="#2563EB" stroke="#F8FAFC" stroke-width="2" stroke-linejoin="round" />
  <text x="180" y="148" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="30" font-weight="800" fill="#0F172A">AI Compass</text>
  <text x="104" y="255" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="58" font-weight="800" fill="#0F172A">Discover AI. Learn Faster.</text>
  <text x="104" y="325" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="58" font-weight="800" fill="#1D4ED8">Create More.</text>
  <text x="104" y="395" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="26" font-weight="400" fill="#475569">Independent AI discovery, verification-labeled directory, comparisons, and tutorials.</text>
  <rect x="104" y="465" width="220" height="44" rx="10" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5" />
  <text x="128" y="493" font-family="ui-monospace, monospace" font-size="16" font-weight="600" fill="#047857">Official Docs Checked</text>
  <rect x="342" y="465" width="215" height="44" rx="10" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5" />
  <text x="366" y="493" font-family="ui-monospace, monospace" font-size="16" font-weight="600" fill="#1D4ED8">Zero Fake Ratings</text>
</svg>
`;

sharp(Buffer.from(ogSvg))
  .png()
  .toFile(path.join(publicDir, "og-image.png"))
  .then(() => console.log("Created public/og-image.png"))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
