<p align="center">
  <img src="logos/luca-wordmark-transparent.svg" alt="Luca" width="320">
</p>

<p align="center"><strong>Every peso, accounted for.</strong></p>

# Luca Inventory

The single source of truth for **Luca's identity**: purpose, product description, design system, design tokens, brand assets, voice and usage examples.

> 🤖 **AI agents:** start with [`AGENTS.md`](AGENTS.md) and [`llms.txt`](llms.txt).

## What is Luca?

Luca is a Colombian personal-finance app that automatically tracks every peso you spend or receive across your banks, neobanks and digital wallets (Nequi, Lulo Bank, Bancolombia, AV Villas, Daviplata and more). It reads the transaction alerts you already receive by email, SMS and push notification, so you don't type expenses or share banking passwords.

➡️ Full description: [docs/product/description.md](docs/product/description.md)

## Repository contents

| Path | Contents |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Rules and workflow for AI agents and contributors |
| [`llms.txt`](llms.txt) | Machine-readable index of every document |
| [`DESIGN.md`](DESIGN.md) | **Design system**: tokens (YAML) + rationale ([Google DESIGN.md spec](https://github.com/google-labs-code/design.md)) |
| [`docs/product/`](docs/product/) | Product purpose, description, audience and positioning |
| [`docs/brand/logo.md`](docs/brand/logo.md) | Logo files, anatomy, clear space, misuse |
| [`docs/brand/voice-and-tone.md`](docs/brand/voice-and-tone.md) | How Luca writes: es-CO copy rules, formats, microcopy |
| [`logos/`](logos/) | Official icon and wordmark SVGs |
| [`tokens/`](tokens/) | Generated tokens: DTCG JSON, CSS variables, Tailwind v3/v4 |
| [`examples/`](examples/) | Living UI preview built from the tokens |

## Design system at a glance

| Role | Token | Value |
| --- | --- | --- |
| Luca Green: brand and primary action | `primary` | `#2E8657` |
| Luca Coral: the single point of attention | `accent` | `#F66F5E` |
| Ink: text and expenses | `ink` | `#1B2022` |
| Screen background | `surface-alt` | `#F6F8F8` |

Typography: **Plus Jakarta Sans** (headings) and **Inter** (body and amounts, tabular figures). Full details are in [`DESIGN.md`](DESIGN.md).

![UI preview](examples/ui-preview.png)

## Working with tokens

`DESIGN.md` is the only place token values are defined. After editing it:

```bash
npm run lint           # structure + WCAG AA contrast (must be 0 errors, 0 warnings)
npm run build:tokens   # regenerates tokens/
```

CI (`.github/workflows/design-tokens.yml`) fails if `tokens/` is out of sync with `DESIGN.md`.

## Brand assets

| Icon | Wordmark |
| --- | --- |
| <img src="logos/luca-icon-transparent.svg" alt="Luca icon" width="120"> | <img src="logos/luca-wordmark-transparent.svg" alt="Luca wordmark" width="300"> |
