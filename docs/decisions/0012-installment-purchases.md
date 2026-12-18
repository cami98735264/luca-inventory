# 0012. Compras a cuotas (installment purchases on credit cards)

- **Status:** Accepted (owner, 2026-12-16). The counting rule was accepted on 2026-12-14 ([0003 §2](0003-credit-cards.md#2-cuotas-installments)); the owner answered the three open questions on 2026-12-16 (end of this file) and added §6 (settling a plan early) from his own RappiCard case.
- **Affects:** `02-inicio/tarjeta` (hero, *Tu próximo pago*, *Compras a cuotas*; state `extracto-cuotas`), `03-movimientos/detalle-movimiento` (+ `editar-movimiento`; states `cuotas-del-extracto`, `confirmar-pagada`, `pagada-antes`), `02-inicio/por-revisar#cuotas-pagadas`, `01-bienvenida/…/saldos#certificado` (statement banner), `03-movimientos/agregar-movimiento`, `04-cuentale/revision`, Estadísticas and budgets (no change in what counts), luca-app `@luca/db` (`installment_plan`), `@luca/app` reader.
- **Principles:** [UX principles](../design/ux-principles.md) P1 (a plan Luca or a statement creates can be changed or removed), P2 (Deshacer), P3 (every figure opens its purchase), P7 (interest unknown: never invented; no cut-off day → no cuota number), P12 (the user's choice wins over a statement).
- **Related:** [0003 credit cards](0003-credit-cards.md), [0005 balances](0005-balances-and-review.md), [0008 statements in the scan](0008-statements-in-the-scan.md), [0011 Luca's reader](0011-luca-reader-without-ai.md).

## Context
Colombian cards ask *¿a cuántas cuotas?* at checkout. The purchase alert shows the full amount; the statement shows the purchase once, then bills one *cuota* per cut-off and lists the *capital pendiente por facturar*. Two numbers matter to the user and are easy to confuse: **what they owe** (the statement's *saldo total*, all purchases included) and **what this month's payment will be** (the cuotas billed now plus one-cuota purchases). Luca has the card screen (0003) but no way to say a purchase was in cuotas.

## Decision

### 1. Counting rule (spending)
- A purchase *a N cuotas* counts **in full as spending on the purchase date**: Inicio's month, Estadísticas, categories and budgets see the whole amount once, exactly like a one-cuota purchase. Cuotas never create movements and never count again.
- Why: it matches the alert and the statement's *saldo total*, and the decision to spend was made that day (0003 §2 default).
- **One rule, no option** (owner, 2026-12-16): the 0003 option *"Contar compras a cuotas mes a mes"* was dropped; Preferencias has no such switch.
- **Interest:** Luca doesn't calculate it. A plan the user set shows its cuota as *amount ÷ N* labelled **"sin intereses"**. A plan read from a statement shows the statement's *capital facturado* per cuota and its rate (**"Tasa 2,10 % mensual (28,32 % E.A.)"**; 0 % = sin intereses); the cuota is capital only, interest is billed apart. When a statement states interest (*+ Intereses corrientes*), it is its own *Gasto · Bancos y créditos* titled "Intereses corrientes" at noon of the statement's last day (inside the anchor, so the debt doesn't count it twice), recorded once per card and statement, and not recreated if the user deleted it (P1). Never folded into the purchase.

### 2. Debt vs. this month's payment (card screen)
- **Debes hoy follows the bank app** (owner, 2026-12-16): anchor + confirmed movements after it (0005), where a statement anchor is the statement's *Pago total*. Cuotas por facturar are **never added** to it.
- Under it, for open plans only (settled or fully billed plans don't count): purchases a cuotas confirmed **after** the anchor are inside Debes hoy → **"Incluye {monto} de compras a cuotas que tu banco aún no te ha cobrado."**; purchases the anchor's statement already listed are shown **apart** → **"Además, {monto} en cuotas que tu banco aún no te cobra."** (tarjeta#extracto-cuotas). Both tap → *Compras a cuotas*.
- **Tu próximo pago** (only when the cut-off day is known): *Compras de una cuota* (purchases since the last cut-off without a plan) + *Cuotas de este corte* (one cuota of every plan with cuotas left) = **"Suma sin intereses"**, with the note **"Es lo que Luca ve desde el último corte, sin intereses ni lo que haya quedado sin pagar antes. El valor exacto llega en tu extracto."** It is never called *Pago total* or *Pago mínimo*: those come only from the bank (0003 §4, statement figures).
- Without a cut-off day: no *Tu próximo pago* and no cuota numbers; the plans show "{N} cuotas de {cuota}" and the line "Agrega tu fecha de corte para ver cuántas cuotas te faltan." (P7).

### 3. Which cuota is it
- Cuota *i* is billed at the *i*-th cut-off on or after the purchase day (a purchase on the cut-off day falls in that day's cut; `lastCutoff`, 0003). *Cuotas cobradas* = cut-offs from the purchase day through the last cut-off, capped at N. Some banks bill the first cuota a cut later; the statement wins: with a statement plan, *cuotas cobradas* = the statement's "i" + cut-offs after that statement (just "i" without a cut-off day, so a statement plan shows its cuota and *Te falta* even then).
- **Te falta** (per plan) = amount − cuotas cobradas × cuota (the last cuota absorbs the rounding). A plan with every cuota billed leaves the *Compras a cuotas* list (the purchase itself stays in Movimientos).

### 4. Marking a purchase *a N cuotas*
- Only an **expense whose account is a credit card** can have cuotas. Choices: **Una sola** (1 = no plan), 2, 3, 6, 12, 24, 36, **Otra** (a number from 2 to 48; error "Escribe un número entre 2 y 48").
- **Detalle de movimiento** (card purchase): row **Cuotas · "Una sola"** / **"3 cuotas de $150.000"** → sheet **"¿A cuántas cuotas?"** (helper: "Tu compra cuenta completa como gasto el {fecha}. Las cuotas solo cambian cómo te la cobra el banco."). Picking applies at once, closes the sheet and shows the toast **"Compra a 3 cuotas · Deshacer"** / **"Compra de una sola cuota · Deshacer"** (8 s, P2). In the app the same row lives in *Editar movimiento* (it is the movement screen there).
- **Editar movimiento:** moving a purchase with a plan to an account that isn't a card removes the plan, with the helper "Al guardar en {cuenta} se quitan las cuotas." Changing the amount re-computes the cuota. Deleting the movement deletes its plan; Deshacer restores both.
- **Agregar movimiento:** with type *Gasto* and a card as *Cuenta*, a **Cuotas** field (same chips, *Una sola* preselected) appears under it.
- **Cuéntale a Luca:** the reader understands "a 3 cuotas", "en 6 cuotas", "a 12 meses", "a una cuota", "de contado". The draft shows **"Gasto · Compras · 3 cuotas"** and a *Cuotas* field. If the account isn't a card, the draft asks **"¿Con qué tarjeta?"** (chips of the user's cards) instead of dropping the cuotas.
- **Statements (0008, 0005):** the RappiCard reader (from the owner's November 2026 statement) reads every transaction row with *Cuotas* "i de N" (N ≥ 2): date, merchant, *Valor transacción*, *Capital facturado del periodo*, *Capital pendiente por facturar*, *Tasa M.V* / *E.A*. Reading a statement (scan or Importar extracto) prefills the plan of the matching purchase: same card, same amount, same Bogotá day ±1 (the closest wins), including purchases still waiting in the scan review; `source = statement`, cuota = capital facturado, rate, and which cuota that statement billed. A plan the user chose is never overwritten (P12); a newer statement updates an older statement's plan. Rows without a matching purchase create nothing (the purchase must come from an alert or the user). The statement banner says what was found: "Deuda de RappiCard al 30 nov: $532.056. Además, $305.672 en cuotas que tu banco aún no te cobra (Xtrade Brokers, 36 cuotas). Anotamos los intereses del extracto, $9.924, como gasto." Other readers (AV Villas, Davivienda, Nu) have no cuota columns in their real samples, so they prefill nothing.

### 5. Where it shows
- **Tarjeta:** hero line (§2), *Tu próximo pago*, *Compras a cuotas* (each row: merchant, "Cuota 2 de 3 · $150.000 por cuota", "Te falta $300.000"; opens the purchase), and the purchase row "· 3 cuotas" in *Compras desde el último corte*. With no plans: "¿Compraste algo a cuotas? Ábrelo y elige a cuántas."
- **Movimientos:** a card purchase with a plan keeps the full amount and adds "· 3 cuotas" to its secondary line.
- **Inicio, Estadísticas, budgets:** unchanged numbers (§1). Estadísticas adds nothing; the card screen's footnote says "Tus compras cuentan como gasto el día que las haces, también las de cuotas. El pago de la tarjeta no cuenta otra vez."

### 6. Settling a plan early (owner, 2026-12-16)
The owner paid off his 36-cuota Xtrade Brokers purchase with the 8 dic payment; the RappiCard app showed $78.019 owed. Luca must let a plan end before its last cuota:
- **Ya la pagué completa** on the purchase (Detalle de movimiento / Editar movimiento, only with an open plan) → sheet **"¿Ya pagaste completa esta compra?"** ("Luca deja de mostrar los {te falta} en cuotas que te faltaban. Tu deuda no cambia: el pago que hiciste ya la bajó.") → *Sí, ya la pagué* closes the plan, toast **"Compra pagada completa · Deshacer"** (8 s). The Cuotas row then reads "{N} cuotas · pagada" and the caption "Pagada antes de tiempo el {fecha}".
- **Por revisar asks** (`por-revisar#cuotas-pagadas`) when a confirmed payment to the card, after the statement that listed a plan, covers everything Luca knew the card owed at that moment (statement Pago total + purchases − payments since, $100 tolerance) and the plan still has cuotas por facturar: **"¿Este pago incluyó cuotas por facturar de {compra}?"** with "Te faltaban {te falta} en cuotas. Si las pagaste, Luca deja de mostrarlas; tu deuda no cambia." → *Sí, la pagué completa* (closed on the payment's date, Deshacer) / *No* (never asked again for that payment). The owner's case (statement 30 nov + December purchases + the $1.006.371,75 payment) asks exactly this; answering Sí leaves no pending line.
- **A newer statement that no longer lists** a statement plan whose last cuota wasn't billed yet closes it (paid off). Statement excerpts without transaction rows close nothing. A plan the user closed stays closed when an older statement is read again.
- Closing a plan never changes the debt or spending; it only removes the plan from *Compras a cuotas*, *Tu próximo pago* and the "Además…/Incluye…" lines.

## Data model
```
installment_plan(movement_id PK → movement ON DELETE CASCADE, count 2..48, cuota_cents? (from a statement; null = amount ÷ count),
                 source: user|statement, rate_monthly_pct?, rate_annual_pct?   -- as the statement prints them; null = unknown
                 statement_as_of?, statement_index?                          -- the statement that last listed it and its "i de N"
                 settled_at?, settled_by?: user|payment|statement, settled_payment_id?   -- §6, closed early
                 created_at, updated_at)       -- synced (backup), one plan per purchase
movement 'stmt-interest:<card>:<asOf>'  -- the statement's Intereses corrientes (Gasto · Bancos y créditos, source statement)
cuotas_cobradas(plan, today) = statement_index + #{cut-offs after statement_as_of ≤ lastCutoff(today)}  (statement plan)
                             | #{cut-offs c : purchase_day ≤ c ≤ lastCutoff(today)}  (user plan, needs cutoff_day); capped at count; = count when settled
te_falta = amount − cobradas × cuota                                                                     -- derived
```

## Known limits
- Interest, *cuota de manejo* and the bank's exact cuota are unknown unless an alert or statement says them.
- Only RappiCard statements expose installment rows so far; AV Villas, Davivienda and Nu samples have no cuota columns.
- Observation for later (not a rule): in the November statement, *Detalle pago total* counts the whole Xtrade purchase in *Consumos del mes* ($2.358.216,06 = all purchases at full value) and *Cupo utilizado* equals *Pago total*; together with the owner's 8 dic payment clearing the card in the RappiCard app, this is why a payment equal to everything Luca knew is when Por revisar asks about the cuotas.

## Owner answers (2026-12-16)
1. *Contar compras a cuotas mes a mes*: **dropped** (one rule, §1; removed from 0003).
2. Statement anchor and cuotas por facturar: **Debes hoy follows the bank app (statement Pago total + new purchases − payments); cuotas por facturar are shown apart and can be settled early** (§2, §6).
3. A real statement with installment rows: **sent** (RappiCard, November 2026, anonymized; luca-app `packages/parsers/statement-fixtures/rappicard-2026-11*.json`); the reader and prefill are built (§4). Audit CU-7 resolved.

## Implementation status (luca-app, 2026-12-16)
- **Built:** `installment_plan` (luca-app migrations 0012 + its sync capture 0013; statement and settle columns in 0014), `@luca/db` installments.ts (set/clear/restore with Deshacer, cuota progress, `cardInstallments` for the card screen with `pendingIncludedCents`/`pendingApartCents`, `applyStatementInstallments`, `recordStatementInterest`, `settleInstallments`, `planSettleQuestions`/`answerPlanSettle`), RappiCard statement reader v2 (`@luca/parsers`: installment rows, Intereses corrientes; tested on the pdftotext and pdf.js layouts of the real statement), the scan and Importar extracto apply plans and interest (`@luca/app` `applyStatementExtras`), Tarjeta (hero lines, Tu próximo pago, Compras a cuotas with tasa), Editar movimiento *Cuotas* row + sheet with Deshacer, rate and *Ya la pagué completa*, Por revisar *¿Este pago incluyó cuotas por facturar…?*, Agregar movimiento *Cuotas* field for cards, Cuéntale reader ("a 3 cuotas" → draft field, "¿Con qué tarjeta?").
- **Not built:** the separate Detalle de movimiento screen (the app opens Editar movimiento, which carries the Cuotas row and *Ya la pagué completa*), "· N cuotas" in the Movimientos list (only on the card screen), the question on the payment's own toast (Por revisar only). Filling the card's cut-off/due day from the statement was built later on 2026-12-16 (audit PH-4, [0003](0003-credit-cards.md) implementation status).
