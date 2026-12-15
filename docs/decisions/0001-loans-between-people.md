# 0001 · Loans between people

- **Status:** Accepted by the owner on 2026-12-14. Applied to the screens, DESIGN.md and docs.
- **Raised by:** [expert review round 1](../research/expert-review-round-1.md), finding #6
- **Affects:** data model, voice parsing, Inicio, Movimientos, Estadísticas, budgets

## Problem

"Le presté 50 lucas a mi hermano" is saved today as *Gasto · Préstamos*. That inflates spending, eats into budgets and makes the month look worse than it is, even though the money should come back. The reverse case ("mi mamá me prestó 200 mil", or "quedé debiendo en la tienda", which is buying on credit) is counted as income.

## Proposal

Add **Préstamo** as its own movement type, alongside *Gasto*, *Ingreso* and *Transferencia*.

| | Gasto | Ingreso | Transferencia (own accounts) | **Préstamo** |
| --- | --- | --- | --- | --- |
| Changes account balance | yes | yes | no (moves between accounts) | **yes** (the money really left or arrived) |
| Counts as spending or income | yes | yes | no | **no** |
| Counts against budgets | yes | — | no | **no** |
| Creates something to follow up | — | — | — | **a debt: "Te debe" or "Debes"** |

**Directions**
- *Prestaste* (money out): creates **"Te debe"**, for example "Juan te debe $50.000".
- *Te prestaron* (money in, or something bought on credit at the tienda): creates **"Debes"**.

**Lifecycle**
1. **Created** by voice ("le presté…", "me prestó…", "quedé debiendo…"), manually, or by confirming a suggestion on an outgoing transfer to a person.
2. **Repayments (abonos)** reduce what's outstanding, and partial payments are fine. When an incoming transfer looks like a repayment, Luca **suggests** the match ("¿Es un abono del préstamo a Juan?") and the user confirms. Nequi and DaviPlata alerts often include the sender's name, which makes this possible. Luca never matches without asking. The loan can be linked to the name the person has in alerts (*Nombre en tus alertas*, e.g. "Tu hermano" = JUAN PÉREZ); accepting a suggestion links that sender, and the link can be removed.
3. **Closed** when the outstanding amount reaches $0. Closed loans stay readable (Préstamos → *Cerrados*); editing or deleting an abono reopens one.
4. **Forgiven:** "Ya no me lo va a pagar" turns the outstanding amount into a *Gasto* (category *Otros*, note "Préstamo perdonado") dated that day. From then on it counts as spending, because it now is.

**Out of scope**
- Bank credit and credit-card debt. Card purchases, payments and debt are covered in [0003](0003-credit-cards.md). Bank loan installments and interest go to *Bancos y créditos* ([0002](0002-default-categories.md)).
- Contacting the other person. Luca never messages anyone. An optional reminder notifies only the user.

## Where it appears (applied)

- **Revisión (voice):** the draft card reads "Le prestaste a tu hermano · Préstamo · Te debe · no cuenta como gasto", with a neutral amount (no sign) and the person as a required field.
- **Inicio:** one quiet line under the balance card, only when not zero: "Te deben $50.000 · Debes $0".
- **Movimientos:** a new type chip *Préstamos*, and loan movements carry a small "Te debe" or "Debes" tag.
- **New screens:**
  - `02-inicio/prestamos`: a list grouped into *Te deben* and *Debes*, reached from the Inicio line and from Perfil.
  - `02-inicio/prestamos/detalle-prestamo`: amount, abonos, outstanding, "Registrar abono", "Ya no me lo va a pagar" (states `abierto`, `sugerencia-abono`, `con-abono`, `perdonar`; later `registrar-abono`, `editar-abono`, `vincular-remitente`, `pagado`, `pasado-a-gasto`, `me-prestaron` and the edit/delete states of 0010).
  - The repayment suggestion is the `sugerencia-abono` bottom sheet.
- **Estadísticas and budgets:** loans are excluded, and a footnote says so ("No incluye préstamos").
- **Voice and tone:** new strings ("Te debe", "Debes", "Registrar abono", "¿Es un abono…?").

## Data model

```
loan(id, direction: lent|borrowed, counterparty_name, principal_cents,
     opened_at, due_on?, status: open|closed|forgiven, note?)
movement.type ∈ {expense, income, transfer, loan, loan_repayment}
movement.loan_id → loan.id   (for type loan and loan_repayment)
outstanding = principal − Σ repayments   (derived, never stored)
```

## Alternative considered

Keep *Préstamos* as an expense category. It's simpler, but it distorts every total, budget and chart, and it's the main source of the finding. **Not recommended.**

## Implementation status (luca-app, 2026-12-15, milestone 5)
- **Built:** Préstamos list (Te deben / Debes, empty state, delete with Deshacer) and Detalle de préstamo (progress, Registrar abono with Deshacer, *Ya no me lo va a pagar* → expense in Otros for what's left, Editar, Eliminar with the consequences listed), repayment suggestions when an incoming movement names the person. Loan and abono rows in Movimientos open the loan. Tested on the emulator (lend $50.000, abono $20.000 → "Juan te debe $30.000", delete + undo).
- **Not built:** *Recordarme · Poner fecha* (no date picker or reminders yet), Fiado.
- **Design gaps M5-1…M5-5 designed (2026-12-15), app to follow:** closed loans (`detalle-prestamo#pagado`, `#pasado-a-gasto` with *Volver a abrir el préstamo*, Préstamos `#con-cerrados`), the *Registrar abono* sheet with a date and what would be left (`#registrar-abono`, `#abono-de-mas`, `#abono-registrado`), the *Abonos* list with *Editar abono* / *Eliminar abono* / *No era un abono* (`#editar-abono`, `#abono-eliminado`), *Me prestaron* copy (`#me-prestaron`), and *Nombre en tus alertas* (`#vincular-remitente`). Copy changes are listed in the audit (*Copy the app must adopt*). Forgiving a debt the user owes is still not defined (proposal: *Ya no tengo que pagarlo* → the rest becomes Otros ingresos).
