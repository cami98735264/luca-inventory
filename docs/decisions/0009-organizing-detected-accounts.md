# 0009. Organizing the accounts Luca detects

- **Status:** Accepted by the owner on 2026-12-15 ("Yes. It's a basic principle for ui/ux").
- **Affects:** `06-perfil/cuentas-y-fuentes` (rows open the account; new state `cuenta-dejada`; section *Cuentas que no sigues*), new screen `06-perfil/cuentas-y-fuentes/detalle-cuenta`, `02-inicio/tarjeta` (*Organizar*), the data model (`account.merged_into_id`, `account.unfollowed_at`), the alert pipeline (account matching), totals and lists, `luca-app` (`@luca/db`, `@luca/app`, Perfil → Cuentas y fuentes).
- **Principle:** P1 of [the UX principles](../design/ux-principles.md): what Luca creates on its own, the user can correct or remove, and the removal survives the next alert.

## Context
Luca creates an account the first time an alert, a statement or an answer mentions one. Alerts quote different digits for the same account (a debit card on purchases, the account on PSE and transfers, the card number on a statement), so the owner's emulator showed two *Lulo Bank* and two *RappiCard*. The design had no way to rename, merge, hide or remove a detected account, and simply deleting one would not work: the next alert would create it again.

## Decision
1. **Where.** Every detected account and card opens **Detalle de cuenta** (from Cuentas y fuentes; cards also from their card screen): balance and where it comes from, *Ver movimientos*, *Corregir saldo*, and a group **Organizar**.
2. **Cambiar nombre.** Changes only the display name ("Lulo ahorros"). Institution, kind and digits stay; parsers keep matching.
3. **Unir con otra cuenta.** Lists only accounts of the same institution and kind (hidden when there is none). After a confirmation (irreversible): every movement of the other account moves to this one; the newest known balance anchor is kept; the other account stays as an alias (`merged_into_id`) so alerts with either number land in the kept account. Not undoable as one action; a movement can still be moved by editing it.
4. **Dejar de seguir esta cuenta.** After a confirmation, the account is hidden (`unfollowed_at`): its balance, its spending and income and its drafts leave every total, list and Por revisar; new alerts that match it are stored on it and stay hidden, so it is not created again. Transfers and card payments with a followed account keep counting on the followed side (like *Otra*, decision 0005). Cuentas y fuentes shows a *Deshacer* toast and a section **Cuentas que no sigues** with *Volver a seguir*; following again brings everything back, including what arrived meanwhile.
5. **No separate "Borrar".** Deleting would duplicate *Dejar de seguir* and break the history of transfers. Deleting everything stays in Privacidad y datos.

## Consequences
- Data model: `account.merged_into_id` (nullable, the account it was merged into) and `account.unfollowed_at` (nullable). Both are also `archived`, so balance lists skip them. Account matching (`findAccount`) searches merged and unfollowed accounts too: a merged hit resolves to its target, an unfollowed hit is returned as is.
- Totals, lists, Por revisar and the scan review include a movement only when its account is followed, or (for transfers and card payments) when its destination account is.
- Backup/sync (milestone 6) must carry both fields.

## Addendum (owner 2026-12-16): accounts added by hand (audit D-B-38)
Approved by the owner on 2026-12-16 ("yes to all" on the audit questions). Design: `06-perfil/cuentas-y-fuentes#agregar-cuenta`, `#cuenta-agregada`, `#cuenta-eliminada`; `detalle-cuenta#efectivo`, `#cuenta-a-mano`, `#editar-cuenta`, `#cuenta-editada`; `conectar-fuentes/saldos#una-cuenta-efectivo`.
- **Agregar cuenta a mano** (Cuentas y fuentes, group *Efectivo y cuentas a mano*): Nombre, Tipo (Cuenta de ahorros, Cuenta corriente, Billetera, Tarjeta de crédito, or *Otra*: money kept outside a bank, like an alcancía), Banco (optional, from the banks Luca knows; *Ninguno* by default) and today's balance (*¿Cuánto tienes hoy?*, for a card *¿Cuánto debes hoy?*; $0 is valid). The balance becomes a `user` anchor dated now ([0005](0005-balances-and-review.md)). Toast *Agregaste {nombre} · Deshacer*.
- **Stored as a normal account**, so it shows in Agregar movimiento, Cuéntale, Tus saldos, Saldo total, budgets and goals. *Otra* is `kind = wallet`, `institution = other`; no bank chosen = `institution = other`. It is marked manual by the synced setting `account.manual.<id>` = its type (no schema change). A chosen bank is the parser's institution id, so alerts from that bank may land in it later, or it can be joined with the detected account (§3).
- **Editar cuenta** (name, type, bank; the balance changes in *Corregir saldo*) with *Guardamos los cambios · Deshacer*. Switching between a card and a money type is only allowed while it has no movements.
- **Eliminar cuenta** only while it has no movements at all (at once, *Eliminaste {nombre} · Deshacer*, which restores its balance and a goal's link); with movements the row is *Dejar de seguir esta cuenta* (§4). This is the one exception to §5: an account the user created and never used leaves no history to break.
- **Efectivo** gets *Corregir saldo* too (Tus saldos `una-cuenta-efectivo`): the typed cash becomes its balance as said today; earlier cash movements stay in the history. It can't be left empty.
- **Built in luca-app (2026-12-16):** `@luca/db` `manual-accounts.ts` (`addManualAccount`, `updateManualAccount`, `deleteManualAccount`, `restoreManualAccount`, `manualAccounts`, `accountMovementCount`; tests `packages/db/test/manual-accounts.test.ts`), sync policy allowlists `account.manual.*`, app `cuentas.tsx` (group + sheet), `cuenta/[id].tsx` (Editar / Eliminar / Corregir saldo for Efectivo), `saldos.tsx` (Efectivo by id), `components/ManualAccountFields.tsx`. Not built: a manual card opens Detalle de cuenta from Cuentas y fuentes; its cut-off/due days are set from its Tarjeta screen (Inicio › Tarjetas).

## Addendum (2026-12-16, [0015](0015-balance-checkpoints.md))
*Unir cuentas* moves every balance checkpoint of the other account too, so no confirmed balance is lost; today's balance comes from the newest one.

## Addendum (2026-12-17, full audit): merging loses nothing and says what it changes (AU2-6, AU2-16, AU4-4)
- **Status:** Recorded 2026-12-17; owner review pending.
- *Unir cuentas* now also moves what belonged to the account merged away: a card's cut-off and due days and cupo (days the user typed win over a statement's; between two statements, the newer), so reminders and cuotas keep working (AU2-6); goals kept in it (AU4-4).
- Transfers between the two (now a transfer to itself) are no longer deleted: they go to *Movimientos que quitaste* under *Al unir cuentas* (AU2-16). The confirm sheet says how many, and that goals follow; the toast says how many moved and how many transfers left.
