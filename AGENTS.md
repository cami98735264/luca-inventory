# AGENTS.md

Instructions for AI agents (Claude Code, Codex, Cursor, Copilot, Gemini, etc.) working in this repository. Humans are welcome too.

## What this repo is

`luca-inventory` is the **single source of truth for Luca's identity**: product purpose, design system, design tokens, brand assets, voice and usage examples. Luca is a Colombian personal-finance mobile app that tracks money automatically by reading bank, neobank and wallet alerts from email, SMS and push notifications. Users can also describe movements by voice or text for an AI to turn into records, and explore them through advanced charts and statistics.

There is no app code here. The app is built in a separate private repo, [`cami98735264/luca-app`](https://github.com/cami98735264/luca-app), which mounts this repo as its `design/` git submodule and generates its tokens from `tokens/`. Do not add implementation code (app scaffolds, component code); add specs, tokens, mockups, architecture docs and decision records. The architecture is in `docs/architecture/`, and decisions with their status are in `docs/decisions/`. *Accepted* decisions are binding; *Proposed* ones are not. This repo is consumed *by* luca-app and by agents that need to know how Luca looks, sounds and behaves.

## Read in this order

1. [`llms.txt`](llms.txt): index of every document, one line each.
2. [`docs/product/description.md`](docs/product/description.md): what Luca is and why.
3. [`DESIGN.md`](DESIGN.md): design system (tokens in YAML front matter + rationale).
4. [`docs/brand/voice-and-tone.md`](docs/brand/voice-and-tone.md): how Luca writes (UI copy is es-CO).
5. [`docs/brand/logo.md`](docs/brand/logo.md): logo files and rules.

## Source-of-truth hierarchy

When documents disagree, the higher one wins. Fix the lower one.

1. `DESIGN.md` **front matter** (token values) and `themes.yaml` (colour-scheme overrides)
2. `DESIGN.md` prose
3. `docs/**`
4. `screens/**` (mockups; `screen.json` is the spec of each screen)
5. `README.md` (summary only)

`tokens/*` is **generated** from `DESIGN.md` and `themes.yaml`. It is never a source and never hand-edited.

## Repository map

```
AGENTS.md                  ← you are here (CLAUDE.md points here)
llms.txt                   ← machine-readable index
DESIGN.md                  ← design system, Google DESIGN.md spec (version: alpha)
themes.yaml                ← user-selectable colour schemes (overrides of 10 colour tokens) + dark mode for each
docs/product/description.md
docs/product/alert-access.md ← what each platform lets Luca read + fallbacks (research, sources)
docs/brand/logo.md
docs/brand/voice-and-tone.md
logos/                     ← official SVGs: luca.svg (main), luca-reversed.svg, luca-icon.svg
logos/archive/             ← retired v1 logos (never use)
logos/app/                 ← app icon set derived from luca-icon.svg (icon, adaptive layers, monochrome, notification, splash, favicon, Play 512); see docs/brand/logo.md
docs/architecture/          ← system shape (local-first), components, data model, security, open questions; stack.md = accepted stack + free-tier budget
docs/decisions/             ← decision log (README.md) + records: 0023 first Google Play build (no SMS; owner review pending), 0001 loans, 0002 categories, 0003 credit cards, 0004 app architecture, 0005 balances and review queue, 0006 scan flow (+ addendum 2026-12-18 several mailboxes: owner review pending), 0007 crash reports and backup scope, 0008 statements in the scan, 0009 organizing detected accounts, 0010 UX-audit owner decisions, 0011 Luca's reader without AI, 0012 compras a cuotas, 0013 local notifications (+ addendum 2026-12-18 movement notifications, styles, reminders: N1–N6 accepted 2026-12-18, other details owner review pending; + addendum lock-screen text and weekly summary: details owner review pending), 0014 account sign-in and sync, 0015 balance checkpoints; A1 stack, A2 backup keys, A3 Android first (all accepted); 0016 loading states and skeletons (accepted 2026-12-17; built in luca-app b5d6d26); 0017 motion system (accepted 2026-12-17; built in luca-app 1a68550); 0018 public site and waitlist (accepted 2026-12-18; live); 0019 unknown alert formats and own-account transfers (accepted 2026-12-18, owner in chat; built in luca-app 90e0303; addendum: learned alert formats; addendum 2026-12-19 Nequi money in from another person: recorded, owner review pending; addendum 2026-12-19 duplicates from re-read and inferred alerts: accepted 2026-12-19); 0020 sample contributions, roles and admin panel (accepted 2026-12-18); 0021 self-learning v2 (one learning engine, ¿Siempre o solo esta vez?, Por qué Luca hizo esto, learned destinations, ignored alerts, subscriptions and Ingresos fijos, routes per account, import; owner's points and details accepted 2026-12-18); 0022 app version and release channel (owner's points and details accepted 2026-12-18) Addenda 2026-12-20, accepted by owner 2026-12-20: 0006 (mail after Cerrar sesión + restore: reconnect prompt, revoked token marked once; 2026-12-21: SMS / notification switches restored, one Inicio card for what needs the user), 0019 (RappiCard push reader, notification capture rules + catch-up sweep, insurance promo filter, *Lo último que Luca vio*; 2026-12-21: listener Android stopped delivering to — *Activo* only when connected, repair on open, Sin llegar + Reconectar; SMS diary + 7-day SMS catch-up on open; reading left off by a 0.7.6 restore asked again; Detalles técnicos; 2026-12-21 (0.7.9): transfer legs + event-time windows, background listener check, SMS gap after a restore, opt-in *Lectura constante*), 0007 (2026-12-21: alert-path problems as handled warnings, code + flags only), 0020 (identity refresh grants the owner role without signing in again); recorded 2026-12-22 from the quality audit round 2, owner review pending: 0004 (lost database key, one alert that can't be stored), 0006 (a short scan after *demasiados correos*), 0014 (what Luca reads by itself never beats a person's edit on another phone; one question answered on two phones), 0019 (promotions with "te envió", shops of the same trade); recorded 2026-12-21 from the quality audit, owner review pending: 0004 (a failing start-up repair never stops the app), 0006 (scans never jump over unread mail; sign-out warns about unanswered alerts), 0013 (mail reading time limit), 0019 (removed movements never hide a payment, the shop counts, notification keys, words inside shop names, two-step queue).
docs/site/                  ← public site design (landing-page.md: chapters, Spanish copy, motion, states, waitlist, verified claims; v2 with the demo video accepted 2026-12-18; interactive demo generated from screens/ recorded 2026-12-22, owner review pending); live; code in the public repo cami98735264/luca-landing-website
docs/launch/                ← launch paperwork drafts (first Play release: play-listing.md + play-assets/ + play-console-answers.md; privacy policy (1.4 published 2026-12-22) and eliminar-cuenta.md (public account-deletion page, live), Play SMS, Gmail, Microsoft, public email setup); not submitted
docs/audits/                ← dated audits (UX against P1–P12; 2026-12-21 quality audit: UI/UX, security, reliability, code in PHVA rounds) with finding IDs and status; update a status when you fix one. Public repo: a security finding stays "Details withheld until fixed" until its fix is live
docs/research/              ← expert review (findings, open decisions), usability test plan (postponed) + results template, self-learning review 2026-12-18 (owner decisions)
assets/third-party/        ← official third-party logos used in mockups + README with the source of each file
tokens/                    ← GENERATED exports: tokens.json (W3C DTCG), luca.css (CSS vars),
                             tailwind.theme.css (Tailwind v4), tailwind.theme.json (Tailwind v3),
                             themes.css ([data-theme] overrides), themes.json
docs/design/               ← ux-principles.md (P1–P12, check every screen), color-schemes.md, dark-mode.md, motion.md, text-scaling.md, data-visualization.md,
                             voice-and-ai-setup.md, component-library.md
                             (account/offline patterns + third-party mark rules live in DESIGN.md → Components)
screens/                   ← SCREEN TREE: folder = screen, sub-folder = screen opened by a CTA, states/ = renders.
                             screen.json (spec, source) + screen.html (mockup) + generated README.md;
                             index.json (machine-readable tree); _kit/ (shared mockup CSS/JS, motion.html = live motion reference); _boards/ (overview, dark, schemes and system-states PNGs)
scripts/build-tokens.mjs   ← lint DESIGN.md + regenerate tokens/
package.json               ← npm scripts
```

## Commands

Requires Node ≥ 18. No `npm install` is needed; the CLI (`@google/design.md@0.5.0`, pinned) runs via `npx`.

| Task | Command |
| --- | --- |
| Lint DESIGN.md (structure, references, WCAG AA contrast) | `npm run lint` |
| Regenerate `tokens/` after editing DESIGN.md | `npm run build:tokens` |
| Verify `tokens/` is in sync (used in CI) | `npm run check:tokens` |
| Validate the screen tree + regenerate its READMEs/index | `npm run build:screens` |
| Render every screen state to PNG (needs Chrome; set `CHROME=` if not on PATH) | `npm run render:screens` |
| Try the clickable prototype | open `screens/_prototype/index.html` (or `screen.html?proto#<state>`; press H for hotspots) |
| Print every state to the vector PDF `screens/_boards/luca-pantallas.pdf` (needs Chrome) | `npm run pdf:screens` |
| Verify screens: valid CTA targets, all states rendered, generated files in sync (CI) | `npm run check:screens` |

## Change propagation (no exceptions)

**Every change must be reflected everywhere it appears in the repository, in the same commit.** A change is not done until every item that mentions, shows or depends on it matches. Before committing, go through this checklist:

0. **Check the UX principles.** Every new or changed screen, state or flow passes [`docs/design/ux-principles.md`](docs/design/ux-principles.md) P1–P12 (control over what Luca creates, undo/confirm, a way into every number, all states, back behaviour, honest data…). Record any gap you leave open in the newest [`docs/audits/`](docs/audits/) file, and mark findings you fix.
0b. **Remember the app consumes this repo.** Changes to `tokens/`, logos, `assets/third-party/` or screen specs reach luca-app when its `design/` submodule is bumped and `pnpm tokens` runs there. Keep file names and token names stable, or say in the commit message what was renamed.
1. **Search the whole repo** for the old wording, names, values, file names and behaviour (`grep -rn`), including Spanish UI copy. Update or remove every hit except historical records (`docs/research/*` findings, `logos/archive/`).
2. **Design system:** `DESIGN.md` (tokens and rationale), `themes.yaml`, then `npm run build:tokens`.
3. **Screens:** the affected `screens/**/screen.html` + `screen.json` (states, CTAs, `prototype` hotspots), then `npm run build:screens`, `npm run render:screens` and `npm run pdf:screens`.
4. **Docs that describe it:** `docs/product/*`, `docs/launch/*` (privacy policy and store/OAuth declarations must describe what the app really does), `docs/design/*`, `docs/architecture/*` (data model, flows), `docs/decisions/*` (status and log), `docs/brand/voice-and-tone.md` (Spanish copy), `docs/research/usability-test-plan.md` (tasks and expected paths), `assets/third-party/README.md` (logo files).
5. **Indexes:** `README.md`, `AGENTS.md`, `llms.txt` (counts, file lists, descriptions).
5a. **The site's interactive demo** (`luca-landing-website`, [landing-page.md](docs/site/landing-page.md#demo-interactiva-the-heros-visual-in-place-of-the-video)) is generated from `screens/`, `_kit/` and `tokens/`: a change here reaches it when the site's `design` pin is bumped. After changing a `recorrido-*` state, or any screen the tour passes through: keep the `data-cifra`/`data-fila`/`data-lista`/`data-categoria`/`data-aviso` marks, bump the pin, run the site's `pnpm build && pnpm test`, and re-read the tour's lines (`web/demo/recorrido.json`). A new screen that shows something the site may not claim goes in the site's `web/demo/publicar.json`. **A change made in luca-app without its design is not caught by anything: design first.**
5b. **The app version is never hand-edited** (decision [0022](docs/decisions/0022-app-version-and-release-channel.md)). The *Current app version* line between `<!-- luca:version -->` markers in README.md is written by luca-app's release step (`node scripts/version/release.mjs docs`) from the API's release record; mockups may show example numbers (`0.7.412`). When luca-app's ROADMAP moves to another milestone, its `release.json` changes in the same commit.
6. **Verify:**
   - `npm run check:tokens`
   - `npm run check:screens`
   - no broken links or images
   - no stale references left
   - for UI changes, the clickable prototype still completes the test tasks
7. **Commit once with everything.** The message lists what changed. Push and confirm CI passes.

## Rules for changing things

- **Changing a colour, font, spacing, radius or motion token:** edit the `DESIGN.md` front matter → `npm run build:tokens` → commit `DESIGN.md` and `tokens/` together. Update prose in `DESIGN.md` if the meaning changed, and the affected `screens/**/screen.html` if a component's look changed, then `npm run render:screens`.
- **Adding or changing a screen:** follow "Adding a screen" in `screens/README.md`. Never hand-edit generated files (`screens/**/README.md`, `screens/index.json`); run `npm run build:screens`. A screen reachable from several places lives once; other CTAs link to it.
- **Lint must stay at 0 errors and 0 warnings.** Every component text/background pair must pass WCAG AA (4.5:1).
- **Adding a component:** add it under `components:` using only the allowed properties (`backgroundColor`, `textColor`, `typography`, `rounded`, `padding`, `size`, `height`, `width`). Reference tokens (`"{colors.primary}"`); never hard-code hex. Variants are siblings (`button-primary-pressed`), not nested. Describe it in the `## Components` section.
- **Keep the canonical section order in DESIGN.md:** Overview → Colors → Typography → Layout → Elevation & Depth → Shapes → Components → Do's and Don'ts. Put extra topics in `docs/`, not as new DESIGN.md sections.
- **Third-party logos** (Google, Apple, Microsoft, Gmail, Outlook, banks, AI providers) come only from official sources and live unmodified in `assets/third-party/`, with their source recorded in its README. Never draw, retype or recolour another company's logo; letters in circles are not acceptable stand-ins.
- **Never alter logo artwork** in `logos/`. New variants are new files, documented in `docs/brand/logo.md`.
- **New documents:** add them under `docs/<area>/`, start them with a one-line `>` summary, link them from `llms.txt` and the README map.
- **Language:** docs in English. Product/UI copy examples in Spanish (es-CO), following `voice-and-tone.md`.
- **Don't invent facts:** no made-up metrics, users, partners or legal claims. Mark proposals as proposals, and gaps as "not defined yet".

## Non-negotiable brand rules (quick reference)

- Luca Green `#2E8657` = brand and primary action. Luca Coral `#F66F5E` = one point of attention per screen; fills only, never text on white.
- **Expenses are Ink with `−`, never red or coral.** Income is green with `+`. `error` is only for real failures.
- Money is `es-CO`: `$2.845.300`, tabular figures.
- Font: Plus Jakarta Sans for everything, tabular figures for amounts. Hero surfaces: Luca Forest `#0F3B28`. Primary buttons: `primary-strong` `#27724A`.
- Colour schemes (Bosque default, Café, Caribe, Orquídea, Páramo) may override only the 10 keys listed in `docs/design/color-schemes.md`; never coral, income/expense, status or chart colours. Every scheme must lint clean.
- Charts: max 5 category colours (`chart-1…5`) + `chart-other`, always labelled; income `chart-income`, expenses `chart-expense`; coral only for the highlighted point.
- Logos: "luca." wordmark (`logos/luca.svg`) wherever a word fits and the icon (`logos/luca-icon.svg`) for small squares. **Never put them side by side as one lockup.** In running text the name is "Luca" (no dot).
- Dark mode is defined in `themes.yaml` + `docs/design/dark-mode.md` (every scheme × light/dark is linted). Use `brand-ink`, not `brand-deep`, for brand-coloured text and icons. Monochrome logos are **not defined yet**; don't improvise them.

## Known tooling limitations

- `fontFeature` (`"tnum" 1`) is in DESIGN.md but is **dropped by the CLI exports**. Consumers must apply tabular figures themselves (`font-variant-numeric: tabular-nums` / `fontVariant: ['tabular-nums']` in React Native).
- `tokens/luca.css` (css-vars export) contains colours, spacing, radii and motion (`--motion-*`, added by `scripts/build-tokens.mjs` because the CLI doesn't export the `motion` group), without typography. Use `tokens/tokens.json` or `tokens/tailwind.theme.css` for type tokens.
