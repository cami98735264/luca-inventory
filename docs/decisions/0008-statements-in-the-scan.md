# 0008. Statements read during the scan

- **Status:** Accepted by the owner on 2026-12-16 ("Reading statements during the scan: yes").
- **Affects:** `conectar-fuentes/primer-escaneo` (new state `clave-extractos`, a statement step in each source card), `conectar-fuentes/saldos` (balances prefilled from statements), Privacidad y datos, the Gmail/Outlook queries, `docs/launch/` (privacy policy, Gmail verification), `luca-app` (`@luca/parsers` statement readers, `@luca/app` sources, a PDF adapter).

## Context
Decision 0005 lets a bank statement set an account's balance. The owner's own mailbox showed that statements already arrive by email every month as password-protected PDFs (Nu, RappiCard, RappiCuenta, AV Villas, Davivienda, Global66), and that Colombian banks use the holder's document number as the password. Asking the user to download and upload them is friction the scan can remove.

## Decision
1. **What is read.** While scanning a mailbox (first scan and later syncs), each source also lists emails from known statement senders that have a PDF attachment, in the same date range. A statement for November usually arrives in early December, so the default range (1st of this month → today) already finds last month's statement.
2. **Where.** On the phone, like alerts. The PDF is downloaded, opened with pdf.js and turned into text; the statement readers (`@luca/parsers`, written from real anonymized statements only) extract the balance and its date. **The PDF and its text are not stored**: only the resulting balance anchor and the issuer and date it came from.
3. **Password.** The first locked statement opens the sheet *Tus extractos tienen clave* (state `clave-extractos`): it explains why, asks for the **número de documento**, and says where it is kept. It is saved **encrypted only on this phone** (Android Keystore through the secure store), never synced, never in the backup, never sent anywhere, and can be deleted in *Privacidad y datos*. *Ahora no* skips statements; the scan continues. A wrong number asks again.
4. **Which balance wins.** A statement's balance becomes the account's anchor (source `statement`, true at the end of its last day, Bogotá time) **unless the account already has a newer anchor**. A balance the user typed after that date is never overwritten. Tus saldos de hoy then shows it prefilled: *Del extracto del 30 nov* (state `certificado`).
5. **Progress.** Each source card shows the statements as a step (*2 extractos leídos: Nu y AV Villas*, or *3 extractos con clave* while waiting for the password).
6. **Unknown documents.** A PDF no reader understands is ignored (not stored, not shown). Readers are added only from real, anonymized documents.

## Implementation notes (2026-12-16, luca-app)
- Built for the web build and checked: pdf.js + `layoutText` gives the same balances as `pdftotext -layout` on all 37 readable statements in the owner's mailbox.
- **Android (2026-12-15, emulator):** Hermes can't run pdf.js, so it runs in a hidden WebView loading pdf.js from the APK's assets (no network). Tested on the owner's mailbox: 9 statements found, a wrong number asks again, the right one opened all 9 and set 10 balances (AV Villas gives account and card).
- **Accounts:** a statement's digits often differ from the alerts' (card vs account number), so when the institution has a single account of that kind the statement uses it instead of creating a second one.
- **Importar extracto (2026-12-16):** a PDF picked from the phone's files goes through the same path (`readStatements`: saved number first, the same sheet with *Recordarlo en este celular* unticked, newer-anchor rule 4). Only balances: movements in a statement are not read yet, so the review states of `importar-extracto` (`revision`, `confirmar-quitar`, `ya-los-tenias`) wait for statement movement readers. Web uses a file input; Android needs `expo-document-picker` in the build (looked up at run time, so the entry stays hidden in a build without it); installed in luca-app 2026-12-16, not yet checked on a device.
- **Card statements:** the balance read is what the statement bills ("Pago total", "Saldo total"), not installments still to be billed, so a card with cuotas can owe more than the anchor says. The user can correct it in Tus saldos de hoy.

## Consequences
- Gmail query and Outlook filter include statement senders (financial senders only, as today).
- Privacy policy and Gmail verification text: statements' PDFs are read on the phone for the balance; the document number is stored encrypted on the phone only.
- Open technical work: pdf.js runs directly on the web build; on Android it runs inside a hidden WebView (no network), so both platforms share one parser and one text-layout routine. The Android path needs a device test.

## Addendum (2026-12-16, [0015](0015-balance-checkpoints.md), accepted)
A statement's balance is now kept as a **checkpoint** even when the account has a newer one (it explains an earlier period without changing today). A statement dated more than 7 days before the first day Luca read is *desactualizado*: not counted in Saldo total and not prefilled in Tus saldos (`saldos#extracto-viejo`).

## Addendum (2026-12-17, full audit): statements after the alerts (AU1-9)
- **Status:** Recorded 2026-12-17; owner review pending.
- The scan reads every source's alerts first and looks for statements at the end, so a locked statement waiting for the document number never holds up Outlook or SMS. While the password sheet waits, Inicio's scan banner says *Tus extractos tienen clave · Abrir* (back to the scan), so a dismissed notification doesn't leave the scan stuck on "Leyendo…". *Ahora no* still skips them; they can be opened later from Tus saldos de hoy.
