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

## Addendum (2026-12-18, owner bug): several mailboxes — Gmail and Outlook together, more than one Outlook
- **Status:** The fix is the owner's request (chat 2026-12-18: *"if a user already connected Gmail, the app doesn't allow them to connect Outlook too later, fix this"*); the choices below are **Recorded 2026-12-18; owner review pending**. Built on luca-app branch `notify-v3`, merged into main 2026-12-18.
- **What was wrong.** The code could hold one Gmail and one Outlook, but after onboarding nothing led there: Cuentas y fuentes listed the mailbox and only a small *Agregar fuente* (to the onboarding hub, where *Correo* already said *Conectado*), and every layer (settings, scan, background check, Detalle de fuente, notices) assumed exactly those two fixed ids, so a second Microsoft account had nowhere to go.
- **Affects:** `06-perfil/cuentas-y-fuentes` (new state `dos-correos`, *Conectar otro correo* row), `01-bienvenida/elegir-cuenta/conectar-fuentes/conectar-correo` (new state `varios-correos`), `conectar-fuentes` (Correo row), `06-perfil/cuentas-y-fuentes/detalle-fuente`, decision [0013](0013-local-notifications.md) *Background checks* (one cursor per mailbox), luca-app `@luca/app` `sources/mailboxes.ts`, `sources/{outlook,mail-background,senders}.ts`, `since.ts`, `@luca/db` `mailbox.ts`, `notices.ts`, app `adapters/microsoft.ts`, `app/(onboarding)/{correo,fuentes,escaneo}.tsx`, `app/cuentas.tsx`, `app/fuente/[key].tsx`, `scan/runner.ts`, `background/{mail,guide}.ts`, `lib/wipe.ts`.

1. **Any combination.** Gmail and Outlook can be connected together, in either order; connecting one never replaces another. **One Google account at a time** (Google's sign-in library on Android keeps one signed-in account per app; *Cambiar* switches it, as before). **Several Microsoft (Outlook/Hotmail) accounts**: each sign-in through Microsoft's account picker becomes its own mailbox. Signing in again with an account that is already connected reconnects that mailbox (same last read, same switches) instead of adding a copy; a mailbox connected by an older version learns its address with one silent token refresh before that comparison.
2. **Each mailbox is its own source.** Ids `gmail`, `outlook` (the first Microsoft account — the id older versions used, so nothing migrates) and `outlook-2`, `outlook-3`… (listed in the phone-only setting `source.outlook.extra`). Per mailbox: connection flag, address (`source.<id>.email`, new for Outlook, read from Microsoft's ID token), last-read cursor, background marks (*reconnect*, *too many*, throttle back-off), sender switches, refresh token in the secure store, and the alerts it read (`alert_inbox.mailbox`). Connection state and cursors stay on the phone (never synced), as before. The first mailbox's sender switches still sync; switches of `outlook-2…` stay on the phone (another phone may number its accounts differently).
3. **Scans and the background check** read every connected mailbox, one card / one pass each, with its own cursor (*Buscar movimientos nuevos* reads all of them; `cursorAfterScan` per mailbox). One mailbox failing (needs reconnecting, throttled, too much mail) never stops or moves the others.
4. **Screens.** Cuentas y fuentes: one row per mailbox (name, address, last read) and *Conectar otro correo* (Gmail, Outlook o Hotmail) right after them, always. Conecta tu correo with a mailbox connected: *Tus correos* (each address; Gmail keeps *Cambiar*) and *Conectar otro* (Gmail while none is connected, *Otra cuenta de Outlook o Hotmail* always, Otro correo). Conectar fuentes: the Correo row names the connected mailboxes and still opens Conecta tu correo. Detalle de fuente is per mailbox and shows its address; **Desconectar disconnects only that mailbox** (its token is deleted; the others keep reading); *También borrar* counts only what came from it (alerts older versions saved without a mailbox count only when it is the only mailbox). *{Gmail|Outlook} se desconectó* names the address when there are several.

## Addendum (2026-12-20, owner bug): mail after Cerrar sesión and a restore — ask to reconnect, never fail silently
Status: Accepted 2026-12-20 (owner, chat). Built in luca-app (0.7.6, not on a device yet).

**What happened.** After *Cerrar sesión* and signing in again (backup restored), Gmail was no longer read and Luca never said so. Cause: Cerrar sesión runs *Borrar todos mis datos* on the phone, which revokes Luca's Gmail access at Google and deletes Outlook tokens; mail connections are phone-only settings (never synced, `sync/policy.ts`), so the restore brought back movements and alert markers but no connected mailbox; onboarding after a restore goes straight to Inicio; and the background check skips mailboxes that aren't connected, so no `reconnect` mark, no notice, nothing in Detalle de fuente. Separately, a foreground scan that found Gmail's token gone only showed the error on the scan card, without the mark.

**Rules.**
1. **Cerrar sesión keeps revoking the mail** (signing out of Luca ends its access to your mail) and says so in its sheet: *"También desconectamos tu correo; al volver te pediremos conectarlo otra vez."* (`06-perfil/cuenta#cerrar-sesion`; the sheet's copy was extended by the 2026-12-21 addendum below).
2. **After a restore**, every mailbox the old install read (the restored alert markers keep their mailbox) that isn't connected on this phone gets the same `reconnect` mark a revoked token gets. That one mark drives three places, once: the *"{Gmail} se desconectó"* notice (inbox + phone notification), Inicio's banner *"Vuelve a conectar tu correo para seguir leyendo tus alertas."* with one *Reconectar {buzón}* per mailbox and *Ahora no* (`02-inicio#volver-a-conectar`), and Detalle de fuente *desconectada · Reconectar*. The address isn't known after a restore (never synced), so the copy names the provider. Alerts older than the mailbox column (before 2026-12-16) carry no mailbox and can't be told apart.
3. **Any missing or revoked token**, found by the 15-minute background check or by a scan in the foreground, sets the mark once (the first time is kept): the notice and banner fire once, not on every failed read. A network failure never marks (offline is not revoked).
4. **Reconnecting** (Conecta tu correo) clears the mark, the banner, the notice and the desconectada state; a restored Outlook mailbox is filled by the next Microsoft account connected (the first free slot), so several restored Outlook accounts are asked one by one. *Ahora no* hides only the banner until another mailbox gets a new mark.

## Addendum (2026-12-21, owner report): SMS and bank-app notification reading after Cerrar sesión and a restore
Status: Accepted 2026-12-21 (owner reported 2026-12-21, approved). Built in luca-app (not on a device yet).

**What happened.** Signing out and back in also turned off the reading of bank SMS and bank-app notifications, and nothing asked to turn it back on. Causes: (a) Cerrar sesión runs the phone wipe, which switches the Android readers off (empty bank-app allowlist, both sources off) and deletes every setting; the two switches (`source.sms`, `source.notifications`) were phone-only, so the restore brought them back off; (b) the wipe switched the native readers off behind the app's own caches, so even switches that came back on compared equal to what the app thought it had sent and never reached the readers until Luca was closed and opened again. The Android permissions themselves (SMS, notification access) are not removed by Cerrar sesión: only the user can remove them, in Android's settings.

**Rules.**
1. **The on/off choice travels with the backup.** The two global switches (only those) join the sync allowlist, so a restore keeps what the user chose; *Dejar de leer* on one phone is the account's choice too. Whether a phone has the Android permission is never synced: it is checked on the phone.
2. **After a restore**, for each of the two sources:
   - **on + the permission is still granted on this phone** → reading resumes at once, nothing is asked;
   - **on + the permission is missing** (another phone, or removed in Android's settings) → a restore mark (phone only);
   - **absent** (a backup made by a version before this rule) **but the restored alert markers show that channel was read** → a mark too: Luca never turns a source on without the user, one tap does it;
   - **off on purpose** (*Dejar de leer*) or never used → nothing.
3. **One card on Inicio, never several banners.** Mailboxes to reconnect (2026-12-20 addendum) and the sources to turn back on share Inicio's warning card, each with its own action: mail only → `02-inicio#volver-a-conectar` (unchanged copy); phone readers only → `02-inicio#volver-a-activar` *"Vuelve a activar la lectura de tus alertas."* + *"Luca dejó de leer las notificaciones de tus bancos y tus SMS en este celular."*; both → `02-inicio#reconecta-todo` *"Reconecta lo que Luca leía."* + *"Luca dejó de leer Gmail, las notificaciones de tus bancos y tus SMS en este celular."* Actions: *Reconectar {buzón}* (Conecta tu correo), *Activar notificaciones* / *Activar SMS* (the existing permission screens, which finish at once when Android still has the permission), *Ahora no* (hides the card until something gets a new mark). Turning a source on, *Dejar de leer*, or granting the permission straight in Android's settings clears its part of the card. No phone notification for these marks: they are only set while Luca is open, right after the restore.
4. **Detalle de fuente** (`detalle-fuente#sin-permiso`) for a restored source without the permission says *"Lo tenías activo en tu respaldo, pero este celular todavía no le da el permiso a Luca. Sin él no registramos tus {SMS nuevos|notificaciones nuevas}."* with *Activar permiso*.
5. **Cerrar sesión's sheet** (`06-perfil/cuenta#cerrar-sesion`) now ends: *"También desconectamos tu correo y pausamos la lectura de tus SMS y notificaciones; al volver, Luca la retoma y te pide lo que haga falta."*
6. **Wiping resets the app's own record of what the readers were sent**, so a later sign-in reaches them at once.

**Other phone-only settings checked (2026-12-21).** Notificaciones switches, styles and timings (`notify.*`) already sync, so the 15-minute background check (unregistered by the wipe) is registered again by the first notification pass after the restore (it is wanted while any notice type or source is on). Not changed, by design or visible to the user: Apariencia (`ui.scheme`, `ui.mode`) returns to Bosque · Automático; the AI engine choice, key and downloaded model (`ai.*`, per phone by 0011) are gone, so Cuéntale uses Luca's reader until an engine is chosen again in Perfil; the crash-report answer and the Google-dictation notice are asked again once; `scan.reading_since` falls back to the oldest alert; the statement password is asked again. Noted for later: the movement-notice cursor starts empty after the wipe, so restored alerts received in the last 24 h could be notified again on this phone.

## Addendum (2026-12-21, quality audit): the SMS and notification switches belong to each phone
Status: Accepted by the owner on 2026-12-22 ("Yes to all", chat); recorded 2026-12-21. Replaces only the last part of rule 1 of the previous addendum (*"Dejar de leer on one phone is the account's choice too"*): with two phones in use, turning reading off on one stopped it on the other without saying so, and its alerts were lost.

1. **Each phone has its own switch.** *Dejar de leer* stops only the phone where it was tapped.
2. **The backup remembers, only for a restore,** whether some phone of the account was reading each source. A phone that signs in without a switch of its own takes it, so reading still comes back after *Cerrar sesión* exactly as in rules 2 to 6 above. The note says "off" only when the last phone that was reading turned it off.
3. **Versions 0.7.7 to 0.7.9** sent the switch itself. A newer phone accepts it only while restoring, and never sends it.

## Addendum (2026-12-21, quality audit round 1): what a scan and a sign-out may skip
Status: Recorded 2026-12-21; owner review pending. Findings in the [quality audit](../audits/2026-12-21-quality-audit.md).

1. **A scan never jumps over unread mail (REL-19).** The mailbox's last-read mark moves only when the scan's range starts at or before it. If the range starts later, the mark stays, the background check reads the days in between, and the *demasiados correos* notice stays until they are read.
2. **Signing out says what would be lost (REL-18).** The text of an alert never leaves the phone, so alerts still waiting for an answer in Por revisar are lost with *Cerrar sesión*. The sheet says how many and offers *Responder ahora* first (`06-perfil/cuenta#cerrar-con-pendientes`).
3. **An alert left unanswered on another phone can be asked again here.** The marker of an alert *Por revisar en tu otro celular* blocked reading it forever. If this phone reads the real alert again (mail, SMS, scan) and it has no movement yet, it takes the marker's place and is asked here. Answering on either phone settles it on both. Refines [0014](0014-account-sign-in-and-sync.md)'s "read once" rule for this case only.

## Addendum (2026-12-22, quality audit round 2): a short scan starts the automatic reading again
Status: Recorded 2026-12-22; owner review pending. Finding R2-11 in the [quality audit](../audits/2026-12-21-quality-audit.md). Refines point 1 of the previous addendum.

1. **After *demasiados correos*, any scan up to today starts the automatic reading again**, also one that begins after the last read (*Este mes*). The days in between are remembered as not read, so nothing is skipped in silence: Detalle de fuente names them (`detalle-fuente#dias-sin-leer`: *Quedaron correos sin leer del {día} al {día}*) until a scan covers them. A scan that covers part of them shortens them.
2. **The button brings the dates.** From *demasiados* and *dias-sin-leer*, *Buscar movimientos nuevos* opens the range with the missing dates already chosen.
3. **Without the *demasiados* mark nothing changes:** the background check can read those days itself, so the last-read mark stays where it was.
4. **A slow connection goes forward (R2-18).** An email already stored is not downloaded again, so each background check continues where the last one ran out of time.

## Addendum (2026-12-22, quality audit round 3): a scan that reaches its limit says what it didn't read
Status: Recorded 2026-12-22; owner review pending. Finding R3-08 in the [quality audit](../audits/2026-12-21-quality-audit.md). Refines the previous addendum.

A scan that reaches its limit of emails counts from the oldest one it really read, not from the first day that was asked. After *demasiados correos*, the days it didn't reach stay named in Detalle de fuente until a scan covers them. Without that mark, the last-read mark stays where it was and the background check reads them.

## Addendum (2026-12-22, quality audit round 4): every scan that reaches its limit names the rest
Status: Recorded 2026-12-22; owner review pending. Finding R4-11 in the [quality audit](../audits/2026-12-21-quality-audit.md). Refines the previous addendum.

The days a scan was asked for and didn't reach are named in Detalle de fuente (`detalle-fuente#dias-sin-leer`) until a scan covers them, also on the first scan of all and without *demasiados correos*. Only days the background check still reads by itself are left out. If the user had already read those days in an earlier scan, they are named again: Luca can't tell. Days more than 12 months old are not named, because the range can't be chosen.

## Addendum (2026-12-22, final review): no scan without something to read, and the internet only when it was the internet
Status: Recorded 2026-12-22; owner review pending. Finding R5-02 in the [quality audit](../audits/2026-12-21-quality-audit.md).

1. **With only notification access there is no scan.** Notifications bring nothing from before, so *Continuar* in Conectar fuentes ends the setup and opens Inicio. A scan needs a mailbox or, in test APKs, SMS. If one is asked for with nothing to read, Conectar fuentes opens.
2. **Inicio with no movements says what it waits for.** Only notifications: `02-inicio#esperando-notificaciones`, with *Conectar correo* for what came before. A mailbox or SMS: `#esperando-correo`, with *Elegir fechas*. Nothing connected, or every permission denied: `#vacio`, as before.
3. **No bank app on the phone.** Android doesn't let Luca see which apps are installed, and asking for it is one more permission to explain to Google Play. The card names the case without claiming it.
4. **Why a scan failed.** No connection: *Revisa tu internet* (`primer-escaneo#sin-internet`), also when Gmail could not be restored because of that, which used to read *Gmail se desconectó*. Lost permission: *Reconectar*. Anything else: *No pudimos leer tus alertas. Espera un momento e inténtalo de nuevo.* (`#fallo`).
