#!/usr/bin/env node
// Regenerates every file in tokens/ from DESIGN.md (the single source of truth).
// Usage: npm run build:tokens   (or: node scripts/build-tokens.mjs)
// Never edit tokens/* by hand; edit DESIGN.md and re-run this script.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const CLI = ["-y", "-p", "@google/design.md@0.5.0", "designmd"];
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const run = (args) => execFileSync(npx, [...CLI, ...args], { encoding: "utf8", shell: process.platform === "win32" });

// 1. Lint first: abort on errors (exit code 1).
const report = JSON.parse(run(["lint", "DESIGN.md"]));
const { errors, warnings } = report.summary;
for (const f of report.findings ?? []) if (f.severity !== "info") console.error(`${f.severity}: ${f.message}`);
if (errors > 0) { console.error(`DESIGN.md has ${errors} lint error(s); tokens not built.`); process.exit(1); }

// 2. Export every format.
const HEADER = "Generated from DESIGN.md by scripts/build-tokens.mjs. Do not edit by hand.";
const outputs = [
  ["dtcg", "tokens/tokens.json"],
  ["json-tailwind", "tokens/tailwind.theme.json"],
  ["css-tailwind", "tokens/tailwind.theme.css"],
  ["css-vars", "tokens/luca.css"],
];
mkdirSync("tokens", { recursive: true });
for (const [format, file] of outputs) {
  let out = run(["export", "--format", format, "DESIGN.md"]);
  if (file.endsWith(".css")) out = `/* ${HEADER} */\n${out}`;
  writeFileSync(file, out.endsWith("\n") ? out : out + "\n");
  console.log(`wrote ${file}`);
}
console.log(`lint: ${errors} errors, ${warnings} warnings`);
