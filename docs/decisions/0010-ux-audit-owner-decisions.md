# 0010. Owner decisions from the UX audit

- **Status:** Accepted by the owner on 2026-12-15 (all 18 proposals: "Yes").
- **Affects:** `02-inicio` (eye, tips), `02-inicio/notificaciones`, `02-inicio/por-revisar`, `02-inicio/prestamos`, `01-bienvenida/…/rango-escaneo`, `03-movimientos/agregar-movimiento` and its import flow, `05-estadisticas`, `06-perfil` (new `categorias` and `lo-que-luca-aprendio`), `06-perfil/cuentas-y-fuentes/detalle-fuente`, `06-perfil/cuenta` (+ `codigo-recuperacion`), `06-perfil/privacidad-y-datos`, the forwarding-address screen, the data model, `luca-app`.
- **Principles:** [UX principles](../design/ux-principles.md) P1, P2, P3, P11, P12. Findings: [UX audit 2026-12-15](../audits/2026-12-15-ux-audit.md).

## Context
The audit of 2026-12-15 left 18 findings that needed a product choice. The owner approved every proposal. On disconnecting a mailbox (D-B-45) he added: *"some users may only want to start listening for their movements from scratch, with no import before."*

## Decision
Copy is es-CO, "tú". Every removal offers *Deshacer* or asks first (P2).

### Control over what Luca learns (P1, P12)
1. **Lo que Luca aprendió** (new, Perfil; D-A-12, D-B-01, A-25). Two lists: *Categorías* ("Rappi → Domicilios", from your corrections) and *Pagos de tarjeta* ("Lulo ahorros → RappiCard"). Each row shows how many movements it applied to and can be deleted (Deshacer). Deleting a rule changes nothing already saved; it only stops future automatic use. Changing a category chip on a movement still creates the rule, and now says so in a toast: "Luca recordará: Rappi → Domicilios · Deshacer".
2. **Categorías** (new, Perfil; D-B-02). Lists default and custom categories by type. Rename, change icon, hide (a hidden category leaves the pickers; its movements keep it), add a custom one. Defaults can't be deleted, only hidden; a custom one can be deleted when unused, otherwise hidden.
3. **Loans** (D-A-19, A-28). A loan opens a detail with *Editar* (person, amount, date, from-account) and *Eliminar préstamo* (confirm; its repayments go back to plain income/expense). **Agregar movimiento** gets the type *Préstamo* (D-B-10): "Presté" / "Me prestaron", person, amount, account.

### Things that can't be undone today (P1, P2)
4. **Movimientos que quitaste** (D-A-32). Movements left out of a scan or removed in Por revisar are kept as `dismissed` (still hidden, still not counted) and listed in Perfil → Cuentas y fuentes → *Movimientos que quitaste*, each with *Recuperar*. The 30-day alert-text rule (decision 0004) still applies; the movement row stays.
5. **Por revisar** (D-A-15). Every item, of any type, has *No es un movimiento · Quitar* (duplicates, junk) with Deshacer, and goes to item 4.
6. **Ocultar montos** (D-A-02). The eye on Inicio hides every amount in the app ("$ •••••") until tapped again; the choice persists. Same switch in Perfil → Apariencia.

### Ways in (P3)
7. **Inicio tips** (D-A-07). Tapping a tip opens Movimientos filtered to the movements behind it; each tip has *Ocultar* (Deshacer) and *No mostrar este tipo*.
8. **Notificaciones** (D-A-09). Each notice opens its screen (movement, budget, Estadísticas, card). Notice types without a screen are dropped.
9. **Suscripciones** (D-B-24). The Estadísticas tile opens the list of detected subscriptions (name, amount, next date, account); each has *No es una suscripción* (Deshacer), which stops detecting it.

### Imports and sources (P1, P11)
10. **Solo desde hoy** (owner's addition). The date range offers *Desde hoy, sin traer nada de antes*: no scan; Luca only reads alerts that arrive from now on.
11. **Disconnecting a mailbox** (D-B-45). The confirmation has an unticked checkbox *También borrar los N movimientos que vinieron de Gmail*. With it ticked, those movements are deleted (with their alert text); learned rules stay. It says Google's permission is revoked too.
12. **Which banks are read** (D-B-42). Detalle de fuente lists every sender Luca reads (grouped by bank, including RappiCard and statements), each with a switch *Leer correos de Nequi*. Off = the next scans skip it; nothing saved is removed.
13. **Statement password** (D-A-39). Asked the same way in the scan and in Importar extracto, with a checkbox *Recordarlo en este celular* (ticked by default in the scan, unticked in the import). Forgetting stays in Privacidad y datos.
14. **Importar extracto** (D-A-40). After reading, the same review list as the scan (all ticked, editable, untick to leave out; the leave-out confirmation applies).
15. **Forwarding address** (D-A-49). States *Esperando tu primer correo* (with what to check) and *Recibido*; a switch *Dirección activa* turns it off later (incoming mail is then rejected).

### Account and privacy (P11)
16. **Eliminar mi cuenta** (D-B-35). Two choices: *Solo la cuenta y el respaldo en la nube* (Luca keeps working on this phone, local-only) or *Todo* (goes to Borrar todos mis datos).
17. **Código de recuperación** (D-B-36). Luca never stores the code, so it can't show it again. The screen says "Lo guardaste el 14 dic" and offers *Crear un código nuevo* (confirm; the old one stops working; the backup is re-encrypted — until sync phase 3 only the key copy is re-wrapped, so the copy no longer promises re-encryption: [0014](0014-account-sign-in-and-sync.md) §9).
18. **Borrar todos mis datos** (D-B-59). Lists everything: movements, accounts, rules, budgets, saved document number, AI key, downloaded AI model, AI consents, mailbox permissions (revoked), backup. Says crash reports already sent stay at Sentry until its retention period deletes them.

## Details settled while designing
- **Deleting a loan** turns its own movement into a plain *Gasto · Otros* / *Ingreso · Otros ingresos* and each abono into the opposite plain type; the confirmation points "won't be paid back" to *Ya no me lo va a pagar*. A loan entered by mistake leaves its movement, deleted from Movimientos.
- **Deshacer on "Luca recordará"** removes only the rule; the movement keeps the category you picked.
- **Fiado** (built 2026-12-16; storage in [0001](0001-loans-between-people.md), *Details settled while designing*): *Me prestaron* asks *¿Qué recibiste?* — *Plata* (the account it arrived in) or *Algo fiado* (no account, a category). Fiado saves an expense in that category today plus the debt; paying it later is an abono and isn't counted again (`agregar-movimiento#prestamo-fiado`).
- **Hidden tip types** come back from Perfil → Notificaciones → *En Inicio* → *Consejos que ocultaste* → *Mostrar otra vez*; the *Consejos* switch turns every tip off.
- **Reenvío a Luca** appears as a source row in Cuentas y fuentes once the forwarding address exists, and opens its Detalle de fuente.
- **Recuperar** sends a movement removed from Por revisar back to Por revisar; one left out of a scan is saved and counts.
- **Senders** in Detalle de fuente are the ones the parsers really read (no Bancolombia or DaviPlata until real alerts exist); the importar-extracto example uses Davivienda for the same reason.
- **Notificaciones:** no notice type was dropped; every type now has a screen (Suscripciones made the last one possible). New notice *Gmail se desconectó*.

## Implementation status (luca-app, 2026-12-15)
- **Built:** Lo que Luca aprendió (learned card-payment and transfer routes, delete + Deshacer), Categorías (rename, icon, hide, add, delete unused custom, suggested extras), Préstamo type in Agregar movimiento (`addLoan`), loan edit/delete data functions (`updateLoan`, `deleteLoan`, `restoreLoan`), Movimientos que quitaste (Recuperar returns a Por revisar removal to Por revisar, a scan leave-out to Movimientos), *Quitar* on every Por revisar item, Ocultar montos (eye on Inicio, setting `ui.hide_amounts`, every shown amount masked), *Desde hoy* (setting `scan.reading_since`), per-sender switches (`source.<mailbox>.sender.<domain>`, skipped by alert and statement searches), disconnect with optional delete (`alert_inbox.mailbox`, migration 0005), *Recordarlo en este celular* on the statement password.
- **Waiting for the feature they belong to:** category learning (so the *Categorías* group in Lo que Luca aprendió and the *Luca recordará* toast; until then the empty state talks about card payments and transfers), Préstamos list and loan detail screens, Inicio tips, Notificaciones, Suscripciones, Apariencia, Importar extracto, forwarding address, account/backup (Eliminar mi cuenta, código de recuperación), Borrar todos mis datos, Fiado.
- **Outlook:** disconnecting deletes the token on the phone; Microsoft's consent isn't revoked from the app, so the sheet doesn't claim it.

## Consequences
- Data model: `category.hidden`, custom categories (`category.custom`); `movement.status = 'dismissed'` kept instead of deleted; `subscription_dismissal`; `source_sender_setting` (per mailbox, per sender); settings `ui.hide_amounts`, `forward.active`. *As built in luca-app:* columns `category.is_hidden` / `category.is_default` (custom = not default); dismissed subscriptions and per-sender switches are synced settings `subscription.dismissed.<key>` and `source.<mailbox>.sender.<domain>` (no tables); `forward.active` waits for the forwarding inbox.
- Learned rules (`category_rule`, card-payment routes) get a list/delete API.
- Design screens and states per item above; the audit marks each finding *Designed* then *Fixed*.

## Implementation status update (luca-app, milestone 5, 2026-12-15)
- **Now built:** Préstamos list and loan detail (§3: edit, delete, *Ya no me lo va a pagar*), Suscripciones list (§8: tile in Estadísticas, list with *No es una suscripción* + Deshacer; detection = same bank-alert merchant charged ≥3 times 24–38 days apart within ±15 %).
- Still waiting: Inicio tips, Notificaciones, Apariencia, Importar extracto, forwarding address, account/backup, Borrar todos mis datos, category learning.

## Implementation status update (luca-app, notifications, 2026-12-16)
- **Now built:** Inicio tips (§7: tip rule, Ver movimientos, Ponerme un límite / Cambiar mi límite, Ocultar este consejo and No mostrar este tipo with Deshacer, Consejos que ocultaste → Mostrar otra vez) and Notificaciones (§8) for budget, card and loan notices, local on the phone ([decision 0013](0013-local-notifications.md)).
- Still waiting: the income, new-movement, subscription-renewal, weekly-summary and *Gmail se desconectó* notices.

## Implementation status update (luca-app, Perfil screens, 2026-12-16)
- **Now built:** Apariencia (§6 switch included: scheme, Claro/Oscuro/Automático, Ocultar montos; settings `ui.scheme`, `ui.mode`), Importar extracto in its balance-only version (§13 sheet; §14's review list waits for statement movement readers, see [0008](0008-statements-in-the-scan.md)), Borrar todos mis datos without an account (§18: `borrar-datos#sin-cuenta`, `#borrado-sin-cuenta`).
- Still waiting: forwarding address, Descargar mis datos (export), the con-cuenta deletion (backup and account, with accounts in milestone 6), category learning, and the notices listed above.

## Implementation status update (luca-app, Perfil audit batch, 2026-12-16)
- **Now built:** Descargar mis datos (`exportar-datos`: CSV of movements or a complete JSON copy, saved through Android's folder picker or the browser download; *Compartir* (share sheet) approved by the owner 2026-12-16 (audit D-B-62): designed in `exportar-datos#listo` and built behind a lazy expo-sharing lookup; `expo-sharing` is installed in luca-app since 2026-12-16, so builds from then on show it) and the con-cuenta deletion (§18: `borrar-datos#confirmar/borrado/error`, the account and backup are deleted on the server before the phone is wiped).
- Still waiting: forwarding address, category learning, and the notices listed above.

## Implementation status update (luca-app, 2026-12-18 alignment check)
- **Now built:** category learning (2026-12-16, [0002](0002-default-categories.md) addendum): the *Categorías* group in Lo que Luca aprendió and *Luca recordará: {comercio} → {categoría} · Deshacer* when a category is changed in Editar movimiento (Detalle de movimiento itself isn't built, audit D-B-03).
- Still waiting: the forwarding address, and the income, new-movement, subscription-renewal, weekly-summary and *Gmail se desconectó* notices.

## Addendum (2026-12-17, full audit): Categorías and Movimientos que quitaste
**Status:** Recorded 2026-12-17; owner review pending.
- **§2 Borrar categoría:** a Devolución linked to a category (refund) counts as one of its movements, so such a category can't be deleted (it raised a database error, AU3-3). Deleting a custom category with no movements also removes its budget and the rules Luca learned into it — before, the budget silently disappeared (AU3-2). The confirm sheet names what goes (*"También se borra su presupuesto de $500.000 al mes"*) and *"Borraste {nombre} · Deshacer"* (8 s) brings category, budget and rules back. Renaming keeps names unique within the type and offers Deshacer (AU3-22). Design `06-perfil/categorias#borrar-tuya`.
- **§4 Luca los quitó:** movements Luca removed itself with a repair (a declined purchase an older version saved, the same movement from a second alert) get their own group with the reason instead of *"Lo dejaste fuera del escaneo"*; Recuperar asks first (*"¿Volver a contar {nombre}?"*) because it counts it again (AU3-8). Design `06-perfil/cuentas-y-fuentes/movimientos-quitados#quitados-por-luca`. Deshacer after Recuperar lasts 8 s like every toast (AU3-24).

## Addendum (2026-12-18): refined by decision 0021

- **Status:** Accepted 2026-12-18 (owner, chat); details accepted 2026-12-18 (see [0021](0021-self-learning-v2.md)).
- [Decision 0021](0021-self-learning-v2.md) (self-learning v2): §1 *Lo que Luca aprendió* gains Destinos, *Siempre te pregunta* rows, *Alertas que Luca ignoró* and *Importar*; routes are learned per account (per-bank routes kept as a fallback); §9 subscriptions use the category rules' merchant key, accept one price increase (*Subió de precio*), detect weekly/biweekly/yearly charges and *Ingresos fijos*, and list *Descartadas* with *Restaurar*.

## Addendum (2026-12-22, final review): Recuperar brings everything back, and a category only removed movements had
**Status:** Recorded 2026-12-22; owner review pending. Findings R5-05 and R5-06 in the [quality audit](../audits/2026-12-21-quality-audit.md).
- **§4 Recuperar:** a movement deleted with *Eliminar* comes back as it was. Its cuotas are kept while it is out and count nowhere, and one that still asked something goes back to Por revisar with its question instead of counting as spending.
- **§2 Borrar categoría:** movements in *Movimientos que quitaste* don't count as a use, in the list or for *Borrar categoría*. They are left without that category; *Deshacer* gives it back to them, and one recovered later is *Sin categoría*.
