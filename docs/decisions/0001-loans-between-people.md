# 0001 · Loans between people

- **Status:** Accepted by the owner on 2026-12-14. Applied to the screens, DESIGN.md and docs. Fiado, *Recordarme* and abonos without an open loan settled while designing on 2026-12-16 (below).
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
4. **Forgiven:** "Ya no me lo va a pagar" turns the outstanding amount into a *Gasto* (category *Otros*, note "Préstamo perdonado") dated that day. From then on it counts as spending, because it now is. For a debt the user owes (money or fiado), "Ya no tengo que pagarlo" turns what is left into an *Ingreso* (category *Otros ingresos*, note "Deuda perdonada") dated that day (owner 2026-12-16, audit L-6). Neither moves an account balance.

**Out of scope**
- Bank credit and credit-card debt. Card purchases, payments and debt are covered in [0003](0003-credit-cards.md). Bank loan installments and interest go to *Bancos y créditos* ([0002](0002-default-categories.md)).
- Contacting the other person. Luca never messages anyone. An optional reminder notifies only the user.

## Where it appears (applied)

- **Revisión (voice):** the draft card reads "Le prestaste a tu hermano · Préstamo · Te debe · no cuenta como gasto", with a neutral amount (no sign) and the person as a required field.
- **Inicio:** one quiet line under the balance card, only when not zero: "Te deben $50.000 · Debes $0".
- **Movimientos:** a new type chip *Préstamos*, and loan movements carry a small "Te debe" or "Debes" tag.
- **New screens:**
  - `02-inicio/prestamos`: a list grouped into *Te deben* and *Debes*, reached from the Inicio line and from Perfil.
  - `02-inicio/prestamos/detalle-prestamo`: amount, abonos, outstanding, "Registrar abono", "Ya no me lo va a pagar" (states `abierto`, `sugerencia-abono`, `con-abono`, `perdonar`; later `registrar-abono`, `editar-abono`, `vincular-remitente`, `pagado`, `pasado-a-gasto`, `me-prestaron`, `perdonar-deuda`, `deuda-perdonada` and the edit/delete states of 0010).
  - The repayment suggestion is the `sugerencia-abono` bottom sheet.
- **Estadísticas and budgets:** loans are excluded, and a footnote says so ("No incluye préstamos").
- **Voice and tone:** new strings ("Te debe", "Debes", "Registrar abono", "¿Es un abono…?").

## Data model

```
loan(id, direction: lent|borrowed, kind: money|fiado|earlier, counterparty_name, principal_cents,
     opened_at, due_on?, remind_every?: week|month, status: open|closed|forgiven, sender_alias?, note?)
movement.type ∈ {expense, income, transfer, loan, loan_repayment}
movement.loan_id → loan.id   (loan and loan_repayment; also a fiado's purchase (expense) and the forgiven rest: expense for lent, income for borrowed)
outstanding = principal − Σ repayments   (derived, never stored)
```

## Alternative considered

Keep *Préstamos* as an expense category. It's simpler, but it distorts every total, budget and chart, and it's the main source of the finding. **Not recommended.**

## Details settled while designing (2026-12-16)

- **Fiado** (buying on credit at the tienda, decision 0010 *Fiado*): a `loan` with `direction = borrowed`, `kind = fiado`, and **no `loan` movement** (no money arrived). The purchase is one *Gasto* in the chosen category (*¿Qué te fiaron?*), dated the day of the fiado and tied to the loan (`loan_id`), so it counts as spending once but moves no account balance (it sits on Efectivo only because a movement needs an account). Paying it is a normal abono (`loan_repayment`) out of an account: money leaves, nothing is counted as spending again. Shown in Préstamos under *Debes* as "Fiado · 8 dic" with a store icon; detail `detalle-prestamo#fiado` (Te fiaron, Qué fue, Abonos, Recordarme; no *Ya no me lo va a pagar*). Editing changes the purchase too (person, amount, date, category; never an account or the direction). *Eliminar* (`#eliminar-fiado`) deletes the purchase and turns each abono into a plain *Gasto* in the fiado's category on the day it was paid, so spending moves to when the money really left.
- **Loans from before Luca** (`kind = earlier`): "le debo 50 mil a mi tía" in Cuéntale, or *Le presté / Me prestó antes de usar Luca* for an abono with no open loan. No own movement, so no balance changes; only its abonos move money. Reads "antes de Luca" instead of a date.
- **Recordarme** (`#recordarme`, `#con-recordatorio`, `#editar-recordatorio`): one local day per loan (`due_on`, "YYYY-MM-DD") and an optional repeat (`remind_every`: week | month, until nothing is owed); quick chips *En una semana / En 15 días / En un mes*, a month calendar (from today on), *Repetir* (Solo una vez / Cada semana / Cada mes), *Quitar recordatorio*, Deshacer on both. Only open loans with something owed remind; a one-time day that passed reads "Venció el {día}" until changed. Luca notifies only the user, at 9:00 a. m. local; the copy is in voice-and-tone (*Loan reminder*). The data API is `@luca/db` `loanReminders(db, now, { days })` (due + upcoming, soonest first, with `fireAt`, title/body/bodyHidden and route); scheduling the phone notification belongs to Notificaciones (decision 0013).
- **Date picker** (`detalle-prestamo#elegir-fecha`, `agregar-movimiento#elegir-fecha`): one sheet for every *Fecha* — chips *Hoy / Ayer*, month grid Monday first, out-of-range days disabled ("no disponible" for screen readers): an abono from the loan's day to today; a movement, a loan or a fiado up to today.
- **Cuéntale** (`04-cuentale/revision#fiado-y-abono`): "Quedé debiendo 15 mil en la tienda" is a fiado draft (no account; category from the words, e.g. tienda → Mercado, else *¿Qué te fiaron?*). An abono whose person has no open loan in that direction asks *¿De cuál es este abono?*: one chip per open loan, *Le presté / Me prestó antes de usar Luca* (saved as a loan from before, closed by that abono), or *No era un abono* (plain Ingreso / Gasto; its category is then chosen on the card).
- **Forgiving a debt you owe (owner 2026-12-16, audit L-6):** *Ya no tengo que pagarlo* on an open Me prestaron loan or fiado (`detalle-prestamo#perdonar-deuda`, confirm sheet) makes the rest an *Ingreso · Otros ingresos* dated today, tied to the loan (`loan_id`), and closes the loan as `forgiven` (`#deuda-perdonada`: "Ya no tienes que pagarlo", *Pasaste a ingreso* row, *Volver a abrir el préstamo*, toast with Deshacer). It counts as income but moves no balance (the money arrived with the loan; for a fiado nothing moved, and its purchase stays the spending in its category). Later abono or amount changes keep it equal to what the abonos didn't cover; deleting the loan drops it. The direction of a forgiven loan can't be edited until it is reopened.
- **Still not defined:** a fiado that charged interest.

## Implementation status (luca-app, 2026-12-15, milestone 5)
- **Built:** Préstamos list (Te deben / Debes, empty state, delete with Deshacer) and Detalle de préstamo (progress, Registrar abono with Deshacer, *Ya no me lo va a pagar* → expense in Otros for what's left, Editar, Eliminar with the consequences listed), repayment suggestions when an incoming movement names the person. Loan and abono rows in Movimientos open the loan. Tested on the emulator (lend $50.000, abono $20.000 → "Juan te debe $30.000", delete + undo).
- **Built 2026-12-16 (migration 0010 `loan_fiado_reminder`: `loan.kind`, `loan.remind_every`):** Fiado (Agregar movimiento → Me prestaron → Algo fiado, Cuéntale "quedé debiendo…", detail state fiado, edit, delete), loans from before Luca, Recordarme (sheet, row, Préstamos line, `loanReminders` for Notificaciones), the DatePicker in Registrar/Editar abono, Editar préstamo and Agregar movimiento, and *¿De cuál es este abono?* in Cuéntale. The phone notification itself is scheduled by Notificaciones (decision 0013).
- **Built 2026-12-16 (audit L-5):** a fiado's purchase is never edited or deleted on its own: Movimientos tags it *Fiado* and opens the fiado; *Qué fue* opens Editar fiado (who, amount, ¿Qué te fiaron?, date), which the purchase follows; it goes away only with *Eliminar préstamo*. The Préstamos footer no longer says loans never count as spending: "La plata que prestas o te prestan no cuenta como gasto ni como ingreso, ni en tus presupuestos. Lo que compras fiado sí cuenta como gasto en su categoría, el día que lo compras."
- **Design gaps M5-1…M5-5 designed (2026-12-15), built in luca-app 2026-12-16** (audit rows *Built in luca-app*): closed loans (`detalle-prestamo#pagado`, `#pasado-a-gasto` with *Volver a abrir el préstamo*, Préstamos `#con-cerrados`), the *Registrar abono* sheet with a date and what would be left (`#registrar-abono`, `#abono-de-mas`, `#abono-registrado`), the *Abonos* list with *Editar abono* / *Eliminar abono* / *No era un abono* (`#editar-abono`, `#abono-eliminado`), *Me prestaron* copy (`#me-prestaron`), and *Nombre en tus alertas* (`#vincular-remitente`). Copy changes are listed in the audit (*Copy the app must adopt*).
- **Built 2026-12-16 (audit L-6, owner 2026-12-16):** *Ya no tengo que pagarlo* for Me prestaron loans and fiados: `@luca/db` `forgiveLoan` handles both directions (`forgivenType`: expense for lent, income for borrowed; `accountBalances` skips income with a loan id), `reopenLoan`/`syncForgiven`/`deleteLoan` follow the direction (tests `packages/db/test/forgive-debt.test.ts`); app `prestamo/[id].tsx` (sheet + Deshacer via `loanSnapshot`), Préstamos Cerrados line "pasaste a ingreso", and Movimientos opens the loan from that Ingreso.

## Addendum (2026-12-17, full audit): editing a loan never rewrites real money

- **Status:** Recorded 2026-12-17; owner review pending.
- **Direction is locked once a loan has abonos (AU4-1).** An abono's sign in balances comes from the loan (money in for *Presté*, out for *Me prestaron*), and an abono read from a bank alert has a fixed real direction. Switching *Presté* ↔ *Me prestaron* on a loan with abonos would turn money that came in into money that went out (each abono off by 2×). *Editar préstamo* shows the switch disabled with "Ya tiene abonos: para cambiar si prestaste o te prestaron, primero quítalos." (`detalle-prestamo#editar-con-abonos`), and the data layer refuses the change (`updateLoan`). A loan entered with the wrong direction and no abonos can still be switched.
- **Dates keep their order (AU4-17).** No abono can be dated before its loan, from any entry point (`validateRepayment`, so Registrar abono, Cuéntale and accepted suggestions too; loans from before Luca are exempt as before), and *Editar préstamo* can't move the loan's date after its first abono (picker limit + data rule "Hay un abono del {día}: la fecha no puede ser después").
- **Pasar a gasto gets Deshacer (AU4-11).** Like *Pasar a ingreso*, it stays on the loan (`#pasado-a-gasto`) with "Pasaste {resto} a gasto en Otros · Deshacer" (8 s) instead of jumping to Préstamos with no way back but *Volver a abrir*.
- **Copy follows the direction (AU4-9, AU4-10, AU4-18):** *Eliminar préstamo* on a forgiven debt says its Ingreso · Otros ingresos goes; Cerrados tags a forgiven debt *A ingreso*; the amount error says "Ya le abonaste" for *Me prestaron*.

## Addendum (2026-12-22, final review): one loan, however many alerts tell it
- **Status:** Recorded 2026-12-22; owner review pending.
- A payment answered *Se la presté*, or an arrival linked as an abono, is recognised when the bank's other alert for it is read, in both directions (*Presté* and *Me prestaron*). Before, it came back as spending or income, or asked the same question again. Rules in [0019](0019-unknown-alert-formats-and-own-transfers.md), addendum *final review* (R5-01).
