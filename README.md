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

Luca is a Colombian personal-finance app that automatically tracks every peso you spend or receive across your banks, neobanks and digital wallets (Nequi, Lulo Bank, Bancolombia, AV Villas, Daviplata and more). It reads the transaction alerts you already receive by email, SMS and push notification, so you don't type expenses or share banking passwords. For anything without an alert, you can simply tell Luca by voice or text, and an AI (on your phone, a free service or your own key) turns it into records. Detailed charts show precise statistics over time.

➡️ Full description: [docs/product/description.md](docs/product/description.md)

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
| [`docs/decisions/`](docs/decisions/) | Decision log: loans, default categories, credit cards, app architecture, balances and review, scan flow, crash reports, statements, organizing detected accounts, UX-audit owner decisions, Luca's reader without AI, compras a cuotas, local notifications and background checks, account sign-in and sync, balance checkpoints, loading states and skeletons, stack, backup keys, Android first (0001–0015 and A1–A3 accepted; 0016 recorded 2026-12-17, owner review pending) |
| [`docs/launch/`](docs/launch/) | Launch paperwork drafts (not submitted): privacy policy (Ley 1581), Google Play SMS declaration, Gmail verification, Microsoft publisher verification, public email on web-projects.app |
| [`docs/research/`](docs/research/) | Expert review round 1 (done), usability test plan (postponed) and results template for the clickable prototype |
| [`docs/audits/`](docs/audits/) | UX audits of the design and the app against the principles, with each finding's status |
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

> This repo is the **design phase**: specs, tokens and mockups. There is no app code yet.

![Screen mockups](screens/_boards/overview.png)

🌙 **Dark mode:** [`screens/_boards/dark.png`](screens/_boards/dark.png) · 👆 **Clickable prototype:** [`screens/_prototype/`](screens/_prototype/) ([live](https://cami98735264.github.io/luca-inventory/screens/_prototype/)) · 🧪 **Usability test:** [`docs/research/`](docs/research/)

📄 **All screens as a PDF** (one vector page per state, full quality): [`screens/_boards/luca-pantallas.pdf`](screens/_boards/luca-pantallas.pdf)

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
