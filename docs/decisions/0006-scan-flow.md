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
- Each row: checkbox, merchant, bank · time, amount, category (a suggestion, editable). Tapping the row (not the checkbox) opens a sheet to **edit** amount, description, category and account, and to **add details** (a note, *Es un préstamo*, split later).
- Doubtful movements (decision 0005 cases: first card payment of a route, money sent by transfer, card payment with no source) show their question inline with quick answers. Answering is optional: if saved unanswered, they go to Por revisar.
- *Agregar un movimiento que falta* opens Agregar movimiento.
- **Guardar {m} movimientos** confirms the selected ones. Deselected ones are **dismissed**: never counted, and remembered so the next scan doesn't bring them back. Their alert text follows decision 0004 (deleted after 30 days).
- Leaving the review without saving loses nothing: the movements stay pending and the next review (or a new scan) lists them again, since their alerts were already read.
- Then Tus saldos de hoy (decision 0005).

## Consequences
- 0005's "first scan reads 90 days" is replaced by the chosen range (default this month). Later automatic reads (new alerts) are not reviewed in bulk. They are saved as before, with doubtful ones in Por revisar.
- Data model: movements from a scan are created as `pending_review` with a `scan_id`. Guardar turns the selected ones into `confirmed`, or `draft` if a question is unanswered, and the rest into `dismissed`. `dismissed` rows keep their `alert_hash`, so a rescan skips them.
- Sources report progress (`onProgress({source, step, done, total, waitSeconds})`) and accept a date range (`after`, `before`) instead of a day count.
- New screens: `conectar-fuentes/rango-escaneo` (states `default`, `personalizado`), `conectar-fuentes/revisar-escaneo` (states `default`, `editando`). `primer-escaneo` states become `escaneando`, `pausa`.
