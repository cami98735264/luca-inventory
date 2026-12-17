#!/usr/bin/env node
// Regenerates every file in tokens/ from DESIGN.md + themes.yaml (the sources of truth): base tokens, colour schemes, dark mode.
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

// ---- 2. Colour schemes + dark mode (themes.yaml: flat YAML, double-quoted "#RRGGBB" values)
const ALLOWED = new Set(["primary", "primary-strong", "primary-soft", "brand-deep", "brand-ink", "on-brand-deep-muted",
  "accent-soft", "surface-alt", "surface-sunken", "border"]);
// Dark mode may change neutrals, brand, money, status and chart colours, but never the coral fill, on-accent or on-brand-deep.
const DARK_FORBIDDEN = new Set(["accent", "on-accent", "on-brand-deep"]);
const schemes = {};
const darkShared = {};
let defaultScheme, section, cur, block;
for (const raw of readFileSync("themes.yaml", "utf8").split("\n")) {
  if (!raw.trim() || raw.trim().startsWith("#")) continue;
  let m;
  if ((m = raw.match(/^default:\s*(\S+)/))) defaultScheme = m[1];
  else if ((m = raw.match(/^([a-z]+):\s*$/))) section = m[1];
  else if (section === "dark" && raw.match(/^  colors:\s*$/)) block = darkShared;
  else if (section === "dark" && (m = raw.match(/^    ([a-z0-9-]+):\s*"(#[0-9A-Fa-f]{6})"\s*$/))) {
    if (DARK_FORBIDDEN.has(m[1])) { console.error(`themes.yaml: dark mode may not change "${m[1]}"`); failed = true; }
    darkShared[m[1]] = m[2];
  }
  else if (section === "schemes" && (m = raw.match(/^  ([a-z0-9-]+):\s*$/))) schemes[(cur = m[1])] = { colors: {}, dark: {} };
  else if (section === "schemes" && (m = raw.match(/^    (label|description):\s*"(.*)"\s*$/))) schemes[cur][m[1]] = m[2];
  else if (section === "schemes" && (m = raw.match(/^    (colors|dark):\s*(\{\})?\s*$/))) block = m[1];
  else if (section === "schemes" && (m = raw.match(/^      ([a-z0-9-]+):\s*"(#[0-9A-Fa-f]{6})"\s*$/))) {
    if (block === "colors" && !ALLOWED.has(m[1])) { console.error(`themes.yaml: "${m[1]}" may not be overridden (scheme ${cur})`); failed = true; }
    if (block === "dark" && DARK_FORBIDDEN.has(m[1])) { console.error(`themes.yaml: dark mode may not change "${m[1]}" (scheme ${cur})`); failed = true; }
    schemes[cur][block][m[1]] = m[2];
  } else { console.error(`themes.yaml: unrecognised line: ${raw}`); failed = true; }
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
  `/* Load after tokens/luca.css. Scheme: data-theme="<id>" on <html> or any element ("${defaultScheme}" equals the :root defaults).`,
  `   Dark mode: data-mode="dark" on <html> (or any element). Both can be combined and nested. */`];
const themeJson = { default: defaultScheme, dark: { colors: darkShared }, schemes: {} };
const substitute = (src, colors) => {
  for (const [k, v] of Object.entries(colors)) {
    const re = new RegExp(`(\\n  ${k}: )"#[0-9A-Fa-f]{6}"`);
    if (!re.test(src)) { console.error(`themes.yaml: unknown colour token "${k}"`); failed = true; }
    src = src.replace(re, `$1"${v}"`);
  }
  return src;
};
const nonText = (label, col, pairs) => {
  for (const [a, b, min, what] of pairs) {
    const r = ratio(col(a), col(b));
    if (r < min) { console.error(`[${label}] ${what}: ${a} on ${b} is ${r.toFixed(2)}:1 (< ${min})`); failed = true; }
  }
};
const LIGHT_PAIRS = [["accent", "brand-deep", 3, "coral voice button / dot on the hero"], ["primary", "surface", 3, "focus ring and progress fill on the card"]];
const DARK_PAIRS = [...LIGHT_PAIRS, ...["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-other", "chart-income", "chart-expense"]
  .map((c) => [c, "surface", 3, `${c} on the card`]), ["accent", "surface", 3, "coral fills on the card"]];
const darkKeys = new Set([...Object.keys(darkShared), ...Object.values(schemes).flatMap((s) => Object.keys(s.dark))]);
for (const [id, s] of Object.entries(schemes)) {
  lint(`scheme ${id}`, substitute(design, s.colors));
  const col = (k) => s.colors[k] ?? baseColor(k);
  nonText(`scheme ${id}`, col, LIGHT_PAIRS);
  const dark = { ...darkShared, ...s.dark };
  lint(`scheme ${id} dark`, substitute(design, dark));
  const dcol = (k) => dark[k] ?? baseColor(k);
  nonText(`scheme ${id} dark`, dcol, DARK_PAIRS);
  for (const k of darkKeys) if (!(k in dark)) { console.error(`[scheme ${id} dark] missing "${k}" (every dark variant must set the same keys)`); failed = true; }
  themeJson.schemes[id] = { label: s.label, description: s.description, colors: s.colors, dark: s.dark };
  // Every block sets ALL overridable keys, so schemes and modes can be nested (e.g. swatches in a picker).
  themeCss.push(`[data-theme="${id}"] { /* ${s.label} */`);
  for (const k of ALLOWED) themeCss.push(`  --color-${k}: ${col(k).toLowerCase()};`);
  themeCss.push("}");
  const sel = id === defaultScheme
    ? `[data-mode="dark"], [data-mode="dark"] [data-theme="${id}"], [data-theme="${id}"][data-mode="dark"], [data-theme="${id}"] [data-mode="dark"]`
    : `[data-mode="dark"] [data-theme="${id}"], [data-theme="${id}"][data-mode="dark"], [data-theme="${id}"] [data-mode="dark"]`;
  themeCss.push(`${sel} { /* ${s.label} · oscuro */`, "  color-scheme: dark;");
  for (const k of [...darkKeys].sort()) themeCss.push(`  --color-${k}: ${dcol(k).toLowerCase()};`);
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
// ---- 4. Motion tokens (DESIGN.md front matter `motion:`). The design.md CLI accepts the group but exports only
// colours, type, spacing and radii, so this script adds it: tokens.json group `motion` (DTCG duration / cubicBezier /
// number / dimension) and `--motion-*` custom properties in luca.css. Consumers: screens/_kit, luca-app packages/tokens.
const front = design.split(/^---$/m)[1];
const motionBlock = front.match(/\nmotion:\n((?:  [a-z0-9-]+: .+\n)+)/);
if (!motionBlock) { console.error("DESIGN.md: front matter group `motion:` missing"); process.exit(1); }
const motion = { $description: "Motion tokens from DESIGN.md (docs/design/motion.md, decision 0017). Generated by scripts/build-tokens.mjs." };
const GROUPS = { duration: "duration", ease: "cubicBezier", scale: "number", distance: "dimension", dismiss: "number" };
const cssVars = [];
for (const line of motionBlock[1].trimEnd().split("\n")) {
  const [, key, raw] = line.match(/^  ([a-z0-9-]+): (.+)$/);
  const value = raw.replace(/^"(.*)"$/, "$1");
  const group = key.split("-")[0], name = key.slice(group.length + 1);
  if (!GROUPS[group] || !name) { console.error(`DESIGN.md motion: unknown token "${key}" (prefix must be ${Object.keys(GROUPS).join("|")})`); process.exit(1); }
  motion[group] ??= { $type: GROUPS[group] };
  let v;
  if (group === "duration") { const m = value.match(/^(\d+)ms$/); if (!m) { console.error(`motion ${key}: use <n>ms`); process.exit(1); } v = { value: +m[1], unit: "ms" }; }
  else if (group === "ease") { const m = value.match(/^cubic-bezier\(([^)]+)\)$/); if (!m) { console.error(`motion ${key}: use cubic-bezier(x1, y1, x2, y2)`); process.exit(1); } v = m[1].split(",").map(Number); }
  else if (group === "distance") { const m = value.match(/^(\d+)px$/); if (!m) { console.error(`motion ${key}: use <n>px`); process.exit(1); } v = { value: +m[1], unit: "px" }; }
  else { v = Number(value); if (!Number.isFinite(v)) { console.error(`motion ${key}: not a number`); process.exit(1); } }
  motion[group][name] = { $value: v };
  cssVars.push(`  --motion-${key}: ${group === "ease" ? `cubic-bezier(${v.join(", ")})` : value};`);
}
const tokensJson = JSON.parse(readFileSync("tokens/tokens.json", "utf8"));
tokensJson.motion = motion;
writeFileSync("tokens/tokens.json", JSON.stringify(tokensJson, null, 2) + "\n");
const lucaCss = readFileSync("tokens/luca.css", "utf8").replace(/\n}\s*$/, `\n${cssVars.join("\n")}\n}\n`);
writeFileSync("tokens/luca.css", lucaCss);
console.log(`added ${cssVars.length} motion tokens to tokens/tokens.json and tokens/luca.css`);

writeFileSync("tokens/themes.css", themeCss.join("\n") + "\n");
writeFileSync("tokens/themes.json", JSON.stringify(themeJson, null, 2) + "\n");
console.log("wrote tokens/themes.css\nwrote tokens/themes.json");
