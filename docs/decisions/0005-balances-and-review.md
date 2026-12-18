# 0005. Real balances and the review queue

- **Status:** Accepted by the owner on 2026-12-15 (balances, including certificates and statements); the review queue follows from 0004. §1 refined by [0015](0015-balance-checkpoints.md) (accepted 2026-12-16): one anchor per account becomes a history of checkpoints.
- **Affects:** Inicio, first scan, new screens `02-inicio/por-revisar` and `01-bienvenida/elegir-cuenta/conectar-fuentes/saldos`, the data model (account balance anchor), `luca-app` (`@luca/db`, `@luca/app`).

## Context

The first real test (owner's phone, Gmail, 2026-12-15) showed two problems:

1. **Saldo total was invented.** Bank alerts say what came in and what went out, almost never how much is in the account. Luca started every account at $0 and added 60 days of movements, so "Saldo total $5.496.319" and the card's "Debes $2.721.243" meant nothing.
2. **Doubtful movements were invisible.** Movements saved as drafts (decision 0004: low confidence, a first card payment to confirm, a Bre-B transfer whose recipient may be the user) were excluded from every list and total, and no screen showed them. The two real Lulo → RappiCard payments and the user's outgoing Bre-B transfers disappeared, so "Debes" was too high and "Salió en diciembre" too low.

## Decision

### 1. Every balance has an anchor
- Each account and card gets a **balance anchor**: an amount the user (or a document) confirmed, and the moment it was true. The balance shown = anchor + confirmed movements after that moment. Movements before the anchor stay in the history and the charts but don't change the balance.
- **Where anchors come from:**
  - **The user:** right after the first scan, the new screen **Tus saldos de hoy** asks once per account "¿Cuánto tienes hoy?" and once per card "¿Cuánto debes hoy?". Each can be skipped.
  - **A bank certificate or statement** (owner's request): "Usar un certificado o extracto" imports a PDF (password-protected ones included, as in `importar-extracto`). Colombian bank certificates and statements state the balance on a date; Luca uses that as the anchor and adds the movements after it. As with alerts, a reader for each bank's document is written **only from a real, anonymized sample** of that document.
  - Editing a balance later (account detail) sets a new anchor.
- **Unknown balances are never invented:**
  - No account has a balance yet → Saldo total shows **"—"** with "Agrega tus saldos para ver tu total".
  - Some accounts have one → Saldo total adds only those, and the pill says **"Sin contar {n} cuentas · Agregar"**.
  - A card with no known debt shows **"Agrega lo que debes"** instead of an amount.
  - "Entró / Salió en {mes}" don't need balances and are always shown.

### 2. Por revisar
- New screen **Por revisar** (`02-inicio/por-revisar`) lists everything waiting on the user, each as a `draft-record` with one `draft-record-question` and quick answers (the pattern of Cuéntale's review):
  - **First card payment of a route** (e.g. Lulo → RappiCard): "¿Este pago es de una tarjeta de crédito tuya?" → *Sí, es mi {tarjeta}* / *No, es un gasto*: the card's name when Luca knows which card it is (*Sí, es mi RappiCard*, from the card's own receipt), *Sí, es mi tarjeta* when it doesn't (`detalle-movimiento#confirmar-pago-tarjeta`, payee only "Banco Davivienda"). One rule for both screens (audit D-A-14). *No, es un gasto* keeps the item open asking the category (`por-revisar#elegir-categoria`, audit A-26).
  - **Money sent by transfer** (Bre-B, Transfiya, "Descuento Transferencia"): "¿A quién le enviaste esta plata?" → *A otra persona* (spending, category asked next) / *A otra cuenta mía* (transfer; picks the account, or *Otra cuenta que Luca no sigue*: a transfer out that isn't spending and teaches no route, audit D-A-17) / *Se la presté* (loan, decision 0001).
  - **A card payment whose source account is unknown** (RappiCard receipt with no matching bank alert): "¿Desde qué cuenta pagaste?" → account chips.
  - **An alert no reader understood** that looks like money: shows the alert's first line, "¿Fue un movimiento de plata?" with *Sí, lo agrego* (opens Agregar movimiento; saving it settles the alert, audit A-51) / *No es un movimiento* (Quitar, with Deshacer).
- **Inicio** shows a quiet row above the cards line, "{n} movimientos por revisar", when there are any (state `recien-conectado`). Notifications can link to the same screen.
- **Totals:** a draft still affects nothing until answered, but it is never hidden: Movimientos shows drafts with a "Por revisar" tag, and the totals' fine print says how many are pending.

## Consequences
- Data model: `account.balance_anchor_cents`, `account.balance_anchor_at`, `account.balance_source` (`user | certificate | statement`) replace the meaning of `opening_balance_cents` (kept for cash and manual accounts, where the anchor is the opening balance).
- New screens: `02-inicio/por-revisar` (states `default`, `vacio`), `01-bienvenida/elegir-cuenta/conectar-fuentes/saldos` (states `default`, `certificado`); Inicio gains state `recien-conectado`; the first scan continues to Tus saldos de hoy (after the review added by [0006](0006-scan-flow.md)).
- ~~The first scan reads 90 days~~ Superseded by [0006](0006-scan-flow.md): the user picks the range (default from the 1st of the current month), and the first scan is reviewed before saving.
- Certificate and statement readers wait for real samples, like alert readers.

## Implementation notes (2026-12-15, luca-app)
- **Built:** balance anchors (`account.balance_anchor_*`), Saldo total "—" / "Sin contar {n} cuentas · Agregar", "{card} · Agrega lo que debes", Tus saldos de hoy right after the scan review (when something was saved), Por revisar with every question above, drafts tagged in Movimientos, and Inicio's "{n} movimientos por revisar".
- **Two answers added while building, accepted by the owner on 2026-12-16:** a low-confidence reading that reaches Por revisar (only possible outside the first scan) asks "¿Está bien este movimiento?" → *Sí, guardarlo* / *No, quitarlo*; "A otra cuenta mía" opens a sheet "¿A cuál de tus cuentas?". "Se la presté" in the scan review saves the loan right away (counterpart = the alert's name).
- **"Otra" in "¿Desde qué cuenta pagaste?"** (owner, 2026-12-16): an account Luca doesn't track. The card payment is saved from a hidden "Otra cuenta" that counts in no balance, so the card debt goes down and no tracked account loses money (state `por-revisar#otra-cuenta`).
- **Statements, from the owner's real documents:** readers exist for Nu (cuenta and tarjeta), RappiCard, RappiCuenta, AV Villas (cuenta and tarjeta in one PDF), Davivienda, Nequi and Global66. The balance is anchored at the end of the document's last day (Bogotá time), so a November statement plus a scan from December 1st gives today's balance. **Finding:** Nequi's *certificado bancario* states **no balance** (only that the account exists), so certificates alone don't help; statements ("extractos") do.
- **Statements are also read during the scan** ([0008](0008-statements-in-the-scan.md)). Opening the PDF on the phone uses pdf.js (web build first; Android through a WebView).
- **"Usar un certificado o extracto" (2026-12-16):** built in Tus saldos de hoy. It opens Importar extracto in its balance-only version (`importar-extracto#elegir-saldo`: pick a PDF, the same document-number sheet, then back to `saldos#certificado` with "Leímos tu extracto de {banco}…"); `#sin-lector` when no reader knows the document, `#saldo-mas-nuevo` when the account already has a newer anchor. The button is hidden in a build without the file picker; `expo-document-picker` is installed in luca-app since 2026-12-16, so every build from then on shows it (the owner's phone still runs an older build).

## Addendum (2026-12-15): only typed balances become "Lo que dijiste"
A balance the user types today is an anchor that already includes everything before today. *Tus saldos* used to re-save prefilled figures (statement or computed) as typed-today anchors, which hid earlier movements confirmed later: the owner's RappiCard payment of 8 dic, confirmed in Por revisar, didn't lower the debt. Rule: *Guardar saldos* saves only amounts the user typed or changed; prefilled ones keep their source and date. Built in luca-app `a3c9877`; verified on the emulator (the debt becomes $78.019, matching the RappiCard app).

## Addendum (2026-12-16): correcting, forgetting and negative balances (UX audit batch A)
- **Empty is "Sin dato", never "$0"** (D-A-27): an empty field reads as unknown, with "Déjalo vacío si no sabes".
- **One account** (D-A-28, state `saldos#una-cuenta`): Detalle de cuenta › *Corregir saldo* / *Agregar saldo* opens Tus saldos with only that account (*Guardar saldo* / *Cancelar*, back to the opener; leaving with a change asks *¿Salir sin guardar?*). Outside onboarding the screen always returns to whoever opened it.
- **Forgetting a balance** (A-40, state `olvidar-saldo`): clearing the field of a known balance and saving asks *¿Olvidar el saldo de {cuenta}?*; *Olvidar saldo* removes the anchor (`@luca/db` `clearBalanceAnchor`), so Saldo total stops counting the account until a new one is typed; *Dejarlo como estaba* restores the field.
- **Negative balances** (A-42, state `saldo-negativo`): *Es un sobregiro* (account) / *Es saldo a favor* (card) saves a negative anchor; only an explicit choice allows it (`setBalanceAnchor(..., { negative: true })`).
- **Statement figures** (D-A-29, D-A-30): a balance read from a statement stays editable (*Toca para corregirlo*), a card row read from one shows its cuotas por facturar apart, *Además, {monto} en cuotas por facturar* (decision 0012; the debt stays the statement's Pago total, like the bank app), and the banner says how the figure became today's: "Saldo al 30 nov: $245.000. Con tus movimientos desde el 1 dic (−$13.500) hoy tienes $231.500." (cards: "… hoy debes {monto}").
- Built in luca-app (2026-12-16): `app/saldos.tsx`, `cuenta/[id].tsx` (`?account=`), `importar-extracto.tsx` (banner text), `@luca/db` `clearBalanceAnchor`; test `packages/db/test/balance-anchors.test.ts`.

## Addendum (2026-12-16): saying what the totals leave out (UX audit batch C)
Drafts still count in no total, and now the screens say so: Movimientos lists them with *Por revisar* and a line above the list, *{n} movimientos por revisar no se cuentan aún en los totales · Revisar* (`03-movimientos#default`, D-B-12); Estadísticas adds *Tampoco incluye {n} movimientos por revisar · Revisar* under the spending breakdown (D-B-23). Built in luca-app (`@luca/db` `draftCount`). Movements with *Contar en estadísticas* off get the same kind of line once that switch is built.

## Addendum (owner 2026-12-16): Efectivo and accounts added by hand (audit D-B-38)
*Corregir saldo* also works for Efectivo (Tus saldos state `una-cuenta-efectivo`): the typed amount becomes Efectivo's anchor dated now, so its balance stops being opening balance + every movement and counts only what comes after. An account added by hand starts with a `user` anchor dated the moment it was added. Details in [0009](0009-organizing-detected-accounts.md) (addendum of 2026-12-16).

## Addendum (2026-12-16): anchors become checkpoints ([0015](0015-balance-checkpoints.md), accepted)
The owner reported that balances looked frozen and detached from the movements. Reproduced on his real alerts and statements: his main account (Lulo) has no statement, so it stayed out of Saldo total; movements dated before an anchor were ignored without a word; Efectivo added every imported ATM withdrawal ($900.500 he doesn't have); a 2025 statement counted as today. [0015](0015-balance-checkpoints.md) keeps every confirmed balance as a checkpoint, computes the gap between two of them as *Lo que Luca no vio*, explains movements before the last checkpoint, ignores statements older than what Luca read, gives Efectivo a *Saldo inicial*, and always opens Tus saldos after a scan that found accounts. The rules of this decision (never invent, "—", *Sin contar*) stay.

## Addendum (2026-12-17, full audit): a "No" never loses money, and every question has a way in (AU2-1, AU2-4, AU2-8)
- **Status:** Recorded 2026-12-17; owner review pending.
- **No splits a pair back (AU2-1).** A transfer or card payment Luca paired from two alerts is kept as one movement until answered. *No* (¿Esta plata se movió entre tus cuentas?; since [0019](0019-unknown-alert-formats-and-own-transfers.md) *No, son movimientos distintos* under *¿Pasaste {monto} de {origen} a {destino}?*) and *No, es un gasto* mean two unrelated movements, not that one didn't happen: the money that left stays as spending, and the other alert becomes its own movement again — income in the account that received it, or, for a card's payment receipt, the Por revisar question *¿Desde qué cuenta pagaste?* (if the alert text is already gone, the payment is saved from *Otra cuenta que Luca no sigue*, so the card's debt still goes down). Por revisar says it under *Guardado como gasto*. Same answer in the first-scan review.
- **Same question whatever the channel (AU2-4).** Drafts from the SMS/notification readers and the background mail read carry the same question as the first scan: money sent by transfer asks *¿A quién le enviaste esta plata?* and pairs ask their pair question, never the generic *¿Está bien este movimiento?* (older drafts without a reason get it derived).
- **Inicio counts every question (AU2-8).** *{n} movimientos por revisar* includes the cuotas question of [0012](0012-installment-purchases.md) §6, so it is never stranded in Por revisar.

## Addendum (2026-12-18): transfers between your own accounts and alerts Luca doesn't know yet ([0019](0019-unknown-alert-formats-and-own-transfers.md))
- **Status:** Accepted 2026-12-18 (owner, chat, with 0019).
- Por revisar gains two kinds of items: a transfer Luca linked from two alerts asks *¿Pasaste {monto} de {origen} a {destino}?* (*Sí, es entre mis cuentas* · *No, son movimientos distintos*; Deshacer after Sí), and a movement inferred from an alert no reader knows says *Luca entendió esto de una notificación que aún no conoce* (always a draft) or asks *¿Entró o salió plata?*. Rules in 0019.

