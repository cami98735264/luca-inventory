# 0012. Compras a cuotas (installment purchases on credit cards)

- **Status:** Accepted in substance: the counting rule is [0003 §2](0003-credit-cards.md#2-cuotas-installments) (owner, 2026-12-14). The details below were settled while designing on 2026-12-16; the points the owner still has to confirm are listed at the end and in luca-app `docs/OWNER-TODO.md`.
- **Affects:** `02-inicio/tarjeta` (hero, *Tu próximo pago*, *Compras a cuotas*), `03-movimientos/detalle-movimiento` (+ `editar-movimiento`), `03-movimientos/agregar-movimiento`, `04-cuentale/revision`, Estadísticas and budgets (no change in what counts), luca-app `@luca/db` (`installment_plan`), `@luca/app` reader.
- **Principles:** [UX principles](../design/ux-principles.md) P1 (a plan Luca or a statement creates can be changed or removed), P2 (Deshacer), P3 (every figure opens its purchase), P7 (interest unknown: never invented; no cut-off day → no cuota number), P12 (the user's choice wins over a statement).
- **Related:** [0003 credit cards](0003-credit-cards.md), [0005 balances](0005-balances-and-review.md), [0008 statements in the scan](0008-statements-in-the-scan.md), [0011 Luca's reader](0011-luca-reader-without-ai.md).

## Context
Colombian cards ask *¿a cuántas cuotas?* at checkout. The purchase alert shows the full amount; the statement shows the purchase once, then bills one *cuota* per cut-off and lists the *capital pendiente por facturar*. Two numbers matter to the user and are easy to confuse: **what they owe** (the statement's *saldo total*, all purchases included) and **what this month's payment will be** (the cuotas billed now plus one-cuota purchases). Luca has the card screen (0003) but no way to say a purchase was in cuotas.

## Decision

### 1. Counting rule (spending)
- A purchase *a N cuotas* counts **in full as spending on the purchase date**: Inicio's month, Estadísticas, categories and budgets see the whole amount once, exactly like a one-cuota purchase. Cuotas never create movements and never count again.
- Why: it matches the alert and the statement's *saldo total*, and the decision to spend was made that day (0003 §2 default).
- The 0003 option *"Contar compras a cuotas mes a mes"* (Preferencias) is **not designed or built**; it stays an owner question (see the end).
- **Interest:** Luca doesn't calculate it. A cuota is shown as *amount ÷ N* labelled **"sin intereses"**. When a statement or alert states interest, it is its own *Gasto · Bancos y créditos* on that date (0003 §1), never folded into the purchase.

### 2. Debt vs. this month's payment (card screen)
- **Debes hoy** stays the whole debt (0005: anchor + confirmed movements after it), purchases a cuotas included: the statement's *saldo total*. Under it, when the card has plans with cuotas still to bill: **"Incluye {monto} de compras a cuotas que tu banco aún no te ha cobrado."** (tap → *Compras a cuotas*).
- **Tu próximo pago** (only when the cut-off day is known): *Compras de una cuota* (purchases since the last cut-off without a plan) + *Cuotas de este corte* (one cuota of every plan with cuotas left) = **"Suma sin intereses"**, with the note **"Es lo que Luca ve desde el último corte, sin intereses ni lo que haya quedado sin pagar antes. El valor exacto llega en tu extracto."** It is never called *Pago total* or *Pago mínimo*: those come only from the bank (0003 §4, statement figures).
- Without a cut-off day: no *Tu próximo pago* and no cuota numbers; the plans show "{N} cuotas de {cuota}" and the line "Agrega tu fecha de corte para ver cuántas cuotas te faltan." (P7).

### 3. Which cuota is it
- Cuota *i* is billed at the *i*-th cut-off on or after the purchase day (a purchase on the cut-off day falls in that day's cut; `lastCutoff`, 0003). *Cuotas cobradas* = cut-offs from the purchase day through the last cut-off, capped at N. Some banks bill the first cuota a cut later; the statement wins when it says otherwise.
- **Te falta** (per plan) = amount − cuotas cobradas × cuota (the last cuota absorbs the rounding). A plan with every cuota billed leaves the *Compras a cuotas* list (the purchase itself stays in Movimientos).

### 4. Marking a purchase *a N cuotas*
- Only an **expense whose account is a credit card** can have cuotas. Choices: **Una sola** (1 = no plan), 2, 3, 6, 12, 24, 36, **Otra** (a number from 2 to 48; error "Escribe un número entre 2 y 48").
- **Detalle de movimiento** (card purchase): row **Cuotas · "Una sola"** / **"3 cuotas de $150.000"** → sheet **"¿A cuántas cuotas?"** (helper: "Tu compra cuenta completa como gasto el {fecha}. Las cuotas solo cambian cómo te la cobra el banco."). Picking applies at once, closes the sheet and shows the toast **"Compra a 3 cuotas · Deshacer"** / **"Compra de una sola cuota · Deshacer"** (8 s, P2). In the app the same row lives in *Editar movimiento* (it is the movement screen there).
- **Editar movimiento:** moving a purchase with a plan to an account that isn't a card removes the plan, with the helper "Al guardar en {cuenta} se quitan las cuotas." Changing the amount re-computes the cuota. Deleting the movement deletes its plan; Deshacer restores both.
- **Agregar movimiento:** with type *Gasto* and a card as *Cuenta*, a **Cuotas** field (same chips, *Una sola* preselected) appears under it.
- **Cuéntale a Luca:** the reader understands "a 3 cuotas", "en 6 cuotas", "a 12 meses", "a una cuota", "de contado". The draft shows **"Gasto · Compras · 3 cuotas"** and a *Cuotas* field. If the account isn't a card, the draft asks **"¿Con qué tarjeta?"** (chips of the user's cards) instead of dropping the cuotas.
- **Statements (0008):** a statement reader that exposes installment rows may prefill plans (`source = statement`, matched by card + date + amount). A plan the user set is never overwritten (P12). No reader does this yet: the committed real statement excerpts have their transaction lines removed, so no installment-row format is known (luca-app OWNER-TODO).

### 5. Where it shows
- **Tarjeta:** hero line (§2), *Tu próximo pago*, *Compras a cuotas* (each row: merchant, "Cuota 2 de 3 · $150.000 por cuota", "Te falta $300.000"; opens the purchase), and the purchase row "· 3 cuotas" in *Compras desde el último corte*. With no plans: "¿Compraste algo a cuotas? Ábrelo y elige a cuántas."
- **Movimientos:** a card purchase with a plan keeps the full amount and adds "· 3 cuotas" to its secondary line.
- **Inicio, Estadísticas, budgets:** unchanged numbers (§1). Estadísticas adds nothing; the card screen's footnote says "Tus compras cuentan como gasto el día que las haces, también las de cuotas. El pago de la tarjeta no cuenta otra vez."

## Data model
```
installment_plan(movement_id PK → movement ON DELETE CASCADE, count 2..48, cuota_cents? (from a statement; null = amount ÷ count),
                 source: user|statement, created_at, updated_at)       -- synced (backup), one plan per purchase
cuotas_cobradas(plan, today) = #{cut-offs c : purchase_day ≤ c ≤ lastCutoff(today)} capped at count   -- derived, needs cutoff_day
te_falta = amount − cobradas × cuota                                                                     -- derived
```

## Known limits
- **RappiCard's statement "Pago total" is the billed amount, not the saldo total** (luca-app log 2026-12-16): a debt anchored on it leaves out the cuotas por facturar of earlier purchases, so *Debes hoy* can be lower than the real debt. Until the owner decides, the user fixes it with *Corregir saldo*; Luca doesn't add the plans to a statement anchor on its own.
- Interest, *cuota de manejo* and the bank's exact cuota are unknown unless an alert or statement says them.

## Owner questions (luca-app `docs/OWNER-TODO.md`)
1. Keep or drop the 0003 option *Contar compras a cuotas mes a mes*? Recommendation: drop it (one rule, matches the statement).
2. Should a RappiCard statement anchor add the cuotas por facturar Luca knows of? Recommendation: yes, once a real statement with installment rows confirms the columns.
3. One anonymized statement page **with** installment rows (RappiCard, AV Villas or Davivienda) so a reader can prefill plans.

## Implementation status (luca-app, 2026-12-16)
- **Built:** `installment_plan` (luca-app migrations 0012 + its sync capture 0013), `@luca/db` installments.ts (set/clear/restore with Deshacer, cuota progress, `cardInstallments` for the card screen), Tarjeta (hero line, Tu próximo pago, Compras a cuotas, "· N cuotas"), Editar movimiento *Cuotas* row + sheet with Deshacer, Agregar movimiento *Cuotas* field for cards, Cuéntale reader ("a 3 cuotas" → draft field, "¿Con qué tarjeta?").
- **Not built:** statement prefill (no real installment rows), the *mes a mes* option, the separate Detalle de movimiento screen (the app opens Editar movimiento, which carries the Cuotas row), "· N cuotas" in the Movimientos list (only on the card screen).
