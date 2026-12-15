# Usability test plan: clickable prototype (round 1)

> **Status: postponed by the owner.** An expert review was done instead: [`expert-review-round-1.md`](expert-review-round-1.md). Run this plan when participants are available; Tasks 1–2 matter most.

> A small, cheap test of the riskiest parts of the design **before** any app code exists: first-run trust, choosing offline mode, connecting a source, and telling Luca a movement in a sentence (typed while no voice engine exists, [decision 0011](../decisions/0011-luca-reader-without-ai.md)). **Five people** are enough to find most serious problems ([Nielsen Norman Group](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)). The prototype and this plan are ready. **Running the sessions needs real participants and a facilitator; that part is not done yet.** Results go in [`usability-results-template.md`](usability-results-template.md) (copy it per round).

## What we want to learn

| # | Question | Screens | Decision it affects |
| --- | --- | --- | --- |
| Q1 | Do people trust Luca enough to continue past the welcome screen? Do they understand that Luca never asks for bank passwords? | `01-bienvenida` | Welcome copy, order of the three promises |
| Q2 | Do people who choose **"Usar sin cuenta"** understand what they give up (no backup, no other device, data lost with the phone)? | `elegir-cuenta`, `sin-cuenta` | Offline warning copy, whether the tick-box is enough |
| Q3 | Can people connect Gmail without help, and do they believe the "read-only, bank senders only" promise? | `conectar-fuentes`, `conectar-correo` | Source hub layout, trust copy |
| Q4 | Can people record a cash expense by telling Luca (typed), answer Luca's question and save, without errors? | `04-cuentale`, `revision` | Review screen, question pattern |
| Q5 | Can people find "how much did I spend on groceries (mercado) this month" and set a spending limit? | `05-estadisticas`, insight, `nuevo-presupuesto` | Navigation, insight banner |

## Participants

- **5 people** living in Colombia, 18–60, who use at least one of Nequi, DaviPlata, Bancolombia or another bank app weekly.
- Mix: at least 2 who don't track their money today, at least 1 over 45, at least 1 with an iPhone, and at least 1 with low confidence with technology.
- Not: designers, developers, or anyone who has seen Luca before.
- Incentive (suggested): a COP 30.000–50.000 voucher or a recharge.

## Setup

- **Prototype:** [`screens/_prototype/index.html`](../../screens/_prototype/index.html). Once GitHub Pages is on: `https://cami98735264.github.io/luca-inventory/screens/_prototype/`. Every screen opens with `?proto`; taps follow each screen's CTAs, and system dialogs (OAuth, file picker) show a short note instead.
- **Device:** the participant's own phone (best) or a laptop. Use 100 % zoom and full screen. Test one participant in dark mode (`@dark`) and one at large text if possible.
- **Session:** 30–40 minutes, in person or by video call with screen sharing. Record screen and audio **only with written consent**.
- **Roles:** one facilitator (talks) and one note-taker (silent).

## Script (Spanish, read naturally)

**Intro (3 min)**
> Gracias por ayudarnos. Vamos a probar el diseño de una app de finanzas que se llama Luca. No es la app real: algunas cosas no funcionan y los datos son de ejemplo. No estamos evaluándote a ti, estamos evaluando el diseño; si algo es confuso, es culpa del diseño. Te voy a pedir que pienses en voz alta: di lo que ves, lo que esperas que pase y lo que te confunde. ¿Te parece bien que grabemos la pantalla y el audio solo para nuestras notas?

**Warm-up (2 min)**
> ¿Cómo llevas hoy la cuenta de tu plata? ¿Qué apps de bancos o billeteras usas?

**Tarea 1: primer uso sin cuenta (Q1, Q2)**
> Acabas de instalar Luca. No quieres crear una cuenta, prefieres que todo quede en tu celular. Empieza a usar la app.

Success: reaches "¿De dónde vienen tus alertas?" through "Usar sin cuenta" after ticking the box. **Then ask:**
> Si mañana pierdes el celular, ¿qué pasa con tus datos en Luca? · ¿Podrías ver tus datos en otro celular?

Expected: "se pierden" and "no". Record the exact words.

**Tarea 2: conectar el correo (Q3)**
> Te llegan los avisos de tu banco al correo de Gmail. Haz que Luca los lea.

Success: Gmail connected, then Continuar, then ¿Qué fechas leemos? (Este mes), the live scan, Revisa lo que encontramos (Guardar), and Tus saldos de hoy. **Ask:**
> ¿Qué crees que puede ver Luca de tu correo? · Del 1 al 5, ¿qué tan tranquilo te sientes dándole acceso?

**Tarea 3: contar un gasto en efectivo (Q4)**
> Ayer pagaste 25 mil pesos de almuerzo con Nequi y le prestaste 50 mil a tu hermano. Cuéntaselo a Luca. (El prototipo ya tiene la frase escrita.)

Success: coral button (opens *escribiendo*), then the send arrow (**Enviar**), then answer "¿De qué cuenta salieron los $50.000?", then Guardar, then the "guardado" confirmation. **Ask:**
> ¿Quedó guardado algo que no querías? ¿Cómo lo cambiarías?

**Tarea 4: gasto en mercado (Q5)**
> ¿Cuánto llevas gastado en mercado este mes?

Success: says **$432.000** (Estadísticas tab).

**Tarea 5: ponerse un límite (Q5)**
> Sientes que estás gastando mucho en domicilios. Ponte un límite.

Success: opens "Nuevo presupuesto", from the insight on Inicio or from Perfil → Presupuestos y metas.

**Closing (5 min)**
> ¿Qué fue lo más fácil? ¿Lo más confuso? Si Luca existiera hoy, ¿la usarías? ¿Por qué sí o por qué no? ¿Algo te hizo desconfiar?

Then the 10-question **SUS** (System Usability Scale) in Spanish, from the results template.

## What to measure per task

- **Completion:** done alone / done with a hint / not done.
- **Time** on task (rough, from the recording).
- **Wrong taps** before the right path, and where.
- **Comprehension answers** (Tasks 1 and 2): correct / partly / wrong.
- **Quotes:** exact words that show confusion or trust.
- **Severity of each problem** found: 1 cosmetic, 2 minor, 3 major (slows or misleads), 4 blocker (can't finish, or misunderstands the offline risk).

## Pass criteria (round 1)

- Tarea 1: at least 4 of 5 complete it **and** answer the offline-risk question correctly. If 2 or more get it wrong, redesign the `sin-cuenta` screen before building.
- Tareas 2–5: at least 4 of 5 complete each without a hint.
- No severity-4 problem left open.
- Average SUS ≥ 70.

## After the sessions

1. Fill one results file per round (template), within 24 h.
2. List every problem with its severity and how many participants hit it. Fix severity 3–4 in the mockups (`screens/`) and re-render.
3. Note every change in the affected `screen.json` summary and in the commit message, linking the results file.
4. Re-test only the changed flows with 2–3 new people if a severity-4 problem was fixed.
