# Large text (font scaling)

> How Luca behaves when the user sets a bigger text size on their phone. Many people in Luca's audience (parents, older adults, anyone on a small or cheap screen) use it. **Rule zero: text grows, containers grow with it, nothing is cut, and numbers never break.** Mockups: the `texto-grande` state (200 %) of [`02-inicio`](../../screens/02-inicio/) and [`01-bienvenida/elegir-cuenta`](../../screens/01-bienvenida/elegir-cuenta/).

## Support targets

| Platform | Setting | Luca must |
| --- | --- | --- |
| Android | Font size up to the maximum (font scale 2.0 on Android 14+) | Be fully usable: every action reachable, no clipped text |
| iOS | Dynamic Type up to **AX3** | Be fully usable |
| iOS | AX4–AX5 | Stay usable by scrolling; minor layout compromises are allowed |

Every text style scales: no fixed pixel font sizes. Use `sp` on Android, Dynamic Type text styles on iOS, and `rem` in the mockups. The mockup kit multiplies every font size by `--ts` (the phone's font scale): `.ts-130` and `.ts-200` simulate 130 % and 200 %.

## Rules

**Containers**
- **No fixed heights around text.** Rows, buttons, chips, inputs and cards use `min-height` and grow. The 64 px `list-row`, 54 px buttons and 48 px search field are minimums.
- **Buttons wrap to two lines** instead of truncating. Their height grows, but never the width beyond the screen margin.
- **Nothing is truncated with "…" if it carries meaning** (amounts, merchant names on detail screens, error messages). Ellipsis is only allowed for very long merchant names in dense lists, and the full name must be on the detail screen.

**Numbers**
- **Amounts never wrap** and the sign stays attached (`−$1.954.700` on one line). All `amount-*` styles are `nowrap`.
- **`amount-display` (the balance) scales to at most 140 %**, then shrinks to fit (minimum 70 % of its scaled size) instead of wrapping. It's the only style with a cap; body text is never capped.

**Reflow from 130 %**
- Side-by-side blocks stack: the balance card's "Entró / Salió" columns, `stat-tile` pairs, and the two-column fields on movement details.
- Transaction rows put the amount on its own line under the merchant, right-aligned. The category icon stays at the top.

**Reflow from 160 %**
- **Tab bar:** icons only (28 px), labels hidden. The voice button stays. Long-pressing a tab shows its label (iOS Large Content Viewer; a tooltip on Android). Tabs keep their accessible names.
- **Sticky bottom action bar becomes part of the scroll** if it would cover more than a third of the screen. The primary action is then the last thing on the page and is never hidden behind the keyboard.
- **Charts:** axis labels scale up to 150 %, then thin out (every other label). The "Ver como tabla" view is offered as the large-text alternative and scales fully.

**Icons and touch**
- Icons that sit next to text (list rows, alerts, the points on onboarding) scale up to 150 %. Decorative icons don't need to.
- Touch targets stay at least 44 × 44 pt / 48 × 48 dp and grow with their content.

**Not scaled (on purpose)**
- Third-party official buttons that are images (Apple's "Continuar con Apple" mockup asset). In code, use the platform's native Sign in with Apple button, which Apple maintains.
- The status bar, and logos.

## How to check

- **Android:** Settings → Display → Font size at maximum and Display size at largest, then run the main flows: onboarding, Inicio, Cuéntale a Luca (record and review), adding a movement, budgets.
- **iOS:** Settings → Accessibility → Display & Text Size → Larger Text → AX3, then the same flows.
- **Pass:** no clipped or overlapping text, every action reachable, no amount wraps, no horizontal scrolling.
- **Mockups:** add a `texto-grande` state with class `ts-200` (and `data-height` if it needs a taller canvas) to any screen whose layout is at risk.
