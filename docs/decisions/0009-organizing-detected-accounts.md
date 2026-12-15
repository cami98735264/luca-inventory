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
