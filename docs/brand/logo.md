# Logo usage

> Rules for using Luca's logo. The source files live in [`logos/`](../../logos/). Colour values come from [`DESIGN.md`](../../DESIGN.md). Never redraw or re-export the logo from screenshots.

## Files

| File | Canvas | Background | Use it for |
| --- | --- | --- | --- |
| `logos/luca-icon.svg` | 1024 × 1024 | White | App-store icon masters and social avatars, wherever a square with padding is needed |
| `logos/luca-icon-transparent.svg` | 408 × 408 (tight) | Transparent | In-app and web use, favicons, launcher icon foreground |
| `logos/luca-wordmark.svg` | 1344 × 756 | White | Presentations and documents where the original canvas is expected |
| `logos/luca-wordmark-transparent.svg` | 405 × 135 (tight) | Transparent | Headers, app screens and the website. **This is the default wordmark.** |

The transparent files are the same artwork as the white-canvas originals, only cropped to their visible bounds.

## Anatomy

The mark has three parts, and they are **identical in the icon and the wordmark** (the wordmark uses the same mark at 0.52 scale):

1. **The L:** a single stroke with rounded caps and joins (stroke 43 units on the 1024 grid).
2. **The coral dot:** a Luca Coral (`#F66F5E`) circle, r = 29, nestled into the L's corner.
3. **The ring:** a 13-unit gap cut out of the L around the dot. It keeps the dot from touching the L and must always be preserved.

Icon container: Luca Green (`#2E8657`) square, 408 units, corner radius 88 units (≈ 21.6 %).
Wordmark: the mark (green L + coral dot) followed by "uca" in Ink (`#1B2022`).

## Clear space

Let **x** = the diameter of the coral dot *including its ring* (84 units in the icon, ≈ 44 px in the wordmark file).

- Keep at least **1x** of empty space on every side of the icon or wordmark.
- Nothing (text, edges, other logos) may enter that zone.

## Minimum sizes

| Asset | Digital | Print |
| --- | --- | --- |
| Icon | 24 px | 8 mm |
| Wordmark | 24 px tall | 8 mm tall |

Below these sizes the ring around the dot closes up. Use the icon alone instead of the wordmark when space is tight.

## Backgrounds

- **Wordmark:** only on white, `surface-alt` or very light, low-texture backgrounds. The Ink "uca" disappears on dark or green backgrounds.
- **Icon:** works on any background, since it carries its own green container.
- **Dark / green backgrounds:** use the icon. A reversed (white) wordmark is **not defined yet**. Don't improvise one; add it to `logos/` first and document it here.

## Don'ts

- Don't change the colours, swap green and coral, or make the dot another colour.
- Don't remove or fill in the ring around the dot.
- Don't stretch, skew, rotate or add effects (shadows, gradients, outlines, glows).
- Don't retype "uca" in a font; it's a traced shape, not live text.
- Don't rearrange the mark and "uca", or stack them vertically (no stacked lockup exists yet).
- Don't put the wordmark on photos, busy patterns or dark backgrounds.
- Don't use the coral dot by itself as a logo.

## Pending assets (roadmap)

- Reversed wordmark (white L + white "uca" + coral dot) for dark backgrounds
- Monochrome versions (single colour, for stamps and embossing)
- Android adaptive-icon layers and iOS app-icon set
- Stacked lockup
