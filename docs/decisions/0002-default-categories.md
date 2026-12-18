# 0002 · Default category list

- **Status:** Accepted by the owner on 2026-12-14. Applied to the screens, DESIGN.md and docs.
- **Raised by:** [expert review round 1](../research/expert-review-round-1.md), finding #9
- **Affects:** data model, auto-categorization, budgets, insights, charts, every screen that shows a category

## Principles

1. **Few, recognizable, Colombian.** 12 spending categories plus *Otros*. People budget in words they already use: *mercado*, *servicios*, *domicilios*.
2. **Every category is something you can act on.** A category exists if a user might want a budget or an insight for it.
3. **Not everything is a category.** Moving money between your own accounts, saving into a *bolsillo* or *colchón*, and paying your own credit card are **transfers**, not spending. Loans are their own type ([0001](0001-loans-between-people.md)).
4. **Users can extend the list.** Suggested extras can be switched on, custom categories can be created, and any default can be renamed or hidden (but not deleted while it has movements).
5. **Stable ids, editable names.** Code uses the id. The user sees the Spanish name.

## Spending (Gasto): 12 + Otros

| id | Nombre | Lucide icon | Typical examples (used for auto-categorization) |
| --- | --- | --- | --- |
| `mercado` | Mercado | `shopping-cart` | D1, Ara, Éxito, Olímpica, Jumbo, tienda de barrio, plaza |
| `comida-fuera` | Comida fuera | `utensils` | Restaurantes, corrientazo, panadería, café, Crepes & Waffles |
| `domicilios` | Domicilios | `bike` | Rappi, DiDi Food, delivery a domicilio |
| `transporte` | Transporte | `bus` | TransMilenio, MIO, Metro, SITP, Uber, DiDi, InDrive, taxi, gasolina, peajes, parqueadero |
| `vivienda` | Vivienda | `house` | Arriendo, administración, cuota de vivienda |
| `servicios` | Servicios | `zap` | Luz, agua, gas, internet, plan de celular |
| `suscripciones` | Suscripciones | `repeat` | Netflix, Spotify, Disney+, YouTube Premium, iCloud, Google One |
| `salud` | Salud | `heart-pulse` | Droguería, copagos EPS, medicina prepagada, citas, gimnasio |
| `compras` | Compras | `shopping-bag` | Ropa, tecnología, Falabella, Mercado Libre, Temu, Shein |
| `salidas-y-viajes` | Salidas y viajes | `ticket` | Rumba, cine, conciertos, hoteles, vuelos |
| `educacion` | Educación | `graduation-cap` | Matrícula, semestre, cursos, útiles |
| `bancos-y-creditos` | Bancos y créditos | `landmark` | Cuotas de crédito, intereses, cuota de manejo, 4x1000 (GMF), seguros |
| `otros` | Otros | `circle-dashed` | Anything unclassified; the review asks the user to pick |

**Suggested extras** (off by default, one tap in Perfil → Categorías, decision 0010): *Mascotas* (`paw-print`), *Cuidado personal* (`sparkles`), *Familia* (`users`, money sent to parents or children), *Regalos* (`gift`), *Hijos* (`baby`).

### Decisions behind the list
- **Domicilios is its own category**, separate from *Comida fuera* and *Mercado*. It's the spending people most often want to cut, and the Inicio insight and budget example are about it. A Rappi Turbo grocery order counts as *Domicilios*, because the delivery habit is what matters.
- **Mercado and Comida fuera are split.** Groceries are needed, eating out is a choice, and the budget advice differs.
- **Vivienda and Servicios are split.** Rent is fixed, while services vary and can be cut.
- **Paying your own credit card is a transfer** (a *card payment*), not spending. The purchases were already counted when the card was used, and counting the payment again would double them. Full card handling (cut-off, due date, *cuotas*, matching the payment from another account) is in [0003](0003-credit-cards.md).
- **Bank fees and the 4x1000** have a home (*Bancos y créditos*), so they stay visible instead of disappearing into *Otros*.

## Income (Ingreso)

| id | Nombre | Lucide icon | Examples |
| --- | --- | --- | --- |
| `nomina` | Nómina | `briefcase` | Salario, prima, cesantías |
| `independiente` | Trabajo independiente | `laptop` | Honorarios, cuentas de cobro |
| `negocio` | Negocio y ventas | `store` | Ventas, emprendimiento |
| `rendimientos` | Rendimientos | `trending-up` | Intereses de bolsillos, CDT, inversiones |
| `apoyos` | Apoyos y giros | `hand-heart` | Plata que te manda la familia, remesas |
| `devoluciones` | Devoluciones | `undo-2` | Reembolsos; by default they **reduce** spending in the original category instead of counting as income |
| `otros-ingresos` | Otros ingresos | `circle-dashed` | Anything else |

## Not categories (types)

- **Transferencia** between your own accounts, including into savings pockets (Nequi *Colchón* or *Bolsillos*, DaviPlata, Lulo *Bolsillos*). It's excluded from totals and counts toward a **goal** if linked to one. *Ahorro* is shown through goals, not as a spending category.
- **Préstamo** and **abono**: see [0001](0001-loans-between-people.md).

## Applied to the mockups

The current screens use *Comida* (12 places, which become *Mercado*, *Comida fuera* or *Domicilios* depending on the movement), *Hogar* (becomes *Vivienda* or *Servicios*), *Ahorro* as a category (becomes a transfer to a goal), *Préstamos* as a category (becomes the type in 0001) and *Transferencia(s)* (stays a type). All of this was applied: Estadísticas now shows Vivienda, Mercado, Transporte, Domicilios, Comida fuera and Otros (colours by rank), the category detail example is Mercado, the budget example is Mercado, Rappi rows are Domicilios, and lunch is Comida fuera.

## Data model

```
category(id, kind: expense|income, name, icon, color_rank?, is_default, is_hidden, sort)
category_rule(id, match: sender|merchant|keyword, pattern, category_id, origin: default|user)
movement.category_id → category.id   (null for transfer, loan, loan_repayment)
```

User corrections create `category_rule` rows with `origin=user`, which win over defaults. This is how Luca "learns from your corrections" without any model training.

## Addendum (2026-12-16): how category learning works
Built after the phone session (owner: "follow and start your suggestion"; the rule model above was already accepted).
- **The key is the merchant as the bank writes it**, normalized: the movement's merchant, else the counterparty, else its description; lower case, accents, digits, `*`, punctuation and company endings (*S.A.S.*, *S.A.*, *Ltda*, *Colombia*) removed, spaces collapsed (*"RAPPI COLOMBIA*DL"* → `rappi dl`, *"TIENDAS ARA"* → `tiendas ara`). A rule matches a key that equals its pattern or starts with it plus a space. Shown to the user with the movement's own name (*"Tiendas Ara → Mercado"*).
- **When a rule is made:** changing the category of a movement that came from an alert (email, SMS, notification, statement) in *Editar movimiento* or the scan review creates or updates the user rule for its key (expense or income separately). Other movements with the same key **that have no category or *Otros* / *Otros ingresos*** get it too; nothing the user categorised is touched. Toast: *"Luca recordará: Tiendas Ara → Mercado · Deshacer"*, or *"… y lo puso en {n} movimientos más · Deshacer"*. Deshacer removes the rule and returns those movements to what they had.
- **When a rule is used:** a new movement from an alert with no category gets the user rule for its key; otherwise a **default keyword** from the table above (D1, Ara, Éxito, Olímpica, Jumbo → Mercado; Rappi, DiDi Food → Domicilios; Uber, DiDi, InDrive, Cabify, TransMilenio, peajes, parqueadero, Terpel → Transporte; Netflix, Spotify, Disney+, YouTube, iCloud, Google One, Apple → Suscripciones; droguerías, Cruz Verde, Farmatodo → Salud; Falabella, Mercado Libre, Amazon, Temu, Shein → Compras; restaurantes, Crepes & Waffles, Frisby, KFC, McDonald's, El Corral, Juan Valdez, Starbucks, panadería → Comida fuera; 4x1000/GMF, cuota de manejo, intereses → Bancos y créditos). User rules always win. A movement the user later changes is theirs.
- **Storage:** user rules are settings `category.rule.{expense|income}.{pattern}` → `{label, categoryId, createdAt}` (synced like the learned transfer routes, `pair.route.*`; defaults live in code, `@luca/core` `DEFAULT_CATEGORY_KEYWORDS`). No new table or column: a rule's *"{n} movimientos"* counts the movements of that merchant with that category today.
- **Lo que Luca aprendió › Categorías** (design `06-perfil/lo-que-luca-aprendio`): one row per user rule, *"{Comercio} → {Categoría}"* / *"{n} movimientos desde el {fecha}"*; deleting changes nothing saved (Deshacer), only future use.

## Implementation status (luca-app, 2026-12-16)
- **Built:** the default list (`@luca/core`), `category` with rename, icon, hide, add and delete-unused in Perfil → Categorías ([0010](0010-ux-audit-owner-decisions.md) §2), category chips in Agregar/Editar movimiento, Cuéntale keywords, Estadísticas colours by spend rank.
- **Category learning: built 2026-12-16** (addendum above): `@luca/core` `merchantKey`, `keyMatches`, `defaultCategoryFor` / `DEFAULT_CATEGORY_KEYWORDS`; `@luca/db` `category-rules.ts` (user rules in settings `category.rule.*`, synced; `learnCategory` from Editar movimiento with Deshacer; `categoryFor` on every new alert movement); *Categorías* in Lo que Luca aprendió. Opened on the emulator and installed on the owner's phone the same day.
- **Scan review and Cuéntale (gap found 2026-12-18):** designed and built 2026-12-18, see the addendum *rules from the scan review and Cuéntale's Revisión* below.

## Addendum (2026-12-17, full audit): rules never come from a bank's name
**Status:** Recorded 2026-12-17; owner review pending.
- **The key is the merchant, else the counterparty — never the description.** An alert that names neither is titled with the bank ("Nequi"); learning from that title made one correction file every merchant-less movement of the account (audit AU3-4). Such a movement teaches nothing (the category is still saved on it), and no rule is made on a bank's or wallet's name or alias (the reader's aliases plus the names alert titles use). A rule on a bank name that reaches the phone anyway (sync from an older phone) is ignored.
- **Repair:** on app open, rules whose pattern is a bank's name or alias are removed. Nothing else changes: movements they filed keep their category (as deleting any rule, [0010](0010-ux-audit-owner-decisions.md) §1). Idempotent.
- **Only movements that count:** the backfill and a rule's *"{n} movimientos"* skip drafts and Movimientos que quitaste (AU3-5). Lo que Luca aprendió names a hidden category normally and doesn't list a rule whose category was deleted (it does nothing); tapping a rule opens Movimientos with exactly its movements (AU3-6/7).
- **Deleting a custom category** removes its budget and the rules into it too, after saying so, with Deshacer ([0010](0010-ux-audit-owner-decisions.md) addendum 2026-12-17).
- Built in luca-app: `@luca/db` `category-rules.ts` (`movementMerchant`, `institutionKeys`, `activeCategoryRules`, `dropBankNameRules` run in DbProvider, `rulesForCategory`, `findCategoryRule`), tests `packages/db/test/au3-movimientos.test.ts`.

## Addendum (2026-12-18, owner decision 5): rules from the scan review and Cuéntale's Revisión
- **Status:** Owner decision 2026-12-18 ("yes to all": a category changed in the scan review or in Cuéntale's Revisión must teach the same rule as Editar movimiento). Copy and timing below designed by the agent (recorded 2026-12-18): accepted by the owner 2026-12-18 ("yes to all": the rule is saved only on Guardar in the scan review; Cuéntale shows *Luca recordará: … → …* with *No recordar*).
- **Affects:** [`revisar-escaneo`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/revisar-escaneo/) (states `categoria-recordar`, `categoria-aprendida`), [`04-cuentale/revision`](../../screens/04-cuentale/revision/) (state `guardado-aprendio`), [0011](0011-luca-reader-without-ai.md).
1. **Scan review.** Same rule as Editar movimiento (the 2026-12-16 addendum above and its 2026-12-17 bank-name rule): the movement's merchant, else its counterparty, never a bank's name. The edit sheet says it before Listo (*"Luca recordará: Tiendas Ara → Mercado. También lo pondrá en tus otros 2 movimientos de Tiendas Ara sin categoría."*). Listo fills this review's rows of that merchant that have no category or *Otros* and shows *"Luca recordará: … · y lo puso en {n} movimientos más · Deshacer"* (8 s; Deshacer puts that row and the filled rows back). **Nothing is saved before Guardar**, as for every edit in the review: Guardar saves the rule and fills the merchant's saved movements as Editar does; leaving without saving teaches nothing. **Why:** the review is one decision the user confirms with Guardar (0006); a rule saved earlier would survive a review the user abandoned.
2. **Cuéntale's Revisión.** A card whose category the user picked or changed (different from the reader's) teaches a rule when Guardar saves it, keyed on the card's description when it names a merchant or a person (not a generic *Gasto / Ingreso / Movimiento*, not a bank's name); fiados, loans, abonos and transfers teach nothing. The rule is the same synced setting, so a later alert from that merchant and the next sentence that names it (the reader checks the user's rules before its keywords) get the category, and the merchant's alert movements with no category or *Otros* are filled. `guardado-aprendio` says it: *"Luca recordará: Doña Clarita → Comida fuera. La próxima vez que lo digas o llegue una alerta de Doña Clarita, irá a Comida fuera."* (\"le pagué 12 mil a doña Clarita con lulo\" has no category until the user picks one); *No recordar* removes only the rules (filled movements go back), the toast's *Deshacer* undoes the whole save including the rules.
3. One code path: `@luca/db` `category-rules.ts` (`learnCategory` for alert movements; the Cuéntale key from the description), the same Deshacer (`undoLearnCategory`).

### Implementation status
Built in luca-app (branch `balance-followups`, 2026-12-18): `@luca/db` `category-rules.ts` (one `learnRule` core behind `learnCategory` and the new `learnTellCategory`; `categoryRulePreview` for the review's sheet), `tell.ts` (`TellSaved.byDraft`, `learnTellCategories`), `@luca/app` reader (`TellContext.categoryRules`, applied before the keywords), app `(onboarding)/revisar.tsx` (note under Categoría, Listo fills the review's same-merchant rows with a *Deshacer* toast, Guardar saves each rule after `finishScan`), `cuentale.tsx` (*Luca recordará* line, *No recordar*, *Deshacer* also removes the rules), `lib/tell.ts` (rules in the reader's context). Tests: `packages/db/test/category-learning-review.test.ts` (preview before saving, bank names, Guardar + fill + Deshacer, Cuéntale rule → alerts and the next sentence, nothing learned from the reader's own category, generic descriptions, bank names or loans).

## Addendum (2026-12-18): refined by decision 0021

- **Status:** Accepted 2026-12-18 (owner, chat); details owner review pending (see [0021](0021-self-learning-v2.md)).
- [Decision 0021](0021-self-learning-v2.md) (self-learning v2): category rules live in the learning engine (`learned_rule`, kind `category`); a category change asks *¿Siempre o solo esta vez?* first; *Solo esta vez* on a movement the rule categorised counts a reversal, and two reversals stop the rule (*Siempre te pregunta*).
