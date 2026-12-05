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

const airports = JSON.parse(fs.readFileSync("data/airports.json", "utf8"));
const files = walkHtml(".");
const errors = [];

for (const a of airports) {
  if (!a.id || !a.name || !a.slug || !Array.isArray(a.plans) || a.plans.length === 0) {
    errors.push(`[INVALID AIRPORT RECORD] ${a.id || "unknown"}`);
  }
  if (!["tested", "official-data", "unverified"].includes(a.testStatus)) {
    errors.push(`[INVALID TEST STATUS] ${a.id} -> ${a.testStatus}`);
  }
}

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const textOnly = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (textOnly.length < 100) {
    errors.push(`[THIN/EMPTY PAGE] ${file} (text length: ${textOnly.length})`);
  }
}

console.log(`[validate-content] Validated ${airports.length} airport records and ${files.length} HTML pages.`);
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("[validate-content] PASS - All data records and page contents valid.");
