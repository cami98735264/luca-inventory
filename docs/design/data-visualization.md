# Data visualization

> How Luca draws charts and statistics. Colour values are tokens in [`DESIGN.md`](../../DESIGN.md); this file explains which chart to use, how to colour it and how to keep it readable and accessible. Mockup: [`screens/05-estadisticas/`](../../screens/05-estadisticas/).

## Principles

1. **Answer one question per chart.** Every chart has a plain-language title that is the question it answers ("¿En qué se me fue la plata este mes?"), not a technical label ("Distribución por categoría").
2. **The number comes first.** Show the headline figure in `amount-lg` above the chart; the chart explains the number, not the other way round.
3. **One coral point.** Coral (`chart-highlight`) marks the one bar, point or slice that matters (the selected period, the biggest category, the current day). Everything else stays calm.
4. **Never colour alone.** Every series has a direct label or legend with its value; changes use an arrow icon plus text ("↑ 12 % vs. noviembre").
5. **Tap to drill down.** Every bar, point and slice opens the movements behind it.

## Chart types

| Question | Chart | Notes |
| --- | --- | --- |
| ¿Cuánto entró y cuánto salió? (cash flow) | Grouped columns per week/month: income `chart-income`, expenses `chart-expense` | Net result as a number above; selected period in coral outline + tooltip |
| ¿En qué se me fue la plata? | **Horizontal bars**, sorted descending, max 5 + "Otros" | Preferred over donuts on mobile: labels fit and lengths compare better. A donut is allowed only as a summary ring with ≤ 5 slices and labels outside |
| ¿Cómo va mi saldo? | Line (area fill at 12 % opacity) | One line per account max 3; otherwise total only. Dashed line for projections |
| ¿Voy bien con mi presupuesto? | Progress bars (`progress-track` / `progress-fill`) with a pace marker | Over budget: fill turns `warning`, plus text. Never `error` |
| ¿Cuánto pago en suscripciones? | List with amount per month and per year | A chart adds nothing here |
| Este mes vs. el anterior | Paired bars or a stat tile with change arrow | Same category order in both periods |
| ¿Qué días gasto más? | Calendar heatmap using Luca Green tints, 5 steps | Legend with ranges; tap a day for its movements |

### ¿Cómo va mi saldo? — one account (Detalle de cuenta)

Design: [`detalle-cuenta`](../../screens/06-perfil/cuentas-y-fuentes/detalle-cuenta/) states `default`, `grafica-dia`, `grafica-tabla`, `grafica-apertura`, `grafica-sin-movimientos`, `grafica-sin-saldo`, `cargando` ([decision 0015](../decisions/0015-balance-checkpoints.md) addendum *balance over time*).

- **Only exact figures.** Each point is the balance at the end of that Bogotá day = the checkpoint in force + the account's confirmed movements up to the end of the day; the last point is today's balance (the same number as Saldo hoy and Tus saldos). The line starts on the first day Luca knows a figure (the opening balance on the first day read, else the first confirmed balance) and is never counted backwards before it; at most the last 90 days.
- **Steps, not slopes.** A balance changes when a movement happens: draw a step line (horizontal for the day, vertical at the change), never a smoothed curve that invents in-between values.
- **Checkpoints are visible.** A balance the user confirmed (typed, statement, certificate, *Saldo inicial*) or the opening Luca worked out is a hollow dot. On a checkpoint day the part of the jump that is *Lo que Luca no vio* is dashed (`ink-subtle`): it is not a movement and never spending.
- **Colour:** line `brand-ink` (readable in light and dark), area under it at 12 % of the same colour down to $0, gridlines `chart-grid`, $0 drawn a little stronger when the line goes below it (an overdraft). Coral (`chart-highlight`) is today's point, or the tapped day instead.
- **Headline in words with an arrow**, never colour alone: *Subió $200.500 desde el 15 nov* / *Bajó $35.000 desde el 10 dic* / *Sin cambios desde el 2 dic* (trending-up / trending-down / minus icon).
- **Drill-down:** one touch area over the whole chart selects the nearest day (tooltip: date · balance, then *Entró / Salió · n movimientos*, *Confirmaste* and *Luca no vio* on checkpoint days); the tooltip opens Movimientos for that day. *Ver como tabla* lists only the days where something changed, newest first, each opening its movements.
- **Empty and unknown:** no movements in the period → a flat line and *No hubo movimientos: tu saldo no cambió.*; a balance known only since today → no chart, *Luca sabe tu saldo desde hoy. Desde mañana verás aquí cómo cambia cada día.*; unknown or stale balance → no chart, *Cuando nos digas cuánto tienes en {cuenta}, aquí verás cómo cambia tu saldo cada día.* Credit cards: no chart (0015 §9).
- **Text summary for screen readers:** *Tu saldo en {cuenta} pasó de {primero} el {fecha} a {hoy} hoy. El más bajo fue {mínimo} el {fecha}.* (+ *Luca no vio {x}* when the period has a gap). *Ocultar montos* hides the axis amounts and the tooltip figures, not the line.
- **Motion:** the line appears with the data (no counting up, no drawing animation on the screen's first paint, [motion.md](motion.md)); selecting a day moves the coral dot instantly.

Avoid: 3D charts, pie charts with more than 5 slices, dual axes, stacked areas with more than 3 series, and candlestick/trading charts.

## Colour

| Role | Token | Value |
| --- | --- | --- |
| Categories 1–5 (in order) | `chart-1` … `chart-5` | #3D6FE0 blue · #B7801A amber · #A3338F plum · #1F7A4D green · #1B2A5C navy |
| Everything else | `chart-other` | #5C6566 |
| Income | `chart-income` | #2E8657 |
| Expenses | `chart-expense` | #363E3F |
| Highlight / selection | `chart-highlight` | #F66F5E (coral) |
| Gridlines | `chart-grid` | #E3E8E6, 1 px, horizontal only |
| Axis labels | `ink-subtle` | #677071, `caption` |
| Tooltip | `chart-tooltip` | Ink background, white text |

- Spending charts **exclude** transfers between own accounts, loans between people and credit-card payments, with a one-line footnote saying so ([decisions 0001](../decisions/0001-loans-between-people.md), [0003](../decisions/0003-credit-cards.md)). Card purchases count on the purchase date.
- Categories keep **the same colour everywhere** in the app (a category's colour is assigned once, by rank in the user's all-time spending, and stored).
- All series colours are ≥ 3:1 on white. Under simulated deuteranopia, protanopia and tritanopia the closest pair still differs by ΔE ≈ 17, so they stay distinguishable; labels are still mandatory.
- No gradients. Area fills use the series colour at 12 % opacity.

## Typography and layout

- Headline number: `amount-lg`; chart title: `title`; axis and legend: `caption`.
- Amounts on axes are abbreviated in es-CO style: `$1,2 M`, `$850 mil`. Tooltips show the full value: `$1.245.300`.
- Charts sit inside a `card` (20 px radius, 16 px padding), full width, 180–220 px tall on phones.
- Period switch: `segmented-control` (Semana · Mes · Año) above the charts; filters (cuenta, categoría, tipo) in a bottom sheet.

## Accessibility

- Every chart has a text summary for screen readers ("Gastaste $1.954.700 en diciembre, 8 % menos que en noviembre. La categoría más alta fue Vivienda, con $480.000").
- A "Ver como tabla" action shows the same data as a list: every category on its own row (nothing folded into *Otros*), then *Devoluciones* (refunds have no category and are subtracted) and *Total*; each row opens what explains it.
- Honest data (P7): a period with no spending says so ("No hay gastos en junio.") and spending without a category stays *Sin categoría*, even when it is most of the total.
- Focus/tap reveals the value of each bar or point; touch targets ≥ 44 pt even for thin bars.
- Respect reduced motion: no animated chart entrances when it's on.
