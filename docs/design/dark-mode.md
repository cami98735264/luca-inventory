# Dark mode

> How Luca looks with the lights off. Dark mode is a **mode**, independent of the colour **scheme**: each of the five schemes (Bosque, Café, Caribe, Orquídea, Páramo) has a light and a dark variant, so there are 10 combinations. Values: [`themes.yaml`](../../themes.yaml) (`dark.colors` holds the values every scheme shares, `schemes.<id>.dark` holds each scheme's own). Generated CSS: [`tokens/themes.css`](../../tokens/themes.css). Overview of every screen in dark: [`screens/_boards/dark.png`](../../screens/_boards/dark.png).

## Settings

Perfil → Apariencia → **Modo**:
- **Claro**
- **Oscuro**
- **Automático**: follows the phone's setting.

The default is **Automático**. The choice applies instantly and is saved on the phone. The scheme picker above it previews every scheme in the current mode. Mockup: [`screens/06-perfil/apariencia/`](../../screens/06-perfil/apariencia/), state `oscuro`.

## Principles

1. **Elevation = lighter, not shadows.** Screen background `surface-alt` (#0B100D in Bosque) < cards `surface` (#141A16) < tracks `surface-sunken` (#1E2520). Level-2 shadows are dropped in dark mode; sheets sit on a 60 % black scrim instead.
2. **Not pure black.** Backgrounds are near-black, tinted very slightly with the scheme's hue, so each scheme keeps its character and OLED smearing is reduced.
3. **The Forest hero stays a brand surface.** The balance card, voice capture and onboarding keep a deep brand colour (#0A3D23 in Bosque) with white text, so the app still feels like Luca.
4. **Brand text turns light.** Text and icons that are Forest in light mode use the `brand-ink` token: Forest in light mode, a light tint in dark (#ACDFBE in Bosque). That is why `brand-ink` exists separately from `brand-deep`.
5. **Primary buttons are light with dark labels.** `primary-strong` becomes a light green (#71CE97) and `on-primary` becomes the screen background colour. White on a mid green fails AA on dark, and a light button is easier to spot.
6. **Same meanings, lighter colours.** Income stays green with `+`, expenses are Ink (now light) with `−`, and `error`, `warning` and `info` keep their hues, lightened, on darker `-soft` backgrounds. Over-budget is still `warning`, never `error`.
7. **Coral never changes.** `accent`, `on-accent` and `on-brand-deep` are forbidden in dark overrides; the build rejects them. Only `accent-strong` (insight link text) and `accent-soft` (insight background) get dark values.
8. **Charts get their own dark palette** with the same hues and order. Every series reaches ≥ 3:1 on the card. Under a simulated protan/deutan/tritan check (OKLab distance), the dark palette's worst pair is about twice as far apart as the light palette's. Category tints behind icons are 20 % of the category colour mixed into `surface`.
9. **Logos are swapped, never recoloured.** "luca." uses `logos/luca-reversed.svg`. Sign-in buttons (Google, Apple, Microsoft) stay **white with an outline** in dark mode, which all three providers allow on dark backgrounds. Third-party marks (Gmail, Outlook, banks) keep the light tile they were designed for. Google's mark is its standard transparent G (`assets/third-party/sign-in/google-g-standard-color-128dp.png`) everywhere, including the account card on Perfil and Tu cuenta; the icon-button file has a white square that showed as a white box on dark surfaces (owner's phone, 2026-12-17).

## What the build checks

`npm run build:tokens` lints **all 10 variants** (5 schemes × light/dark) with the DESIGN.md contrast checker, which covers every component's text/background pair at WCAG AA. It also checks these non-text pairs at 3:1 in dark:
- coral on the hero
- `primary` on the card (focus ring, progress)
- each chart series on the card
- coral on the card

Each dark variant must define the same set of keys. Anything failing stops the build and CI.

## Bosque dark values

| Token | Light | Dark |
| --- | --- | --- |
| `surface-alt` (screen) | #F3F6F4 | #0B100D |
| `surface` (cards) | #FFFFFF | #141A16 |
| `surface-sunken` | #E9EEEB | #1E2520 |
| `border` | #DDE4E0 | #2C352F |
| `ink` / `-muted` / `-subtle` | #1B2022 / #4F5859 / #677071 | #EBF0ED / #BABFBB / #A1A6A2 |
| `primary` / `primary-strong` | #2E8657 / #27724A | #5BC388 / #71CE97 |
| `on-primary` | #FFFFFF | #0B100D |
| `primary-soft` | #E3F1E9 | #123622 |
| `brand-deep` (hero) | #0F3B28 | #0A3D23 |
| `brand-ink` (brand text) | #0F3B28 | #ACDFBE |
| `income` | #27724A | #6ED889 |
| `error` / `warning` / `info` | #C8372D / #8A5200 / #2F6FB0 | #F97770 / #F5B75B / #85BCF5 |
| `chart-1…5`, `chart-other` | #3D6FE0, #B7801A, #A3338F, #1F7A4D, #1B2A5C, #5C6566 | #4A78DB, #9C7434, #F19ADD, #78E1A4, #CEDCFF, #8F9696 |

The other schemes' dark values are in `themes.yaml`. They were derived in OKLCH from each scheme's hue, using the same lightness targets as Bosque, then fixed as hex.

## How to apply (future code)

- Web: `data-mode="dark"` on `<html>` (plus `data-theme="<scheme>"`). `tokens/themes.css` already contains every combination and sets `color-scheme: dark`.
- Native: generate two theme objects per scheme from `tokens/themes.json` (`dark.colors` merged with `schemes.<id>.dark`) and pick one with `useColorScheme()` when the mode is Automático.
- Never hard-code a colour in a component. Literal colours in mockups (category tints, the keyboard) carry dark fixes in `screens/_kit/kit.css`; real code must use tokens instead.
