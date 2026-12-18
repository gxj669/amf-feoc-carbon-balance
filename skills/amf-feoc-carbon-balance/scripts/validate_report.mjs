#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const [docsArg, resultsArg] = process.argv.slice(2);
if (!docsArg || !resultsArg) {
  console.error("Usage: node validate_report.mjs <docs-dir> <results-json>");
  process.exit(2);
}

const docsDir = path.resolve(docsArg);
const resultsPath = path.resolve(resultsArg);
const failures = [];

function fail(message) {
  failures.push(message);
}

function requireFile(relativePath) {
  const fullPath = path.join(docsDir, relativePath);
  if (!fs.existsSync(fullPath)) fail(`Missing required site file: ${relativePath}`);
  return fullPath;
}

const indexPath = requireFile("index.html");
requireFile("assets/styles.css");
const appPath = requireFile("assets/app.js");
requireFile("assets/results.js");
requireFile(".nojekyll");

if (!fs.existsSync(resultsPath)) {
  fail(`Missing results artifact: ${resultsPath}`);
  console.error(failures.join("\n"));
  process.exit(1);
}

let results;
try {
  results = JSON.parse(fs.readFileSync(resultsPath, "utf8"));
} catch (error) {
  fail(`Invalid results JSON: ${error.message}`);
  console.error(failures.join("\n"));
  process.exit(1);
}

if (!results.validation?.passed) fail("Analysis validation did not pass.");
if (!results.validation?.warnings?.length) {
  fail("Expected an explicit warning that document-derived benchmarks require verification.");
}
if (results.tables?.evidence?.length !== results.meta?.evidence_count) {
  fail("Evidence count does not match evidence table.");
}
if (results.tables?.benchmarks?.length !== results.meta?.benchmark_count) {
  fail("Benchmark count does not match benchmark table.");
}
if (results.tables?.methods?.length !== results.meta?.method_count) {
  fail("Method count does not match method table.");
}
if (results.tables?.scenarios?.length !== results.meta?.scenario_count) {
  fail("Scenario count does not match scenario table.");
}

for (const benchmark of results.tables?.benchmarks ?? []) {
  if (!benchmark.unit || !benchmark.denominator) {
    fail(`${benchmark.id} is missing a unit or denominator.`);
  }
}

for (const scenario of results.scenarios ?? []) {
  const expected =
    scenario.new_feoc +
    scenario.protected_maoc -
    scenario.priming_loss -
    scenario.reductive_release -
    scenario.leaching_loss;
  if (Math.abs(scenario.net - expected) > 1e-9) {
    fail(`${scenario.id} net balance does not reconcile.`);
  }
}

for (const method of results.methods ?? []) {
  const expected =
    0.35 * method.causal_link +
    0.3 * method.information_gain +
    0.2 * (6 - method.resource_burden) +
    0.15 * method.accessibility;
  if (Math.abs(method.priority_score - expected) > 0.011) {
    fail(`Method ${method.level} priority score does not match the published formula.`);
  }
}

const allocation = results.allocation;
const expectedCore =
  allocation.amf_levels *
  allocation.p_levels *
  allocation.redox_levels *
  allocation.time_levels *
  allocation.default_replicates;
const expectedSentinel =
  allocation.sentinel_levels * allocation.time_levels * allocation.default_replicates;
if (allocation.core_units !== expectedCore) fail("Core experimental-unit count does not reconcile.");
if (allocation.sentinel_units !== expectedSentinel) fail("Sentinel experimental-unit count does not reconcile.");
if (allocation.total_units !== expectedCore + expectedSentinel) fail("Total experimental-unit count does not reconcile.");

if (!fs.existsSync(indexPath)) {
  console.error(failures.join("\n"));
  process.exit(1);
}

const html = fs.readFileSync(indexPath, "utf8");
const app = fs.existsSync(appPath) ? fs.readFileSync(appPath, "utf8") : "";
const resultsJsPath = path.join(docsDir, "assets/results.js");

if (!html.includes('<html lang="zh-CN">')) fail("Page must declare Simplified Chinese.");
if (!html.includes('name="viewport"')) fail("Page is missing a responsive viewport declaration.");
if (!html.includes("skip-link")) fail("Page is missing a keyboard skip link.");
if (!html.includes("<noscript>")) fail("Page is missing a no-JavaScript fallback.");

for (const phrase of [
  "待全文核验",
  "文献",
  "情景假设",
  "设计评分",
  "下载取样计划 CSV",
  "净碳平衡",
]) {
  if (!`${html}\n${app}`.includes(phrase)) fail(`Required provenance/interface phrase is missing: ${phrase}`);
}

const requiredIds = [
  "scopeChart",
  "yearChart",
  "benchmarkGrid",
  "evidenceRows",
  "methodChart",
  "methodDetails",
  "netResult",
  "ledgerBars",
  "unitTotal",
  "downloadPlan",
];
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
for (const id of requiredIds) {
  if (!ids.has(id)) fail(`Missing required page element: #${id}`);
}

for (const match of app.matchAll(/byId\("([^"]+)"\)/g)) {
  if (!ids.has(match[1])) fail(`app.js queries a missing element: #${match[1]}`);
}

const localReferenceMatches = [
  ...html.matchAll(/\b(?:href|src)="([^"]+)"/g),
];
for (const match of localReferenceMatches) {
  const target = match[1];
  if (
    target.startsWith("#") ||
    target.startsWith("data:") ||
    target.startsWith("mailto:") ||
    target.startsWith("javascript:")
  ) {
    continue;
  }
  if (/^https?:\/\//i.test(target)) {
    fail(`Site should not depend on an external resource: ${target}`);
    continue;
  }
  const relative = target.split("#")[0].split("?")[0];
  if (relative && !fs.existsSync(path.join(docsDir, relative))) {
    fail(`Broken local asset reference: ${target}`);
  }
}

if (/\b(fetch|XMLHttpRequest|WebSocket|eval)\s*\(/.test(app)) {
  fail("Site JavaScript must work offline without fetch, XHR, WebSocket, or eval.");
}
const css = fs.readFileSync(path.join(docsDir, "assets/styles.css"), "utf8");
if (
  /https?:\/\//i.test(app) ||
  /@import\s+(?:url\()?["']?https?:\/\//i.test(css) ||
  /url\(\s*["']?https?:\/\//i.test(css)
) {
  fail("Local CSS/JS contains an external URL dependency.");
}

if (fs.existsSync(resultsJsPath)) {
  const js = fs.readFileSync(resultsJsPath, "utf8").trim();
  if (!js.startsWith("window.AMF_RESULTS = ") || !js.endsWith(";")) {
    fail("assets/results.js does not assign window.AMF_RESULTS.");
  } else {
    try {
      const payload = js.slice("window.AMF_RESULTS = ".length, -1);
      const browserData = JSON.parse(payload);
      if (browserData.meta.evidence_count !== results.meta.evidence_count) {
        fail("Browser data does not match results.json.");
      }
    } catch (error) {
      fail(`assets/results.js contains invalid embedded JSON: ${error.message}`);
    }
  }
}

if (failures.length) {
  console.error(`Report validation failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Report validation passed.");
console.log(
  `Checked: responsive shell, ${ids.size} element IDs, local assets, offline behavior, provenance labels, score formulas, carbon-ledger identities, and allocation math.`,
);
