# Expert review, round 1 (in place of user testing for now)

> The owner chose to **postpone testing with real people** ([`usability-test-plan.md`](usability-test-plan.md) is ready for later). This round replaces it with three expert and automated methods on the clickable prototype. **Limits:** experts and tools find layout, wording and accessibility problems well. They are poor at predicting what real people misunderstand, trust or want, especially about money and privacy. Treat the "comprehension" items below as hypotheses until real users confirm them. Date: 2026-12-14.

## Methods

1. **Cognitive walkthrough** of the 5 test tasks, screen by screen. Each step asks: will the user try to do the right thing, see the control, connect it to their goal, and understand the feedback?
2. **Heuristic review** of those flows against Nielsen's 10 usability heuristics: visibility of status, match with the real world, user control, consistency, error prevention, recognition over recall, flexibility, minimalist design, error recovery, help.
3. **Automated accessibility check** with [axe-core](https://github.com/dequelabs/axe-core) 4.10 on **every state of every screen, in light and dark mode** (182 checks). Rules: colour contrast, accessible names for buttons, links, images and controls, and ARIA validity.

## Results

**Accessibility (axe):** colour contrast passed in all 182 checks, light and dark. The only failure was **13 switches and checkboxes without an accessible name** (screen readers would announce "switch, on" with no label). Fixed: every one is now labelled with the text next to it.

**Walkthrough and heuristics:** 4 of 5 tasks have a clear path. Findings, by severity (1 cosmetic · 2 minor · 3 major · 4 blocker):

| # | Where | Finding | Heuristic | Sev. | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Conectar correo → Gmail | Google's consent dialog says Luca can "ver tus mensajes de correo electrónico". Without warning, this reads as "Luca reads all my mail" and is the most likely place to lose trust and abandon. | Match with real world, help | **3** | **Fixed:** new state `antes-de-google`, a sheet that quotes Google's wording before the dialog and explains why it's limited (bank senders only, read on the phone, can't send or delete) |
| 2 | Sin cuenta | "Continuar sin cuenta" is disabled with no reason given; people tap it and nothing happens. | Visibility of status, error prevention | 2 | **Fixed:** "Marca la casilla para continuar" above the button until the box is ticked |
| 3 | Bienvenida → "Ya tengo cuenta" | Opened the same "¿Cómo quieres usar Luca?" choice, offering "Usar sin cuenta" to someone who wants to sign in. An ex-offline user might also expect their data back. | Match, error prevention | 2 | **Fixed:** new state `entrar` with sign-in buttons only, plus an honest note: data from offline mode stayed on the other phone |
| 4 | Cuéntale a Luca (escuchando) | Two ways to finish (coral stop and "Listo"), so it's unclear whether stop discards the recording. | Consistency, minimalist | 2 | **Fixed:** one action, the coral button labelled **Terminar**, which opens the review |
| 5 | Inicio, empty | Showed **5 bank logos next to "0 cuentas conectadas"** and a **$0** balance, which looks like "you have no money" rather than "nothing connected yet". | Visibility of status, match | 2 | **Fixed:** no logos, "—" instead of amounts, and "Conecta una fuente para ver tu saldo" |
| 6 | Revisión (voz) | **Lending money to a brother is saved as "Gasto · Préstamos"**, which inflates spending and the budgets even though the money should come back. | Match with real world | **3** | **Decision needed** (see below) |
| 7 | Revisión → guardado | Success is shown twice (big check plus a toast). The toast is needed for "Deshacer", so the duplication is acceptable. | Minimalist | 1 | Kept |
| 8 | Primer escaneo | Sample data shows SMS results even when only email was connected in that path. | Consistency (prototype data) | 1 | Note: prototype data only |
| 9 | Inicio insight → Nuevo presupuesto | The insight talks about "domicilios", but Estadísticas has no "Domicilios" category (Rappi sits under Comida). | Consistency | 1 | Decide category list (see below) |
| 10 | Movimientos | The type chips run off the edge ("Transferencia…"). This is the standard sign of a scrollable row, but older users may miss it. | Recognition | 1 | Kept; watch in real tests |

| 11 | Elegir cuenta, Respaldar | The "Continuar con Apple" label was larger than Google's and Microsoft's, because it was Apple's full-button image (reported by the owner). | Consistency | 2 | **Fixed:** all three use the same button. Apple's mark is its official logo-only asset (allowed by Apple's guidelines) |

No blockers (severity 4) were found. Every fix is reflected in the mockups, the prototype, DESIGN.md, voice-and-tone, voice-and-ai-setup, alert-access, dark-mode and the test plan.

## Decisions for the owner

1. **How to treat loans (#6).** Recommendation: add a movement type **Préstamo** that, like transfers, is **excluded from spending and budgets** and creates a "Te debe $50.000" item. When the money comes back, the repayment is matched to it. Alternative: keep loans as an expense category (simpler, but it distorts totals). This affects the data model, so decide before building.
2. **Category list (#9).** Define the default categories before building (for example, whether Domicilios is its own category or part of Comida). Budgets, insights and charts depend on it.

**Follow-up:** both were written up as decisions and **accepted on 2026-12-14**: [0001 Loans](../decisions/0001-loans-between-people.md) and [0002 Categories](../decisions/0002-default-categories.md), plus [0003 Credit cards](../decisions/0003-credit-cards.md). Findings #6 and #9 are fixed in the mockups.

## What still needs real people

- Whether people truly understand the offline trade-off (Q2 in the test plan). This matters most, because a wrong guess means lost data.
- How much they trust Luca with their email, even with the new explanation (Q3).
- Whether the voice flow feels natural with real speech and accents (Q4). This needs the on-phone AI spike too.

Run [`usability-test-plan.md`](usability-test-plan.md) when possible. Even 3 people on Task 1 and Task 2 would cover the two highest risks.
