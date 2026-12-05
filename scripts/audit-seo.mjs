import fs from "node:fs";
import path from "node:path";

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "dist" || entry.name === "node_modules" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

const files = walkHtml(".");
const titles = new Map();
const errors = [];

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const is404 = path.basename(file) === "404.html";

  // 1. Title check
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[MISSING TITLE] ${file}`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`[DUPLICATE TITLE] "${t}" in ${file} and ${titles.get(t)}`);
    else titles.set(t, file);
  }

  // 2. Meta description check
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[MISSING DESCRIPTION] ${file}`);
  }

  // 3. H1 count check
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[H1 COUNT=${h1Matches.length}] ${file}`);
  }

  // 4. Canonical & Robots check
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
  if (!robotsMatch) {
    errors.push(`[MISSING ROBOTS] ${file}`);
  } else if (is404 && !robotsMatch[1].includes("noindex")) {
    errors.push(`[404 MUST BE NOINDEX] ${file}`);
  }

  if (!is404) {
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonMatch || !canonMatch[1].startsWith("https://pyvpn.blog/")) {
      errors.push(`[INVALID CANONICAL] ${file} -> ${canonMatch ? canonMatch[1] : "missing"}`);
    }
  }

  // 5. JSON-LD syntax check
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`[INVALID JSON-LD] ${file}: ${e.message}`);
    }
  }

  // 6. Template variables or localhost check
  if (/\{\{[^}]+\}\}/.test(html)) errors.push(`[UNREPLACED TEMPLATE VAR] ${file}`);
  if (/localhost|127\.0\.0\.1:4321/i.test(html)) errors.push(`[LOCALHOST REF] ${file}`);
}

// 7. Sitemap check
if (!fs.existsSync("sitemap-index.xml") || !fs.existsSync("sitemap.xml")) {
  errors.push("[MISSING SITEMAP] sitemap-index.xml or sitemap.xml missing");
} else {
  const sm = fs.readFileSync("sitemap.xml", "utf8");
  if (sm.includes("404")) errors.push("[SITEMAP CONTAINS 404]");
  if (!sm.includes("https://pyvpn.blog/")) errors.push("[SITEMAP MISSING DOMAIN]");
}

console.log(`[audit-seo] Checked ${files.length} HTML files.`);
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("[audit-seo] PASS - All SEO metadata, canonicals, H1, JSON-LD, and sitemaps valid.");
