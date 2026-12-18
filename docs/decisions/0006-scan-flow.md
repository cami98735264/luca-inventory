# 0006. Scan flow: date range, live progress, review before saving

- **Status:** Accepted. Requested by the owner on 2026-12-15 after the first real scans (Gmail took about 2½ minutes behind a "Buscando…" message with no progress).
- **Affects:** `01-bienvenida/elegir-cuenta/conectar-fuentes` (Continuar), new screens `conectar-fuentes/rango-escaneo` and `conectar-fuentes/revisar-escaneo`, `primer-escaneo` (states), decision 0005 (first scan length, where drafts are answered), `luca-app` (`@luca/app` sources and pipeline, mobile onboarding).

## Context

- A first scan reads every bank email in the range one by one. Gmail limits how fast one account can be read (per-user quota), so a 90-day scan takes minutes. A spinner and "Buscando…" for that long looks broken, and people leave.
- 0004/0005 saved what the pipeline understood directly as movements, and sent only doubtful ones to Por revisar. The owner wants to see and approve everything from the first scan before it lands in their history.
- Most people's money runs in monthly cycles (salary, rent, card due dates), so "this month" is the most useful starting point, and a short range is fast.

## Decision

### 1. ¿Qué fechas leemos? (`conectar-fuentes/rango-escaneo`)
- Shown after Conectar fuentes → Continuar, before the scan.
- **Default: from the 1st of the current month to today.** Quick options as chips: *Este mes* (default), *Desde el mes pasado*, *Últimos 3 meses*, *Personalizado*. *Personalizado* opens a calendar sheet to choose *Desde* and *Hasta* (Hasta defaults to today; no future dates; at most 12 months back).
- Shows an honest estimate that grows with the range ("Toma cerca de 1 minuto" for this month), and that more months can be read later from Perfil → Cuentas y fuentes.

### 2. Live progress (`primer-escaneo#escaneando`, `#pausa`)
- One card per connected source (Gmail, Outlook, SMS, notifications) with its own steps: *Conectado* → *Buscando correos de bancos* (with the count found) → *Leyendo {n} de {total}* (progress bar) → *Listo*. Sources run one after another; waiting ones say *En espera*.
- An overall bar and a counter of movements found so far, plus the last few movements understood, appearing live (merchant, bank and amount), so the wait shows results as they arrive.
- **Rate limits are shown, not hidden:** when Gmail asks Luca to slow down, the card says *Gmail nos pidió ir más despacio · seguimos en {s} s* (state `pausa`). The scan never fails on that.
- *Seguir en segundo plano* lets the user leave; a notification says when it's ready (and when the statements need the document number). *Cancelar* keeps what was already read and goes to the review. Built and tested on the emulator 2026-12-15. A scan that finds nothing new shows `revisar-escaneo#sin-nuevos`.
- Statements found in the same mailbox are read too, for balances ([0008](0008-statements-in-the-scan.md)); a locked one asks once for the document number (state `clave-extractos`).
- When everything is read, it goes straight to the review. The old `listo` summary is removed: its counts now head the review.

### 3. Revisa lo que encontramos (`conectar-fuentes/revisar-escaneo`)
- Every movement from the scan, grouped by day, **all selected by default**. The header shows *{n} movimientos · {m} seleccionados* and lets you select or deselect all; account chips filter the list.
- Each row: checkbox, merchant, bank · time, amount, category (a suggestion, editable). Tapping the row (not the checkbox) opens a sheet to **edit** amount, description and category (the account is shown, not edited), and to **add details** (a note, *Es un préstamo*, split later).
- Doubtful movements (decision 0005 cases: first card payment of a route, money sent by transfer, card payment with no source) show their question inline with quick answers. Answering is optional: if saved unanswered, they go to Por revisar.
- *Agregar un movimiento que falta* opens Agregar movimiento.
- **Guardar {m} movimientos** confirms the selected ones. Deselected ones are **dismissed**: never counted, and remembered so the next scan doesn't bring them back. Their alert text follows decision 0004 (deleted after 30 days).
- Leaving the review without saving loses nothing: the movements stay pending and the next review (or a new scan) lists them again, since their alerts were already read.
- Then Tus saldos de hoy (decision 0005).

## Consequences
- 0005's "first scan reads 90 days" is replaced by the chosen range (default this month). Later automatic reads (new alerts) are not reviewed in bulk. They are saved as before, with doubtful ones in Por revisar.
- Data model: movements from a scan are created as `pending_review` with a `scan_id`. Guardar turns the selected ones into `confirmed`, or `draft` if a question is unanswered, and the rest into `dismissed`. `dismissed` rows keep their alert link (`alert_id`, `source_ref_hash`; the alert stays in `alert_inbox`), so a rescan skips them.
- Sources report progress (`onProgress({source, step, done, total, waitSeconds})`) and accept a date range (`after`, `before`) instead of a day count.
- New screens: `conectar-fuentes/rango-escaneo` (states `default`, `personalizado`), `conectar-fuentes/revisar-escaneo` (states `default`, `editando`). `primer-escaneo` states become `escaneando`, `pausa`.

## Addendum (2026-12-16, audits D-A-01, A-09)
A scan left with *Seguir en segundo plano* shows on Inicio as a banner above Saldo total: "Leyendo tus alertas… {n} movimientos encontrados hasta ahora. Ver" (back to `primer-escaneo`), then "Terminamos de leer tus alertas. {n} movimientos para revisar antes de guardarlos. Revisar" (to `revisar-escaneo`) until the review is opened; a source that failed reads "No pudimos sincronizar Gmail. Tus movimientos del correo pueden estar incompletos. Reconectar" (`02-inicio#escaneando`, `#escaneo-listo`, `#error-sincronizacion`). Built in luca-app (`components/ScanBanner.tsx`) from the in-memory scan state: Gmail and Outlook are only read during scans, so the error is not kept after the app closes (no background sync yet).

## Addendum (2026-12-16, UX audit batch A: errors, empty scans, answers in the review)
- **A source that fails** (D-A-37, `primer-escaneo#error-fuente`): its card says why — "Gmail se desconectó." or "Se cortó el internet." — and "Lo que ya leímos queda para revisar"; the other sources go on and the review follows. **Every source failed** (A-11, `#error`): a disconnected mailbox or removed permission → "No pudimos leer tu correo. Gmail se desconectó…" with *Reconectar Gmail* + *Intentar de nuevo*; otherwise "No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo." with *Intentar de nuevo* (same dates). A wrong document number for the statements shows the error under the field (`#clave-incorrecta`).
- **No bank alert at all** (D-A-35, `revisar-escaneo#sin-alertas`): "No encontramos alertas de bancos… Tu banco puede avisar por SMS o a otro correo." with *Elegir otras fechas*, *Conectar otra fuente*, *Ir a mi inicio*; `sin-nuevos` stays for "everything was already saved". The app tells them apart by the number of bank alerts the scan found.
- **Answers in the review:** *A otra cuenta mía* opens "¿A cuál de tus cuentas?" right there and Guardar saves the transfer (or card payment) to that account, so Por revisar doesn't ask again (A-29; `ReviewDecision.toAccountId`). The edit sheet has *Cancelar* and asks "¿Descartar los cambios?" when something changed (D-A-34); clearing the category clears it (A-33). Day totals count only selected, answered rows; own-account moves show as ⇄ (D-A-31, D-A-36).
- Rango: estimates read "aprox. n min" and the onboarding shows no "Paso n de m" counter (A-50, D-A-51).
- **Decided (owner 2026-12-16, audit A-33):** the review sheet keeps the movement type and the account out on purpose; the type comes from the inline question, and both are changed after saving, in the movement (Movimientos › the movement).

## Addendum (2026-12-16): Guardar solo mis cuentas ([0015](0015-balance-checkpoints.md), accepted)
The scan's main value is finding accounts and alert sources. The review gets *Guardar solo mis cuentas* (`revisar-escaneo#solo-cuentas`): keeps the detected accounts, dismisses every movement (recoverable in *Movimientos que quitaste*) and continues to Tus saldos de hoy. Tus saldos now follows **every** scan that found an account, even when nothing was saved (before, a review that saved nothing went straight to Inicio). The first day read is kept (`scan.reading_since`, phone only) so an older statement isn't taken as today's balance.

## Addendum (2026-12-17, full audit): one copy of each alert, the review survives anything (AU1-1, 2, 3, 5, 6, 7, 15, 16, 17, 18, 20)
- **Status:** Recorded 2026-12-17; owner review pending.
- **Same alert, two readers (AU1-1, AU1-20).** A bank SMS caught live and read again by a scan, or a bank app that re-posts its notification, is one alert: same channel, sender and text within a window — 12 h when the text states the time of day ("Hora 10:15" names one event; a phone that was off gets the SMS late), 2 minutes when it doesn't (two identical real purchases must both count). The Android SMS reader also stamps SMS with the same clock as the live receiver (the network's time). On app open, copies older versions saved go to *Movimientos que quitaste* (recoverable), like the late-email repair.
- **A scan's alerts wait for its review (AU1-2).** What a scan reads is held for that scan: a live SMS, the background check or the next app start never turns it into counted movements. If Luca is closed mid-scan, the next open moves the held alerts to the review.
- **The review is always reachable (AU1-5, AU1-6).** Inicio shows "{n} movimientos esperan tu revisión · Revisar" whenever movements wait for review (from the data, not from the running scan), and the scan's notification opens the review even after Luca was closed. During onboarding, *Seguir en segundo plano* lands on Inicio with that banner instead of Bienvenida; onboarding is still completed by Guardar.
- **One scan at a time (AU1-15).** Starting another scan while one runs opens the running one (`primer-escaneo#ya-leyendo`); Guardar applies only the movements the review showed.
- **No silent limits (AU1-3, AU1-7).** Scans read the whole range (Gmail up to 3.000 bank emails; Outlook lists sender + date of up to 30.000 messages, because Graph can't filter by sender domain together with a date filter, and opens only the bank ones). A limit reached is said on the card (`primer-escaneo#limite`). The mailbox's "last read" moves to now only when the range reaches today; a past range moves it to the range's end, so the background check reads the gap.
- **Cancelar (AU1-16)** shows *Cancelando…* at once and cuts a rate-limit wait short. Opening the scan or the review without dates (old notification, link) never crashes: the scan screen shows the running scan or goes to the range; the review uses its movements' own dates (AU1-17). Cross-channel de-duplication no longer depends on which channel arrived first (AU1-18).

## Addendum (2026-12-18): what the account already had before the range ([0015](0015-balance-checkpoints.md) addendum)
- **Status:** Accepted by the owner on 2026-12-18 ("yes to all"), with the 0015 addendum.
- When the user saves a real balance in Tus saldos after the scan, Luca also keeps the account's balance on the first day of the range (real balance − the movements read), and says it in one line under the amount: *"$200.000 de esto lo vio Luca en tus movimientos; $2.150.000 ya estaban antes del 1 dic."* Skipping (*Ahora no*) saves nothing and loses nothing. Users who passed the scan before this rule get the *Unir lo de antes* suggestion on Inicio. Details and reasons in 0015.
