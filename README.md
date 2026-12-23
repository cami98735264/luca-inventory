<p align="center">
  <img src="logos/luca.svg" alt="luca." width="300">
</p>

<p align="center"><strong>Every peso, accounted for.</strong></p>

# Luca Inventory

The single source of truth for **Luca's identity**: purpose, product description, design system, design tokens, brand assets, voice and usage examples.

> 🤖 **AI agents:** start with [`AGENTS.md`](AGENTS.md) and [`llms.txt`](llms.txt).
>
> 📱 **App code:** [`luca-app`](https://github.com/cami98735264/luca-app) (private). It uses this repo as its `design/` submodule.

## What is Luca?

Luca is a Colombian personal-finance app that automatically tracks every peso you spend or receive across your banks, neobanks and digital wallets (Nequi, Lulo Bank, Bancolombia, AV Villas, Daviplata and more). It reads the transaction alerts you already receive by email, SMS and push notification, so you don't type expenses or share banking passwords. For anything without an alert, you can simply tell Luca by voice or text: Luca's own reader (no AI, works offline) turns it into movements, and an optional AI (on your phone or with your own key) only fills what the reader couldn't. Detailed charts show precise statistics over time.

➡️ Full description: [docs/product/description.md](docs/product/description.md)

## Status (2026-12-17)

This repo is the **design**: specs, decisions, tokens and mockups. The app is built from it in [`luca-app`](https://github.com/cami98735264/luca-app) (private), which mounts this repo as `design/`; design changes land here first.

<!-- luca:version -->Current app version: **0.7.9** (build 9), released 2026-12-21 ([decision 0022](docs/decisions/0022-app-version-and-release-channel.md)). Source: `GET https://luca.api.web-projects.app/v1/version`; written by luca-app's release step.<!-- /luca:version -->

| Milestone (luca-app ROADMAP) | State |
| --- | --- |
| 0–2 Foundation, data on the phone, onboarding | Done |
| 3 Reading alerts | Gmail, Outlook, Android SMS and notifications with 12 alert parsers (Davivienda, Lulo, AV Villas, Nequi, Transfiya, RappiCard, Nu) and 9 statement readers; **parked** until real Bancolombia/DaviPlata samples exist |
| 4 Cuéntale a Luca | Text and **voice** (Android speech recognition, ends on its own after a pause) with Luca's reader; *Tu propia clave*; on-phone AI behind a build flag (measured on the owner's phone); the free cloud AI is not built |
| 5 Money views | Movimientos, Estadísticas, cards, loans and fiado, budgets and goals |
| 6 Account and encrypted sync | Worker deployed at `luca.api.web-projects.app`; the owner's phone signs in and backs up; the bank-alert forwarding inbox is designed, not built |
| 7 Release | Paperwork drafted in [`docs/launch/`](docs/launch/), not submitted; public email addresses `soporte@`, `privacidad@`, `desarrollo@luca.web-projects.app` receive mail (sending via Mailgun waits on the owner) |

Quality work under way: the [quality audit of 2026-12-21](docs/audits/2026-12-21-quality-audit.md) (PHVA rounds over UI/UX, security, reliability and code; round 1: 87 findings, 81 distinct; round 2: 21 findings; round 3: 13; round 4: 16; final review: 6, all fixed; performance against 0.7.9: 6, 5 fixed; walk on the Android emulator: 9, 8 fixed), the [full audit of 2026-12-17](docs/audits/2026-12-17-full-audit.md) (118 findings: 109 fixed in app or design, 4 partly fixed, 3 owner decisions, 1 designed for the app to build — chart growth and progress fills —, 1 open), loading states with skeletons ([decision 0016](docs/decisions/0016-loading-states-and-skeletons.md), built in luca-app b5d6d26), a motion system for smooth animation across the app ([decision 0017](docs/decisions/0017-motion-system.md), accepted 2026-12-17, built in luca-app 1a68550 except the reveal, charts, progress and expand/collapse moments; live reference [`screens/_kit/motion.html`](screens/_kit/motion.html)) and a performance audit of every action in the app (phase 2: causes fixed and re-measured, before/after per action in luca-app `docs/research/performance-audit.md`).

## Repository contents

| Path | Contents |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Rules and workflow for AI agents and contributors |
| [`llms.txt`](llms.txt) | Machine-readable index of every document |
| [`DESIGN.md`](DESIGN.md) | **Design system**: tokens (YAML) + rationale ([Google DESIGN.md spec](https://github.com/google-labs-code/design.md)) |
| [`docs/product/`](docs/product/) | Product purpose, description, audience and positioning; [alert access per platform](docs/product/alert-access.md) |
| [`docs/brand/logo.md`](docs/brand/logo.md) | The two-logo system (wordmark "luca." + icon), anatomy, clear space, misuse |
| [`docs/brand/voice-and-tone.md`](docs/brand/voice-and-tone.md) | How Luca writes: es-CO copy rules, formats, microcopy |
| [`logos/`](logos/) | Official SVGs: `luca.svg` (main logo), `luca-reversed.svg`, `luca-icon.svg`; retired v1 in `archive/` |
| [`tokens/`](tokens/) | Generated tokens: DTCG JSON, CSS variables, Tailwind v3/v4 |
| [`themes.yaml`](themes.yaml) | User-selectable colour schemes (source) |
| [`docs/architecture/`](docs/architecture/) | Architecture (local-first, phone + Cloudflare), data model, security, and the [stack](docs/architecture/stack.md) with free-tier budget. Accepted; Android first |
| [`docs/decisions/`](docs/decisions/) | Decision log: loans, default categories, credit cards, app architecture, balances and review, scan flow, crash reports, statements, organizing detected accounts, UX-audit owner decisions, Luca's reader without AI, compras a cuotas, local notifications and background checks, account sign-in and sync, balance checkpoints, loading states and skeletons, motion system, public site and waitlist, unknown alert formats and own-account transfers, sample contributions and roles, stack, backup keys, Android first (0001–0015 and A1–A3 accepted; 0016 accepted 2026-12-17, built in luca-app b5d6d26; 0017 accepted 2026-12-17, built in luca-app 1a68550; 0018 accepted 2026-12-18, live; 0019 alerts Luca doesn't know yet + transfers between your own accounts, accepted 2026-12-18 (owner, chat), built in luca-app 90e0303; learned alert formats addendum accepted 2026-12-18, Nequi money-in-from-a-person addendum recorded 2026-12-19 (owner review pending), duplicates-from-re-read-and-inferred-alerts addendum recorded 2026-12-19 (owner review pending); 0020 sample contributions, roles and admin panel, accepted 2026-12-18; 0021 self-learning v2, owner's points and details accepted 2026-12-18; 0022 app version `0.MILESTONE.BUILD` from the API, owner's points and details accepted 2026-12-18) Addenda 2026-12-20, accepted by owner 2026-12-20: 0006 (mail after Cerrar sesión + restore: reconnect prompt, revoked token marked once; 2026-12-21: SMS / notification switches restored, one Inicio card for what needs the user), 0019 (RappiCard push reader, notification capture rules + catch-up sweep, insurance promo filter, *Lo último que Luca vio*), 0020 (identity refresh grants the owner role without signing in again); recorded 2026-12-21 from the quality audit, owner review pending: 0004 (a failing start-up repair never stops the app), 0006 (scans never jump over unread mail; sign-out warns about unanswered alerts), 0013 (mail reading time limit), 0019 (removed movements never hide a payment, the shop counts, notification keys, words inside shop names, two-step queue). |
| [`docs/site/`](docs/site/) | Public site design: [landing page](docs/site/landing-page.md) (copy, motion, states, waitlist, verified claims); live at https://luca.web-projects.app since 2026-12-18, code in the public repo [`luca-landing-website`](https://github.com/cami98735264/luca-landing-website) ([decision 0018](docs/decisions/0018-public-site-and-waitlist.md), accepted 2026-12-18; v2 *shorter page + 50 s demo video* accepted 2026-12-18; *interactive demo* generated from `screens/` recorded 2026-12-22, owner review pending) |
| [`docs/launch/`](docs/launch/) | Launch paperwork drafts (not submitted): [store listing](docs/launch/play-listing.md) and [Console answers](docs/launch/play-console-answers.md) for the first Google Play build without SMS (0023), privacy policy (Ley 1581; 1.4 published 2026-12-22), [account-deletion page](docs/launch/eliminar-cuenta.md) (live), Google Play SMS declaration, Gmail verification, Microsoft publisher verification, [public email](docs/launch/email-setup.md) on luca.web-projects.app (receiving live), [contribution terms](docs/launch/condiciones-aportes.md) for sample uploads and ideas (0020, live with privacy policy 1.3 since 2026-12-18) |
| [`docs/research/`](docs/research/) | Expert review round 1 (done), usability test plan (postponed) and results template for the clickable prototype; [self-learning review](docs/research/self-learning-review-2026-12-18.md) (what Luca learns, gaps, 13 owner decisions) |
| [`docs/audits/`](docs/audits/) | Audits against the UX principles with each finding's status: the 2026-12-15 UX audit, the 2026-12-17 full audit of the app (UI, logic, data, loading) and the 2026-12-21 quality audit (PHVA rounds: UI/UX, security, reliability, code) |
| [`docs/design/`](docs/design/) | UX principles (P1–P12), colour schemes, dark mode, motion, large text, data visualization rules, voice/AI-setup flows, component-library recommendation |
| [`screens/`](screens/) | **Every screen as a folder tree**: a folder per screen, sub-folders = screens its CTAs open, `states/` = its variants. Start at [`screens/README.md`](screens/README.md) |

## Design system at a glance

| Role | Token | Value |
| --- | --- | --- |
| Luca Green: brand and primary action | `primary` | `#2E8657` |
| Luca Coral: the single point of attention | `accent` | `#F66F5E` |
| Ink: text and expenses | `ink` | `#1B2022` |
| Screen background | `surface-alt` | `#F6F8F8` |

Typography: **Plus Jakarta Sans** for everything (the wordmark's typeface), with tabular figures for amounts. Hero surfaces use **Luca Forest** `#0F3B28`. Full details are in [`DESIGN.md`](DESIGN.md).

> Mockups, not app code: the built app lives in [`luca-app`](https://github.com/cami98735264/luca-app). [`luca-app/docs/alignment.md`](https://github.com/cami98735264/luca-app/blob/main/docs/alignment.md) maps every screen here to its built route.

![Screen mockups](screens/_boards/overview.png)

🌙 **Dark mode:** [`screens/_boards/dark.png`](screens/_boards/dark.png) · 👆 **Clickable prototype:** [`screens/_prototype/`](screens/_prototype/) ([live](https://cami98735264.github.io/luca-inventory/screens/_prototype/)) · 🧪 **Usability test:** [`docs/research/`](docs/research/)

📄 **All screens as a PDF** (one vector page per state, full quality): [`screens/_boards/luca-pantallas.pdf`](screens/_boards/luca-pantallas.pdf)

### System states: loading, empty and error

Every screen that reads data has a `cargando` skeleton ([decision 0016](docs/decisions/0016-loading-states-and-skeletons.md): the frame paints on tap, nothing under 300 ms, then placeholders with the same layout as the content, at least 500 ms; a slow note at 10 s and an error state on failure). The board puts each loaded screen next to its loading state in light and dark, plus every empty and error state.

![System states: loading, empty, error](screens/_boards/states.png)

### Colour schemes

Users can pick one of five schemes in Perfil → Apariencia: **Bosque** (default), **Café**, **Caribe**, **Orquídea** and **Páramo**. Coral, money colours, alerts and charts stay the same in all of them. Details: [`docs/design/color-schemes.md`](docs/design/color-schemes.md).

![Colour schemes](screens/_boards/schemes.png)

## Working with tokens

`DESIGN.md` is the only place token values are defined. After editing it:

```bash
npm run lint           # structure + WCAG AA contrast (must be 0 errors, 0 warnings)
npm run build:tokens   # regenerates tokens/
```

CI (`.github/workflows/design-tokens.yml`) fails if any scheme fails contrast or `tokens/` is out of sync with `DESIGN.md` / `themes.yaml`.

## Brand assets

Two logos with separate jobs, **never joined into one lockup**: the wordmark wherever a word fits, the icon wherever only a small square fits. The coral dot ties them together. See [`docs/brand/logo.md`](docs/brand/logo.md).

| Wordmark "luca." (main logo) | Icon |
| --- | --- |
| <img src="logos/luca.svg" alt="luca. wordmark" width="260"> | <img src="logos/luca-icon.svg" alt="Luca icon" width="110"> |
