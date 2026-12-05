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
const errors = [];
let checkedLinks = 0;

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const dir = path.dirname(file);

  // Match href and src on local attributes (exclude <link rel="canonical"> and external http/https/mailto)
  const attrRegex = /<(?:a|link|script|img)\b[^>]*?\b(?:href|src)="([^"]+)"[^>]*>/gi;
  for (const match of html.matchAll(attrRegex)) {
    const tag = match[0];
    const target = match[1].trim();
    if (/rel="canonical"/i.test(tag)) continue;
    if (/^(https?:|mailto:|tel:|#|javascript:)/i.test(target)) continue;

    checkedLinks++;
    if (target.startsWith("/")) {
      errors.push(`[FORBIDDEN ROOT-ABSOLUTE PATH] ${file} -> "${target}"`);
      continue;
    }

    const cleanTarget = target.split("#")[0].split("?")[0];
    const resolved = path.resolve(dir, cleanTarget);
    if (!fs.existsSync(resolved)) {
      errors.push(`[BROKEN RELATIVE LINK] ${file} -> "${target}" (resolved: ${resolved})`);
    }
  }
}

console.log(`[check-links] Checked ${checkedLinks} relative links/assets across ${files.length} HTML files.`);
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("[check-links] PASS - 0 broken links and 0 root-absolute paths.");
