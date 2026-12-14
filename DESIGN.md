---
version: alpha
name: Luca
description: Calm, trustworthy and friendly Colombian personal-finance identity. Luca Forest and Luca Green carry the brand and every primary action; Luca Coral marks the single point of attention, just like the coral dot in both logos.
colors:
  primary: "#2E8657"
  primary-strong: "#27724A"
  primary-soft: "#E3F1E9"
  on-primary: "#FFFFFF"
  brand-deep: "#0F3B28"
  on-brand-deep: "#FFFFFF"
  on-brand-deep-muted: "#B9D7C6"
  accent: "#F66F5E"
  on-accent: "#1B2022"
  accent-strong: "#B83A2B"
  accent-soft: "#FFF1EE"
  ink: "#1B2022"
  ink-muted: "#4F5859"
  ink-subtle: "#677071"
  surface: "#FFFFFF"
  surface-alt: "#F3F6F4"
  surface-sunken: "#E9EEEB"
  border: "#DDE4E0"
  income: "#27724A"
  error: "#C8372D"
  error-soft: "#FDECEA"
  warning: "#8A5200"
  warning-soft: "#FEF3DC"
  info: "#2F6FB0"
  info-soft: "#E8F0FA"
  chart-1: "#3D6FE0"
  chart-2: "#B7801A"
  chart-3: "#A3338F"
  chart-4: "#1F7A4D"
  chart-5: "#1B2A5C"
  chart-other: "#5C6566"
  chart-income: "#2E8657"
  chart-expense: "#363E3F"
  chart-grid: "#E3E8E6"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.0625rem
    fontWeight: 700
    lineHeight: 1.3
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.9375rem
    fontWeight: 500
    lineHeight: 1.45
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.25
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.8125rem
    fontWeight: 700
    lineHeight: 1.2
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1.35
  amount-display:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.5rem
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\" 1"
  amount-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.375rem
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\" 1"
  amount-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.9375rem
    fontWeight: 700
    lineHeight: 1.25
    fontFeature: "\"tnum\" 1"
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 20px
  xl: 28px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  screen-margin: 20px
components:
  screen-background:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
  page-title:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-lg}"
  section-title:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  onboarding-hero:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep}"
    typography: "{typography.display}"
  sheet-title:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-md}"
  body-copy:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-lg}"
  button-primary:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 54px
    padding: 20px
  button-primary-pressed:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.ink-muted}"
  button-secondary:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.brand-deep}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 54px
    padding: 20px
  button-destructive:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 54px
    padding: 20px
  button-on-brand:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.brand-deep}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 54px
    padding: 20px
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.md}"
    padding: 14px
  button-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.label-lg}"
    height: 44px
    padding: 12px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 16px
  card-balance:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep}"
    typography: "{typography.amount-display}"
    rounded: "{rounded.xl}"
    padding: 24px
  card-balance-meta:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep-muted}"
    typography: "{typography.body-sm}"
  stat-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.amount-lg}"
    rounded: "{rounded.lg}"
    padding: 16px
  transaction-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    height: 64px
    padding: 12px
  transaction-row-meta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  amount-income:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.income}"
    typography: "{typography.amount-md}"
  amount-expense:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.amount-md}"
  category-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 36px
    padding: 14px
  category-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  segmented-control:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 40px
  segmented-control-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  insight-banner:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  insight-banner-action:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.label-sm}"
  badge-new:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    height: 20px
    padding: 6px
  badge-recommended:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    height: 22px
    padding: 8px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 52px
    padding: 16px
  input-placeholder:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
  input-label:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  alert-error:
    backgroundColor: "{colors.error-soft}"
    textColor: "{colors.error}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  alert-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  alert-info:
    backgroundColor: "{colors.info-soft}"
    textColor: "{colors.info}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
    height: 72px
  tab-bar-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.brand-deep}"
  voice-button:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.full}"
    size: 60px
  voice-capture-surface:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep}"
    typography: "{typography.headline-md}"
  voice-capture-hint:
    backgroundColor: "{colors.brand-deep}"
    textColor: "{colors.on-brand-deep-muted}"
    typography: "{typography.body-md}"
  draft-record:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: 16px
  draft-record-question:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 12px
  ai-option-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: 16px
  ai-option-card-selected:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.brand-deep}"
  progress-track:
    backgroundColor: "{colors.surface-sunken}"
    height: 8px
    rounded: "{rounded.full}"
  progress-fill:
    backgroundColor: "{colors.primary}"
    height: 8px
  chart-series-1:
    backgroundColor: "{colors.chart-1}"
  chart-series-2:
    backgroundColor: "{colors.chart-2}"
  chart-series-3:
    backgroundColor: "{colors.chart-3}"
  chart-series-4:
    backgroundColor: "{colors.chart-4}"
  chart-series-5:
    backgroundColor: "{colors.chart-5}"
  chart-series-other:
    backgroundColor: "{colors.chart-other}"
  chart-income:
    backgroundColor: "{colors.chart-income}"
  chart-expense:
    backgroundColor: "{colors.chart-expense}"
  chart-gridline:
    backgroundColor: "{colors.chart-grid}"
    height: 1px
  chart-axis-label:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
  chart-tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 8px
  chart-highlight:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.caption}"
---

# Luca Design System

> Source of truth for Luca's visual identity. The YAML front matter holds the **normative token values**; the prose below explains **when and why** to use them. If prose and tokens ever disagree, the tokens win. Exports in [`tokens/`](tokens/) are generated from this file and must never be edited by hand. This repo is the **design phase**: it holds specs and mockups, not app code.

## Overview

Luca is a Colombian mobile app that automatically tracks money moving across banks, neobanks and digital wallets. Users can also tell Luca about movements by voice or text, and explore their money through detailed charts (see [`docs/product/description.md`](docs/product/description.md)). The interface has to feel **calm, trustworthy and friendly**: like a smart friend who's good with money, never like a bank statement and never like a scolding.

The identity comes straight from the two logos (see [`docs/brand/logo.md`](docs/brand/logo.md)): the **"luca." wordmark**, which ends in a **Luca Coral** full stop, and the **icon**, a white **L** on a **Luca Green** squircle holding a coral coin. Four principles follow from it:

1. **Forest and green lead.** The deep **Luca Forest** carries hero surfaces (balance, voice capture, onboarding); **Luca Green** carries actions, progress and income. Together they make Luca recognisable at a glance.
2. **Coral is the dot.** Coral marks the single thing that deserves attention on a screen: the voice button, an insight, a new transaction, a highlighted data point. One per screen is the goal.
3. **Numbers first.** Money amounts are the hero content: large, ExtraBold, tabular, high contrast.
4. **Talk, then confirm.** Anything an AI produces is shown as a draft the user confirms. Nothing is saved silently.

Platform: mobile first (Android and iOS), designed at 360–430 pt wide. UI copy is Spanish (es-CO). See [`docs/brand/voice-and-tone.md`](docs/brand/voice-and-tone.md).

## Colors

All text/background pairs defined in `components` meet **WCAG AA (≥ 4.5:1)**; `npm run lint` checks this. Non-text graphics (chart series, icons, control borders) must reach **3:1** against their background.

**Brand**
- **Brand-deep / Luca Forest (#0F3B28):** the signature surface. Balance card, voice capture screen, onboarding hero, recommended badges, pressed primary buttons. White on it is 12.5:1; coral fills on it are 4.4:1.
- **On-brand-deep-muted (#B9D7C6):** secondary text on Forest (8.1:1).
- **Primary / Luca Green (#2E8657):** the logo colour. Use it for the app icon, progress fills, chart income and large brand moments. Avoid small white text on it (4.50:1 is the bare minimum).
- **Primary-strong (#27724A):** **all primary buttons**, green text and links (white on it 5.9:1).
- **Primary-soft (#E3F1E9):** secondary buttons and selected cards, with Forest text.
- **Accent / Luca Coral (#F66F5E):** the logos' dot. Fills only: voice button, "new" badges, chart highlight, notification dots. Text and icons *on* coral are Ink (`on-accent`, 5.8:1). Never coral text on white (2.9:1).
- **Accent-strong (#B83A2B):** coral-family text, only for the action link inside the insight banner.
- **Accent-soft (#FFF1EE):** insight banner background, with **Ink** text (red text would read as an error).

**Neutrals**
- **Ink (#1B2022):** primary text and expense amounts.
- **Ink-muted (#4F5859):** secondary text (meta, dates, account names), disabled button labels.
- **Ink-subtle (#677071):** tertiary text, placeholders, inactive tabs, chart axis labels. The lightest text colour allowed.
- **Surface (#FFFFFF):** cards, rows, inputs, sheets.
- **Surface-alt (#F3F6F4):** screen background, with a faint green tint so white cards lift off it.
- **Surface-sunken (#E9EEEB):** tracks (progress, segmented controls), disabled buttons.
- **Border (#DDE4E0):** dividers and input outlines only, never text.

**Money semantics (important)**
- **Income** uses `income` (#27724A) with a leading `+`.
- **Expenses** use **Ink** with a leading `−`. Spending is normal, not an error, so **never** colour expenses red or coral.
- **Transfers between the user's own accounts** use Ink-muted with a ⇄ icon and are excluded from totals.

**Status:** `error` (#C8372D), `warning` (#8A5200) and `info` (#2F6FB0), each with a `-soft` background. Always pair status colours with an icon and text. `error` is reserved for real failures (sync errors, a disconnected source), never for spending.

**Charts** (full rules in [`docs/design/data-visualization.md`](docs/design/data-visualization.md))
- Categorical series, in this order: `chart-1` blue #3D6FE0, `chart-2` amber #B7801A, `chart-3` plum #A3338F, `chart-4` green #1F7A4D, `chart-5` navy #1B2A5C, then `chart-other` #5C6566 for "Otros". All are ≥ 3:1 on white and stay distinguishable under deuteranopia, protanopia and tritanopia (minimum simulated ΔE ≈ 17).
- **Max 5 categories + "Otros" per chart**, always with direct labels or a legend; never colour alone.
- Cash flow: income `chart-income` (Luca Green), expenses `chart-expense` (#363E3F, consistent with "expenses are Ink").
- Gridlines `chart-grid`; axis labels `ink-subtle`; the selected point or the one bar that matters is **coral** (`chart-highlight`).

**Colour schemes:** users can switch the app between five light-mode schemes (Bosque, the default described above, plus Café, Caribe, Orquídea and Páramo). A scheme may override only 9 tokens (`primary`, `primary-strong`, `primary-soft`, `brand-deep`, `on-brand-deep-muted`, `accent-soft`, `surface-alt`, `surface-sunken`, `border`); coral, money, status and chart colours never change. Values: [`themes.yaml`](themes.yaml); rules: [`docs/design/color-schemes.md`](docs/design/color-schemes.md).

Dark theme: **not defined yet** (planned, one dark variant per scheme). Don't invent dark values ad hoc. Add them here first.

## Typography

**One family: Plus Jakarta Sans** (Google Fonts, SIL OFL), the same typeface as the "luca." wordmark, so the app and the logo speak with one voice. Weights 400–800. It includes tabular figures.

Rules:
- **Every amount uses `amount-display`, `amount-lg` or `amount-md`**, which enable tabular figures (`"tnum" 1`) so numbers align. Amounts are ExtraBold/Bold; labels around them are lighter.
- Format money as Colombian pesos: `$180.000` (dot for thousands, no decimals unless the source has them: `$12.500,50`).
- Sentence case everywhere. No ALL-CAPS labels.
- Minimum text size is 12 px (`caption`), only for meta information.

Scale: `display` 36 · `headline-lg` 28 · `headline-md` 22 · `title` 17 · `body-lg` 17 · `body-md` 15 · `body-sm` 13 · `label-lg` 16 · `label-sm` 13 · `caption` 12 · `amount-display` 40 · `amount-lg` 22 · `amount-md` 15 (px at a 16 px root).

## Layout

- **4 px base grid.** Spacing tokens: `xxs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 · `xl` 32 · `xxl` 48.
- **Screen margin:** 20 px left and right (`screen-margin`).
- **Vertical rhythm:** 24 px between sections and 12 px between items inside a section.
- **Touch targets:** at least 44 × 44 pt (iOS) and 48 × 48 dp (Android).
- **Safe areas:** fixed headers, tab bars and bottom CTA bars respect the status bar and home indicator; scroll content gets a bottom inset so the tab bar never hides it.
- **Transaction list:** 64 px rows. Category icon (40 px circle) → merchant + meta → amount, right-aligned.
- **Navigation:** bottom tab bar with Inicio, Movimientos, **the coral voice button in the centre**, Estadísticas and Perfil.
- **Home order:** balance card → insight (optional, max one) → recent movements → accounts.

## Elevation & Depth

Luca is **mostly flat**. Depth comes from surface contrast (white cards on `surface-alt`, Forest hero on a light screen), not from heavy shadows.

- **Level 0:** screen background (`surface-alt`).
- **Level 1:** cards and rows (`surface`), no shadow.
- **Level 2:** bottom sheets, menus, tab bar and the voice button: `0 6px 20px rgba(15, 59, 40, 0.12)`.
- **Scrim** behind modals: `rgba(15, 59, 40, 0.45)`.

## Shapes

Shapes are rounded and soft, matching the app icon's superellipse (squircle) and the rounded caps of its L.

- `full` (pill): buttons, chips, badges, segmented controls, the voice button.
- `xl` (28 px): balance card and bottom-sheet top corners.
- `lg` (20 px): cards, stat tiles, AI option cards, draft records.
- `md` (12 px): inputs, alerts, questions inside drafts.
- `sm` / `xs`: tooltips, checkboxes, progress bars.
- Icons: **Lucide** (rounded caps and joins, 2 px stroke at 24 px, matching the L). Category icons sit inside 40 px circles.

## Components

Component tokens live in the front matter; names are stable and should map 1:1 to future code components. Each component is modelled on a standard, accessible primitive from established libraries (see [`docs/design/component-library.md`](docs/design/component-library.md)), so implementation can later use prebuilt components instead of custom ones.

**Core**
- **`button-primary`**: one per screen, for the main action. Pill, `primary-strong`, 54 px. `-pressed` turns Forest; `-disabled` is sunken grey with an Ink-muted label and disabled semantics.
- **`button-secondary`**, **`button-text`**: supporting and low-emphasis actions.
- **`card`**, **`stat-tile`**: containers; stat tiles show one number (`amount-lg`), a label and a change indicator with an arrow icon (never colour alone).
- **`card-balance`** + **`card-balance-meta`**: the Forest hero on Inicio. Total balance in `amount-display`, month income/expense below.
- **`transaction-row`**, **`transaction-row-meta`**, **`amount-income`**, **`amount-expense`**: the core list item.
- **`category-chip`** / **`-selected`**: filters. **`segmented-control`** / **`-active`**: period switches (Semana, Mes, Año).
- **`insight-banner`** (+ **`insight-banner-action`**): one observation with a coral dot, Ink text and one action. Max one per screen.
- **`badge-new`**, **`badge-recommended`**.
- **`input`**, **`input-placeholder`**, **`input-label`**: white inputs with a `border` outline and a visible label above (never placeholder-only). Focus: 2 px `primary` ring.
- **`alert-error`**, **`alert-warning`**, **`alert-info`**: system status.
- **`button-destructive`**: only inside a confirmation (delete a movement, disconnect a source, delete all data); the action that opens the confirmation is a red text button.
- **`button-on-brand`**: the primary action on Forest surfaces (welcome, voice-capture messages).
- **`toast`**: short confirmation with an optional "Deshacer", 5 s.
- **`tab-bar`** / **`tab-bar-active`**: 5 slots; the centre slot is the voice button.
- **`progress-track`** / **`progress-fill`**, **`divider`**.

**Tell Luca (voice/text capture)**: flow in [`docs/design/voice-and-ai-setup.md`](docs/design/voice-and-ai-setup.md)
- **`voice-button`**: the coral circle with an Ink microphone. It is the screen's coral point.
- **`voice-capture-surface`** + **`voice-capture-hint`**: full-screen Forest while listening; the live transcript is large white text.
- **`draft-record`**: one card per understood movement (amount, type, category, account, date), editable before confirming.
- **`draft-record-question`**: one short clarification inside the draft, when something is missing.

**Settings**
- **Apariencia**: live preview, scheme radio list with 3-stripe swatches and the coral dot, and a separate Modo control. See [`docs/design/color-schemes.md`](docs/design/color-schemes.md).

**AI setup**
- **`ai-option-card`** / **`-selected`**: radio cards for "En tu celular", "Gratis" and "Tu propia clave"; the suggested one carries **`badge-recommended`**.

**Charts**: rules in [`docs/design/data-visualization.md`](docs/design/data-visualization.md)
- **`chart-series-1…5`**, **`chart-series-other`**, **`chart-income`**, **`chart-expense`**, **`chart-gridline`**, **`chart-axis-label`**, **`chart-tooltip`**, **`chart-highlight`**.

Every screen, its states and the CTAs between them: [`screens/`](screens/) (a folder tree: one folder per screen, sub-folders are the screens its CTAs open). Shared mockup styles: [`screens/_kit/`](screens/_kit/).

## Do's and Don'ts

**Do**
- Use Forest for hero surfaces and `primary-strong` for the main action.
- Reserve Coral for one point of attention per screen (the voice button counts).
- Show expenses in Ink and income in green with `+`.
- Use tabular figures for every amount.
- Pair status and chart colours with icons, labels or patterns.
- Show AI results as editable drafts and ask before saving.
- Reference tokens (`{colors.primary}`, `var(--color-primary)`) instead of hard-coding hex values.

**Don't**
- Colour expenses red or coral, or use `error` for spending.
- Put coral text on white, or white text on coral.
- Put small white text on Luca Green (#2E8657); use Forest or `primary-strong`.
- Use more than one `button-primary` or one `insight-banner` on a screen.
- Use more than 5 category colours plus "Otros" in one chart.
- Add gradients, glassmorphism, heavy shadows or new brand colours without updating this file.
- Let a colour scheme change coral, income, status or chart colours, or recolour the logos.
- Recreate, recolour or distort the logo. Use the files in [`logos/`](logos/) and follow [`docs/brand/logo.md`](docs/brand/logo.md).
