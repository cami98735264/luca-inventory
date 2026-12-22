# Large text (font scaling)

> How Luca behaves when the user sets a bigger text size on their phone. Many people in Luca's audience (parents, older adults, anyone on a small or cheap screen) use it. **Rule zero: text grows, containers grow with it, nothing is cut, and numbers never break.** Mockups: the `texto-grande` state (200 %) of [`02-inicio`](../../screens/02-inicio/), [`01-bienvenida/elegir-cuenta`](../../screens/01-bienvenida/elegir-cuenta/) and [`saldos`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/saldos/).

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
- **Words are never split**: two or three segments of a control take the width their word needs and go to a second line together when they don't fit (*Presupuestos* / *Metas*); a label and its value stack; a round button's caption is as wide as its word.
- **Lines leave room for the letters.** Android 14+ enlarges small text more than big text, line height included, so a fixed line height ends up smaller than its letters and cuts *g*, *j* and *p*. From 130 % the font's own line height is used.
- **Nothing is truncated with "…" if it carries meaning** (amounts, merchant names on detail screens, error messages). Ellipsis is only allowed for very long merchant names in dense lists, and the full name must be on the detail screen.

**Numbers**
- **Amounts never wrap** and the sign stays attached (`−$1.954.700` on one line), also inside a sentence. All `amount-*` styles are `nowrap`.
- **`amount-display` (the balance) scales to at most 140 %**, then shrinks to fit (minimum 70 % of its scaled size) instead of wrapping. It's the only style with a cap; body text is never capped.

**Reflow from 130 %**
- **A row with an amount field** (Tus saldos): the field goes on its own full-width line under the name, so the figure is never cut (mockup: saldos `texto-grande`).
- **A row with a status badge** (Cuentas y fuentes): the badge goes under the text instead of squeezing it.
- **More than three segments** (Agregar's Gasto, Ingreso, Transferencia, Préstamo) wrap two by two.
- **A budget card** puts "$25.000 de $28.000" under the category's name.
- **A section title with a link** (*Movimientos recientes · Ver todo*): the link goes under the title when both don't fit.
- Side-by-side blocks stack: the balance card's "Entró / Salió" columns, `stat-tile` pairs, and the two-column fields on movement details.
- Transaction rows put the amount on its own line under the merchant, right-aligned. The category icon stays at the top.

**Reflow from 160 %**
- **Tab bar:** labels stay, in every size, never icon-only (audit D-A-08): they grow up to **125 %** and wrap to two lines with soft hyphens (*Movi-mientos*, *Estadís-ticas*). The voice button stays.
- **Sticky bottom action bar becomes part of the scroll** if it would cover more than a third of the screen. The primary action is then the last thing on the page and is never hidden behind the keyboard.
- **Charts:** axis labels scale up to 150 %, then thin out (every other label). The "Ver como tabla" view is offered as the large-text alternative and scales fully.

**Icons and touch**
- Icons that sit next to text (list rows, alerts, the points on onboarding) scale up to 150 %. Decorative icons don't need to.
- Touch targets stay at least 44 × 44 pt / 48 × 48 dp and grow with their content.

**Not scaled (on purpose)**
- The status bar, and logos.

## How to check

- **Android:** Settings → Display → Font size at maximum and Display size at largest, then run the main flows: onboarding, Inicio, Cuéntale a Luca (record and review), adding a movement, budgets.
- **iOS:** Settings → Accessibility → Display & Text Size → Larger Text → AX3, then the same flows.
- **Pass:** no clipped or overlapping text, every action reachable, no amount wraps, no horizontal scrolling.
- **Mockups:** add a `texto-grande` state with class `ts-200` (and `data-height` if it needs a taller canvas) to any screen whose layout is at risk.
