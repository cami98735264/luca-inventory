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
  brand-ink: "#0F3B28"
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
motion:
  duration-instant: 100ms
  duration-fast: 150ms
  duration-base: 250ms
  duration-base-exit: 200ms
  duration-slow: 350ms
  duration-slow-exit: 250ms
  duration-chart: 400ms
  duration-chart-stagger: 30ms
  duration-skeleton: 1200ms
  duration-toast: 5000ms
  duration-toast-undo: 8000ms
  ease-standard: "cubic-bezier(0.2, 0, 0, 1)"
  ease-enter: "cubic-bezier(0, 0, 0, 1)"
  ease-exit: "cubic-bezier(0.3, 0, 1, 1)"
  ease-pulse: "cubic-bezier(0.42, 0, 0.58, 1)"
  ease-linear: "cubic-bezier(0, 0, 1, 1)"
  scale-press: 0.97
  scale-press-fab: 0.94
  distance-toast: 16px
  distance-alert: 8px
  dismiss-fraction: 0.3
  dismiss-velocity: 800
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
    textColor: "{colors.brand-ink}"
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
    backgroundColor: "{colors.on-brand-deep}"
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
  alert-success:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.brand-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 14px
  switch:
    backgroundColor: "{colors.ink-subtle}"
    rounded: "{rounded.full}"
    height: 32px
    width: 52px
  switch-on:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 32px
    width: 52px
  checkbox:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    size: 24px
  checkbox-checked:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    size: 24px
  radio:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 22px
  radio-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"
    size: 22px
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 16px
  list-group:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
  list-group-title:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
  list-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label-lg}"
    height: 64px
    padding: 12px
  list-row-icon:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.brand-ink}"
    rounded: "{rounded.md}"
    size: 40px
  list-row-trailing:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.label-sm}"
  sign-in-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 54px
    padding: 20px
  brand-tile:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.md}"
    size: 44px
  bank-icon:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.md}"
    size: 40px
  bank-icon-small:
    backgroundColor: "{colors.brand-deep}"
    rounded: "{rounded.sm}"
    size: 22px
  bottom-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: 20px
  bottom-sheet-handle:
    backgroundColor: "{colors.border}"
    rounded: "{rounded.full}"
    height: 5px
    width: 40px
  scrim:
    backgroundColor: "#0F3B2873"
  bottom-action-bar:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    padding: 20px
  empty-state:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-md}"
    padding: 40px
  empty-state-icon:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.brand-ink}"
    rounded: "{rounded.lg}"
    size: 72px
  tag:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 20px
  credit-limit-track:
    backgroundColor: "{colors.surface-sunken}"
    rounded: "{rounded.full}"
    height: 8px
  credit-limit-fill:
    backgroundColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"
    height: 8px
  recovery-code:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.ink}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.lg}"
    padding: 18px
  budget-meter-track:
    backgroundColor: "{colors.surface-sunken}"
    rounded: "{rounded.full}"
    height: 10px
  budget-meter-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 10px
  budget-meter-fill-over:
    backgroundColor: "{colors.warning}"
    rounded: "{rounded.full}"
    height: 10px
  spinner:
    backgroundColor: "{colors.surface-sunken}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"
    size: 44px
  skeleton:
    backgroundColor: "{colors.surface-sunken}"
    rounded: "{rounded.sm}"
  step-indicator:
    backgroundColor: "{colors.surface-sunken}"
    rounded: "{rounded.full}"
    height: 6px
  step-indicator-active:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
    height: 6px
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption}"
    height: 72px
  tab-bar-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.brand-ink}"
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
    textColor: "{colors.brand-ink}"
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
- **Brand-ink (#0F3B28):** Forest used **as text or icon colour** (selected tabs, list-row icons, success alerts, text on `primary-soft`). Same value as `brand-deep` in light mode; it exists separately because in dark mode the hero surface stays dark while brand text must turn light.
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
- **Card payments** (paying your own credit card from another account, e.g. Lulo → RappiCard) are transfers: Ink-muted, ⇄, never counted as spending, because the purchases were counted on the day they were made ([decision 0003](docs/decisions/0003-credit-cards.md)).
- **Loans between people** use Ink-muted without a sign, a neutral `hand-coins` icon and a `tag` ("Te debe" / "Debes"). They are excluded from spending, income and budgets ([decision 0001](docs/decisions/0001-loans-between-people.md)).
- **Debt is never mixed into the balance.** `card-balance` shows only money the user has. Card debt and loans appear on a separate quiet line below it; a due date 3 days away or less turns that line's text `warning`, never `error`.
- **Category colours** come from the default list in [decision 0002](docs/decisions/0002-default-categories.md) and follow the chart rule below: the 5 biggest categories get `chart-1…5` (stored, so they don't jump around), every other one uses `chart-other`.

**Status:** `error` (#C8372D), `warning` (#8A5200) and `info` (#2F6FB0), each with a `-soft` background. Always pair status colours with an icon and text. `error` is reserved for real failures (sync errors, a disconnected source), never for spending.

**Charts** (full rules in [`docs/design/data-visualization.md`](docs/design/data-visualization.md))
- Categorical series, in this order: `chart-1` blue #3D6FE0, `chart-2` amber #B7801A, `chart-3` plum #A3338F, `chart-4` green #1F7A4D, `chart-5` navy #1B2A5C, then `chart-other` #5C6566 for "Otros". All are ≥ 3:1 on white and stay distinguishable under deuteranopia, protanopia and tritanopia (minimum simulated ΔE ≈ 17).
- **Max 5 categories + "Otros" per chart**, always with direct labels or a legend; never colour alone.
- Cash flow: income `chart-income` (Luca Green), expenses `chart-expense` (#363E3F, consistent with "expenses are Ink").
- Gridlines `chart-grid`; axis labels `ink-subtle`; the selected point or the one bar that matters is **coral** (`chart-highlight`).

**Colour schemes:** users can switch the app between five schemes (Bosque, the default described above, plus Café, Caribe, Orquídea and Páramo). A scheme may override only 10 light-mode tokens (`primary`, `primary-strong`, `primary-soft`, `brand-deep`, `brand-ink`, `on-brand-deep-muted`, `accent-soft`, `surface-alt`, `surface-sunken`, `border`); coral, money, status and chart colours never change. Values: [`themes.yaml`](themes.yaml); rules: [`docs/design/color-schemes.md`](docs/design/color-schemes.md).

**Dark mode:** every colour scheme has a light and a dark variant, chosen independently in Perfil → Apariencia (Claro, Oscuro, or Automático = follow the phone). Dark values live in [`themes.yaml`](themes.yaml) (`dark.colors` shared, `schemes.<id>.dark` per scheme) and are linted for WCAG AA exactly like light. Key rules:
- Backgrounds are near-black tinted with the scheme's hue (`surface-alt` #0B100D in Bosque), and cards are lighter than the screen (`surface` #141A16): **elevation = lighter**, never shadows.
- The Forest hero stays a dark brand surface (#0A3D23 in Bosque) so the balance card still reads as "the brand"; brand **text** switches to light `brand-ink`.
- Primary buttons turn light green (`primary-strong` #71CE97) with **dark** labels (`on-primary` = the screen background), because white on a mid green fails AA on dark.
- Coral, `on-accent` and `on-brand-deep` never change. Money keeps its semantics: income is light green with `+`, expenses are Ink (now light) with `−`.
- Status and chart colours have dark variants (lighter, same hues). The dark chart palette is again checked for colour-blind separation.
- Third-party logos are never inverted or recoloured; tiles keep a light background where the official mark needs it. Google's mark is the exception: its standard G is transparent and made for dark backgrounds, so on the account card it sits on the normal themed tile (no white tile, never the icon-button crop with its white square; owner's phone, 2026-12-17).
Full rules: [`docs/design/dark-mode.md`](docs/design/dark-mode.md).

## Typography

**One family: Plus Jakarta Sans** (Google Fonts, SIL OFL), the same typeface as the "luca." wordmark, so the app and the logo speak with one voice. Weights 400–800. It includes tabular figures.

Rules:
- **Every amount uses `amount-display`, `amount-lg` or `amount-md`**, which enable tabular figures (`"tnum" 1`) so numbers align. Amounts are ExtraBold/Bold; labels around them are lighter.
- Format money as Colombian pesos: `$180.000` (dot for thousands, no decimals unless the source has them: `$12.500,50`).
- Sentence case everywhere. No ALL-CAPS labels.
- Minimum text size is 12 px (`caption`), only for meta information.
- **Every style scales with the phone's text size** (Android font scale up to 2.0, iOS Dynamic Type up to AX3 fully usable). Containers grow and nothing is clipped. Amounts never wrap and keep their sign attached. Only `amount-display` is capped (140 %, then shrink-to-fit). Layouts reflow at 130 % (stacked columns, amount under the merchant) and 160 % (icon-only tab bar, the sticky bottom bar scrolls). Rules: [`docs/design/text-scaling.md`](docs/design/text-scaling.md).

Scale: `display` 36 · `headline-lg` 28 · `headline-md` 22 · `title` 17 · `body-lg` 17 · `body-md` 15 · `body-sm` 13 · `label-lg` 16 · `label-sm` 13 · `caption` 12 · `amount-display` 40 · `amount-lg` 22 · `amount-md` 15 (px at a 16 px root).

## Layout

- **4 px base grid.** Spacing tokens: `xxs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 · `xl` 32 · `xxl` 48.
- **Screen margin:** 20 px left and right (`screen-margin`).
- **Vertical rhythm:** 24 px between sections and 12 px between items inside a section.
- **Touch targets:** at least 44 × 44 pt (iOS) and 48 × 48 dp (Android).
- **Safe areas:** fixed headers, tab bars and bottom CTA bars respect the status bar and home indicator; scroll content gets a bottom inset so the tab bar never hides it.
- **Bottom action bar (`bottom-action-bar`):** screens whose main action sits at the bottom (onboarding, forms, confirmations) pin it in a bar: 16 px top, 20 px sides, **bottom = 34 px home-indicator inset** (`env(safe-area-inset-bottom)` in code), background `surface-alt` fading upward so content never ends under a hard edge. Primary action first, then at most one secondary or text action. The scroll area above gets a bottom padding equal to the bar's height, so the last item and the buttons are never covered or clipped.
- **Long screens scroll; they never shrink or cut.** A mockup taller than 844 px declares its real height (`render.height` in its `screen.json`) and is shown at full length in boards and the PDF.
- **Transaction list:** 64 px rows. Category icon (40 px circle) → merchant + meta → amount, right-aligned.
- **Navigation:** bottom tab bar with Inicio, Movimientos, **the coral voice button in the centre**, Estadísticas and Perfil.
- **Home order:** balance card → insight (optional, max one) → recent movements → accounts.

## Elevation & Depth

Luca is **mostly flat**. Depth comes from surface contrast (white cards on `surface-alt`, Forest hero on a light screen), not from heavy shadows.

- **Level 0:** screen background (`surface-alt`).
- **Level 1:** cards and rows (`surface`), no shadow.
- **Level 2:** bottom sheets, menus, tab bar and the voice button: `0 6px 20px rgba(15, 59, 40, 0.12)`.
- **Motion:** platform-native screen transitions; sheets and toasts 250 ms in, 200 ms out; amounts never animate or count up; animation never delays a tap or data; everything becomes a 150 ms fade under Reduce Motion. The `motion` tokens in the front matter (durations, easings, press scale, distances, sheet-dismiss thresholds) are exported to `tokens/tokens.json` (group `motion`) and `tokens/luca.css` (`--motion-*`) by `npm run build:tokens`. Patterns and haptics: [`docs/design/motion.md`](docs/design/motion.md); every motion moment, the performance budget and the app contract: [decision 0017](docs/decisions/0017-motion-system.md).
- **Dark mode:** shadows are dropped; elevation is shown by lighter surfaces (see Colors → Dark mode).
- **Scrim** behind modals and bottom sheets: `rgba(15, 59, 40, 0.45)` (`scrim`, stored as `#0F3B2873`).

## Shapes

Shapes are rounded and soft, matching the app icon's superellipse (squircle) and the rounded caps of its L.

- `full` (pill): buttons, chips, badges, segmented controls, the voice button.
- `xl` (28 px): balance card and bottom-sheet top corners.
- `lg` (20 px): cards, stat tiles, AI option cards, draft records.
- `md` (12 px): inputs, alerts, questions inside drafts.
- `md` (12 px) also: list-row icon tiles, `brand-tile`, `bank-icon`.
- `sm` / `xs`: tooltips, checkboxes, the small bank icons stacked on the balance card.
- Icons: **Lucide** (rounded caps and joins, 2 px stroke at 24 px, matching the L). Category icons sit inside 40 px circles.

## Components

Component tokens live in the front matter; names are stable and should map 1:1 to future code components. Each component is modelled on a standard, accessible primitive from established libraries (see [`docs/design/component-library.md`](docs/design/component-library.md)), so implementation can later use prebuilt components instead of custom ones.

**Core**
- **Disabled buttons always say why.** When `button-primary` is disabled, a `body-sm` `ink-muted` line right above it says what's missing ("Marca la casilla para continuar", "Responde 1 pregunta para poder guardar").
- **`button-primary`**: one per screen, for the main action. Pill, `primary-strong`, 54 px. `-pressed` turns Forest; `-disabled` is sunken grey with an Ink-muted label and disabled semantics.
- **`button-secondary`**, **`button-text`**: supporting and low-emphasis actions.
- **`card`**, **`stat-tile`**: containers; stat tiles show one number (`amount-lg`), a label and a change indicator with an arrow icon (never colour alone).
- **`card-balance`** + **`card-balance-meta`**: the Forest hero on Inicio. Total balance in `amount-display`, month income/expense below. With no source connected it shows "—" (never `$0`, which reads as "you have no money"), no bank icons, and "Conecta una fuente para ver tu saldo". Decision 0005: it adds only accounts with a known balance (anchor). With none known it shows "—" and "Agrega tus saldos para ver tu total"; with some unknown, the pill reads "Sin contar {n} cuentas · Agregar". A card with unknown debt reads "Agrega lo que debes". Never an invented amount.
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
- **`tag`**: 20 px pill, `surface-sunken` with `ink-muted` `label-sm` text, after a row title. Only for states the amount can't show ("Te debe", "Debes").
- **Pending line (Inicio)**: a `list-group` right under `card-balance` with up to two `list-row`s, "Tarjetas" ("Debes $1.230.000 · paga antes del 5 de enero") and "Préstamos" ("Te deben $50.000 · debes $38.000"). Shown only when not zero. It's a line, not a second hero, so coral stays the screen's single point of attention.
- **`credit-limit-track`** / **`-fill`**: 8 px meter of used credit on a card, with the available amount written next to it ("Cupo disponible: $2.770.000 de $4.000.000"). `primary-strong`, not coral and not red: using credit is normal.
- **`recovery-code`**: the one-time backup code ([decision A2](docs/architecture/README.md#4-security-and-privacy)) in 6 groups of 4, monospace, on `surface-sunken`, with Copiar and Compartir, an `alert-warning` that Luca can't recover it, and an unticked `checkbox` ("Lo guardé en un lugar seguro.") that enables "Listo".
- **`alert-success`**: a finished action that needs a lasting note (backup done, file ready). Transient confirmations use `toast` instead.

**Forms and controls**
- **`switch`** / **`switch-on`**: 52 × 32 pill, 26 px thumb in the `surface` colour (white in light mode); off is `ink-subtle`, on is `primary-strong`. The off track keeps ≥ 3:1 against the card in every scheme and mode (WCAG 1.4.11; audit AU5-15: `surface-sunken` was ~1.2:1, an off switch looked missing). For settings that apply immediately (Wi-Fi only, notification types). Always paired with a text label; the state is never shown by colour alone (thumb position + accessible "activado/desactivado").
- **`checkbox`** / **`checkbox-checked`**: 24 px, `sm` corners, 2 px `ink-subtle` border; checked fills `primary-strong` with a white Lucide `check`. Used for explicit consent (the offline-mode acknowledgement, cloud-AI consent) and multi-select filters. Consent boxes start **unchecked** and gate the primary button.
- **`radio`** / **`radio-selected`**: 22 px circle; selected shows a `primary-strong` ring and dot. Lists of exclusive options (colour scheme, account type in filters); for big choices use `ai-option-card`.
- **`search-field`**: 48 px pill, white with a `border` outline, Lucide `search` on the left, clear button on the right when filled. Top of Movimientos.
- **`step-indicator`** / **`-active`**: thin 6 px segments, one per step of a short fixed flow (e.g. Inteligencia artificial setup); done and current steps are `primary`. Always paired with text ("Paso 2 de 2") for screen readers. Not used in the onboarding, whose number of steps varies (scan, review, balances; audit D-A-51).

**Lists and navigation**
- **`list-group`** (white, `lg` corners, 1 px `border` dividers between rows) with an optional **`list-group-title`** above it (`label-sm`, `ink-muted`).
- **`list-row`**: min 64 px. **`list-row-icon`** (40 px `surface-alt` tile with a Forest Lucide icon, or a `bank-icon`) → title + optional meta → **`list-row-trailing`** (value, status badge, chevron, or a `switch`). A row with a switch has **no chevron**: the row toggles, it doesn't navigate. Menu rows in Perfil, sources, permissions and settings all use this one component.

**Overlays and feedback**
- **`bottom-sheet`** + **`bottom-sheet-handle`** over a **`scrim`**: filters, quick edits and every destructive confirmation. `xl` top corners, level-2 shadow, 34 px bottom inset. Dismiss by dragging, tapping the scrim or "Cancelar"; never the only way to reach important content.
- **`empty-state`** + **`empty-state-icon`**: 72 px white tile with a Forest Lucide icon, a short title, one sentence on what will appear here and **one** action (e.g. "Conectar una fuente"). Copy in [`docs/brand/voice-and-tone.md`](docs/brand/voice-and-tone.md). Used instead of blank lists, empty charts and zero results.
- **`spinner`**: 44 px ring, `surface-sunken` track with a `primary-strong` arc. Only for waits under ~10 s with no measurable progress (connecting an account, or inside the button that is saving); never for loading a screen's data, which uses `skeleton`; longer or measurable work (first scan, model download, backup upload) uses `progress-track` with a sentence saying what is happening.
- **`skeleton`**: loading placeholder that repeats the real layout while a screen's data is read ([decision 0016](docs/decisions/0016-loading-states-and-skeletons.md)). Bars as tall as the text style they replace (bar = 0.72 em, box = one line height), circles and blocks the size of the real icon, chart or card, all in `surface-sunken` (on the Forest hero: `on-brand-deep` at 16 % opacity). No new colours, so every scheme and dark mode work. One shared 1.2 s opacity pulse (static with Reduce motion). Never shown for waits under 300 ms, never inside sheets, never with text or fake figures; the screen's header, tabs and static labels stay real.
- **`budget-meter-track`** / **`-fill`**: 10 px pill. The fill is `primary`; when spending passes the budget it turns **`warning`** (`budget-meter-fill-over`), never `error` or coral: overspending is information, not a failure. The amount and "te pasaste por $X" are always written out.

**Accounts and sign-in**: product rules in [`docs/product/description.md`](docs/product/description.md#accounts-with-an-account-or-fully-offline), screens in [`screens/01-bienvenida/elegir-cuenta/`](screens/01-bienvenida/elegir-cuenta/)
- **Returning users (`elegir-cuenta`, state `entrar`)**: "Ya tengo cuenta" on the welcome screen opens a sign-in-only view, never the account-or-offline choice. It says plainly that data from offline mode stayed on the other phone and can't be brought over, with "Empezar de cero" as the way out.
- **Before any third-party permission dialog, explain its wording.** When the system or provider dialog will sound broader than what Luca does (Google says Luca can "ver tus mensajes de correo electrónico"), show a `bottom-sheet` first. It quotes the dialog's words, then says what Luca actually does (bank senders only, read on the phone, can't send or delete), with "Continuar a Google" and "Cancelar". Same pattern as the Android permission explainers.
- **Restoring without the key (`elegir-cuenta`, state `pedir-codigo`)**: when the backup key isn't on the new phone (another platform, or no key sync), ask for the recovery code. "No tengo el código" explains honestly that the backup can't be opened without it.
- **Android first ([decision A3](docs/decisions/README.md))**: version 1 ships on Android. Sign in with Apple needs Apple's developer programme, so Android v1 shows Google and Microsoft only; the Apple button appears with the iPhone release. The mockups keep all three because the design covers both platforms.
- **Choosing an account (`elegir-cuenta`)**: the sign-in buttons stacked full-width, in this order: Google, Apple, Microsoft. Below a divider ("o"), **"Usar sin cuenta"** as a `button-text`, never hidden or styled as second-class beyond that. Legal links (`caption`) at the bottom. No Luca password field exists anywhere.
- **`sign-in-button`**: 54 px pill, white with a 1 px `border` ring, `label-lg` Ink text "Continuar con …", the provider's **official** mark at 20–22 px on the left. All three providers use this **same** button, so the labels match in size and weight. Apple's mark is Apple's **official logo-only asset**, the form Apple's guidelines allow for custom "Continuar con Apple" buttons, in the "white with outline" style. The buttons stay white in dark mode too; all three providers allow white buttons on dark backgrounds. Each provider's own guidelines win over this file (see the third-party rules below).
- **Offline-mode confirmation (`sin-cuenta`)**: a plain list of what the user gives up (no backup, no other devices, data lost with the phone), one `alert-warning` with the loss sentence, and an unchecked `checkbox` **"Entiendo que mis datos solo estarán en este celular."** that enables `button-primary` "Continuar sin cuenta". A `button-text` "Mejor crear una cuenta" goes back. No dark patterns: equal honesty both ways, no countdowns, no guilt copy.
- **Two variants for account-dependent screens.** Perfil, Tu cuenta and Privacidad y datos each have a `con-cuenta` and a `sin-cuenta` state:
  - *Con cuenta:* account card with the provider mark, email and "Respaldado hoy"; actions Cerrar sesión and Eliminar mi cuenta (red text → confirmation sheet).
  - *Sin cuenta:* the card reads "Modo sin cuenta · tus datos solo están en este celular" with `alert-warning`, and the single coral-free primary action **"Respaldar con una cuenta"**, which opens the same sign-in buttons and then a `progress-track` upload.
  - Data rights (Descargar mis datos, Borrar todos mis datos) are identical in both modes.
- **Sources that need a server are account-only.** Forwarding alerts to a Luca address (and, later, open finance) can't work in offline mode; those screens explain why and offer the on-phone alternative (IMAP from the phone, statement import). What each platform allows: [`docs/product/alert-access.md`](docs/product/alert-access.md).

**Brand marks and money sources**
- **`brand-tile`**: 44 px `surface-alt` tile, `md` corners, holding an official third-party mark (Gmail, Outlook) or a neutral Lucide icon for generic options ("Otro correo").
- **`bank-icon`**: the bank's or wallet's **official app icon**, 40 px, `md` corners, 1 px `border` ring so white icons don't melt into white cards. Used as the row icon for accounts and movements' source.
- **`bank-icon-small`**: 22 px, `sm` corners, a 2 px Forest ring, overlapping by 6 px, as the stack of connected accounts on the balance card (max 5, then "+N").
- **Never** substitute a letter in a circle, an initial or a recoloured glyph for a real brand. If the official file is missing, use a neutral Lucide icon (`landmark` for banks, `wallet` for wallets, `mail` for mail) until it's added to [`assets/third-party/`](assets/third-party/).

**Tell Luca (voice/text capture)**: flow in [`docs/design/voice-and-ai-setup.md`](docs/design/voice-and-ai-setup.md)
- **`voice-button`**: the coral circle with an Ink microphone. It is the screen's coral point.
- **`voice-capture-surface`** + **`voice-capture-hint`**: full-screen Forest while listening; the live transcript is large white text. **One way to finish:** the coral stop button, labelled "Terminar", ends listening and opens the review (nothing is discarded). "Escribir" switches to the keyboard; X closes.
- **`draft-record`**: one card per understood movement (amount, type, category, account, date), editable before confirming.
- **`draft-record-question`**: one short clarification inside the draft, when something is missing.

**First scan** ([0006](docs/decisions/0006-scan-flow.md))
- **Range options**: radio cards (2 px `primary-strong` border when selected) with the dates and an honest time estimate; *Personalizado* opens a calendar sheet (Monday first, range filled `primary-soft`, ends `primary-strong` circles, future and >12 months disabled).
- **Scan source card**: one `surface` card per source: official mark, name, a status pill (`primary-soft` working, `warning-soft` paused, `surface-sunken` waiting) and its steps (check = done, loader = now in bold, timer in `warning` for a provider's rate-limit pause with a countdown). An overall `progress` bar and a running count sit above; the latest understood movements appear below. Never a bare spinner for minutes.
- **Scan review row**: checkbox (all ticked by default) + bank icon + title, bank · time, tags (`warning-soft` "Por responder", category, note) + amount. Tapping the row (not the box) opens the edit sheet; a left-out row drops to 45 % opacity with a struck title. Header: select-all box (mixed state), "{m} de {n} seleccionados", account chips. The primary button counts what will be saved.

**Settings**
- **Apariencia**: live preview, scheme radio list with 3-stripe swatches and the coral dot, and a separate Modo control. See [`docs/design/color-schemes.md`](docs/design/color-schemes.md).

**AI setup**
- **`ai-option-card`** / **`-selected`**: cards for "Lector de Luca · sin IA" (engine in use, decision 0011), "En tu celular", "Gratis" and "Tu propia clave"; the engine in use or suggested one carries **`badge-recommended`** ("En uso" / "Recomendado"); an option that isn't ready shows a neutral "Todavía no disponible" tag and its reason instead of a radio.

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
- Say plainly what offline mode gives up before the user commits to it, and offer "Respaldar con una cuenta" later.
- Give every list, chart and search an `empty-state` with one useful action.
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
- Draw, retype, trace or recolour **another company's** logo (Google, Apple, Microsoft, Gmail, Outlook, banks, wallets, AI providers). Use only the unmodified official files in [`assets/third-party/`](assets/third-party/), each listed with its source in its README; crop or size them in layout code only. Provider sign-in guidelines override Luca's styling.
- Make "Usar sin cuenta" harder to find than the sign-in buttons, or pre-check any consent box.
- Show a fixed bottom button over content without the bottom inset, or let a screen clip its last action.
