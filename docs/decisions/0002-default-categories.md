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

## Implementation status (luca-app, 2026-12-16)
- **Built:** the default list (`@luca/core`), `category` with rename, icon, hide, add and delete-unused in Perfil → Categorías ([0010](0010-ux-audit-owner-decisions.md) §2), category chips in Agregar/Editar movimiento, Cuéntale keywords, Estadísticas colours by spend rank.
- **Not built: category learning.** There is no `category_rule` table yet, so alert-made movements arrive without a category and a correction applies to that movement only; *Lo que Luca aprendió* lists card-payment and transfer routes, not categories, and the app shows no *Luca recordará* toast. Consequence: a bank alert moves a budget only after the user categorises the movement ([0013](0013-local-notifications.md) *Background checks*, Limits). It is the next planned piece (luca-app ROADMAP).
