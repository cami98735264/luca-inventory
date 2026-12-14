#!/usr/bin/env node
// Regenerates every file in tokens/ from DESIGN.md + themes.yaml (the sources of truth).
// Usage: npm run build:tokens   (or: node scripts/build-tokens.mjs)
// Never edit tokens/* by hand; edit DESIGN.md / themes.yaml and re-run this script.
// Fails (exit 1) on any lint error or warning, in the base design or in any colour scheme.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CLI = ["-y", "-p", "@google/design.md@0.5.0", "designmd"];
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const run = (args) => execFileSync(npx, [...CLI, ...args], { encoding: "utf8", shell: process.platform === "win32" });
const TMP = mkdtempSync(join(tmpdir(), "luca-tokens-"));
process.on("exit", () => rmSync(TMP, { recursive: true, force: true }));
const HEADER = "Generated from DESIGN.md and themes.yaml by scripts/build-tokens.mjs. Do not edit by hand.";
let failed = false;

function lint(label, source) {
  const file = join(TMP, `${label.replace(/\W+/g, "_")}.md`);
  writeFileSync(file, source);
  const report = JSON.parse(run(["lint", file]));
  const { errors, warnings } = report.summary;
  for (const f of report.findings ?? []) if (f.severity !== "info") console.error(`[${label}] ${f.severity}: ${f.message}`);
  if (errors + warnings > 0) failed = true;
  console.log(`lint ${label}: ${errors} errors, ${warnings} warnings`);
}

// ---- 1. Base design
const design = readFileSync("DESIGN.md", "utf8");
lint("DESIGN.md", design);

// ---- 2. Colour schemes (themes.yaml: flat 3-level YAML, double-quoted values)
const ALLOWED = new Set(["primary", "primary-strong", "primary-soft", "brand-deep", "on-brand-deep-muted",
  "accent-soft", "surface-alt", "surface-sunken", "border"]);
const schemes = {};
let defaultScheme, cur;
for (const raw of readFileSync("themes.yaml", "utf8").split("\n")) {
  if (!raw.trim() || raw.trim().startsWith("#")) continue;
  let m;
  if ((m = raw.match(/^default:\s*(\S+)/))) defaultScheme = m[1];
  else if ((m = raw.match(/^  ([a-z0-9-]+):\s*$/))) schemes[(cur = m[1])] = { colors: {} };
  else if ((m = raw.match(/^    (label|description):\s*"(.*)"\s*$/))) schemes[cur][m[1]] = m[2];
  else if ((m = raw.match(/^      ([a-z0-9-]+):\s*"(#[0-9A-Fa-f]{6})"\s*$/))) {
    if (!ALLOWED.has(m[1])) { console.error(`themes.yaml: "${m[1]}" may not be overridden (scheme ${cur})`); failed = true; }
    schemes[cur].colors[m[1]] = m[2];
  }
}
if (!schemes[defaultScheme]) { console.error("themes.yaml: default scheme missing"); failed = true; }

// WCAG helpers for non-text pairs the linter can't see (graphics need >= 3:1)
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const baseColor = (k) => design.match(new RegExp(`\\n  ${k}: "(#[0-9A-Fa-f]{6})"`))[1];

const themeCss = [`/* ${HEADER} */`,
  `/* Load after tokens/luca.css. Apply with data-theme="<id>" on <html> or any element; "${defaultScheme}" equals the :root defaults. */`];
const themeJson = { default: defaultScheme, schemes: {} };
for (const [id, s] of Object.entries(schemes)) {
  let src = design;
  for (const [k, v] of Object.entries(s.colors)) src = src.replace(new RegExp(`(\\n  ${k}: )"#[0-9A-Fa-f]{6}"`), `$1"${v}"`);
  lint(`scheme ${id}`, src);
  const col = (k) => s.colors[k] ?? baseColor(k);
  for (const [a, b, min, what] of [
    ["accent", "brand-deep", 3, "coral voice button / dot on the hero"],
    ["primary", "surface", 3, "focus ring and progress fill on white"],
  ]) {
    const r = ratio(col(a), col(b));
    if (r < min) { console.error(`[scheme ${id}] ${what}: ${a} on ${b} is ${r.toFixed(2)}:1 (< ${min})`); failed = true; }
  }
  themeJson.schemes[id] = { label: s.label, description: s.description, colors: s.colors };
  // Every block sets ALL overridable keys, so schemes can also be nested (e.g. swatches in a picker).
  themeCss.push(`[data-theme="${id}"] { /* ${s.label} */`);
  for (const k of ALLOWED) themeCss.push(`  --color-${k}: ${col(k).toLowerCase()};`);
  themeCss.push("}");
}

if (failed) { console.error("Lint failed; tokens not written."); process.exit(1); }

// ---- 3. Export every format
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
writeFileSync("tokens/themes.css", themeCss.join("\n") + "\n");
writeFileSync("tokens/themes.json", JSON.stringify(themeJson, null, 2) + "\n");
console.log("wrote tokens/themes.css\nwrote tokens/themes.json");
