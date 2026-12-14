# Colour schemes

> User-selectable colour schemes (Perfil → Apariencia). They are **not** light/dark modes: each scheme is a different brand mood inspired by Colombia, and each has a light and a dark variant ([`dark-mode.md`](dark-mode.md)). Values live in [`themes.yaml`](../../themes.yaml); generated CSS/JSON in [`tokens/themes.css`](../../tokens/themes.css) and [`tokens/themes.json`](../../tokens/themes.json). Mockups: [`screens/_boards/schemes.png`](../../screens/_boards/schemes.png).

## The schemes

| ID | Name | Inspiration | Hero (`brand-deep`) | Actions (`primary-strong`) |
| --- | --- | --- | --- | --- |
| `bosque` | **Bosque** (default) | Andean cloud forest | #0F3B28 | #27724A |
| `cafe` | **Café** | Eje Cafetero, roasted coffee | #3A2418 | #7E5228 |
| `caribe` | **Caribe** | Caribbean coast, deep sea | #0B3A47 | #0D6A74 |
| `orquidea` | **Orquídea** | _Cattleya trianae_, the national flower | #3A1640 | #7D3480 |
| `paramo` | **Páramo** | High-Andes moorland, frailejones | #26332E | #4B675A |

Each scheme also sets its own `primary`, `primary-soft`, `on-brand-deep-muted`, `accent-soft`, `surface-alt`, `surface-sunken` and `border`, so backgrounds and tints match the mood (warm paper for Café, cool sand for Caribe…).

## What a scheme may change, and what it never changes

A scheme is a **skin over the brand**, not a new brand. Only these 10 tokens can be overridden in light mode (enforced by `scripts/build-tokens.mjs`):

`primary`, `primary-strong`, `primary-soft`, `brand-deep`, `brand-ink` (= `brand-deep` in light mode), `on-brand-deep-muted`, `accent-soft`, `surface-alt`, `surface-sunken`, `border`.

Everything else is **shared by all schemes**, because it carries meaning or identity:

- **Luca Coral** (`accent`): the voice button, the dot, the highlight. It's the brand signature in every scheme.
- **Money semantics**: income is always green (`income`), expenses always Ink. In Orquídea, for example, buttons are plum but `+$3.200.000` is still green.
- **Status colours** (`error`, `warning`, `info`) and **chart colours** (`chart-*`), so a category has the same colour whatever the scheme.
- **Ink, surface (white), typography, spacing, shapes.**
- **Logos.** The app icon and the "luca." wordmark are never recoloured by a scheme. (Alternate app icons per scheme are a possible future addition, see Roadmap.)

## Accessibility

Every scheme is linted exactly like the base design: the build substitutes the scheme's colours into `DESIGN.md` and runs the full `@google/design.md` contrast check on all components (WCAG AA, 4.5:1 for text). It also checks non-text pairs: coral on the hero ≥ 3:1 and `primary` on white ≥ 3:1 (focus ring, progress). **A scheme that fails is not written to `tokens/`, and CI fails.**

## Settings UX (Perfil → Apariencia)

Mockup: [`screens/06-perfil/apariencia/`](../../screens/06-perfil/apariencia/).

1. **Live preview** at the top: a mini balance card, a primary button and the coral mic in the selected scheme.
2. **Esquema de color**: a radio list. Each row shows a 3-stripe swatch (hero, action, background) with the coral dot, the name and a one-line description. Selecting a row applies the scheme **instantly** to the whole app, with no "Save" button; the choice is stored on the device and synced with the account.
3. Helper text explains what doesn't change: _"Tus cifras, categorías y alertas se ven igual en todos."_
4. **Modo** (Claro / Oscuro / Automático) is a separate control. Every scheme has a dark variant; scheme and mode are independent choices. See [`dark-mode.md`](dark-mode.md).

Copy for the scheme rows is in [`docs/brand/voice-and-tone.md`](../brand/voice-and-tone.md).

## Adding or editing a scheme

1. Add a block to `themes.yaml` (id in lowercase ASCII, `label` and `description` in double quotes, only the 10 allowed keys under `colors`, plus a `dark` block with the same keys as the other schemes' `dark` blocks; hex values in double quotes).
2. `npm run build:tokens`: it must report 0 errors and 0 warnings for every scheme.
3. Add the row to the picker in `screens/06-perfil/apariencia/screen.html`, then `npm run render:screens` (re-renders every `@<scheme>` variant and the schemes board).
4. Add the name and description to `voice-and-tone.md`.

Rules for new schemes: a deep, dark `brand-deep` (white text ≥ 7:1 recommended), a mid-tone `primary` that reads as the scheme's colour, near-white tinted surfaces, and no hue that competes with coral (avoid reds, oranges and pinks as `primary`).

## Roadmap

- Optional alternate app icons matching each scheme (Android/iOS support this), keeping the coral coin.
