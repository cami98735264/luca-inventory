# Public site: landing page "El punto"

> Design of Luca's public landing page at `https://luca.web-projects.app` (code in the public repo `cami98735264/luca-landing-website`): every chapter with its final Spanish copy, each motion moment with its token and its reduced-motion version, every interaction state, the waitlist, the privacy page, and the claims the page may make. Decision record: [0018](../decisions/0018-public-site-and-waitlist.md).

**Status:** designed 2026-12-17/18 from the approved proposal ("El punto") and the owner's decisions of 2026-12-17 ([0018](../decisions/0018-public-site-and-waitlist.md)); built in luca-app `apps/site`, **live since 2026-12-18** and moved the same day to the public repo `cami98735264/luca-landing-website` (deploys from there through Cloudflare Workers Builds once linked). The owner approved the copy, including the founder note (2026-12-18).

There are no separate static mockups for the site: the built page is the mockup, and the verification screenshots (390 px and 1440 px, light and dark, reduced motion, no JS) are the review material.

## 1. Rules the page follows

- **Identity:** Luca Forest (`brand-deep`) for hero surfaces, `primary-strong` for actions, Luca Coral (`accent`) only as **the dot**: one coral focal point per view, never coral text. Plus Jakarta Sans only (self-hosted subsets, weights 400, 500, 700 and 800; only 800 is preloaded). Amounts are ExtraBold with tabular figures, formatted `$180.000`, `−$42.900` (U+2212), `+$3.200.000`. Sentence case, tú, simple words ([voice and tone](../brand/voice-and-tone.md)).
- **Logos:** the reversed wordmark "luca." in the header (alone, never next to the icon); the icon only as the favicon. Bank marks only from [`assets/third-party/banks/`](../../assets/third-party/README.md), unmodified; a bank with no file there is shown as its name in text, never a drawn mark (Transfiya got its official file on 2026-12-18).
- **Colour:** tokens come from `tokens/luca.css` + `tokens/themes.css` (generated). The page follows the visitor's light/dark preference without JS and can be switched live between the 5 schemes (Bosque, Café, Caribe, Orquídea, Páramo) × light/dark ([color schemes](../design/color-schemes.md), [dark mode](../design/dark-mode.md)).
- **Shapes and icons:** squircle-ish radii from the tokens (`lg` cards, `xl` hero and phone, `full` pills), Lucide icons inlined as SVG (2 px stroke), flat depth (level 2 shadow only on the phone frame, none in dark mode). The phone frame is a dark device bezel in BOTH modes (it never takes the ink colour, which turns near-white in dark mode); in dark mode a 1 px `border`-coloured edge keeps it visible against the dark page (owner bug report 2026-12-18: the frame turned white after switching to dark).
- **Privacy:** no cookies, no analytics, no storage in the browser (the bank chips, the scheme and the mode live in memory only), no third-party requests: fonts, icons, images and scripts are served by the site itself. Strict Content-Security-Policy and security headers on every response.
- **Honesty:** only the claims in section 8. No statistics, testimonials, store badges, download counts, prices or comparisons with other apps. Unsupported banks never look like they work.
- **No JS = the complete page:** every chapter, the static example of the reader, the sample month (initial state), the FAQ (`<details>`) and the waitlist form (plain POST) work without JavaScript.

## 2. Structure and copy (es-CO)

### 0. Barra fija

- Left: the reversed wordmark `luca.` (link to the top, `aria-label="Luca, inicio"`).
- Chapter jump menu: **Cómo funciona** (→ 3) · **Pruébalo** (→ 5) · **Confianza** (→ 7) · **Preguntas** (→ FAQ). Desktop: inline links. Mobile (< 960 px): a `<details>` "Capítulos" menu (works without JS).
- **Modo oscuro** toggle (button with `aria-pressed`; hidden without JS because it can't work).
- **Avísame** (button-on-brand, links to the closing form).
- Skip link "Saltar al contenido" first in the tab order.

### 1. Hero (Forest, above the fold at 360 × 640)

- H1: **Por fin sabes en qué se te va la plata** + the coral dot as its full stop (a drawn circle; the real "." is in the accessible text).
- Line: *Luca lee las alertas que tus bancos ya te mandan y te muestra todo junto. Sin escribir cada gasto. Sin claves de tu banco.*
- Waitlist form (section 5): label *Tu correo*, button **Avísame cuando salga**, consent box, privacy line *Sin cookies, sin rastreadores. Solo tu correo, para avisarte.*
- Bank chips: **¿Qué bancos usas?** · helper *Elige los tuyos y te mostramos sus alertas más abajo. No guardamos lo que elijas.* Chips (best-known first): Nequi, Davivienda, Nu, RappiCard, AV Villas, Lulo Bank, Transfiya and Bancolombia, DaviPlata with a **Pronto** tag. Chips are toggle buttons (`aria-pressed`); hidden without JS (the static alerts in chapter 2 stand in).
- Visual: the real Inicio screen (`screens/02-inicio`, state `default`, in the current scheme and mode) in a phone frame, slightly tilted on desktop. Below it: **Míralo con tus colores** — 5 scheme swatches (radio group) and *Claro / Oscuro*. Choosing repaints the whole page and the phone.

### 2. Tu plata está regada (normal scroll)

- H2: **Tu plata está regada.**
- Text: *Una alerta de Davivienda por SMS. Otra de Nu en el correo. Nequi te avisa en el celular. Y lo que pagaste en efectivo no queda en ningún lado.*
- Examples use well-known banks (owner, 2026-12-18: Lulo is little known); Lulo Bank stays only in the factual lists of banks Luca reads.
- Visual: a collage of alert cards in each bank's real format (texts below; the visitor's chosen banks first), an *Efectivo* note and a Bre-B transfer, in three depth layers. At the back, a spreadsheet scrap and a notes scrap, with the caption *Lo intentaste con Excel. Duró dos semanas.*
- Alert texts (wording of real, anonymised alerts in luca-app `packages/parsers/fixtures/`; amounts and merchants are examples):

| Bank · channel | Card text |
| --- | --- |
| Nequi · SMS | `Nequi: Pagaste $42900.00 en RAPPI .` |
| Nu · correo | *¡Ya entró tu pago!* — `Recibimos el pago que hiciste de tu Tarjeta de crédito Nu. Tu pago fue de $250.000,00` |
| Nequi · notificación | *Te enviaron plata por Bre-B* — `Te enviaron $45.000. Entra a tu app y revisa tu saldo.` |
| Davivienda · SMS | `DAVIVIENDA . Compra en Establecimiento, $180,000, Cta de Ahorros *1234,Hora 17:47,Lugar SUPERMERCADO.` |
| AV Villas · SMS | `AVVillas. 12/12/26 13:05 COMPRA CON TU TARJETA CREDITO 1234 POR $ 68,000 EN DROGUERIA` |
| RappiCard · correo | *RappiCard - Resumen de transacción* — `Realizaste una compra con tu RappiCard. Monto $84.500` |
| Transfiya · SMS | `CAMILA te envio $ 26.500 por Transfiya. Revisa el saldo en tu cuenta de NEQUI.` |
| Nequi · correo (Bre-B) | *¡Enviaste plata por Bre-B!* — `Enviaste de manera exitosa 68.500 a la llave @… de CAMILA R.` |
| Efectivo (note) | *Efectivo: el tinto, el bus, la tienda… no queda en ningún lado.* |

- A chosen **Pronto** bank adds a neutral note: *Bancolombia todavía no: te avisamos cuando Luca lea sus alertas.* (same for DaviPlata).

### 3. Luca lo junta (short sticky scene, ~150 vh on desktop)

- H2: **Luca lo junta.** Intro: *Luca lee esas alertas en tu celular y las vuelve una sola lista.*
- The content is an ordered list (always readable, also without JS); the phone beside it is a drawn Movimientos list (HTML, not an image) that follows the active step:
  1. **Llegan las alertas.** *La compra de $180.000 en Davivienda llega dos veces: por SMS y por correo.* (the phone shows both rows only in this step; the duplicate and the intermediate labels are `aria-hidden`, so text readers get the list, not the animation frames)
  2. **El mismo gasto por SMS y por correo cuenta una vez.** *La compra de $180.000 en Davivienda llegó dos veces; en tu lista aparece una.*
  3. **Pagar tu tarjeta no es un gasto.** *Si pagas tu tarjeta Nu desde Nequi, queda como* Entre tus cuentas *(⇄). La primera vez Luca te pregunta; después lo une solo.*
  4. **Una alerta de compra rechazada no cuenta.** *Si el banco dice rechazada, Luca no la suma.*
- Phone rows (final state): *Supermercado* · Davivienda · `−$180.000` (tag *SMS + correo: cuenta una vez*); *Pago Tarjeta Nu* · Nequi → Nu · `⇄ $250.000` (tag *Entre tus cuentas*; the same $250.000 as Nu's *¡Ya entró tu pago!* card in chapter 2); *Compra declinada* · Davivienda SMS · `$135.000` in AMAZON MARKETPLACE struck through (tag *No cuenta*); *Rappi* · Nequi · `−$42.900`; *Bre-B de Camila* · Nequi · `+$45.000`.

### 4. Míralo por dentro (sticky phone on desktop; stacked on mobile)

Real rendered screens from `screens/` (light, or `@dark` in dark mode; Inicio also per scheme):

1. **Inicio** (`02-inicio`): *Cuánto tienes hoy, en todas tus cuentas.*
2. **Movimientos** (`03-movimientos`): *Todo en una sola lista, con filtros por cuenta y categoría.*
3. **Estadísticas** (`05-estadisticas`): *En qué se fue la plata este mes, por categoría.*
4. **Tarjeta** (`02-inicio/tarjeta`): *Cuánto te queda por pagar, con tus cuotas una por una.*
5. **Préstamos** (`02-inicio/prestamos`): *¿Quién te debe? Préstamos y fiado, con recordatorio.*
6. **Presupuestos y metas** (`06-perfil/presupuestos-y-metas`, state `presupuestos`): *Llegar a fin de mes con algo guardado.*

Each screen image has `alt` text saying what it shows. Mobile: no pinning, each step is caption + screen.
On phones the steps are separated by 56 px so a step's number never touches the previous phone (owner bug 2026-12-18; desktop keeps no gap, the sticky phone carries the spacing).

### 5. Cuéntale a Luca (Pruébalo)

- H2: **¿Pagaste en efectivo? Cuéntaselo.**
- Text: *Escribe un movimiento como se lo dirías a un amigo. Luca lo vuelve un borrador y te pregunta lo que falte. Nada se guarda sin tu OK.*
- Field label *Cuéntale a Luca*, placeholder *Por ejemplo: pagué 25 mil de almuerzo con Nequi*, button **Leer**.
- Suggestion chips: *le presté 50 mil a mi hermano* · *compré mercado por 180 mil y 12 mil de taxi* · *me pagaron 3 millones de nómina*.
- Line under it: *Esto pasa en tu navegador. No se envía nada.*
- Accounts the reader knows: *Cuentas de ejemplo:* the visitor's chosen banks (Transfiya excluded: it's a transfer service, not an account) + Efectivo; default Nequi, Davivienda, Tarjeta Nu, RappiCard and Efectivo. Pronto banks are never offered as accounts.
- Engine: Luca's real reader (`readTell` + `validateDrafts` from luca-app `packages/app/src/tell`, decision [0011](../decisions/0011-luca-reader-without-ai.md)), bundled for the browser, loaded when the chapter nears the viewport.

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

### 6. ¿En qué se me va? (sample month)

- H2: **¿En qué se me va?** Intro: *Un mes de ejemplo, en pesos. Súmale lo que suele pasar y mira cómo cambia.*
- Base month (*Mes de ejemplo*): Ingresos `+$3.200.000` (Nómina). Gastos `−$2.545.900`: Vivienda $1.100.000 (`chart-1`), Mercado $620.000 (`chart-2`), Transporte $240.000 (`chart-3`), Domicilios $180.000 (`chart-4`), Comida fuera $150.000 (`chart-5`), Otros $255.900 (Servicios + Suscripciones, `chart-other`). Budget meter: *Presupuesto de Comida fuera* $250.000.
- Toggle buttons (`aria-pressed`, pressing again removes it):
  - **+ Un tinto diario**: Comida fuera + $105.000. Note: *Un tinto de $3.500 cada día son $105.000 al mes.* The budget meter passes $250.000 → `warning` fill and *Te pasaste por $5.000* (never red or coral).
  - **+ Una compra a 12 cuotas**: a new *Compras* row $1.200.000 (`chart-other`). Note: *Un celular de $1.200.000 a 12 cuotas con tu RappiCard: Luca lo cuenta completo el día que lo compras, y en tu tarjeta ves lo que falta por facturar.* ([0012](../decisions/0012-installment-purchases.md))
  - **+ Le fiaste a alguien**: spending unchanged; a line *Te deben $50.000*. Note: *Le fiaste $50.000 a tu vecina. No es un gasto: Luca lo guarda como préstamo en ¿Quién te debe?* ([0001](../decisions/0001-loans-between-people.md))
- End state, beside the second CTA: **Así se vería tu mes en Luca** + *Te quedarían $654.100 a fin de mes.* (ingresos − gastos − lo que prestaste; *…, y te deben $50.000.* when lent). Below zero: *Te faltarían $700.900 para cerrar el mes.* Amounts change in place; **they never count up**.
- CTA #2: **Avísame cuando salga** (links to the closing form).

### 7. Confianza (Forest)

- H2: **Tu plata no se mueve. Tus movimientos solo los ves tú.** (was *Tus datos no se van*, changed 2026-12-17: crash reports and the encrypted backup do leave the phone)
- Data flow (ordered list with Lucide icons): *La alerta llega a tu celular* → *Luca la lee ahí mismo* → *Se guarda cifrada en tu celular* → *Tu respaldo sale cifrado: nuestro servidor no lo puede leer.*
- **Luca nunca…** *te pide las claves de tu banco* · *mueve tu plata: no tiene botón para transferir* · *te llama* · *te pide códigos por mensaje.* (The last two are company promises, approved by the owner on 2026-12-17.)
- *¿Cambias de celular? Entras con tu cuenta y tu código de recuperación, y vuelve todo.*
- *Nuestra política de privacidad sigue la Ley 1581 de 2012.* · link **Política de privacidad** (`/privacidad`).

### 8. Hoy, con honestidad

- H2: **Hoy, con honestidad.** *Luca está en prueba, primero en Android.*
- **Lee hoy** (table: banco · por dónde): Nequi (SMS, correo, notificación) · Davivienda (SMS, correo) · Nu (correo) · RappiCard (correo) · AV Villas (SMS) · Lulo Bank (SMS, correo, notificación) · Transfiya (SMS).
- *Transferencias Bre-B: desde Nequi, Davivienda y Lulo Bank.*
- *Saldos desde tus extractos: Davivienda, Nequi, Nu, RappiCard, RappiCuenta, AV Villas y Global66.*
- **Pronto:** Bancolombia, DaviPlata.
- **Lo que viene:** *Play Store, más bancos y, después, iPhone. Sin fechas todavía.*
- **Antes de abrir a todos:** *Leer Gmail para cualquier persona necesita la verificación de Google; por ahora funciona solo para quienes invitamos. Leer SMS desde la Play Store necesita la aprobación de Google Play.*
- **Founder note (approved by the owner 2026-12-18):**
  > Hice Luca porque quería saber en qué se me iba la plata sin anotar cada gasto. Las alertas del banco ya me lo decían, pero regadas entre el SMS, el correo y el celular. Y no quería darle la clave de mi banco a ninguna app para verlo todo junto. Luca lee esas alertas en tu celular y te lo muestra en un solo lugar.
  >
  > — Cristián, quien hace Luca
- *¿Preguntas? Escríbenos a soporte@luca.web-projects.app*

### 9. Cierre (Forest; the dot comes to rest)

- H2: **Empieza a saber en qué se te va** + the coral dot as its full stop.
- Waitlist form (CTA #3) + privacy line.

### Preguntas (FAQ, plain `<details>`)

- **¿Me van a robar los datos?** *Luca no tiene tus claves y no puede mover plata. Tus movimientos viven cifrados en tu celular, y el respaldo sale cifrado: nosotros no lo podemos leer.*
- **¿Funciona con mi banco?** *Hoy Luca lee alertas de Nequi, Davivienda, Nu, RappiCard, AV Villas, Lulo Bank y Transfiya. Bancolombia y DaviPlata vienen pronto. Lo que no te llegue por alerta se lo puedes contar a Luca.*
- **¿Y el efectivo?** *Se lo cuentas a Luca, por voz o escribiendo.*
- **¿Cuánto cuesta?** *Luca es gratis.* (owner, 2026-12-17)
- **¿Qué pasa si cambio de celular o borro la app?** *Con tu cuenta y tu código de recuperación, vuelve todo. Sin cuenta, tus datos viven solo en ese celular y se pierden si borras la app.*
- **¿Hay app para iPhone?** *Todavía no. Luca sale primero en Android; iPhone viene después.*

### Footer

*Luca 0.7.412 · versión de prueba · Sin cookies ni analítica · Política de privacidad · soporte@luca.web-projects.app*

Version (decision [0022](../decisions/0022-app-version-and-release-channel.md)): the first item shows the latest released app version, read from `GET /v1/version` when the site is built for publication; offline or failing, the committed `release.json` (last known release, written by the release step) is used, so the page builds offline and needs no JS. Before the first release it is just *Luca*. No visitor-side refresh (no extra request per visit).

Second line (owner, 2026-12-18): *Luca no está afiliado a los bancos que muestra; sus marcas son de sus dueños.*

## 3. Motion

Every moment uses the DESIGN.md motion tokens (`--motion-*` in `tokens/luca.css`), moves only `transform`, `opacity` or `clip-path`, never hijacks scroll speed or direction, and never carries text that isn't also in the page. Amounts never count up or roll ([0017](../decisions/0017-motion-system.md)).

| # | Moment | Technique | Tokens | Reduced motion (`prefers-reduced-motion: reduce`) |
| --- | --- | --- | --- | --- |
| M1 | Hero dot appears, then the H1 and line | CSS keyframes on load (no delay to the text: the H1 is visible from the first frame, only the dot scales in) | `duration-slow`, `ease-enter` | dot static; 150 ms fade (`duration-fast`) |
| M2 | Section reveals | `animation-timeline: view()`: a 16 px rise only (transform; **text is never hidden**, so headings read the same in a full-page capture, in print and before any animation runs); fallback: IntersectionObserver toggles a class | `ease-enter`, distance `distance-toast` | no rise; content static |
| M3 | Chapter 2 depth layers | `view()` parallax, 3 layers at different `translateY` | `ease-linear` | static collage |
| M4 | Progress dot (desktop) | `animation-timeline: scroll(root)` moves a small coral dot down the right edge | `ease-linear` | hidden |
| M5 | Chapter 3 steps | sticky phone; IntersectionObserver marks the active step with a `primary-strong` bar on its left (captions are never dimmed, so they keep AA contrast); rows enter, merge (two Davivienda cards → one row), pair (⇄) and strike through | `duration-base`, `ease-standard`; exits `duration-base-exit`, `ease-exit` | phone shows the final list; steps as a plain list |
| M6 | New-movement pulse | one coral pulse on the newest row (2 cycles, then stops) | `ease-pulse`, `duration-skeleton` | none |
| M7 | Chapter 4 screen change | opacity crossfade of the sticky phone's screens (a document-wide View Transition would freeze the page mid-scroll, so View Transitions are kept for M13 and page-to-page navigation) | `duration-base` | 150 ms fade |
| M8 | Pruébalo drafts | cards fade/rise in | `duration-base`, `ease-enter`, `distance-alert` | 150 ms fade |
| M9 | Sample-month bars | `transform: scaleX()` grows to the new width; amounts swap in place | `duration-chart`, `ease-standard`, stagger `duration-chart-stagger` | width changes in a 150 ms fade |
| M10 | Press feedback | `:active` scale on buttons and chips | `scale-press`, `duration-instant` | none |
| M11 | Magnetic primary button (desktop, fine pointer) | button follows the pointer by up to 6 px | `duration-fast`, `ease-standard` | off |
| M12 | Pointer-follow phone tilt (desktop, fine pointer) | hero phone rotates up to 6° toward the pointer | `duration-base`, `ease-standard` | off |
| M13 | Scheme/mode change | View Transition of the page | `duration-base` | instant |
| M14 | Closing dot rests | dot of the closing H2 scales in when the section enters | `duration-slow`, `ease-enter` | static |

Pinned scenes (chapters 3 and 4) are desktop-only, short, between normal sections, and carry their information in the list beside them.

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

- Stored: `waitlist(email PRIMARY KEY, created_at, consent_version)` only. Email trimmed and lower-cased, ≤ 254 characters. `consent_version` = the policy version accepted (`1.1` today, the published policy; `1.2` once the site publishes the 2026-12-18 text, which asks before sending crash reports; the app stores `1.2` from its next release, [0014](../decisions/0014-account-sign-in-and-sync.md)). *Update 2026-12-18:* policy **1.3** (decision 0020: samples, ideas box, what the admin panel sees; *Vigente desde* 18 de diciembre de 2026) is published with both forms; the site's `CONSENT_VERSION` is `1.3` and the app stores `1.3` for new acceptances from its next release.
- Rate limit: 5 posts per connection per 10 minutes. The key is an HMAC-SHA-256 of the IP with a Worker secret (truncated), in a separate table `rate_limit(key, count, expires_at)` with no email and nothing that links the two; expired rows are deleted on every request. Why D1 and not memory: a Worker isolate's memory is per location and short-lived, so an in-memory counter wouldn't limit anything reliably; why hashed: the IP itself is never stored.
- **Waitlist count (owner, 2026-12-18; replaces "no live counter"):** under every form, *Ya hay {n} personas en la lista de espera.* (*Ya hay 1 persona…* for one; hidden while 0 or unknown, and without JS). `GET /avisame/cuantos` → `{ count }` only, cached 60 s; refreshed after a successful sign-up. A plain number that appears as is, never counting up (motion rule).
- No confirmation email, no cookies.
- Deletion on request: privacidad@luca.web-projects.app. The [privacy policy](../launch/politica-de-privacidad.md) lists the waitlist (what, purpose, retention, legal base, version).

## 5. Privacy page `/privacidad`

Built from [`docs/launch/politica-de-privacidad.md`](../launch/politica-de-privacidad.md) (the internal review note is dropped). The responsable's name, NIT, address and phone stay **placeholders** in the build; they are inserted only at publication, and the deploy script refuses to publish while placeholders remain.

## 6. Quality bars

Mobile first (360–430 px) up to large desktop; Lighthouse ≥ 95 on mobile in every category; LCP < 2 s on throttled 4G; CLS ≈ 0 (every image has width and height); total JS ≤ 35 KB gzip, deferred or lazy; WCAG AA in light and dark (axe 0 violations), keyboard and screen-reader friendly (skip link, visible focus ring `primary`, live regions for results).

## 7. Interaction states (summary)

| Element | States |
| --- | --- |
| Bank chip | off · on (`category-chip-selected`) · Pronto (tag; pressing it adds the "todavía no" note, never an alert card) · focus |
| Scheme swatch | 5 radios, checked one ringed in `primary-strong` · focus |
| Mode toggle | Claro / Oscuro (`aria-pressed`) |
| Pruébalo | inicial (static example) · leyendo · borradores · con preguntas · guardado · no entendí · vacío · lector no cargó |
| Sample month | base · any combination of the three toggles · below zero |
| Waitlist | idle · sending (button shows *Enviando…*, disabled) · ok/duplicate · invalid email · no consent · rate limited · error · network error |

## 8. Claims the page makes (and where each is verified)

| Claim on the page | Verified in |
| --- | --- |
| Reads alerts: Nequi (SMS, correo, notificación), Lulo Bank (SMS, correo, notificación), Davivienda (SMS, correo), AV Villas (SMS), Nu (correo), RappiCard (correo), Transfiya (SMS) | luca-app `packages/parsers/fixtures/<bank>.<channel>/` (real anonymised samples, one parser per folder) |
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
| Cuotas: counted in full on the purchase date, the card shows what's left to bill | decision 0012 |
| Loans between people aren't spending ("¿Quién te debe?"), with reminders | decisions 0001, 0013 |
| Budgets and goals | luca-app `packages/db/src/budgets.ts`, `goals.ts` |
| Without an account, data lives only on that phone and is lost with the app | product description, decision 0014 |
| 5 colour schemes + dark mode | `themes.yaml` |
| Luca is free | owner, 2026-12-17 (decision 0018) |
| Android first, iPhone later; Play Store not yet | decision A3; no Play listing exists |
| `/aportar`, `/ideas`: "Quitamos la ubicación y la fecha que traen las fotos" | luca-app `apps/api/src/contrib/images.ts` (server) + the browser re-encode (decision 0020) |
| `/aportar`: "Solo las ve quien hace Luca" (and, read-only, developers he names) | luca-app `PERMISSIONS` in `apps/api/src/roles.ts` |
| `/aportar`: "Se borran a más tardar 90 días después de revisarlas" | luca-app `purgeContributions` (daily cron); policy 1.3 §3.6 |

**Never claimed:** Bancolombia or DaviPlata alerts (shown as *Pronto*), iPhone, a Play Store listing, a daily "spend today" number, on-phone AI, cloud AI, email forwarding, Gmail connection for everyone, statistics about Colombians, comparisons with other apps.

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
