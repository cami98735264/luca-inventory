# 0005. Real balances and the review queue

- **Status:** Accepted by the owner on 2026-12-15 (balances, including certificates and statements); the review queue follows from 0004.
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
  - **First card payment of a route** (e.g. Lulo → RappiCard): "¿Este pago es de una tarjeta de crédito tuya?" → *Sí, es mi tarjeta* / *No, es un gasto*. Same wording as `detalle-movimiento#confirmar-pago-tarjeta`.
  - **Money sent by transfer** (Bre-B, Transfiya, "Descuento Transferencia"): "¿A quién le enviaste esta plata?" → *A otra persona* (spending, category asked next) / *A otra cuenta mía* (transfer; picks the account) / *Se la presté* (loan, decision 0001).
  - **A card payment whose source account is unknown** (RappiCard receipt with no matching bank alert): "¿Desde qué cuenta pagaste?" → account chips.
  - **An alert no reader understood** that looks like money: shows the alert's first line, with *Agregar a mano* / *Ignorar*.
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
- **"Usar un certificado o extracto" (2026-12-16):** built in Tus saldos de hoy. It opens Importar extracto in its balance-only version (`importar-extracto#elegir-saldo`: pick a PDF, the same document-number sheet, then back to `saldos#certificado` with "Leímos tu extracto de {banco}…"); `#sin-lector` when no reader knows the document, `#saldo-mas-nuevo` when the account already has a newer anchor. The button is hidden while the phone build lacks the file picker (expo-document-picker, see luca-app OWNER-TODO).

## Addendum (2026-12-15): only typed balances become "Lo que dijiste"
A balance the user types today is an anchor that already includes everything before today. *Tus saldos* used to re-save prefilled figures (statement or computed) as typed-today anchors, which hid earlier movements confirmed later: the owner's RappiCard payment of 8 dic, confirmed in Por revisar, didn't lower the debt. Rule: *Guardar saldos* saves only amounts the user typed or changed; prefilled ones keep their source and date. Built in luca-app `a3c9877`; verified on the emulator (the debt becomes $78.019, matching the RappiCard app).
