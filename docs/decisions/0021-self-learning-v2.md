# 0021: Self-learning v2 — one learning engine, "¿Siempre o solo esta vez?", "Por qué Luca hizo esto", learned destinations, ignored alerts, subscriptions and income

- **Status:** Accepted 2026-12-18 (owner, chat) for the owner's points L1–L9 and L11–L13 below (answers to decisions 1–13 of [the self-learning review](../research/self-learning-review-2026-12-18.md#5-owner-decisions-numbered-reply-per-number-or-yes-to-all); L10 confidence decay: **no**). The detailed choices marked *(detail)* were recorded 2026-12-18 while designing and accepted by the owner the same day (chat: "Learning choices yes"), including keeping *Importar* under *Más* and *Privacidad y datos* only.
- **Affects:** screens [`03-movimientos/detalle-movimiento/editar-movimiento`](../../screens/03-movimientos/detalle-movimiento/editar-movimiento/) (states `por-que`, `dejo-de-hacerlo`, `siempre-o-solo`; `guardado-por-formato` reworded), [`06-perfil/lo-que-luca-aprendio`](../../screens/06-perfil/lo-que-luca-aprendio/) (states `default`, `formatos`, new `alertas-ignoradas` sub-screen), [`06-perfil/privacidad-y-datos`](../../screens/06-perfil/privacidad-y-datos/) (row *Importar lo que Luca aprendió*, new `importar-aprendido` sub-screen), [`05-estadisticas/suscripciones`](../../screens/05-estadisticas/suscripciones/) (cadences, *Subió de precio*, *Descartadas*, state `ingresos-fijos`), notes on [`02-inicio/por-revisar`](../../screens/02-inicio/por-revisar/), the first-scan review and [`04-cuentale/revision`](../../screens/04-cuentale/revision/); decisions [0002](0002-default-categories.md) (category learning), [0010](0010-ux-audit-owner-decisions.md) §1/§9, [0019](0019-unknown-alert-formats-and-own-transfers.md) (routes, learned formats); data model ([architecture](../architecture/README.md)); luca-app `@luca/core` `learning.ts`, `recurring.ts`, `@luca/app` `learning/`, `@luca/db` `learned-rules.ts` (table `learned_rule`, column `movement.learned_by`), pipeline, review, export/import.
- **Principles checked:** P1/P12 (every automatic decision is visible on the movement and in *Lo que Luca aprendió*, can be stopped from both places, and a reversed rule goes back to asking), P2 (*Deshacer* on every forget, stop, recover, dismiss and import), P7 (each automatic decision says *why* in one sentence; nothing is guessed when the user gave two answers), P8 (one sheet for *¿Siempre o solo esta vez?* in Editar movimiento, the scan review and Cuéntale), P11 (learned rules stay on the phone and in the user's own E2E backup; *Envíanos esta muestra* sends only the masked wording, and only when the user sends the form).

## Context

The [self-learning review of 2026-12-18](../research/self-learning-review-2026-12-18.md) listed every way Luca learns (routes, category rules, alert formats, sender aliases, subscriptions…) and found the gaps: a one-off category change rewrote the merchant's rule; movements Luca handled by itself didn't say why; a wrong route or rule kept applying forever; alerts ignored by a learned *No es un movimiento* were invisible; money out of a learned wording still asked where it went every time; subscriptions used another merchant key, broke on a price rise, and missed yearly/weekly charges and recurring income; routes were per bank, not per account; nothing could be imported back from *Descargar mis datos*. The owner answered the 13 proposals in chat on 2026-12-18 (L1–L13 below; L10 = no) and asked for "scalable, reliable, solid and robust principles across the codebase": one engine first, every learner built on it.

## Decision

### L9. One learning engine for every learned rule (built first)
Every rule Luca learns from the user is one row of the same shape, handled by the same code:

```
key ──▶ evidence (answer → count) ──▶ state: learning · learned · ambiguous · demoted ──▶ apply ──▶ forget / undo ──▶ list
```

- **Kinds:** `route` (own transfers / card payments, L8), `category` (merchant → category, 0002), `format` (alert wordings, 0019 addendum), `destination` (where money out of a template goes, L3), `recurring` (dismissed subscriptions / recurring income, L6–L7). Loan sender aliases stay on the loan (they are part of the loan the user edits in *Detalle de préstamo*), but the engine's *why* explains them too *(detail)*.
- **Thresholds** *(detail)*: a route, a category rule chosen with *Siempre* and a dismissal are one statement by the user → learned at once (as today). A format or a destination describes one alert → learned after the **same answer twice**; two different answers → **ambiguous** (always asked).
- **Reversals (L5):** each rule counts how many times the user reversed what it did. The second reversal **demotes** it: Luca stops applying it and asks every time; *Lo que Luca aprendió* shows it with *Siempre te pregunta*. A demoted rule stays demoted when the user answers again (otherwise every answer would re-teach it); *Olvidar* starts it from zero *(detail)*. What counts as a reversal:
  - category: *Solo esta vez* on a movement the rule categorised (L1);
  - route: changing the type of a pair the route saved by itself (*No era entre mis cuentas* via Editar movimiento's Tipo);
  - format: *Recuperar* an alert it ignored (L4), or changing the type of a movement it saved between Gasto and Ingreso;
  - destination: changing the type or the *Hacia* account of a movement it sent somewhere.
  *Dejar de hacerlo* and *Olvidar* are not reversals: they remove the rule.
- **Storage:** one synced SQLite table `learned_rule` (id = `<kind>:<key>`, deterministic so two phones that learn the same rule converge; `state`, `answer`, `evidence` JSON, `reversals`, `data` JSON with the display label/wording, `v` key version, first/learned/updated times), with change capture for the E2E sync like every synced table. Movements record which rules decided something about them in `movement.learned_by` (JSON list of rule ids): that is what *Por qué Luca hizo esto* reads (never guessed afterwards).
- **Migration (idempotent, on app open):** the old synced settings `pair.route.*`, `category.rule.*`, `alert.format.*` and `subscription.dismissed.*` become rows (formats merge their counts; an existing row wins over an old setting) and the settings are removed. It runs on every open because a phone still on an older Luca can sync old settings in; a second run changes nothing. Old setting prefixes stay in the sync allowlist for that reason. *(detail)* Rules synced to a second phone that still runs an older Luca stop working there until it updates.
- **Export / import:** *Descargar mis datos* exports `learnedRules` (every row, the masked wording only) next to the old lists; L11 reads both.

### L1. ¿Siempre o solo esta vez?
When changing one movement's category would **create or change** a merchant rule (Editar movimiento, the first-scan review's edit sheet, Cuéntale's Revisión), Luca asks first in a sheet:

> **¿Siempre o solo esta vez?** · *Cambiaste Rappi a Mercado.* · [Siempre: todo lo de Rappi va a Mercado] [Solo esta vez]

- *Siempre* = the rule is saved (replacing an older one; the toast says so: *Luca recordará: Rappi → Mercado · y lo puso en 3 movimientos más · Deshacer*).
- *Solo esta vez* = only that movement changes; if a rule had categorised it, that counts as a reversal (L5) and the toast says *Solo cambiamos este movimiento*; on the second reversal: *Luca volverá a preguntarte por Rappi* *(detail)*.
- Closing the sheet keeps the user editing; nothing is saved *(detail)*. When nothing would be learned (typed by hand with no name, a transfer, a bank's name), no sheet.
- The scan review replaces its *Recordar* switch with the same two choices; Cuéntale asks once per saved card that would teach.

### L2. Por qué Luca hizo esto (Editar movimiento)
Every movement Luca handled by itself shows a card under the header: **Por qué Luca hizo esto**, one line per reason, each with **Dejar de hacerlo**:

| Reason | Line | Dejar de hacerlo |
| --- | --- | --- |
| category rule | *La puso en Domicilios porque aprendió: Rappi → Domicilios.* | forgets the rule |
| route (L8) | *La guardó como transferencia entre tus cuentas porque ya le dijiste que Nequi → Lulo Bank es entre tus cuentas.* | forgets the route |
| learned format | *La guardó sola porque aprendió este formato de DaviPlata.* + *Envíanos esta muestra* (L12) | forgets the format |
| learned destination (L3) | *Supo a dónde fue porque ya le dijiste dos veces que esta alerta va a otra persona.* | forgets the destination |
| subscription | *La ve como suscripción: Netflix te cobra cada mes.* | *No es una suscripción* |
| loan sender | *Reconoce a JUAN P como Tu hermano (Nombre en tus alertas).* | clears the name in the loan |
| account digits | *La puso en Lulo Bank ··1234 porque tu alerta dice esos dígitos.* | — (informational; *Ver cuenta*) *(detail)* |

*Dejar de hacerlo* acts at once (state `dejo-de-hacerlo`): toast *Luca dejó de hacerlo · Deshacer* (8 s) restores the rule exactly. The movement itself doesn't change (P1: forgetting never rewrites a save); the line disappears. Account digits identify the account (merge or *Dejar de seguir* in Cuentas are the existing ways to change that), so they explain but don't offer a stop.

### L3. Learned destinations
For money out that asks *¿A quién le enviaste esta plata?*, the answer counts for a **destination key** = hash of (the alert's masked wording, or its parser when it is an email; the person the alert names, normalised; the account it left) *(detail)*. The same answer twice (*A otra persona*, or *A otra cuenta mía → {cuenta}*) teaches it: the next alert with that key is saved that way by itself (as spending, or as a transfer to that account), with its *why* line. Two different answers → ambiguous → always asked. *Se la presté* (a loan) never teaches (it creates a loan). The toast after the teaching answer: *Luca aprendió a dónde va esta plata · Deshacer* (Deshacer puts the counts back). Listed in *Lo que Luca aprendió › Destinos* (*«Nequi · Envío a JUAN P…» → A otra persona · 3 desde el 12 dic*), with Olvidar. Names stay on the phone and in the E2E backup, like the movements they come from.

### L4. Alertas que Luca ignoró
*Lo que Luca aprendió* has a row **Alertas que Luca ignoró · {n}** → its own screen listing the alerts Luca set aside because of what the user taught it: alerts a learned *No es un movimiento* format ignored by itself, and alerts the user marked *No es un movimiento* in Por revisar. Each row: bank, day, amount (when the alert has one) and the alert's wording, with **Recuperar** → the alert goes back to Por revisar with its question (*¿Entró o salió plata?*), and the toast *Volvió a Por revisar · Deshacer*. Recovering one ignored by a format counts a reversal for it (L5). Only alerts whose text Luca still keeps (30 days, decision 0004) can be recovered; the note says so *(detail)*.

### L5. Two reversals → back to asking
See L9. The demoted state is shown in each group as *Siempre te pregunta · lo cambiaste 2 veces* and in Editar movimiento's toast when it happens.

### L6. Subscriptions cleanup
- Subscriptions are grouped by `merchantKey` (the category rules' key): *NETFLIX.COM 1234* and *NETFLIX.COM 5678* are one subscription. Old dismissals are re-keyed by the migration.
- *No es una suscripción* has *Deshacer* (8 s) and the dismissed ones are listed under **Descartadas** at the end of the screen, each with **Restaurar** (Deshacer too).
- A price **increase** above 15 % no longer breaks the chain: the charges before and after the change are one subscription with the note *Subió de precio: antes $26.900*. One change is accepted per chain; a decrease, a second change, or more than double the old price break it as before *(detail)*.

### L7. Recurring income, yearly and weekly charges
- The same detector reads **cadences**: weekly (5–9 days), every two weeks (12–18 days, *quincena*: Colombian salaries) *(detail)*, monthly (24–38 days), yearly (330–400 days). Weekly, biweekly and monthly need 3 charges; yearly needs 2 *(detail)*. Each row says *cada semana / cada quincena / cada mes / cada año*; the total *Te cuestan al mes* converts each to a monthly amount (weekly × 52 / 12; biweekly × 26 / 12; yearly / 12).
- **Ingresos fijos** (salary, rent received): the same rules on income from bank alerts (never typed by hand, never loans), grouped by who sends it. Suscripciones gets two tabs: *Suscripciones · Ingresos fijos*; *Ya no es un ingreso fijo* dismisses with Deshacer and Restaurar like L6. Estadísticas' tile is unchanged *(detail)*.

### L8. Routes per account
- A route answer now learns **from account → to account** (*Lulo ahorros → RappiCard*), not bank → bank: a second account at the same bank asks once.
- **Existing per-bank routes** are converted by the migration when exactly one account of each side matches (followed, not merged; for a card payment, a credit card on the receiving side). Otherwise they stay as **bank-level fallback** rules (*Lulo Bank → RappiCard (cualquier cuenta)*) until the user forgets them; an account route always wins over a bank route.

### L10. No confidence decay (owner: no).

### L11. Importar lo que Luca aprendió
*Perfil › Privacidad y datos › Importar lo que Luca aprendió* picks the JSON file from *Descargar mis datos* and shows a preview: **Se agregarán {n} reglas** (and *{m} ya las tienes*). Rules that differ from the user's own (same merchant, another category) are **conflicts**, with one choice for all: *Dejar las mías* (default) / *Usar las importadas* *(detail: one choice, not per rule)*. Rules about accounts or categories this phone doesn't have are left out and counted (*{k} no aplican aquí*). **Importar** saves them in one step; the toast *Importamos {n} reglas · Deshacer* restores exactly what was there. Only rules are imported: never movements, accounts or balances (that is the E2E backup's job).

### L12. Envíanos esta muestra
From a learned alert wording (its row in *Lo que Luca aprendió › Formatos de alertas*, and the format line of *Por qué Luca hizo esto*), **Envíanos esta muestra** opens *Ayúdanos a leer tu banco* (decision 0020) with the bank, how it arrived (notification / SMS) and the **masked wording** in *Pega el texto* — never the alert's raw text with amounts or names. The user still adds a screenshot, reads the terms and sends; nothing leaves the phone before that.

### L13. Learned-format details recorded on 2026-12-18 are accepted as built.

## Consequences
- One table and one reducer replace four storage formats; new learners (budget adaptation, contribution status…) add a kind, not a storage layer.
- Rules synced from a phone that still runs an older version keep arriving as settings and are folded in at the next open; that version can't see the new rows.
- Every movement saved by a rule can name it, so "why" is never a guess; movements saved before this version have no `learned_by` and show no card (their rules are still listed).
- Import is a merge, never a restore; the E2E backup remains the way to move a whole phone.

## Implementation status
Designed 2026-12-18 in this repository (screens above). luca-app: built 2026-12-18 on branch `learning-v2`, merged into luca-app main 2026-12-18: every point L1–L9, L11–L13; drizzle migrations `0019_learned_rules` (table `learned_rule`, `movement.learned_by`) and `0020_learned_rules_sync` (sync triggers), renumbered at merge time if another branch lands migrations first; old settings moved by the app-open repair `migrateLearnedSettings`. Web-checked on `?demo=aprendio`; phone check pending (luca-app `docs/OWNER-TODO.md`). Details in luca-app `docs/logs/2026-12-18.md`.
