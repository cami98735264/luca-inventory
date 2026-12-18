# 0003 · Credit cards

- **Status:** Accepted by the owner on 2026-12-14. Applied to the screens, DESIGN.md and docs.
- **Raised by:** the owner. "I pay everything with my RappiCard, and at the end of the month I pay the full debt from my Lulo Bank account."
- **Affects:** data model, alert parsing and matching, Inicio, Movimientos, Estadísticas, budgets, Cuentas y fuentes, notifications
- **Related:** [0001 loans](0001-loans-between-people.md) (loans between people, not cards), [0002 categories](0002-default-categories.md) (card payments are transfers)

## The pattern to support

1. Every day: purchases on the card (RappiCard, a Bancolombia Mastercard, a Nu card…).
2. The statement closes on the **cut-off day** (*fecha de corte*).
3. Before the **payment due date** (*fecha límite de pago*), the user pays the **full amount** (*pago total*) from a savings account or wallet (Lulo Bank, Nequi…).

The month must show the **purchases as spending when they happen**, and the **payment must not count as spending again**. The user also wants to see what they owe on the card and when to pay.

## Proposal

### 1. A credit card is an account that holds debt

`account.kind = credit_card`, with extra fields: cut-off day, due day, credit limit (*cupo*), and last 4 digits. Its balance is **what you owe**, shown as a debt and never mixed into the money you have.

| Movement | Type | Counts as spending? | Effect |
| --- | --- | --- | --- |
| Purchase with the card ("Compraste $45.000 en Rappi con tu RappiCard") | **Gasto**, with its category and account = the card | **Yes, on the purchase date** | Card debt goes up |
| Paying the card from Lulo ("Pagaste $1.230.000 a RappiCard") | **Pago de tarjeta**, a kind of transfer from Lulo to the card | **No** | Lulo goes down and card debt goes down by the same amount |
| Interest, *cuota de manejo*, late fee | **Gasto · Bancos y créditos** | Yes | Card debt goes up |
| Refund to the card | **Devolución** | Reduces spending in the original category | Card debt goes down |
| Cashback or card rewards | **Ingreso · Devoluciones** | Reduces spending | Card debt goes down |

With this, **budgets and charts reflect the day you spent**, not the day you paid. Paying the full amount every month doesn't change your spending at all.

### 2. Cuotas (installments)

Colombian cards ask "¿a cuántas cuotas?" at checkout.
- **Default:** the full purchase counts as spending on the purchase date, because that's when the decision was made. Card debt holds the whole purchase (the statement's *saldo total*); the installment plan only sets what each cut-off bills (refined in [0012](0012-installment-purchases.md), 2026-12-16).
- **No option** to count purchases a cuotas month by month: the *"Contar compras a cuotas mes a mes"* option first listed here was dropped by the owner on 2026-12-16 ([0012](0012-installment-purchases.md) §1); there is one rule.
- Interest on installments is its own *Gasto · Bancos y créditos* when the statement shows it.
- Details (marking a purchase *a N cuotas*, Debes hoy vs. *Tu próximo pago*, *Compras a cuotas*, which cuota is billed when, data model): [0012](0012-installment-purchases.md).

### 3. Matching the payment (the RappiCard ← Lulo case)

- When an outgoing payment from Lulo looks like a card payment (the payee is "RappiCard", or it's a PSE payment to the card issuer, with an amount near the statement balance), Luca **pairs it** with the card. It's shown as one *Pago de tarjeta*, not as an expense on Lulo.
- If the card **isn't connected**, Luca asks once: "¿Este pago es de una tarjeta de crédito tuya?". If yes, it creates the card account so later payments match automatically. That means purchases are only counted if the card's alerts reach Luca. If the user only connects Lulo, Luca says so plainly: "Para ver en qué gastaste, conecta las alertas de tu RappiCard."
- Like loans, Luca **suggests** the match the first time and the user confirms. After that, the same payee is matched automatically, and the user can undo it.

### 4. Where it appears (applied)

- **Inicio:**
  - The balance card keeps showing **money you have** (savings, wallets, cash).
  - A separate line below it: **"Tarjetas: debes $1.230.000 · paga antes del 5 de enero"**, in quiet text and amber when the due date is 3 days away or less.
  - It's a line, not a second hero card, so coral stays the screen's single point of attention.
- **Tarjeta (new screen `02-inicio/tarjeta`,** from the Inicio line and from Cuentas y fuentes; states `default`, `registrar-pago`):
  - Debt now, and the current statement: "Corte 25 dic · Pago total $1.230.000 · Pago mínimo $123.000 · Fecha límite 5 ene".
  - *Cupo disponible*, with a meter.
  - Purchases since the last cut-off.
  - Installment plans in progress.
  - "Registrar pago".
- **Movimientos:**
  - The first card payment asks "¿Este pago es de una tarjeta de crédito tuya?" (`detalle-movimiento`, state `confirmar-pago-tarjeta`); after that it shows as `pago-tarjeta`.
  - Real alerts (2026-12-15) show the bank side doesn't name the card: Lulo reports a PSE payment to **"Banco Davivienda Sa"** (RappiCard's issuer) and RappiCard sends its own "Comprobante de pago" seconds later. The question therefore names both: "Pagaste $980.400 a Banco Davivienda desde Lulo Bank y tu RappiCard recibió un pago por el mismo valor." Matching rules: [0004](0004-app-architecture.md).
  - Card purchases show the card's icon.
  - A card payment shows as *Pago de tarjeta* with an arrow icon, in neutral ink, and excluded from the month total.
- **Estadísticas:** spending includes card purchases. "Pagos de tarjeta" are excluded, with a footnote.
- **Notifications** (Preferencias): "Recordarme pagar la tarjeta" 3 days before the due date. On by default once a card exists.
- **Statement import:** a card statement (*extracto*) fills in cut-off, due date, payment total and *cuotas*, and reconciles any purchases Luca missed.
- **Third-party logos:** the RappiCard and other issuers' marks are added from official sources to `assets/third-party/banks/`, never drawn. RappiCard's official icon is in `assets/third-party/banks/rappicard.png` (source in that folder's README).

### 5. What Luca does not do

- It never pays the card, and it never asks for card numbers or bank passwords.
- It doesn't calculate interest. It shows what the bank's statement or alerts say.

## Data model

```
account.kind = credit_card
credit_card(account_id, cutoff_day, due_day, limit_cents?, last4?)
statement(id, account_id, period_end, due_on, total_cents, minimum_cents, source: import|alert|manual)
installment_plan(movement_id, count, cuota_cents?, source: user|statement, rate?, statement_as_of/index?, settled_at/by?)   -- as built, see 0012 (first cuota = first cut-off on/after the purchase, derived; a statement's "i de N" wins)
movement.type ∈ {expense, income, transfer, card_payment, loan, loan_repayment}
card_payment: from_account_id (Lulo) → to_account_id (card); excluded from spending/income
card_debt = Σ purchases + charges − Σ card_payments − Σ refunds   (derived)
```

## Needed from the owner for the parser spike

One anonymized example each of: a RappiCard purchase alert (push, email or SMS, whichever you get), and a Lulo Bank payment to RappiCard. Remove names and the last digits.

## Implementation status (luca-app, 2026-12-15, milestone 5)
- **Built:** the Tarjeta screen: *Debes hoy* with its source (0005 anchor + movements after it), cupo meter, Próximo corte / Fecha límite de pago (amber when due soon) / Último pago, purchases since the last cut-off, Registrar pago (card_payment, never spending, Deshacer). Unknown dates and cupo show "—" with a way to add them (P7). Opened from Cuentas y fuentes and from Inicio's Tarjetas line when there is one card.
- **Installment plans built 2026-12-16 ([0012](0012-installment-purchases.md)):** `installment_plan` (one per card purchase, set by the user), the Tarjeta hero line "Incluye {monto} de compras a cuotas…", *Tu próximo pago* (sin intereses, only with a cut-off day), *Compras a cuotas* with cuota number and *Te falta*, the *Cuotas* row/sheet with Deshacer in Editar movimiento, the field in Agregar movimiento and the Cuéntale reader. Spending is unchanged: the full purchase counts on its date.
- **Not built:** statement figures (pago total, pago mínimo) as their own table. Filling the cut-off/due day from a statement: **built 2026-12-16** (audit PH-4: the Nu, RappiCard and AV Villas readers read them, `@luca/db` `applyStatementCardDates`, column `credit_card.dates_from_statement` in migration 0017; never over days the user typed; Tarjeta says "del extracto del …"). Plans prefilled from statements: **built 2026-12-16** from the owner's real RappiCard statement (RappiCard reader v2 and `applyStatementInstallments`, see [0012](0012-installment-purchases.md)).
- **Design gaps M5-6…M5-9 designed (2026-12-15), built in luca-app 2026-12-16** (audit rows *Built in luca-app*): unknown debt, cupo and dates with the *Fechas de tu tarjeta* sheet and this month's purchases (`tarjeta#sin-datos`, `#fechas-tarjeta`, `#fechas-guardadas`, *Cambiar fechas o cupo* in `#default`), *Desde* as account chips in `#registrar-pago`, and several cards on Inicio (`02-inicio#varias-tarjetas` → sheet *Tus tarjetas* `#elegir-tarjeta`, instead of Tus saldos / Cuentas y fuentes). Copy changes are listed in the audit (*Copy the app must adopt*).
- **Built 2026-12-16 (audits D-A-23…D-A-26):** each value says where it comes from ("Día 20 · lo escribiste tú", "El cupo lo escribiste tú."; the user is the only source today) and Próximo corte, Fecha límite de pago and the cupo line open *Fechas de tu tarjeta*; *Último pago* opens its movement; *Compras a cuotas* rows open the purchase (Cuotas · Cambiar / Una sola); *Registrar pago* has *Fecha* (DatePicker, no later than today) and *Otra cuenta que Luca no sigue* in *Desde* (the debt goes down, no tracked account loses money, same as Por revisar's *Otra*).
- **Undoing an automatic card payment (UX audit D-B-03, 2026-12-16):** designed in `03-movimientos/detalle-movimiento#pago-tarjeta` (both alerts under *De dónde salió* and why they were paired) and `#no-es-pago-tarjeta` (*¿Qué fue este movimiento?* Un gasto / Una transferencia a otra cuenta mía, *Dejar de emparejar pagos a {beneficiario}*, *Lo cambiamos a gasto · Deshacer*). Built in luca-app as the type control of Editar movimiento (`@luca/db` `changeMovementType`, Deshacer restores type, destination and cuotas); the learned route is forgotten in *Lo que Luca aprendió*. The app has no Detalle de movimiento yet (rows open Editar), so the *No es un pago de tarjeta* sheet itself waits for that screen.

## Addendum (2026-12-17, full audit): saldo a favor and one date rule (AU2-2, AU2-3)
- **Status:** Recorded 2026-12-17; owner review pending.
- **Saldo a favor (AU2-2).** A card paid beyond what it owed has a negative debt. Every screen shows it as *Saldo a favor {monto}* (Tarjeta, Detalle de cuenta, Cuentas y fuentes, Tus tarjetas, Importar extracto), never as *Debes {monto}* or *No debes nada*. Money accounts keep the minus of an overdraft or of Efectivo below $0 everywhere (−$42.000), as Inicio already did.
- **One due-date rule (AU2-3).** The next payment date is the due day clamped to the month's last day (día 31 → 30 de abril, 28 de febrero) on every screen and reminder; Inicio's Tarjetas line used an unclamped date that fell after the real deadline.
