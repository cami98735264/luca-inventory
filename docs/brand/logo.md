# Logo usage

> Rules for Luca's two logos: the **"luca." wordmark** (main logo) and the **icon** (small squares). Source files are in [`logos/`](../../logos/). Colours come from [`DESIGN.md`](../../DESIGN.md). Never redraw the logos or re-export them from screenshots.

## The system: two logos, never joined

Luca has **two logos with separate jobs**. They are **never placed side by side as one lockup**.

| Logo | File | Use it when… |
| --- | --- | --- |
| **Wordmark "luca."** (main logo) | `logos/luca.svg` | There's room for a word: website, splash screen, presentations, marketing, emails, documents, pitch decks |
| **Wordmark, reversed** | `logos/luca-reversed.svg` | Same uses, on dark or Luca Green backgrounds |
| **Icon** | `logos/luca-icon.svg` | There's only a small square: app icon, favicon, notifications, social avatars |

**Why no combined lockup?**
- The icon is an **L**. Putting it next to "luca" would read as "L luca", repeating the letter.
- App stores, home screens and notifications already show the icon with the name underneath, so a lockup adds nothing.
- The two logos are tied together by the **coral dot**: the coin in the icon and the full stop in "luca." share the same shape and colour (Luca Coral `#F66F5E`). That's the brand signature, so the icon and wordmark don't need to appear together.

If a layout genuinely needs both (e.g. a splash screen or a hero section), show the **icon first** and **"luca." separately** (below it with at least 2× clear space, or elsewhere on the screen). Never align them as a single horizontal unit.

## Files

| File | Size | Background |
| --- | --- | --- |
| `logos/luca.svg` | 438 × 154 (tight crop) | Transparent; Ink text, coral dot |
| `logos/luca-reversed.svg` | 438 × 154 (tight crop) | Transparent; white text, coral dot |
| `logos/luca-icon.svg` | 1024 × 1024 | Green superellipse, transparent corners |
| `logos/archive/*-v1.svg` | — | **Retired v1 logos.** Kept for history only; do not use |

## Anatomy

**Wordmark "luca."**
- "luca" in **Plus Jakarta Sans ExtraBold (800)**, lowercase, tracking −2 %, converted to outlines. It's a shape, not live text. The font matches the design system's heading font (SIL OFL, which allows logo use).
- A **Luca Coral full stop** sits on the baseline after the "a". It means "every peso, accounted for, done" and is the brand's signature.
- Text colour: Ink `#1B2022` (or white on dark backgrounds). The dot is **always** coral.

**Icon**
- **Container:** Luca Green `#2E8657` superellipse (squircle) filling the 1024 canvas.
- **L:** a single white stroke, 160 units thick, with rounded caps and joins.
- **Coin:** a Luca Coral circle, 256 units across, resting in the L's corner with a 44-unit gap. Read it as "every peso in its place" (_cada peso, en su lugar_).

## Clear space

- **Wordmark:** keep empty space of at least **2 × the dot's diameter** on every side.
- **Icon:** in app stores and launchers, the platform handles spacing. Elsewhere, keep at least **¼ of the icon's width** clear on every side.

## Minimum sizes

| Logo | Digital | Print |
| --- | --- | --- |
| Wordmark | 20 px tall | 6 mm tall |
| Icon | 16 px | 5 mm |

Both were tested at 16–64 px and in a blurred "far away" view; the coin and the full stop stay visible.

## Backgrounds

- `luca.svg`: white, `surface-alt` and other light backgrounds.
- `luca-reversed.svg`: Ink, Luca Green or other dark backgrounds, and photos with a dark, calm area.
- Icon: any background (it carries its own green container).

## Don'ts

- Don't place the icon and wordmark side by side as one unit.
- Don't change colours, swap green and coral, or make the dot any colour other than coral.
- Don't remove the full stop from "luca.", or add other punctuation.
- Don't retype "luca" in a font; use the SVG.
- Don't capitalise it ("Luca." or "LUCA.") in the logo. In running text, the name is written **Luca** without the dot.
- Don't stretch, skew, rotate or add effects (shadows, gradients, outlines, glows).
- Don't use the v1 files in `logos/archive/`.

## App icon set (`logos/app/`)

Made from `logos/luca-icon.svg` by moving its exact L and coin (same paths, colours and proportions), never redrawn. SVG is the source; each PNG is rendered from it with `rsvg-convert`. The app (`luca-app/apps/mobile/app.json`) points at these files through the `design/` submodule, so the app never ships Expo's default icons.

| File | Size | Use |
| --- | --- | --- |
| `icon-full-bleed.svg/.png` | 1024, no transparency | `expo.icon`: iOS and legacy Android (the platform applies its own mask) |
| `play-store-512.png` | 512, no transparency | Google Play listing icon (Play rounds the corners) |
| `android-foreground.svg/.png` | 1024 | Adaptive icon foreground: L and coin at 2/3 scale, inside the 66 dp safe zone |
| `android-background.svg/.png` | 1024 | Adaptive icon background: Luca Green `#2E8657` |
| `android-monochrome.svg/.png` | 1024 | Android 13+ themed icon: single colour, the system tints it |
| `notification.svg/.png` | 96 | Status-bar notification icon: white, transparent, tinted Luca Green |
| `splash.svg/.png` | 1024 | Splash screen mark, centred on Luca Green |
| `favicon.png` | 48 | Web favicon (the squircle icon) |

**Splash screen:** the icon mark on Luca Green, in light and dark mode. Android 12+ draws the splash image inside a circle, so a wide wordmark would be clipped there; the wordmark is used where there's room (web, store screenshots, marketing).

## Pending assets (roadmap)

- iOS app-icon dark and tinted variants (iOS 18), when iOS starts
- Monochrome versions for print (stamps and embossing)
