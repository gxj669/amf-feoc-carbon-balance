#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const [dataDirArg, outputArg] = process.argv.slice(2);
if (!dataDirArg || !outputArg) {
  console.error("Usage: node analyze_evidence.mjs <data-dir> <output-json>");
  process.exit(2);
}

const dataDir = path.resolve(dataDirArg);
const outputPath = path.resolve(outputArg);
const errors = [];
const warnings = [];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        quoted = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field.replace(/\r$/, ""));
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length || row.length) {
    row.push(field.replace(/\r$/, ""));
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }
  if (!rows.length) return [];
  const headers = rows.shift().map((value) => value.trim());
  return rows.map((values, index) => {
    if (values.length !== headers.length) {
      errors.push(`CSV row ${index + 2} has ${values.length} cells; expected ${headers.length}`);
    }
    return Object.fromEntries(headers.map((header, i) => [header, (values[i] ?? "").trim()]));
  });
}

function readTable(filename, requiredColumns) {
  const fullPath = path.join(dataDir, filename);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required table: ${filename}`);
    return [];
  }
  const rows = parseCsv(fs.readFileSync(fullPath, "utf8").replace(/^\uFEFF/, ""));
  if (!rows.length) {
    errors.push(`Table is empty: ${filename}`);
    return rows;
  }
  for (const column of requiredColumns) {
    if (!(column in rows[0])) errors.push(`${filename} is missing column: ${column}`);
  }
  return rows;
}

function numeric(value, context) {
  const number = Number(value);
  if (!Number.isFinite(number)) errors.push(`${context}: expected number, received "${value}"`);
  return number;
}

function uniqueBy(rows, key, table) {
  const seen = new Set();
  for (const row of rows) {
    if (!row[key]) errors.push(`${table}: empty ${key}`);
    if (seen.has(row[key])) errors.push(`${table}: duplicate ${key} "${row[key]}"`);
    seen.add(row[key]);
  }
}

function countBy(rows, key) {
  return Object.entries(
    rows.reduce((acc, row) => {
      acc[row[key]] = (acc[row[key]] || 0) + 1;
      return acc;
    }, {}),
  )
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, "zh-CN"));
}

function round(value, digits = 2) {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

const evidence = readTable("evidence.csv", [
  "id", "year", "authors", "journal", "theme", "claim_scope",
  "direct_amf_feoc", "main_claim", "transfer_use",
]);
const benchmarks = readTable("benchmarks.csv", [
  "id", "evidence_id", "metric", "value", "uncertainty", "unit",
  "denominator", "comparison_group", "caveat", "source_status",
]);
const methods = readTable("methods.csv", [
  "level", "name", "question", "primary_output", "recommended_tier",
  "causal_link", "information_gain", "resource_burden", "accessibility", "role_note",
]);
const scenarios = readTable("scenarios.csv", [
  "id", "name", "new_feoc", "protected_maoc", "priming_loss",
  "reductive_release", "leaching_loss", "interpretation",
]);
const factors = readTable("experiment_factors.csv", ["factor", "level", "role", "notes"]);

uniqueBy(evidence, "id", "evidence.csv");
uniqueBy(benchmarks, "id", "benchmarks.csv");
uniqueBy(methods, "level", "methods.csv");
uniqueBy(scenarios, "id", "scenarios.csv");

const evidenceIds = new Set(evidence.map((row) => row.id));
for (const row of benchmarks) {
  if (!evidenceIds.has(row.evidence_id)) {
    errors.push(`benchmarks.csv: ${row.id} references missing evidence ${row.evidence_id}`);
  }
  numeric(row.value, `benchmarks.csv:${row.id}.value`);
  if (row.uncertainty !== "") numeric(row.uncertainty, `benchmarks.csv:${row.id}.uncertainty`);
  if (!row.unit || !row.denominator) {
    errors.push(`benchmarks.csv:${row.id} must declare unit and denominator`);
  }
  if (row.source_status === "unverified_in_source") {
    warnings.push(`${row.id} is document-derived and still requires full-text/DOI verification.`);
  }
}

const methodsOut = methods.map((row) => {
  const causal = numeric(row.causal_link, `methods.csv:${row.level}.causal_link`);
  const info = numeric(row.information_gain, `methods.csv:${row.level}.information_gain`);
  const burden = numeric(row.resource_burden, `methods.csv:${row.level}.resource_burden`);
  const access = numeric(row.accessibility, `methods.csv:${row.level}.accessibility`);
  for (const [label, value] of [["causal_link", causal], ["information_gain", info], ["resource_burden", burden], ["accessibility", access]]) {
    if (value < 1 || value > 5) errors.push(`methods.csv:${row.level}.${label} must be 1–5`);
  }
  const score = 0.35 * causal + 0.30 * info + 0.20 * (6 - burden) + 0.15 * access;
  return {
    ...row,
    level: Number(row.level),
    causal_link: causal,
    information_gain: info,
    resource_burden: burden,
    accessibility: access,
    priority_score: round(score, 2),
    priority_rating: round(score / 5, 3),
  };
});
methodsOut.sort((a, b) => a.level - b.level);

const scenariosOut = scenarios.map((row) => {
  const newFeoc = numeric(row.new_feoc, `scenarios.csv:${row.id}.new_feoc`);
  const protectedMaoc = numeric(row.protected_maoc, `scenarios.csv:${row.id}.protected_maoc`);
  const priming = numeric(row.priming_loss, `scenarios.csv:${row.id}.priming_loss`);
  const reductive = numeric(row.reductive_release, `scenarios.csv:${row.id}.reductive_release`);
  const leaching = numeric(row.leaching_loss, `scenarios.csv:${row.id}.leaching_loss`);
  const gains = newFeoc + protectedMaoc;
  const losses = priming + reductive + leaching;
  return {
    ...row,
    new_feoc: newFeoc,
    protected_maoc: protectedMaoc,
    priming_loss: priming,
    reductive_release: reductive,
    leaching_loss: leaching,
    gains: round(gains, 2),
    losses: round(losses, 2),
    net: round(gains - losses, 2),
    retention_efficiency: gains === 0 ? null : round((gains - losses) / gains, 3),
  };
});

const directCount = evidence.filter((row) => row.direct_amf_feoc === "yes").length;
const yearCounts = countBy(evidence, "year").sort((a, b) => Number(a.label) - Number(b.label));
const scopeCounts = countBy(evidence, "claim_scope");
const themeCounts = countBy(evidence, "theme");
const journalCounts = countBy(evidence, "journal");
const tierCounts = countBy(methodsOut, "recommended_tier");
const factorCounts = ["core", "sentinel"].map((role) => ({
  label: role,
  count: factors.filter((row) => row.role === role).length,
  levels: factors.filter((row) => row.role === role).map((row) => row.level),
}));

const core = factors.filter((row) => row.role === "core");
const amfLevels = core.filter((row) => row.factor === "AMF").length;
const pLevels = core.filter((row) => row.factor === "P").length;
const redoxLevels = core.filter((row) => row.factor === "redox").length;
const timeLevels = core.filter((row) => row.factor === "time").length;
const sentinelLevels = factors.filter((row) => row.role === "sentinel").length;
const defaultReplicates = 5;
const allocation = {
  amf_levels: amfLevels,
  p_levels: pLevels,
  redox_levels: redoxLevels,
  time_levels: timeLevels,
  sentinel_levels: sentinelLevels,
  default_replicates: defaultReplicates,
  core_units: amfLevels * pLevels * redoxLevels * timeLevels * defaultReplicates,
  sentinel_units: sentinelLevels * timeLevels * defaultReplicates,
  total_units: (amfLevels * pLevels * redoxLevels + sentinelLevels) * timeLevels * defaultReplicates,
  formula: "(AMF × P × redox + sentinels) × time × replicates",
};

if (evidence.length < 10) warnings.push("Evidence table has fewer than 10 records; thematic coverage may be narrow.");
if (!evidence.some((row) => row.direct_amf_feoc === "yes")) warnings.push("No direct AMF–Fe-OC evidence is marked.");
if (!scenariosOut.some((row) => row.net < 0)) warnings.push("No negative net-balance scenario is represented.");

const result = {
  meta: {
    generated_at: new Date().toISOString(),
    title: "AMF–Fe-OC 碳平衡证据与实验设计分析",
    data_dir: path.relative(process.cwd(), dataDir).replaceAll("\\", "/"),
    evidence_count: evidence.length,
    benchmark_count: benchmarks.length,
    direct_amf_feoc_count: directCount,
    method_count: methodsOut.length,
    scenario_count: scenariosOut.length,
    source_document_numbers: "unverified_in_source",
  },
  evidence_summary: {
    by_year: yearCounts,
    by_theme: themeCounts,
    by_scope: scopeCounts,
    by_journal: journalCounts,
    direct_share: round(directCount / evidence.length, 3),
  },
  benchmarks: benchmarks.map((row) => ({
    ...row,
    value: Number(row.value),
    uncertainty: row.uncertainty === "" ? null : Number(row.uncertainty),
  })),
  methods: methodsOut,
  method_summary: {
    by_tier: tierCounts,
    top_three: [...methodsOut].sort((a, b) => b.priority_score - a.priority_score).slice(0, 3).map((row) => row.name),
    scoring_formula: "0.35×causal_link + 0.30×information_gain + 0.20×(6−resource_burden) + 0.15×accessibility",
    rating_type: "transparent_design_judgment_not_measurement",
  },
  scenarios: scenariosOut,
  allocation,
  tables: { evidence, methods: methodsOut, benchmarks, scenarios: scenariosOut, factors },
  validation: {
    errors,
    warnings,
    passed: errors.length === 0,
  },
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
if (outputPath.endsWith(".json")) {
  const browserPath = outputPath.replace(/\.json$/i, ".js");
  fs.writeFileSync(
    browserPath,
    `window.AMF_RESULTS = ${JSON.stringify(result, null, 2)};\n`,
    "utf8",
  );
  console.log(`Wrote browser-safe ${browserPath}`);
}

console.log(`Validated ${evidence.length} evidence rows, ${benchmarks.length} benchmarks, ${methods.length} methods, ${scenarios.length} scenarios.`);
if (warnings.length) console.log(`Warnings (${warnings.length}):\n- ${warnings.join("\n- ")}`);
if (errors.length) {
  console.error(`Errors (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Wrote ${outputPath}`);

