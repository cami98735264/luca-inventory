---
version: alpha
name: Luca
description: Calm, trustworthy and friendly Colombian personal-finance identity. Luca Green carries the brand and every primary action; Luca Coral marks the single point of attention, just like the coral dot in both logos.
colors:
  primary: "#2E8657"
  primary-strong: "#27724A"
  primary-soft: "#DDF3E7"
  on-primary: "#FFFFFF"
  accent: "#F66F5E"
  accent-strong: "#B83A2B"
  accent-soft: "#FEF0EE"
  ink: "#1B2022"
  ink-muted: "#4F5859"
  ink-subtle: "#677071"
  surface: "#FFFFFF"
  surface-alt: "#F6F8F8"
  border: "#DDE2E2"
  income: "#27724A"
  error: "#C8372D"
  error-soft: "#FDECEA"
  warning: "#9A5B00"
  warning-soft: "#FEF3DC"
  info: "#2F6FB0"
  info-soft: "#E8F0FA"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.5rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.125rem
    fontWeight: 700
    lineHeight: 1.3
  body-lg:
    fontFamily: Inter
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.5
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.25
  label-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.01em"
  caption:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.01em"
  amount-display:
    fontFamily: Inter
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontFeature: "\"tnum\" 1"
  amount-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.25
    fontFeature: "\"tnum\" 1"
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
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
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 16px
  button-primary-pressed:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.on-primary}"
  button-primary-disabled:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-subtle}"
  button-secondary:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 16px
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
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.amount-display}"
    rounded: "{rounded.xl}"
    padding: 24px
  screen-background:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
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
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 32px
    padding: 12px
  category-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  insight-banner:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent-strong}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 16px
  badge-new:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    height: 20px
    padding: 6px
  input:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 52px
    padding: 16px
  input-placeholder:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink-subtle}"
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
    height: 64px
  tab-bar-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
  page-title:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-lg}"
  section-title:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  onboarding-hero:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
  sheet-title:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-md}"
  body-copy:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-lg}"
---

# Luca Design System

> Source of truth for Luca's visual identity. The YAML front matter holds the **normative token values**; the prose below explains **when and why** to use them. If prose and tokens ever disagree, the tokens win. Exports in [`tokens/`](tokens/) are generated from this file and must never be edited by hand.

## Overview

Luca is a Colombian mobile app that automatically tracks money moving across banks, neobanks and digital wallets (see [`docs/product/description.md`](docs/product/description.md)). The interface has to feel **calm, trustworthy and friendly**: like a smart friend who's good with money, never like a bank statement and never like a scolding.

The identity comes straight from the two logos (see [`docs/brand/logo.md`](docs/brand/logo.md)): the **"luca." wordmark**, which ends in a **Luca Coral** full stop, and the **icon**, a white **L** on a **Luca Green** squircle holding a coral coin. The coral dot is the shared signature: "every peso, accounted for" and "every peso in its place". Three principles follow from it:

1. **Green leads.** Brand surfaces, primary actions and positive money (income) use Luca Green.
2. **Coral is the dot.** Coral marks the single thing that deserves attention on a screen: an insight, a new transaction or a highlighted data point. Use it sparingly, ideally once per screen.
3. **Numbers first.** Money amounts are the hero content. They get large, tabular, high-contrast type and plenty of space.

Platform: mobile first (Android and iOS), designed at 360–430 pt wide. UI copy is Spanish (es-CO). See [`docs/brand/voice-and-tone.md`](docs/brand/voice-and-tone.md).

## Colors

All text/background pairs defined in `components` meet **WCAG AA (≥ 4.5:1)**; `npm run lint` checks this.

**Brand**
- **Primary / Luca Green (#2E8657):** the brand colour. Use it for primary buttons, the balance card, the app icon and selected states. White text on it is 4.50:1, so keep text on green at ≥ 16 px and semibold.
- **Primary-strong (#27724A):** pressed state of primary, and green *text* on white or tinted backgrounds (5.8:1 on white).
- **Primary-soft (#DDF3E7):** tinted backgrounds such as secondary buttons and success areas.
- **Accent / Luca Coral (#F66F5E):** the logos' dot (the icon's coin and the wordmark's full stop). Use it for fills only (badges, chart highlights, notification dots). Never use it for text on white (2.9:1). Text *on* coral must be Ink.
- **Accent-strong (#B83A2B):** coral-family text, e.g. inside the insight banner.
- **Accent-soft (#FEF0EE):** background of insight banners.

**Neutrals**
- **Ink (#1B2022):** primary text, expense amounts and the "luca" in the wordmark.
- **Ink-muted (#4F5859):** secondary text such as transaction meta, dates and account names.
- **Ink-subtle (#677071):** tertiary text, placeholders and inactive tabs. This is the lightest text colour allowed.
- **Surface (#FFFFFF):** cards, sheets and rows.
- **Surface-alt (#F6F8F8):** screen background, inputs and chips.
- **Border (#DDE2E2):** dividers and hairlines only, never text.

**Money semantics (important)**
- **Income** uses `income` (#27724A) with a leading `+`.
- **Expenses** use **Ink** with a leading `−`. Spending is normal, not an error, so **never** colour expenses red or coral.
- **Transfers between the user's own accounts** use Ink-muted with a ⇄ icon and are excluded from totals.

**Status:** `error` (#C8372D), `warning` (#9A5B00) and `info` (#2F6FB0), each with a `-soft` background. Always pair status colours with an icon and text; never rely on colour alone. `error` is reserved for real failures (sync errors, a disconnected source), never for spending.

Dark theme: **not defined yet** (planned). Don't invent dark values ad hoc. Add them here first.

## Typography

Two families, both free on Google Fonts (SIL OFL):

- **Plus Jakarta Sans** (display, headlines and titles): geometric and friendly. The "luca." wordmark is set in its ExtraBold weight.
- **Inter** (body, labels and **all money amounts**): highly legible at small sizes on Android and iOS.

Rules:
- **Every amount uses `amount-display` or `amount-md`**, which enable tabular figures (`"tnum" 1`) so columns of numbers align.
- Format money as Colombian pesos: `$180.000`, with a dot for thousands and no decimals unless the source has them (`$12.500,50`). Put a non-breaking space before currency codes if shown (`$180.000 COP`).
- Use sentence case everywhere, never ALL CAPS for headings.
- Minimum text size is 12 px (`caption`), and only for meta information.

Scale: `display` 40 · `headline-lg` 32 · `headline-md` 24 · `title` 18 · `body-lg` 17 · `body-md` 16 · `body-sm` 14 · `label-lg` 16 · `label-sm` 14 · `caption` 12 (px at a 16 px root).

## Layout

- **4 px base grid.** Spacing tokens: `xxs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 · `xl` 32 · `xxl` 48.
- **Screen margin:** 20 px left and right (`screen-margin`).
- **Vertical rhythm:** 24 px between sections and 12 px between items inside a section.
- **Touch targets:** at least 44 × 44 pt (iOS) and 48 × 48 dp (Android).
- **Transaction list:** 64 px rows. Left to right: category icon (40 px circle), merchant + meta, then the amount, right-aligned.
- **Home screen order:** balance card → coral insight (optional, max one) → recent transactions → sources/accounts.

## Elevation & Depth

Luca is **mostly flat**. Depth comes from surface contrast (white cards on the `surface-alt` background), not from heavy shadows.

- **Level 0:** screen background (`surface-alt`).
- **Level 1:** cards and rows (`surface`), no shadow, separated by spacing or a `divider`.
- **Level 2:** bottom sheets, menus and the floating action button, with a soft shadow `0 4px 16px rgba(27, 32, 34, 0.08)`.
- **Scrim** behind modals: `rgba(27, 32, 34, 0.40)`.

## Shapes

Shapes are rounded and soft, matching the app icon's superellipse (squircle) container and the rounded caps of its L.

- `full` (pill): buttons, chips and badges.
- `xl` (24 px): balance card and bottom-sheet top corners.
- `lg` (16 px): cards.
- `md` (12 px): inputs, banners and alerts.
- `sm` / `xs`: small elements such as checkboxes and progress bars.
- Category icons sit inside **circles**. Line icons use rounded caps and joins (2 px stroke at 24 px), the same as the L.

## Components

Component tokens live in the front matter; names are stable and should map 1:1 to code components.

- **`button-primary`**: one per screen, for the main action ("Conectar correo", "Guardar"). Pill, green, 52 px tall. States: `-pressed`, `-disabled`.
- **`button-secondary`**: supporting actions on a tinted green background.
- **`button-text`**: low-emphasis actions ("Ahora no", "Ver todo").
- **`card-balance`**: the hero card on the home screen. It shows the total balance across all connected sources in `amount-display`, white on green.
- **`card`**: generic container on `screen-background`.
- **`transaction-row`** with **`transaction-row-meta`**, **`amount-income`** and **`amount-expense`**: the core list item.
- **`category-chip`** / **`category-chip-selected`**: filters and category pickers. Selected chips invert to Ink.
- **`insight-banner`**: the coral "dot" of a screen, one smart observation (_"Esta semana gastaste $180.000 en domicilios"_). Max one per screen.
- **`badge-new`**: marks freshly detected transactions.
- **`input`** / **`input-placeholder`**: filled inputs, no outline until focus. Focus shows a 2 px `primary` ring.
- **`alert-error`**, **`alert-warning`**, **`alert-info`**: system status (sync failed, source disconnected, permission needed).
- **`tab-bar`** / **`tab-bar-active`**: bottom navigation with 4 tabs max (Inicio, Movimientos, Presupuestos, Perfil).
- **`divider`**: 1 px hairline between rows.

A living preview of these components is in [`examples/ui-preview.html`](examples/ui-preview.html).

## Do's and Don'ts

**Do**
- Use Luca Green for the main action and brand moments.
- Reserve Coral for one point of attention per screen.
- Show expenses in Ink and income in green with `+`.
- Use tabular figures for every amount.
- Pair status colours with icons and text.
- Reference tokens (`{colors.primary}`, `var(--color-primary)`) instead of hard-coding hex values.

**Don't**
- Colour expenses red or coral, or use `error` for spending.
- Put coral text on white, or white text on coral.
- Use more than one `button-primary` or one `insight-banner` on a screen.
- Add gradients, heavy drop shadows or new brand colours without updating this file.
- Recreate, recolour or distort the logo. Use the files in [`logos/`](logos/) and follow [`docs/brand/logo.md`](docs/brand/logo.md).
