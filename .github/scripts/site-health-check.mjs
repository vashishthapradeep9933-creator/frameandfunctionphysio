/**
 * Daily 24x7 Cloud Site Health, SEO, AEO & GEO Verification Script
 * Runs in GitHub Actions (and locally via `node .github/scripts/site-health-check.mjs`).
 */
import fs from "node:fs";
import path from "node:path";

const SITE_URL = "https://frameandfunctionphysio.com";
const ROOT = process.cwd();

const errors = [];
const warnings = [];
const passed = [];

function checkFileExists(relPath) {
  const full = path.join(ROOT, relPath);
  return fs.existsSync(full) && fs.statSync(full).size > 0;
}

function auditLocalFiles() {
  const requiredFiles = [
    "index.html",
    "robots.txt",
    "sitemap.xml",
    "llms.txt",
    "logo.webp",
    "dr-gargi.webp",
    "favicon.svg",
  ];

  for (const file of requiredFiles) {
    if (checkFileExists(file)) {
      passed.push(`Local file present: \`${file}\``);
    } else {
      errors.push(`Missing or empty required file: \`${file}\``);
    }
  }

  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

  if (!/^<!DOCTYPE html>/i.test(html.trim())) {
    errors.push("`index.html` is missing `<!DOCTYPE html>` declaration.");
  } else {
    passed.push("`index.html` has valid `<!DOCTYPE html>` declaration.");
  }

  if (!/<html\s+lang="en-IN"/i.test(html)) {
    warnings.push("`index.html` missing `<html lang=\"en-IN\">`.");
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push("`index.html` is missing `<title>`.");
  } else {
    passed.push(`Title present (${titleMatch[1].trim().length} chars).`);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push("`index.html` is missing `<meta name=\"description\">`.");
  } else {
    passed.push(`Meta description present (${descMatch[1].trim().length} chars).`);
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/frameandfunctionphysio\.com\/"/i.test(html)) {
    errors.push("Canonical tag does not match `https://frameandfunctionphysio.com/`.");
  } else {
    passed.push("Canonical URL verified (`https://frameandfunctionphysio.com/`).");
  }

  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) {
    warnings.push(`Expected 1 <h1> in index.html, found ${h1Count}.`);
  } else {
    passed.push("Single `<h1>` verified.");
  }

  // Check duplicate HTML id attributes (ignoring inline <script> blocks)
  const htmlNoScripts = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  const idMatches = [...htmlNoScripts.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seenIds = new Set();
  const dupIds = new Set();
  for (const id of idMatches) {
    if (seenIds.has(id)) dupIds.add(id);
    seenIds.add(id);
  }
  if (dupIds.size > 0) {
    errors.push(`Duplicate HTML id(s) found: ${[...dupIds].join(", ")}`);
  } else {
    passed.push(`No duplicate HTML IDs (${seenIds.size} unique IDs).`);
  }

  // Validate all JSON-LD blocks
  const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldBlocks.length === 0) {
    errors.push("No JSON-LD structured data found in `index.html`.");
  } else {
    ldBlocks.forEach((m, idx) => {
      try {
        JSON.parse(m[1]);
        passed.push(`JSON-LD block #${idx + 1} parsed cleanly.`);
      } catch (err) {
        errors.push(`Invalid JSON-LD in block #${idx + 1}: ${err.message}`);
      }
    });
  }

  // Verify local asset references exist
  const assetRefs = [...htmlNoScripts.matchAll(/(?:src|href)="(\/(?:assets|img|logo|dr-gargi|favicon|apple-touch-icon)[^"]*)"/g)]
    .map((m) => m[1].slice(1));
  const missingAssets = [...new Set(assetRefs)].filter((rel) => !fs.existsSync(path.join(ROOT, rel)));
  if (missingAssets.length > 0) {
    errors.push(`Missing local assets referenced in index.html: ${missingAssets.join(", ")}`);
  } else {
    passed.push(`All ${new Set(assetRefs).size} referenced local assets exist on disk.`);
  }

  if (html.includes("[CONSULTANT_NAME]")) {
    warnings.push("Placeholder `[CONSULTANT_NAME]` still present in `index.html` (`#team` section).");
  }
}

async function auditLiveEndpoints() {
  const endpoints = [
    { path: "/", critical: true },
    { path: "/robots.txt", critical: true },
    { path: "/sitemap.xml", critical: true },
    { path: "/llms.txt", critical: false },
    { path: "/logo.webp", critical: true },
    { path: "/dr-gargi.webp", critical: true },
    { path: "/favicon.svg", critical: true },
  ];

  for (const ep of endpoints) {
    const url = `${SITE_URL}${ep.path}`;
    const start = Date.now();
    try {
      const res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        headers: { "User-Agent": "FrameAndFunction-HealthBot/1.0" },
      });
      const ms = Date.now() - start;
      if (res.ok) {
        passed.push(`Live HTTP ${res.status} (${ms} ms): ${url}`);
      } else if (ep.critical) {
        errors.push(`Live HTTP ${res.status} on critical URL: ${url}`);
      } else {
        warnings.push(`Live HTTP ${res.status} on optional URL: ${url}`);
      }
    } catch (err) {
      if (ep.critical) {
        errors.push(`Network error fetching ${url}: ${err.message}`);
      } else {
        warnings.push(`Network error fetching ${url}: ${err.message}`);
      }
    }
  }
}

async function main() {
  auditLocalFiles();
  await auditLiveEndpoints();

  const istTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour12: true });
  const status = errors.length > 0 ? "FAIL" : warnings.length > 0 ? "PASS WITH WARNINGS" : "PASS";

  const lines = [
    `# Frame & Function Daily Cloud Health Report`,
    ``,
    `- **Run Time (IST):** ${istTime}`,
    `- **Overall Status:** **${status}**`,
    `- **Site:** ${SITE_URL}`,
    ``,
    `## Errors (${errors.length})`,
    ...(errors.length ? errors.map((e) => `- ❌ ${e}`) : ["- None"]),
    ``,
    `## Warnings (${warnings.length})`,
    ...(warnings.length ? warnings.map((w) => `- ⚠️ ${w}`) : ["- None"]),
    ``,
    `## Passed Checks (${passed.length})`,
    ...passed.map((p) => `- ✅ ${p}`),
    ``,
  ];

  const report = lines.join("\n");
  console.log(report);

  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
  }
  fs.writeFileSync(path.join(ROOT, "health-report.md"), report, "utf8");

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}

main();
