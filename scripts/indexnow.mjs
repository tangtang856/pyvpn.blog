import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const HOST = "pyvpn.blog";
const KEY = process.env.INDEXNOW_KEY || "f4a9c2e8b1d74e639a2f8c5e1b4d7a09";
const KEY_FILE = `${KEY}.txt`;
const KEY_LOCATION = `https://${HOST}/${KEY_FILE}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

function verifyKeyFile() {
  if (!fs.existsSync(KEY_FILE)) {
    throw new Error(`IndexNow key file missing: ${KEY_FILE}`);
  }
  const content = fs.readFileSync(KEY_FILE, "utf8").trim();
  if (content !== KEY) {
    throw new Error(`IndexNow key file content mismatch. Expected ${KEY}, got ${content}`);
  }
}

function filePathToUrl(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  if (!norm.endsWith(".html") || norm === "404.html" || norm.startsWith("dist/")) return null;
  if (norm === "index.html") return `https://${HOST}/`;
  if (norm.endsWith("/index.html")) return `https://${HOST}/${norm.slice(0, -"index.html".length)}`;
  return `https://${HOST}/${norm}`;
}

function getChangedUrls() {
  try {
    const out = execSync("git diff --name-only HEAD~1 HEAD", { encoding: "utf8" });
    return out
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(filePathToUrl)
      .filter(Boolean);
  } catch {
    return [];
  }
}

async function submitWithRetry(urlList, maxRetries = 3) {
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList
  };

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      console.log(`[IndexNow] Attempt ${attempt} -> HTTP ${res.status} ${res.statusText}`);
      if (text) console.log(`[IndexNow] Response: ${text}`);
      if (res.ok) {
        console.log("[IndexNow] Note: HTTP 200/202 confirms URL receipt only, not guaranteed Bing indexing.");
        return;
      }
      if (res.status < 500 && res.status !== 429) {
        process.exitCode = 1;
        return;
      }
    } catch (err) {
      console.error(`[IndexNow] Attempt ${attempt} network error:`, err.message);
    }
    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, attempt * 1500));
    }
  }
  process.exitCode = 1;
}

async function main() {
  verifyKeyFile();
  const args = process.argv.slice(2);
  let urls = [];

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--url" && args[i + 1]) {
      urls.push(args[++i]);
    } else if (args[i] === "--urls" && args[i + 1]) {
      urls.push(...args[++i].split(",").map((s) => s.trim()).filter(Boolean));
    } else if (args[i] === "--changed") {
      urls.push(...getChangedUrls());
    }
  }

  if (args.length === 0) {
    urls = getChangedUrls();
  }

  urls = [...new Set(urls)];
  if (urls.length === 0) {
    console.log("[IndexNow] No changed or specified URLs to submit. Pass --url <url> or --urls <u1,u2>.");
    return;
  }

  console.log(`[IndexNow] Submitting ${urls.length} URL(s) for ${HOST}...`);
  await submitWithRetry(urls);
}

main();
