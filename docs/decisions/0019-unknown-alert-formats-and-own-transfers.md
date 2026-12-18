# 0019: Movements from alerts Luca doesn't know yet, and transfers between your own accounts

- **Status:** Recorded 2026-12-18; owner review pending.
- **Affects:** [`02-inicio/por-revisar`](../../screens/02-inicio/por-revisar/) (states `entre-mis-cuentas`, `formato-nuevo`, `transferencia-guardada`; the transfer question's copy), the first-scan review's transfer question (same copy), [`alert-access.md`](../product/alert-access.md) (research pointer), luca-app `@luca/parsers` (`nequi.notification` v2, `inferMovement`, `pairMovements`), `@luca/app` (pipeline, review), `@luca/db` (repair on app open).
- **Principles checked:** P1/P12 (everything Luca infers or links is a question the user answers, and every answer can be undone or split back), P2 (*Deshacer* after confirming a transfer), P7 (inferred movements say so and quote the alert; nothing counts until answered; two equal candidates are asked, never guessed), P8 (one question and one set of answers for the transfer pair in Por revisar and the scan review), P11 (the alert text shown is the user's own notification, kept on the phone for 30 days as before).

## Context

The owner sent $10 from his Nequi to his Lulo Bank account on 2026-12-18. Luca recorded Lulo's +$10 but nothing for Nequi, and the two weren't linked. Nequi's notification (real, from his phone):

- Title *"Envío de plata exitoso"*, text *"Te contamos que el envío de plata por $10 fue exitoso. Puedes revisar en tus movimientos el detalle del envío."* (app *Nequi Colombia*, package `com.nequi.MobileApp`).

What happened, verified in luca-app: the Android filter let it through (Nequi is an allowed package; no promotion or code words), but the Nequi notification parser (version 1) only knew *"Te enviaron $… Entra a tu app…"* (money in). Because that parser claims every Nequi notification, the pipeline treated the alert as "a known format that moved no money" and settled it `ignored` / `no_money_moved` — the same path as a declined purchase. Nothing reached Por revisar, so he saw nothing. The +$10 in Lulo came from a Lulo alert a parser does read (Lulo's Bre-B arrival e-mail, `lulo.email`; Lulo's *money-in* app notification has no parser and no real sample yet, so it would have been dropped the same way).

The owner asked for three things: record Nequi's notifications by what they do; when a format isn't known, infer the movement anyway; and link transfers between his own accounts automatically and ask him to confirm. He also asked for research on what each bank's notifications look like: luca-app `docs/research/bank-notification-formats.md` (summary in [`alert-access.md`](../product/alert-access.md) §4). Public sources quote very few exact texts (none for Nequi's money-out notification); the owner's own phone stays the only source for exact parsers.

## Decision

### 1. Exact formats still come only from real alerts
Nequi's *"Envío de plata exitoso"* gets an exact reading (parser version 2): money out of Nequi of the stated amount. It names no destination or rail (another Nequi, Bre-B or another bank), so it is an unstated transfer: alone it asks *¿A quién le enviaste esta plata?*; with a matching arrival it becomes a transfer (§3). Wording published on the web is used only to shape §2 and its tests, never to write an exact parser.

### 2. Alerts no reader knows: Luca infers, the user confirms
When no exact reader understands a bank **SMS or app notification** that passed the bank filter (also when the bank has a reader for other formats, which is what lost the Nequi alert), Luca reads its words:
- **Amount:** `$10`, `$10.000`, `$10,000`, `$ 1.234.567,89`, `COP`/`pesos`, and other currencies (`US$`, `USD`, `€`, `MXN`…). Only pesos become a movement today; another currency waits as an alert item.
- **Direction**, from word families kept as data per language (Spanish and English now): money out (*envío de plata, enviaste, transferiste*), money in (*te enviaron, recibiste, abono, reversamos*), card purchase (*compraste, compra aprobada, pagaste … en*), withdrawal (*retiraste, retiro*), payment (*pagaste, pago, descuento*). In and out together = unclear.
- **Institution** from the app that posted it (package) or the bank that names itself first in an SMS; **rail** when stated (Bre-B/llaves, Transfiya, PSE, ACH), card for purchases, cash for withdrawals, an unstated transfer otherwise.
- **Never a movement:** declined/failed (as today), pending (Transfiya *Acéptalos*, payment requests to approve), promotions and offers, codes and sign-ins, reminders (*pago mínimo, vence*), insufficient funds, a balance on its own (*Tu saldo es…*), a zero amount, no amount at all (DaviPlata and Nu money-in notifications don't state it; their SMS/e-mail do).

The result is **always a draft in Por revisar**, never saved on its own, with its usual question (*¿A quién le enviaste esta plata?* for money out on a transfer, *¿Está bien este movimiento?* otherwise) and the evidence line **"Luca entendió esto de una notificación que aún no conoce: «{texto}»"** (amounts masked with *Ocultar montos*). When it can't tell which way the money went: **"¿Entró o salió plata?"** → *Entró* (saved as income in that bank's account) / *Salió* (money out, which then asks *¿A quién le enviaste esta plata?*) / *No es un movimiento*. E-mail keeps the earlier rule (an unknown mail that looks like money → *¿Fue un movimiento de plata?*).

### 3. Transfers between your own accounts: linked by Luca, confirmed by you
- Two alerts from **different institutions**, **same amount**, **within 15 minutes**, the money-out side on a transfer rail (Bre-B, Transfiya, PSE, ACH or an unstated transfer; **never a card purchase**) become **one transfer** — also when one half was inferred (§2).
- Por revisar asks: **"¿Pasaste $10 de Nequi a Lulo Bank?"**, under it *"Salieron de Nequi y llegaron a Lulo Bank con 1 minuto de diferencia."*, evidence *"Nequi: Envío de plata exitoso · Lulo: ¡Recibiste plata por Bre-B!, por el mismo valor"*. Answers:
  - **Sí, es entre mis cuentas** → confirmed transfer (not spending, not income); the route Nequi → Lulo Bank is learned and the next pair on it is saved on its own (*Lo que Luca aprendió* lists it; it can be forgotten). Toast **"Guardamos la transferencia de Nequi a Lulo Bank · Deshacer"** (8 s): *Deshacer* brings the question back and forgets a route this answer taught.
  - **No, son movimientos distintos** → split back (decision 0005 addendum AU2-1): money out of Nequi as spending (category asked next), money into Lulo as income.
  - This replaces *"¿Esta plata se movió entre tus cuentas?" / "Sí, son mías" / "No"* everywhere (Por revisar and the first-scan review).
- **A pair with an inferred half is always asked**, even on a learned route.
- **Two possible other halves (same amount, both in the window): Luca doesn't choose.** No pair is made; the money out asks *¿A quién le enviaste esta plata?*. If an unconfirmed pair was made a moment before the second candidate arrived, it is split back the same way. Answering *A otra cuenta mía* → {cuenta} folds that account's single matching arrival into the transfer (so the money isn't counted twice there); with two matching arrivals in that account, nothing is folded.

### 4. People who already have Luca
When the app opens (and in the background pass), alerts that an older version couldn't read and whose text is still kept (30 days) go through today's readers once more: those settled as *no money moved* or *unrecognized*, with no movement, never ones the user dismissed. Each is re-read once per reader revision (every parser's version + the inference's), so later reader improvements reach old alerts too. The owner's $10 Nequi alert will appear as the transfer question with Lulo's +$10.

### 5. Scalable by data
New languages, countries, currencies, wallets or verbs are rows in the inference's tables, not code. Exact parsers keep winning; an inferred format seen often is the signal to ask the owner for a real sample and write its exact parser.

## Consequences
- More items in Por revisar from banks without parsers, each with a clear question; none count in totals until answered.
- Measured on every real alert in luca-app (93 fixtures incl. promotions): 0 movements from the 20 that moved no money; 37 of 37 SMS/notification movements inferred with the right amount and direction. No SMS dump was available to re-measure on the owner's full inbox (the 2026-12-15 dump was deleted after anonymizing).
- Cost: a pair or inferred item can still be wrong; every answer is reversible (*No, son movimientos distintos*, *No es un movimiento · Quitar* with *Movimientos que quitaste*, *Deshacer*).

## Open questions for the owner
1. Should a learned route also save pairs where one half was inferred? (Recorded: no, always asked.)
2. Should money in inferred from a bank's own app be saved without asking (only money out asked)? (Recorded: no, always a draft.)
3. A sample of Lulo's money-in app notification (and other banks' money notifications) to write exact readers.

## Implementation status
Built in luca-app (2026-12-18, local commit, not yet on a phone): `nequi.notification` v2 + fixture `02.json`; `@luca/parsers` `inferMovement`/`inferredMovement` (tables `VOCABULARY`, `NO_MONEY`, `CURRENCIES`, `INSTITUTION_NAMES`), `NOTIFICATION_PACKAGES` moved there, `pairMovements` ambiguity rule + `pairCandidates`; `@luca/app` pipeline (inference for SMS/notifications, `<institution>.inferred` parser id, always draft, ambiguity + `unpairRival`, `readerRevision`, `rereadUnreadAlerts`), review (`inference` on alert items, `answerAlert({ direction })`, `foldArrival`); `@luca/db` `reopenUnread`/`repoint` adapters, `reopenPairQuestion`; Por revisar and the scan review copy. Phone checks pending.
