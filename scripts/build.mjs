import fs from "node:fs";
import path from "node:path";

const DIST = "dist";
const COPY_DIRS = [
  "assets", "css", "js", "data", "recommend", "ranking", "airport",
  "review", "compare", "guides", "blog", "glossary",
  "about", "contact", "editorial-policy", "privacy-policy", "disclaimer"
];
const COPY_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "sitemap-index.xml",
  "f4a9c2e8b1d74e639a2f8c5e1b4d7a09.txt"
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of COPY_FILES) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(DIST, file));
  }
}

for (const dir of COPY_DIRS) {
  if (fs.existsSync(dir)) {
    fs.cpSync(dir, path.join(DIST, dir), { recursive: true });
  }
}

console.log("[build] Pure static HTML/CSS/JS copied to dist/ successfully.");
