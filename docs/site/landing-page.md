# Public site: landing page "El punto"

> Design of Luca's public landing page at `https://luca.web-projects.app` (code in the public repo `cami98735264/luca-landing-website`): every chapter with its final Spanish copy, each motion moment with its token and its reduced-motion version, every interaction state, the waitlist, the privacy page, and the claims the page may make. Decision record: [0018](../decisions/0018-public-site-and-waitlist.md).

**Interactive demo (2026-12-22): recorded, owner review pending**, in place of the video ([section 2](#demo-interactiva-the-heros-visual-in-place-of-the-video)).

**Status:** designed 2026-12-17/18 from the approved proposal ("El punto") and the owner's decisions of 2026-12-17 ([0018](../decisions/0018-public-site-and-waitlist.md)); built in luca-app `apps/site`, **live since 2026-12-18** and moved the same day to the public repo `cami98735264/luca-landing-website` (deploys from there through Cloudflare Workers Builds once linked). The owner approved the copy, including the founder note (2026-12-18).

**v2 (2026-12-18): shorter page with a demo video**, from a client's feedback (section 2). Accepted 2026-12-18 by the owner and published ([0018 addendum](../decisions/0018-public-site-and-waitlist.md#addendum-2026-12-18-shorter-page-and-a-demo-video)). Live at https://luca.web-projects.app.

There are no separate static mockups for the site: the built page is the mockup, and the verification screenshots (390 px and 1440 px, light and dark, reduced motion, no JS) are the review material.

## 1. Rules the page follows

- **Identity:** Luca Forest (`brand-deep`) for hero surfaces, `primary-strong` for actions, Luca Coral (`accent`) only as **the dot**: one coral focal point per view, never coral text. Plus Jakarta Sans only (self-hosted subsets, weights 400, 500, 700 and 800; only 800 is preloaded). Amounts are ExtraBold with tabular figures, formatted `$180.000`, `−$42.900` (U+2212), `+$3.200.000`. Sentence case, tú, simple words ([voice and tone](../brand/voice-and-tone.md)).
- **Logos:** the reversed wordmark "luca." in the header (alone, never next to the icon); the icon only as the favicon. Bank marks only from [`assets/third-party/banks/`](../../assets/third-party/README.md), unmodified; a bank with no file there is shown as its name in text, never a drawn mark (Transfiya got its official file on 2026-12-18).
- **Colour:** tokens come from `tokens/luca.css` + `tokens/themes.css` (generated). The page follows the visitor's light/dark preference without JS and can be switched live between light and dark (v2 dropped the 5-scheme picker; [color schemes](../design/color-schemes.md), [dark mode](../design/dark-mode.md)).
- **Shapes and icons:** squircle-ish radii from the tokens (`lg` cards, `xl` hero and phone, `full` pills), Lucide icons inlined as SVG (2 px stroke), flat depth (level 2 shadow only on the phone frame, none in dark mode). The phone frame is a dark device bezel in BOTH modes (it never takes the ink colour, which turns near-white in dark mode); in dark mode a 1 px `border`-coloured edge keeps it visible against the dark page (owner bug report 2026-12-18: the frame turned white after switching to dark).
- **Privacy:** no cookies, no analytics, no storage in the browser (the mode lives in memory only), no third-party requests: fonts, icons, images, the video and scripts are served by the site itself (CSP `media-src 'self'`). Strict Content-Security-Policy and security headers on every response.
- **Honesty:** only the claims in section 8. No statistics, testimonials, store badges, download counts, prices or comparisons with other apps. Unsupported banks never look like they work.
- **No JS = the complete page:** every section, the video (native controls) plus a still-per-step walkthrough in `<noscript>`, the FAQ (`<details>`), the waitlist form (plain POST) and `/pruebalo`'s static example work without JavaScript.

## 2. Structure and copy (es-CO), v2

**v2 (2026-12-18, from a client's feedback; [0018 addendum](../decisions/0018-public-site-and-waitlist.md#addendum-2026-12-18-shorter-page-and-a-demo-video), accepted 2026-12-18).** The client liked the idea but felt saturated: the page kept explaining what he had already understood, some things repeated, the copy was general, and he asked twice for *un video de la aplicación* explaining step by step what you can do. v2 shows the real app in a 50-second captioned video right in the hero, names concrete actions instead of benefits, and says each idea once.

Measured on the live v1 page (headless Chrome, viewport by viewport, 2026-12-18): 11 blocks, 1,152 words in `<main>`, 16,965 px = **20.1 screens at 390 px** and 12,414 px = 13.8 screens at 1440 px; the first app screen appears 1.3 screens down on a phone. v2 targets: ≤ 8 sections, ≤ 550 words in `<main>`, ≤ 10 screens at 390 px, the video's play button visible within the first scroll on a phone. Built (local, 2026-12-18): 6 sections, 515 words, 7.2 screens at 390 px (5.2 at 1440 px), the video 0.85 screens down on a phone.

**What v1 said more than once (and where v2 says it once):**

| Idea | v1 said it in | v2 says it in |
| --- | --- | --- |
| Luca reads the alerts your banks already send, scattered over SMS/correo/notification | hero line, §2 *Tu plata está regada* text + 9 alert cards, §3 intro, data-flow list (§7), founder note | hero line + video step 1 |
| Which banks Luca reads | hero bank chips (9), §2 alert cards, §8 table, FAQ *¿Funciona con mi banco?* | §3 *Bancos* only (the hero names three as examples) |
| No bank passwords | hero line, §7 *Luca nunca…*, founder note, FAQ *¿Me van a robar los datos?* | hero facts only |
| Encrypted on the phone, backup the server can't read | §7 data flow, FAQ *¿Me van a robar los datos?* | §4 one line |
| Changing phones / recovery code | §7 *¿Cambias de celular?*, FAQ | FAQ only |
| Cash: tell Luca | §2 *Efectivo* card, §5 *¿Pagaste en efectivo? Cuéntaselo.*, FAQ *¿Y el efectivo?* | video step 3 (+ the optional `/pruebalo` page) |
| One list for everything | hero *todo junto*, §3 *una sola lista*, §4 Movimientos, founder note | video step 1 |
| "En qué se te va la plata" | H1, §2 eyebrow, §6 H2, §4 Estadísticas, closing H2, founder note | video step 5 |
| Cuotas / préstamos y fiado | §4 Tarjeta + Préstamos, §6 toggles, Pruébalo chip | §2 *Y también* list |
| SMS + correo counted once | §3 steps 1 **and** 2 (same $180.000 told twice) | §2 *Y también* list |
| Free | FAQ only (collapsed) | hero facts only |
| Android first / iPhone later | §8 status, *Lo que viene*, FAQ | hero line (*tu celular Android*) + FAQ *¿Hay app para iPhone?* (what comes next) |
| Waitlist form | three CTAs (hero, sample month, closing) | two (hero, closing) |

**Order:** hero (with the video) · 2 *Lo que haces con Luca* · 3 *Bancos* · 4 *Privacidad* (Forest) · FAQ · 5 *Cierre* (Forest) · footer — FAQ sits between the two Forest sections so they never run together, and the page ends on the call to action.

**Cut or merged:** §2 *Tu plata está regada* (alert collage, Excel/notes scraps) — cut, the video shows a real alert arriving; hero bank chips and *Míralo con tus colores* (5 schemes) — cut, light/dark stays in the bar; §3 *Luca lo junta* (drawn scene) and §4 *Míralo por dentro* (6 screens) — replaced by the video and its 5 steps; §5 *Pruébalo* — moved to its own page `/pruebalo` (same reader, linked once); §6 sample month — cut (hypothetical, repeated cuotas and fiado); §7 *Confianza* and §8 *Hoy, con honestidad* — merged into §4 *Privacidad* + the closing status line; the four-sentence founder note — its first sentence only, in the closing (owner decision L-V3); FAQ *¿Me van a robar los datos?*, *¿Funciona con mi banco?*, *¿Y el efectivo?*, *¿Cuánto cuesta?* — answered on the page already.

### 0. Barra fija

- Left: the reversed wordmark `luca.` (link to the top, `aria-label="Luca, inicio"`).
- Links: **Cómo funciona** (→ 2) · **Bancos** (→ 3) · **Privacidad** (→ 4) · **Preguntas** (→ FAQ) · **Aporta muestras** (`/aportar`). Mobile (< 960 px): the same links in a `<details>` menu (works without JS).
- **Modo oscuro** toggle (`aria-pressed`, hidden without JS) and **Avísame** (→ closing form). Skip link *Saltar al contenido* first.

### 1. Hero (Forest; the video is the visual)

- H1: **Tus gastos se anotan solos** + the coral dot as its full stop.
- Line: *Luca lee en tu celular Android las alertas que te mandan Nequi, Davivienda, Nu y otros bancos, y anota cada movimiento por ti.*
- Facts (one row of three, icons): *Luca es gratis* · *Sin claves de tu banco* · *Tus movimientos solo los ves tú*.
- Waitlist form (section 5 of this doc): **Avísame cuando salga**, consent, privacy line, waitlist count.
- Visual: **the interactive demo** (below; recorded 2026-12-22, owner review pending; the live page still shows the video) in a rounded card; on phones it follows the form, so its play button is inside the first scroll.

### Demo interactiva (the hero's visual, in place of the video)

> Accepted 2026-12-23 (owner, chat; [0018 addendum](../decisions/0018-public-site-and-waitlist.md#addendum-2026-12-22-interactive-demo-in-place-of-the-video)). Live since 2026-12-23.

The visitor uses Luca's own clickable prototype inside a phone frame, guided one short instruction at a time. Every screen is **generated from `screens/`** by the site's build (`scripts/demo.ts`): the states' HTML, the hotspots that `_kit/kit.js` binds, the tokens, icons and logos. No screen is copied or edited by hand.

- **Closed:** a phone (dark bezel, 390 × 844) showing Luca's real Inicio, and nothing over its screen but Luca. Once, when it comes into view, the tour's first alert lands, *Rappi* slides into Movimientos recientes and is outlined for a moment, and the balance goes from $2.186.600 to $2.143.700 (it changes, it never counts). With reduced motion it is already there. Both pictures come from `02-inicio#recorrido-al-dia` (the site's `scripts/hero.mjs`). The way in is the coral button **Probar la demo**, under the promises and above the form, with *Sin instalar nada. A tu ritmo, con voz o sin ella.*; the phone and its alert open it too. It is the hero's only coral button. Caption: *Toca el teléfono: Luca te responde. Los datos son de ejemplo.* Nothing of the demo is requested until a tap. The five steps of section 2 open the tour at their place with **Pruébalo**. Without JavaScript, or if the demo fails, the video plays in the same phone. (Owner, 2026-12-23: a button over the video's poster didn't read as a button and the poster didn't look good.)
- **Opening:** the hero's phone grows into a full Forest stage (`duration-slow`, `ease-standard`). Then the choice: **¿Te lo cuento con voz?** *El texto siempre está a la vista. Puedes cambiarlo cuando quieras.* → **Empezar con voz** · **Sin voz**. Nothing sounds, and no recording is requested, before that choice.
- **Controls:** progress in five parts, **Voz**, **Sonido**, *Empezar de nuevo*, *Cerrar la demo*, **Atrás**, **Seguir**, **Oír otra vez** and **Explorar libremente** (the whole prototype, with *Mostrar dónde tocar*). A tap elsewhere repeats the touch cue: *Toca lo que está resaltado, o explora libremente.* Never a shake, never a countdown.
- **End:** **Avísame cuando salga** closes the stage at the waitlist form · *Empezar de nuevo* · *Explorar libremente*.

| # | Part | State | On screen | Voice, opening (`event`) | Reaction | Hint |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Llega una alerta | `02-inicio/notificaciones#recorrido-compra` | *Pagaste en Rappi con Nequi. Toca el aviso de Luca.* | Hola, soy Luca. Acabas de pagar cuarenta y dos mil novecientos pesos en Rappi. `aviso` Nequi te avisó, y yo leí esa alerta. `aviso` Toca mi aviso para ver qué hice con ella. `toca` | Bien, ya estás dentro de Luca. | Cuando quieras, toca el aviso resaltado. |
| 2 | Llega una alerta | `03-movimientos/detalle-movimiento/editar-movimiento#default` | *El gasto ya está guardado y no escribiste nada. Ciérralo.* | Este gasto ya quedó guardado. Yo puse el monto y la categoría. Tú no tuviste que escribir nada. Toca la equis para cerrarlo. `toca` | Ahora estás en tus movimientos. | La equis está arriba, junto al título. |
| 3 | El correo repetido | `03-movimientos#recorrido-correo` | *Davivienda ya te avisó por SMS de la compra en D1. Ahora llega el correo. Quítalo con un toque.* | Hace un momento también pagaste en D1. Davivienda ya te había avisado por mensaje. Ahora te llega un correo de la misma compra. `aviso` Toca el aviso para quitarlo. `toca` | Listo, el aviso se fue. | Toca el correo que está arriba. |
| 4 | Un gasto en efectivo | `03-movimientos#recorrido-lista` | *D1 sigue una sola vez. ¿Y lo que pagas en efectivo? Toca el botón coral.* | La compra de D1 aparece una sola vez. `mira` Llegaron dos alertas y yo conté una compra. El efectivo es distinto, porque ningún banco me avisa. Cuéntamelo tú con el botón coral. `toca` | Aquí me cuentas lo que quieras anotar. | El botón coral está abajo, en el centro. |
| 5 | Un gasto en efectivo | `04-cuentale#escribiendo-vacio` | *Escribe un gasto como se lo dirías a un amigo.* | Escríbeme un gasto con tus palabras. `mira` Dime cuánto fue y con qué pagaste. Lo que escribas se queda en tu navegador. También puedes usar el ejemplo. | Ya lo leí. | Si no se te ocurre nada, usa el ejemplo. |
| 6 | Un gasto en efectivo | `04-cuentale/revision#recorrido-efectivo` | *Esto entendió Luca. Nada se guarda sin tu OK: toca Guardar.* | Esto fue lo que entendí. Revísalo con calma. Sin tu permiso no guardo nada. Si está bien, toca Guardar. `toca` | Quedó guardado. | El botón Guardar está debajo del gasto. |
| 7 | Un gasto en efectivo | `04-cuentale/revision#recorrido-guardado` | *Guardado. Búscalo en tus movimientos.* | Tu gasto ya está con los demás. Toca Ver mis movimientos. `toca` | Volvimos a tu lista. | Sigue con el botón Ver mis movimientos. |
| 8 | Lo que Luca no sabe | `03-movimientos#recorrido-efectivo` | *Ahí está, de primero. Toca Inicio para ver cuánto tienes.* | Aquí está lo que me contaste. `entra` Quedó en la misma lista que las compras del banco. Toca Inicio para ver cuánto tienes. `toca` | Este es tu Inicio. | Inicio está abajo, a la izquierda. |
| 9 | Lo que Luca no sabe | `02-inicio#recorrido-por-revisar` | *Enviaste plata por Nequi y el aviso no dice a quién. Luca te pregunta: toca «1 movimiento por revisar».* | Aquí ves cuánto tienes hoy. También enviaste cincuenta mil pesos desde Nequi. Esa alerta no dice para quién fue. Yo no adivino, te pregunto. Toca el movimiento por revisar. `toca` | Esta es mi pregunta. | Toca la tarjeta resaltada. |
| 10 | Lo que Luca no sabe | `02-inicio/por-revisar#recorrido-envio` | *Respóndele con un toque: «A otra persona».* | El dinero pudo ser para otra persona. También pudo pasar a otra cuenta tuya. En este ejemplo fue para otra persona. Elige esa respuesta. `toca` | Entonces sí cuenta como gasto. | Toca la respuesta resaltada. |
| 11 | Lo que Luca no sabe | `02-inicio/por-revisar#recorrido-categoria` | *Quedó como gasto. Elige en qué fue, por ejemplo Regalos.* | Ahora dime en qué fue. Si fue un regalo, toca Regalos. `toca` | Gracias, ya lo anoté. | Cualquier categoría sirve. |
| 12 | Lo que Luca no sabe | `02-inicio/por-revisar#vacio` | *Todo al día. Vuelve a Inicio y mira tu saldo.* | Ya no tengo más preguntas. Toca la flecha para volver a Inicio. `toca` | Estamos de vuelta en Inicio. | La flecha está arriba, a la izquierda. |
| 13 | En qué se va la plata | `02-inicio#recorrido-al-dia` | *Tu saldo pasó de {saldoAntes} a {saldo}. Toca Estadísticas.* | Mira tu saldo. `mira` Ya descuenta los cincuenta mil pesos que enviaste. `saldo` Ahora veamos en qué se va tu plata. Toca Estadísticas. `toca` | Estas son tus estadísticas. | Estadísticas está abajo, junto al botón coral. |
| 14 | En qué se va la plata | `05-estadisticas#recorrido` | *En esto se te fue la plata este mes. Toca Domicilios.* | Este es tu mes por categorías. La más grande aparece primero. La compra de Rappi está en Domicilios. Toca Domicilios para ver el detalle. `toca` | Este es el detalle de Domicilios. | Domicilios es la barra resaltada. |
| 15 | En qué se va la plata | `05-estadisticas/detalle-categoria#recorrido-domicilios` | *Te pusiste un límite para domicilios y la compra en Rappi ya está contada.* | Te pusiste un límite de doscientos mil pesos para domicilios. `mira` La compra de Rappi ya está sumada. Así funciona Luca. Llega la alerta y yo la anoto. Déjame tu correo y te aviso cuando salga. | — | Cuando quieras, déjame tu correo. |

**The figures follow from each other.** They start from the `recorrido-*` states: Saldo total $2.079.400 → $2.067.400 (taxi, $12.000 in cash) → $2.017.400 (the $50.000 sent by Nequi, once it is known to be an expense); Salió en diciembre $1.558.400 → $1.608.400, which is what the categories add up to; Domicilios $130.000 of a $200.000 budget. Another expense typed by the visitor is read by the real reader (`vendor/luca-tell.js`) and moves every later figure; `data-cifra`, `data-fila`, `data-lista` and `data-categoria` mark them in the mockups, so keep those attributes when a `recorrido-*` state changes.

**The repeated email uses Davivienda** (an SMS and, one minute later, the email of the same purchase at D1), because that pair is proven by luca-app's tests; there is no real sample of a Nequi purchase email.

**Left out of the demo** (`web/demo/publicar.json`, each with its reason): iPhone, alert forwarding, AI, the team's internal screens, and any state where a bank Luca doesn't read yet appears. A tap that led there says *Esta parte no está en la demo.* The build also fails if a published state shows a word from the file's `never` list (Bancolombia, DaviPlata, iPhone, store names…).

**Motion** is the app's ([0017](../decisions/0017-motion-system.md)), with every duration, curve and distance read from `--motion-*`: press scale and row highlight, sheets with drag on the handle, toasts, push and back, tab change, tasks from the bottom, list changes, skeleton to content, meters and columns filling once. Amounts never count up. Reduced motion: `duration-fast` fades.

**Voice.** The visitor's progress drives it, never the clock:

- Each step has an **opening** that explains it, a **reaction** said only when he does it himself (not when he uses *Seguir*) and one **hint** after 14 s without a touch, said once. Nothing moves him forward: only his action or **Seguir**.
- A sentence may name its screen event: `aviso` (a notification drops), `mira` (outline), `entra` (the movement arrives), `saldo` (the balance changes, with a fade, never counting) or `toca` (the touch cue). The event starts with its sentence, and *Toca…* is said only when the control is in view and can be tapped.
- If he goes ahead, back, restarts, explores or repeats, the sentence is cut with a short fade and the one for the new state plays: never two voices, never a screen he left. Muted, blocked, slow or failed audio: same tour with its text. A hidden tab stops it where it is, and finished sentences aren't repeated.
- Someone glad to show you something: warm, lively and calm (tú), sentences that flow into each other, with questions and an occasional exclamation (owner, 2026-12-23: short flat sentences with fixed pauses sounded unemotional). A step's opening is recorded in one take and cut at its own pauses. No colons, ellipses, lists or figures in digits; amounts as spoken, no claim outside section 8, no figure the visitor may have changed. Each sentence has its own pause (`pausa`), adjustable without recording again.
- One recording per sentence, imported with `pnpm voz <folder>` in the site repo (−16 LUFS), which records the voice, its model and licence and a hash of each text. A synthetic voice shows **Voz generada con IA**. Until the approved recordings are imported the voice is a **placeholder, not licensed for publishing**: `check-publish` refuses it.

**Fallback:** without JavaScript, or if the demo can't load, the video below plays as before.

### Video: *Así funciona Luca* (50 s; fallback of the demo)

Real footage of the app (web export of luca-app with `?demo=video`, scripted in headless Chrome, never a mock-up; the only overlay is a tap marker like Android's *Mostrar toques*), captions burned in a Forest band above the app (with *PASO n DE 5*; a thin light rule separates it from the app) so it reads without sound and in any player, also fullscreen and without JS; the same captions as a WebVTT track (`kind="captions"`, `srclang="es"`, not `default` so they never show twice; with JS its cues also mark the active step in section 2). No sound track. `preload="none"`, poster image, native controls, `playsinline`; never autoplays (reduced motion needs nothing extra: poster + play button is the default). Files self-hosted: H.264 MP4 + VP9 WebM, each ≤ 3 MB (built: 1.08 MB and 0.98 MB, 600 × 1368, 30 fps). `/video/*` goes through the site Worker (`run_worker_first`) so it answers byte ranges with 206: Workers static assets answer `Range` with 200 + the whole file, and Safari (every iPhone browser) plays video only from 206 responses. Those requests count against the Workers free quota (100,000 a day; past it they get 429, the page itself keeps working). The play button sits in the middle of the poster; with JS it replaces the native controls until the first play.

Demo data (`seedDemo` variant `video`, luca-app `packages/db/src/demo.ts`): Nequi, Davivienda *1234, RappiCard (debt $1.230.000) and Efectivo; Saldo total $2.122.300; no names, no owner identifiers. The two alerts that arrive are `VIDEO_DEMO_ALERTS`, real fixture wordings with the demo's amounts, fed through the real pipeline (`ingestAlerts` → inbox → `processInbox`) by the web-only hook `lucaDemo.alert(key)`; `packages/db/test/demo-video.test.ts` proves each wording matches a fixture template and what it produces.

| # | Time | What the app shows (real) | Caption (burned + VTT) |
| --- | --- | --- | --- |
| 1 | 0:00–0:04 | Movimientos, today's list | *Te llega una alerta de Nequi: «Pagaste $42900.00 en RAPPI .»* |
| 1 | 0:04–0:09 | the alert goes through the pipeline; *RAPPI · Domicilios · −$42.900* appears at the top | *Luca la anota sola en Movimientos, con su categoría.* |
| 2 | 0:09–0:16 | tab Inicio: Saldo total $2.079.400, accounts, Tarjetas | *En Inicio ves cuánto tienes hoy, sumando todas tus cuentas.* |
| 3 | 0:16–0:24 | coral button → Cuéntale a Luca; *pagué 12 mil de taxi en efectivo* is typed | *¿Pagaste en efectivo? Cuéntaselo a Luca en una frase.* |
| 3 | 0:24–0:31 | the draft *Taxi · Transporte · Efectivo · −$12.000* → Guardar → saved | *Luca arma el movimiento y lo guardas con un toque.* |
| 4 | 0:31–0:35 | after *Ver mis movimientos*, Nequi's *Envío de plata exitoso* ($50.000) arrives: a *Por revisar* row and the banner *1 movimiento por revisar no se cuenta aún en los totales* | *Llega «Envío de plata exitoso» de Nequi, pero no dice a quién.* |
| 4 | 0:35–0:43 | *Revisar* → Por revisar: *¿A quién le enviaste esta plata?* → *A otra persona* (*Guardado como gasto.*) | *Luca te pregunta en Por revisar y respondes con un toque.* |
| 5 | 0:43–0:50 | *Volver* → tab Estadísticas: this month, *¿En qué se me fue la plata?* by category | *En Estadísticas ves en qué se te fue la plata este mes.* |

Poster: the Inicio frame with the band *Así funciona Luca · 50 s*. Without JS: the `<video controls>` still plays, and a `<noscript>` strip shows one still per step with its caption (the walkthrough). The capture and encode scripts live in luca-app `scripts/site-video/` (like `vendor-site-tell.mjs`, they write into the site repo's `public/video/`); re-run them when an app screen in the video changes.

### 2. Lo que haces con Luca (id `como-funciona`)

- H2: **Lo que haces con Luca**
- Ordered list = the video's five steps (always readable; with JS each step has a *▶ 0:09* button that plays the video from there, and the step playing is marked):
  1. **Te llega una alerta y Luca la anota.** *Pagaste $42.900 en Rappi con Nequi: aparece en Movimientos con su categoría, sin que escribas nada.*
  2. **Ves cuánto tienes hoy.** *Inicio suma Nequi, Davivienda y tu efectivo, y aparte lo que debes en tus tarjetas.*
  3. **Le cuentas lo que pagaste en efectivo.** *Escribes o dices «pagué 12 mil de taxi en efectivo» y Luca arma el movimiento. Nada se guarda sin tu OK.*
  4. **Respondes lo que Luca no sabe.** *Si una alerta no dice a quién le enviaste plata, Luca te lo pregunta en Por revisar.*
  5. **Ves en qué se te fue la plata.** *Estadísticas te muestra el mes por categoría.*
- **Y también** (short list with icons): *Tus tarjetas: cuánto debes y tus compras a cuotas, una por una.* · *Préstamos y fiado: quién te debe, con recordatorio.* · *Presupuestos y metas.* · *La misma compra por SMS y por correo cuenta una vez.* · *Pagar tu tarjeta desde otra cuenta no es un gasto: la primera vez Luca te pregunta.* · *Una compra rechazada no cuenta.*
- Link: **Prueba el lector de Luca en tu navegador** (→ `/pruebalo`).

### 3. Bancos (id `bancos`)

- H2: **Bancos que Luca lee hoy**
- Table (banco · por dónde), best-known first: Nequi (SMS, correo, notificación) · Davivienda (SMS, correo) · Nu (correo) · RappiCard (correo, notificación) · AV Villas (SMS) · Lulo Bank (SMS, correo, notificación) · Transfiya (SMS).
- *Transferencias Bre-B: desde Nequi, Davivienda y Lulo Bank.* · *Saldos desde tus extractos: Davivienda, Nequi, Nu, RappiCard, RappiCuenta, AV Villas y Global66.* · *Pronto: Bancolombia y DaviPlata.*
- *¿Tu banco no está? [Ayúdanos a leerlo](/aportar).*

### 4. Privacidad (Forest, id `privacidad`)

- H2: **Lo que Luca nunca hace** (v1's *Tu plata no se mueve. Tus movimientos solo los ves tú.* would repeat the hero facts)
- **Luca nunca…** *mueve tu plata: no tiene botón para transferir* · *te llama* · *te pide códigos por mensaje.* (*te pide las claves de tu banco* is in the hero facts)
- *Tus movimientos se guardan cifrados en tu celular. Tu respaldo sale cifrado: nuestro servidor no lo puede leer.*
- *Nuestra [política de privacidad](/privacidad) sigue la Ley 1581 de 2012.*

### 5. Cierre (Forest, last section before the footer; the dot comes to rest; id `avisame-final`)

- H2: **Avísame cuando salga** + the coral dot.
- Status: *Luca está en prueba. Leer Gmail para cualquier persona necesita la verificación de Google, y leer SMS desde la Play Store, la aprobación de Google Play; por ahora funciona solo para quienes invitamos.*
- Waitlist form (CTA #2) + privacy line.
- Founder line (first sentence of the approved note): *«Hice Luca porque quería saber en qué se me iba la plata sin anotar cada gasto.» — Cristián, quien hace Luca*

### Preguntas (FAQ, plain `<details>`)

- **¿Qué pasa si cambio de celular o borro la app?** *Con tu cuenta y tu código de recuperación, vuelve todo. Sin cuenta, tus datos viven solo en ese celular y se pierden si borras la app.*
- **¿Hay app para iPhone?** *Todavía no. Después vienen la Play Store, más bancos e iPhone. Sin fechas todavía.*
- **¿Y si mi banco no está?** *Mándanos capturas de sus alertas y aprendemos a leerlo: [ayúdanos a leer tu banco](/aportar). Mientras tanto, esos movimientos se los cuentas a Luca.*
- **¿Le falta algo a Luca?** *Cuéntanos: [envíanos una idea](/ideas). La leemos nosotros, las personas que hacemos Luca.*
- *¿Preguntas? Escríbenos a soporte@luca.web-projects.app*

### Footer

Unchanged except the version: *Luca 0.7.412 · versión de prueba · Sin cookies ni analítica · Política de privacidad · Eliminar tu cuenta · Aporta muestras de tu banco · Envíanos una idea · soporte@luca.web-projects.app* and *Luca no está afiliado a los bancos que muestra; sus marcas son de sus dueños.*

Version (decision [0022](../decisions/0022-app-version-and-release-channel.md)): the first item shows the latest released app version, read from `GET /v1/version` when the site is built for publication; offline or failing, the committed `release.json` (last known release, written by the release step) is used, so the page builds offline and needs no JS. Before the first release it is just *Luca*. No visitor-side refresh (no extra request per visit).

### Página `/pruebalo` (moved from v1 §5)

Same copy, states and engine as v1 *Pruébalo* (H1 **¿Pagaste en efectivo? Cuéntaselo.**, the line, the field, the three suggestion chips, *Esto pasa en tu navegador. No se envía nada.*, accounts Nequi, Davivienda, Tarjeta Nu, RappiCard, Efectivo; states table below). Linked once from section 2; the reader bundle loads only on that page.

Layout fixes from the owner's phone review (2026-12-18): the field's placeholder is the example itself (*pagué 25 mil de almuerzo con Nequi*, no *Por ejemplo:* prefix) so it fits a 390 px field; from 960 px the card sits in a narrow column, so *Leer* goes under the field instead of beside it; the closing link **Volver a ver cómo funciona Luca** spans the page width and uses the same 20 px arrow as *Prueba el lector de Luca en tu navegador*.

**Site-wide rules from the same review:** every icon has a size (the build gives each icon `1em` by default, so an icon without its own rule stays text-sized and can never fill the page, as the back arrow did); the file inputs on `/aportar` and `/ideas` show the browser's button as a pill (same shape as the chips) inside a dashed field, with no JS.

| State | What shows |
| --- | --- |
| Sin JS / inicial | A static example: *"pagué 25 mil de almuerzo con Nequi"* → draft card *Almuerzo · Gasto · Comida fuera · Nequi · Hoy · `−$25.000`* |
| Borradores | One card per draft: title, type (*Gasto, Ingreso, Transferencia, Le prestaste, Te prestaron, Te pagaron un préstamo, Pagaste un préstamo*), amount with its sign, category, account, *Hoy*. Footer *Entendido por: Lector de Luca* |
| Con preguntas | Each open question (e.g. *¿De qué cuenta salió?*, *¿Cuánto fue?* with *$300.000 / $300*) with answer chips; **Guardar** stays disabled with the reason above it: *Responde 1 pregunta para poder guardar* / *Responde 2 preguntas…* |
| Guardado | *Listo. Así quedaría en tus movimientos.* + the rows as Movimientos would list them, and *Probar otra frase* |
| No entendí | *No te entendí bien. En "{texto}" no encontré un monto ni qué pasó. Escríbelo con el monto, en qué fue y con qué cuenta.* |
| Vacío | Leer with an empty box: *Escribe algo primero, por ejemplo: pagué 25 mil de almuerzo con Nequi.* |
| Reader failed to load | *No pudimos cargar el lector. Recarga la página para probarlo.* (the static example stays) |

Results are announced through a polite live region.

## 3. Motion

Every moment uses the DESIGN.md motion tokens (`--motion-*` in `tokens/luca.css`), moves only `transform`, `opacity` or `clip-path`, never hijacks scroll speed or direction, and never carries text that isn't also in the page. Amounts never count up or roll ([0017](../decisions/0017-motion-system.md)).

| # | Moment | Technique | Tokens | Reduced motion (`prefers-reduced-motion: reduce`) |
| --- | --- | --- | --- | --- |
| M1 | Hero dot appears, then the H1 and line | CSS keyframes on load (no delay to the text: the H1 is visible from the first frame, only the dot scales in) | `duration-slow`, `ease-enter` | dot static; 150 ms fade (`duration-fast`) |
| M2 | Section reveals | `animation-timeline: view()`: a 16 px rise only (transform; **text is never hidden**, so headings read the same in a full-page capture, in print and before any animation runs); fallback: IntersectionObserver toggles a class | `ease-enter`, distance `distance-toast` | no rise; content static |
| M4 | Progress dot (desktop) | `animation-timeline: scroll(root)` moves a small coral dot down the right edge | `ease-linear` | hidden |
| M5 | Video step marker (v2) | while the video plays, the step whose cue is showing gets a `primary-strong` bar on its left (text never dimmed) | `duration-base`, `ease-standard` | instant |
| M8 | `/pruebalo` drafts | cards fade/rise in | `duration-base`, `ease-enter`, `distance-alert` | 150 ms fade |
| M10 | Press feedback | `:active` scale on buttons and chips | `scale-press`, `duration-instant` | none |
| M11 | Magnetic primary button (desktop, fine pointer) | button follows the pointer by up to 6 px | `duration-fast`, `ease-standard` | off |
| M13 | Mode change | View Transition of the page | `duration-base` | instant |
| M14 | Closing dot rests | dot of the closing H2 scales in when the section enters | `duration-slow`, `ease-enter` | static |

v2 has no pinned scenes: the video carries the walkthrough (v1's M3, M6, M7, M9, M12 and the chapter 3/4 scenes are gone with their sections). The video never autoplays, so reduced motion needs no other version.

Fonts are preloaded (four ~10 KB WOFF2 subsets) with `font-display: block`, so text never reflows when a font arrives (CLS 0); `swap` measured layout shifts of 0.1–0.26 on the hero form.

## 4. Waitlist

Form fields: **Tu correo** (`type=email`, `autocomplete=email`, required), consent checkbox (unchecked, required): *Acepto que Luca guarde mi correo para avisarme cuando salga, como dice la [política de privacidad](/privacidad).*, and a hidden honeypot field (`sitio_web`, off-screen, `tabindex=-1`, `autocomplete=off`). Button: **Avísame cuando salga**.

`POST /avisame` (the only server code; a Cloudflare Worker in `luca-landing-website`, D1 database `luca-site`):

| Case | Without JS (form post) | With JS (fetch, `Accept: application/json`) | Copy |
| --- | --- | --- | --- |
| Valid, new | 303 → `/gracias` | 200 `{"state":"ok"}` | **Listo. Te avisamos cuando Luca salga.** *Solo te escribiremos para eso. Si quieres que borremos tu correo, escribe a privacidad@luca.web-projects.app.* |
| Duplicate | same as valid (no hint that the email exists) | same | same |
| Honeypot filled | same as valid, nothing stored | same | same |
| Bad email | 303 → `/avisame/revisa` | 400 `{"state":"invalid_email"}` | *Revisa tu correo: parece que le falta algo, como la @.* |
| No consent | 303 → `/avisame/revisa` | 400 `{"state":"no_consent"}` | *Marca la casilla para que podamos guardar tu correo.* |
| Rate limited | 303 → `/avisame/espera` | 429 `{"state":"rate_limited"}` | *Recibimos varios intentos seguidos desde tu conexión. Espera unos minutos y vuelve a intentarlo.* |
| Server error | 303 → `/avisame/error` | 500 `{"state":"error"}` | *No pudimos guardar tu correo. Intenta otra vez en un rato.* |
| Network error (JS) | — | — | *No pudimos conectarnos. Revisa tu internet e intenta otra vez.* |
| Wrong method | 405, `Allow: POST` | 405 | — |

- Stored: `waitlist(email PRIMARY KEY, created_at, consent_version)` only. Email trimmed and lower-cased, ≤ 254 characters. `consent_version` = the policy version accepted (`1.1` today, the published policy; `1.2` once the site publishes the 2026-12-18 text, which asks before sending crash reports; the app stores `1.2` from its next release, [0014](../decisions/0014-account-sign-in-and-sync.md)). *Update 2026-12-18:* policy **1.3** (decision 0020: samples, ideas box, what the admin panel sees; *Vigente desde* 18 de diciembre de 2026) is published with both forms; the site's `CONSENT_VERSION` is `1.3` and the app stores `1.3` for new acceptances from its next release. *Update 2026-12-22 (owner OK):* policy **1.4** is published and `CONSENT_VERSION` is `1.4`; rows with `1.3` accepted the text of 18 December 2026 (same purpose and same data for the waitlist).
- Rate limit: 5 posts per connection per 10 minutes. The key is an HMAC-SHA-256 of the IP with a Worker secret (truncated), in a separate table `rate_limit(key, count, expires_at)` with no email and nothing that links the two; expired rows are deleted on every request. Why D1 and not memory: a Worker isolate's memory is per location and short-lived, so an in-memory counter wouldn't limit anything reliably; why hashed: the IP itself is never stored.
- **Waitlist count (owner, 2026-12-18; replaces "no live counter"):** under every form, *Ya hay {n} personas en la lista de espera.* (*Ya hay 1 persona…* for one; hidden while 0 or unknown, and without JS). `GET /avisame/cuantos` → `{ count }` only, cached 60 s; refreshed after a successful sign-up. A plain number that appears as is, never counting up (motion rule).
- No confirmation email, no cookies.
- Deletion on request: privacidad@luca.web-projects.app. The [privacy policy](../launch/politica-de-privacidad.md) lists the waitlist (what, purpose, retention, legal base, version).

## 5. Privacy page `/privacidad`

Built from [`docs/launch/politica-de-privacidad.md`](../launch/politica-de-privacidad.md) (the internal review note is dropped). The responsable's name, NIT, address and phone stay **placeholders** in the build; they are inserted only at publication, and the deploy script refuses to publish while placeholders remain.

## 6. Quality bars

Mobile first (360–430 px) up to large desktop; Lighthouse ≥ 95 on mobile in every category; LCP < 2 s on throttled 4G; CLS ≈ 0 (every image has width and height); total JS ≤ 35 KB gzip, deferred or lazy; the video ≤ 3 MB per format, `preload="none"`, never autoplays; WCAG AA in light and dark (axe 0 violations), keyboard and screen-reader friendly (skip link, visible focus ring `primary`, live regions for results).

## 7. Interaction states (summary)

| Element | States |
| --- | --- |
| Video | poster + play (idle) · playing (native controls; the active step marked) · paused · ended (poster frame stays) · failed to load (the steps and the `<noscript>` stills still tell it) |
| Step *▶ 0:09* button (JS) | plays the video from that step's cue · focus |
| Mode toggle | Claro / Oscuro (`aria-pressed`) |
| `/pruebalo` | inicial (static example) · leyendo · borradores · con preguntas · guardado · no entendí · vacío · lector no cargó |
| Waitlist | idle · sending (button shows *Enviando…*, disabled) · ok/duplicate · invalid email · no consent · rate limited · error · network error |

## 8. Claims the page makes (and where each is verified)

| Claim on the page | Verified in |
| --- | --- |
| Reads alerts: Nequi (SMS, correo, notificación), Lulo Bank (SMS, correo, notificación), Davivienda (SMS, correo), AV Villas (SMS), Nu (correo), RappiCard (correo, notificación), Transfiya (SMS) | luca-app `packages/parsers/fixtures/<bank>.<channel>/` (real anonymised samples, one parser per folder) |
| Bre-B transfers from Lulo Bank, Davivienda and Nequi | luca-app `packages/parsers/src/banks/lulo.ts`, `davivienda.ts`, `others.ts`; fixtures `lulo.notification`, `davivienda.sms/02`, `nequi.email` |
| Balances from statements: Davivienda, Nequi, Nu, RappiCard, RappiCuenta, AV Villas, Global66 | luca-app `packages/parsers/statement-fixtures/` |
| The same purchase by SMS and email counts once | luca-app `packages/db/test/late-email-dedupe.test.ts` |
| Paying your card (Nu from Nequi in the example) isn't spending; the first time Luca asks, then pairs on its own | luca-app `packages/parsers/src/pair.ts` (any movable outgoing + a card payment at another institution, same amount, ≤ 15 min), `packages/parsers/test/pair-site-example.test.ts` (the real Nequi Bre-B + Nu *¡Ya entró tu pago!* formats); decision 0010 (learned routes) |
| Declined purchases never count | `@luca/core` `isDeclinedAlert`, luca-app `packages/db/test/declined.test.ts` |
| Never asks for bank passwords; can't move money | no bank login in luca-app; Gmail scope read-only; no payment/transfer function |
| Never calls you; never asks for codes by message | company promises (owner, 2026-12-17, decision 0018) |
| Data encrypted on the phone | SQLCipher (luca-app ROADMAP milestone 1) |
| Backup the server can't read; a new phone restores with the account + recovery code | decision 0014 |
| Tell Luca by voice or text; nothing saved without your OK | decision 0011 |
| Cards: what you owe and your cuotas one by one | decision 0012, luca-app `packages/db/src/installments.ts` |
| Loans between people aren't spending ("¿Quién te debe?"), with reminders | decisions 0001, 0013 |
| Budgets and goals | luca-app `packages/db/src/budgets.ts`, `goals.ts` |
| Without an account, data lives only on that phone and is lost with the app | product description, decision 0014 |
| Luca is free | owner, 2026-12-17 (decision 0018) |
| Video: a Nequi purchase SMS is saved in Movimientos with its category, without typing | luca-app `packages/db/test/demo-video.test.ts` (fixture template `nequi.sms`, parser `nequi.sms`, category rule *rappi → Domicilios*) |
| Video: Inicio sums your accounts (Nequi, Davivienda, Efectivo) and shows card debt apart | decision 0005; `balanceTotal`, test above |
| Video: an alert that doesn't say who received the money is asked in Por revisar | `who_received` in `@luca/app` review.ts; test above (fixture `nequi.notification/02`) |
| Video: Estadísticas shows the month by category | luca-app `packages/db/src/stats.ts` `spendingBreakdown` |
| The video is real footage | luca-app `scripts/site-video/` (capture of the web export with `?demo=video`; no drawn screens) |
| Android first, iPhone later; Play Store not yet | decision A3; no Play listing exists |
| `/aportar`, `/ideas`: "Quitamos la ubicación y la fecha que traen las fotos" | luca-app `apps/api/src/contrib/images.ts` (server) + the browser re-encode (decision 0020) |
| `/aportar`: "Solo las ve quien hace Luca" (and, read-only, developers he names) | luca-app `PERMISSIONS` in `apps/api/src/roles.ts` |
| `/aportar`: "Se borran a más tardar 90 días después de revisarlas" | luca-app `purgeContributions` (daily cron); policy 1.3 §3.6 |
| `/eliminar-cuenta`: every statement | §11, table *Where each statement is verified* |

**Never claimed:** Bancolombia or DaviPlata alerts (shown as *Pronto*; the video shows only banks Luca reads), iPhone, a Play Store listing, a daily "spend today" number, on-phone AI, cloud AI, email forwarding, Gmail connection for everyone, statistics about Colombians, comparisons with other apps.

## 9. Aportar muestras

> Decision [0020](../decisions/0020-sample-contributions-roles-and-admin.md) (accepted 2026-12-18 (owner, chat)). Built in `luca-landing-website` behind `CONTRIBUTIONS_LIVE`, now **on**: the owner approved privacy policy 1.3 and the terms `aportes-1.0` on 2026-12-18, so the pages and links are built and published with policy 1.3 (with the switch off they are left out again).

**Pages:** `/aportar` (form), `/aportar/gracias`, `/aportar/revisa?error=<code>` (no-JS results), `/aportar/condiciones` (built from [`condiciones-aportes.md`](../launch/condiciones-aportes.md)). Until the form is live (`CONTRIBUTIONS_LIVE`, owner decision 2026-12-18), the publish build writes **none** of these pages (they 404) and nothing links to them; `check-publish` refuses policy 1.3 without the pages or the pages without policy 1.3, so both ship in one deploy. Linked, once live, from the nav (*Aporta muestras*), the footer and the FAQ answer *¿Funciona con mi banco?* (*…Si el tuyo no está, [ayúdanos a leerlo](/aportar).*).

**Copy (es-CO):**
- H1 **Ayúdanos a leer tu banco** · lead: *Luca anota tus movimientos leyendo las alertas de tu banco. Para leer un banco nuevo necesitamos ver cómo escribe: mándanos capturas de sus notificaciones, SMS o correos y lo agregamos.*
- **Qué capturar:** *Una alerta de un movimiento: enviaste plata, te llegó plata, compraste, pagaste la tarjeta, sacaste plata o te rechazaron un pago. Si puedes, una de cada tipo.*
- **Antes de subirla, tapa tus datos** (with a drawn example that names no real bank: a notification *Tu banco · Transferiste $50.000 a ████ ███ desde tu cuenta ****1234* with the name and all but the last 4 digits covered, amount and wording visible; it illustrates covering, not a format Luca reads): *Tu nombre y el de otras personas · Números de cuenta, tarjeta o celular (deja solo los últimos 4) · Tu número de documento · Códigos o claves: Luca nunca te los pide.* — *Deja a la vista el banco, el monto, el comercio y las palabras del mensaje.*
- Fields (same as the app, decision 0020 §2): **¿De qué banco o app es?** (a native `<select>` over the bank list, same ids as the app + *Otra (escríbela abajo)* → **¿Cuál?**), **¿Cómo te llegó?** (radios), **¿Qué movimiento es?** (optional select), **País** (Colombia), **Capturas** (*De 1 a 5 imágenes PNG, JPG o WebP, hasta 5 MB cada una.* With JS: previews with *Quitar*, shrunk to 2,000 px and re-encoded in the browser, so the location and date the photo carries are dropped), **Texto del mensaje (opcional)** *Si puedes, copia y pega el texto exacto: nos ayuda mucho.*, **Nota (opcional)**, **Tu correo (opcional)** *Solo si quieres que te avisemos cuando Luca lea tu banco.*, consent *Acepto las [condiciones para aportar muestras](/aportar/condiciones) y la [política de privacidad](/privacidad).*, honeypot `sitio_web`. Button **Enviar muestra**.
- The form posts straight to the API (`https://luca.api.web-projects.app/v1/contributions`, multipart; CSP `form-action`/`connect-src` allow that one origin). Without JS the API answers 303 to `/aportar/gracias` or `/aportar/revisa`.

| Case | Copy |
| --- | --- |
| Sent | **¡Gracias! Recibimos tu muestra.** *La revisamos a mano. Si la usamos, Luca empezará a leer ese mensaje en una próxima versión.* · *Enviar otra* |
| Missing field | summary *Revisa los campos marcados.* at the top (app and site) + the field's message (*Elige el banco o app.* · *Escribe el nombre del banco o app.* · *Elige cómo te llegó.* · *Sube al menos una captura.* · *Marca la casilla para poder enviarla.*) |
| Too big / wrong type / too small / too many | *Una de las capturas pesa más de 5 MB. Quítala o elige otra.* · *Solo PNG, JPG o WebP.* · *Una captura es muy pequeña para leer el mensaje.* · *Máximo 5 capturas.* (same copy as the app, `@luca/core` `contributionOutcome`) |
| Refused by the filter (422) | *No pudimos aceptar estas imágenes. Parece que no son capturas de un mensaje de tu banco o tienen contenido que no podemos guardar. Revisa que sean las capturas correctas e inténtalo otra vez.* |
| Rate limited (429) | *Recibimos varias muestras seguidas desde tu conexión. Intenta otra vez en una hora.* |
| Busy / closed (503) | *Ahora no estamos recibiendo muestras. Intenta otra vez más tarde.* |
| Network / server | *No pudimos conectarnos. Revisa tu internet e intenta otra vez.* (the site adds *Lo que llenaste sigue aquí.*) · *Algo falló de nuestro lado. Intenta otra vez en un rato.* |
| No-JS result `/aportar/revisa` | **No pudimos recibir tu muestra** + the message for `?error=<code>` from the rows above, then *Tienes que volver a elegir las capturas.* · *Volver al formulario* |

States: idle · filled · sending (*Enviando…*, button disabled) · sent · each error above (focus moves to the message, `role=alert`; a field's message clears as soon as it's fixed, the summary with the last one). Axe 0 violations, light and dark, 390 and 1440 px. No new third-party request: Turnstile stays off (decision 0020, owner decision 4).

**Claims on this page** (in §8 since publication, 2026-12-18): *"Quitamos la ubicación y la fecha que traen las fotos"* — `apps/api/src/contrib/images.ts` (server) + the browser re-encode; *"Solo las ve quien hace Luca"* — `PERMISSIONS` in `apps/api/src/roles.ts`; *"Se borran a más tardar 90 días después de revisarlas"* — `purgeContributions` (daily cron).

## 10. Envíanos una idea

> Decision [0020 §9](../decisions/0020-sample-contributions-roles-and-admin.md) (accepted 2026-12-18 (owner, chat)). Same switch as §9: built in `luca-landing-website` behind `CONTRIBUTIONS_LIVE` (on since 2026-12-18); with it off `/ideas*` is not built (404) and not linked. Never called "Sugerencias" (decision 0015 uses that word for Luca's own suggestions).

**Pages:** `/ideas` (form), `/ideas/gracias`, `/ideas/revisa?error=<code>` (no-JS results). Linked, once live, from the footer (*Envíanos una idea*) and the FAQ (*¿Le falta algo a Luca?* → *[Envíanos una idea](/ideas)*). The consent links to `/aportar/condiciones` (the terms cover samples and ideas).

**Copy (es-CO):**
- H1 **Envíanos una idea** · lead: *¿Qué le falta a Luca? ¿Algo te estorba o no funciona? Cuéntanos: lo leemos nosotros, las personas que hacemos Luca.*
- Info: **Leemos todo, pero no podemos responder a cada persona.** *Si hacemos tu idea, la verás en una próxima versión.* · Warning: **No incluyas datos de tu plata.** *Ni saldos, ni números de cuenta o tarjeta, ni claves. Si mandas capturas, tapa esos datos.* · Note: *Si Luca se cerró solo, eso ya nos llega por los reportes de fallos (si los activaste); aquí cuéntanos qué estabas haciendo.*
- Fields (same as the app, `06-perfil/idea`): **¿De qué se trata?** (radios: Idea nueva · Algo no funciona · Mejorar algo existente · Banco o app que falta · Otro; *Banco o app que falta* adds *Si tienes capturas de sus alertas, [ayúdanos a leer tu banco](/aportar).*), **Título** (≤ 80, placeholder *Por ejemplo: Separar los gastos de un viaje*), **Cuéntanos más** (10–2,000, placeholder *¿Qué te gustaría que Luca hiciera, o qué pasó? Si algo falló, cuéntanos qué estabas haciendo y qué esperabas que pasara.*), **Capturas (opcional)** (*Hasta 3 imágenes PNG, JPG o WebP de hasta 5 MB. Quitamos la ubicación y la fecha que traen las fotos.*; previews with *Quitar*, shrunk and re-encoded in the browser), **Tu correo (opcional)** *Solo si quieres que te preguntemos algo de tu idea.*, consent *Acepto las [condiciones para aportar](/aportar/condiciones) y la [política de privacidad](/privacidad).*, honeypot `sitio_web`. Button **Enviar idea**. Posts to `POST /v1/suggestions` (same CSP origin as §9).

| Case | Copy |
| --- | --- |
| Sent | **¡Gracias! Recibimos tu idea.** *La leemos con calma junto con las demás. No podemos responder a cada persona, pero si la hacemos, la verás en una próxima versión.* · *Enviar otra* |
| Missing field | summary *Revisa los campos marcados.* + *Elige de qué se trata.* · *Ponle un título corto.* · *Cuéntanos un poco más.* (or *…con una frase basta.* when under 10 characters) · *Marca la casilla para poder enviarla.* |
| Screenshots | same copy as §9 (*Una de las capturas pesa más de 5 MB…* · *Solo PNG, JPG o WebP.* · *Máximo 3 capturas.*) |
| Refused by the filter (422) | *No pudimos aceptar tu idea así. Tiene imágenes o palabras que no podemos guardar. Revisa el texto y las capturas e inténtalo otra vez.* |
| Rate limited (429) | *Recibimos varias ideas seguidas desde tu conexión. Intenta otra vez en una hora.* |
| Busy / closed (503) | *Ahora no estamos recibiendo ideas. Intenta otra vez más tarde.* |
| Network / server | as §9 |

States, a11y and claims: as §9 (axe 0, light/dark, 390/1440; *"Quitamos la ubicación y la fecha que traen las fotos"* — same code).

## 11. Eliminar tu cuenta

> Approved by the owner and published 2026-12-22 with privacy policy 1.4.

**Page:** `/eliminar-cuenta`, built from [`eliminar-cuenta.md`](../launch/eliminar-cuenta.md) (its first line, in English, is dropped). Same shell, text styles, accessibility and indexing as `/privacidad`; linked from the footer of every page (*Eliminar tu cuenta*) and from the policy (summary and §11). The site has no sitemap. No form and no script: the request is an email, so the page stores nothing.

**Google Play's requirement** ([source](https://support.google.com/googleplay/android-developer/answer/13327111), read 2026-12-22) and how the page meets it:

| Google asks for | On the page |
| --- | --- |
| A link that works, about deleting the account, easy to find on the page | The request by email is the first section |
| The app's or the developer's name as in the store | *Luca: finanzas personales*, *Cristack - Web Projects*, in the first paragraph |
| A request without going back to the app or reinstalling it (a customer-service email is accepted) | *Sin la app: escríbenos* |
| Any extra step, clearly explained | Confirming by reply; what to add for Microsoft accounts |
| What is deleted, what is kept and for how long | *Qué se borra*, *Qué queda y por cuánto tiempo* |
| Deleting other data without deleting the account (optional question in the form) | *Borrar solo una muestra o una idea* |

**Where each statement is verified** (luca-app `617d4aa`):

| Statement | Verified in |
| --- | --- |
| In-app path, the two choices and the button names | `apps/mobile/src/app/tu-cuenta.tsx`, `borrar-datos.tsx`; screens [`cuenta`](../../screens/06-perfil/cuenta/), [`borrar-datos`](../../screens/06-perfil/privacidad-y-datos/borrar-datos/) |
| What the server deletes, at once | `DELETE /v1/account` in `apps/api/src/index.ts`; `deleteUser` (session, device, identity, forwarding address, user with its consent record); the vault's `deleteAll()`; `deleteUserContributions`, `deleteUserSuggestions` |
| What *Todo* deletes on the phone | `apps/mobile/src/lib/wipe.ts` |
| Other phones stop syncing and keep their data | `revokeOtherDevices`; the wipe runs only on the phone in hand |
| A suspended account can't delete itself | the `/v1` middleware answers 403 (quality audit SEC-11) |
| By email, the owner deletes from the panel; the log keeps a masked email, role, status and counts, and can't be deleted | `DELETE /v1/admin/users/:id`, `maskEmail`, table `admin_audit` (append-only triggers) |
| Microsoft accounts have no email on the server | `recordSignIn` stores it only with `email_verified`; [Microsoft's token reference](https://learn.microsoft.com/en-us/entra/identity-platform/id-token-claims-reference) lists no such claim |
| 30 days for Cloudflare's recovery copies | [D1](https://developers.cloudflare.com/d1/reference/time-travel/): 7 days on the free plan, 30 on the paid one; [Durable Objects](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/): 30 days |
| 2 days (+1) for the forms' connection codes | `purgeSlots`, daily cron; from the API deploy that adds `submission_slot` |
| 90 days at most in Sentry | [Sentry](https://docs.sentry.io/security-legal-pii/security/data-retention-periods/): 30 days on the free plan, 90 on the paid ones |
| A deleted sample or idea leaves a record without its content, 180 days from when it was sent | `DELETE /v1/admin/contributions/:id`, `/v1/admin/suggestions/:id`, `purgeContributions`, `purgeSuggestions` |
| 15 working days | Ley 1581 de 2012, art. 15 (policy §12.2) |
