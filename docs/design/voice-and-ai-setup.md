# Tell Luca (voice/text) and AI setup: UX flows

> Screen-by-screen design of the voice/text capture feature and the AI setup wizard. Product rationale is in [`docs/product/description.md`](../product/description.md); component tokens are in [`DESIGN.md`](../../DESIGN.md); copy rules in [`docs/brand/voice-and-tone.md`](../brand/voice-and-tone.md). Mockups: [`screens/04-cuentale/`](../../screens/04-cuentale/) and [`screens/06-perfil/inteligencia-artificial/`](../../screens/06-perfil/inteligencia-artificial/).

## Flow A: Tell Luca

Entry point: the coral **voice button** in the centre of the tab bar, available on every main screen. Since [decision 0011](../decisions/0011-luca-reader-without-ai.md) the tap opens the capture screen in **text mode** (*escribiendo*): Luca's own reader (no AI, on the phone, offline) turns typed sentences into drafts. The engine label reads **"Lector de Luca · sin IA"** and opens Perfil → Inteligencia artificial; the mic switch is hidden (not disabled) until a voice engine is set up. Once one exists, long-press starts recording immediately.

### A0. Typing (`04-cuentale#escribiendo`, default)

- Same Forest surface; hint _"Escríbeme qué movimientos hiciste. Ej.: Pagué 25 mil de almuerzo con Nequi"_, text box with a send button.
- Send → the reader makes drafts → Revisión. Text it can't read at all → *no-entendi*: _"No te entendí bien"_, says what it couldn't find (amount, what happened), shows an example, and offers "Escribirlo de nuevo" (keeps the text) or "Agregarlo a mano".
- With an AI engine set, the reader still runs first; only sentences it can't finish go to the provider (after consent).

### A1. Voice capture (`04-cuentale#escuchando`)

- **Engine (decision 0011 addendum, 2026-12-17):** Android's speech recognizer (es-CO) turns speech into text for Luca's reader. On-device Spanish when available (*Voz en tu celular*); otherwise Google's dictation after the one-time `#voz-google` sheet (*Dictado de Google*). Luca never stores audio. The coral button opens listening whenever the phone has voice; *Escribir* switches to typing. Phones without a recognizer stay text-only; the empty text box shows a mic (`#escribiendo-vacio`).

- Full-screen **Forest** surface (`voice-capture-surface`), so it feels like a distinct "conversation mode".
- Top: close (X), and the active engine as a small label ("Lector de Luca · sin IA" while typing with no AI; "IA en tu celular" once a voice engine exists), tappable to change it.
- Centre: live transcript in large white text (`headline-md`); words still being recognised are shown in `on-brand-deep-muted`.
- A calm level meter (bars) shows Luca is listening. Respect reduced motion: static bars when it's on.
- Bottom: the coral voice button becomes a **stop** button labelled **"Terminar"**. It ends listening at once and opens the review, discarding nothing. Listening also ends on its own after a pause in the words (2.5 s after a complete-sounding sentence, 5 s after an unfinished one; `04-cuentale#terminando-solo` says so first) — see [decision 0011, addendum *Listening ends on its own*](../decisions/0011-luca-reader-without-ai.md). To its left, "Escribir" switches to the keyboard. (An earlier version also had a "Listo" button; the [expert review](../research/expert-review-round-1.md) removed it as ambiguous.)
- Hint text before the user speaks: _"Cuéntame qué movimientos hiciste. Ej.: Pagué 25 mil de almuerzo con Nequi"_.

### A2. Review drafts (`cuentale-revision.png`)

- Light screen, title _"Esto fue lo que entendí"_ and the original sentence quoted in small text (so users can check what was heard or typed).
- Each draft ends with a small line saying who understood it: _"Entendido por: Lector de Luca"_ or _"Entendido por: {proveedor}"_.
- If the chosen AI provider fails or there's no connection, the reader's drafts are shown with their questions and the note _"No pudimos usar {proveedor}; revisa lo que entendí"_ (`revision#proveedor-fallo`). Until the user answers a question, the note offers *Intentar de nuevo con {proveedor}* (same text again); after the first answer it goes, so answers are never thrown away.
- One **`draft-record`** card per movement: category icon, merchant/description, amount (income green `+` / expense Ink `−` / loan neutral with no sign), account, date. Every field is tappable to edit in a bottom sheet. Loans ("le presté…", "me prestó…", "quedé debiendo…") become a **Préstamo** draft ("Le prestaste a tu hermano · Préstamo · Te debe"), never an expense ([decision 0001](../decisions/0001-loans-between-people.md)).
- If something is missing or ambiguous, the card shows a **`draft-record-question`** with quick answers as chips (_"¿Con qué cuenta pagaste?"_ → Nequi · Daviplata · Efectivo). Never guess silently.
- Primary button: **"Guardar 2 movimientos"** (count in the label). Disabled until every question is answered. Secondary: "Descartar".
- After saving: toast _"Listo, guardamos 2 movimientos"_ with "Deshacer" for 8 s ([decision 0010](../decisions/0010-ux-audit-owner-decisions.md)).

### States and errors

| State | Design |
| --- | --- |
| No microphone permission | Explain why, button to open settings; offer "Escribir" instead |
| Nothing understood (typed) | _"No te entendí bien"_ + what was missing and an example; "Escribirlo de nuevo" / "Agregarlo a mano" (`no-entendi`) |
| Nothing understood (voice) | _"No te entendí bien. ¿Lo intentas de nuevo o lo escribes?"_ (`no-entendi-voz`) |
| AI not configured | **Superseded by [decision 0011](../decisions/0011-luca-reader-without-ai.md):** Luca's own reader (no AI) understands typed text; capture opens in *escribiendo* with the label "Lector de Luca · sin IA" until a voice engine exists. The wizard is optional, from that label or Perfil |
| Offline + cloud AI (voice) | Nothing is recorded or queued (owner 2026-12-16, audit D-B-17): "No tienes internet" + *Escríbelo ahora* (typing, empty box; the reader works offline) or *Ahora no* (`04-cuentale#sin-conexion`) |
| AI provider fails (typed) | The reader's drafts with their questions + _"No pudimos usar {proveedor}; revisa lo que entendí"_ (`revision#proveedor-fallo`), with *Intentar de nuevo con {proveedor}* until the first answer (owner 2026-12-16, audit D-B-63) |

## Flow B: AI setup wizard

Optional since [decision 0011](../decisions/0011-luca-reader-without-ai.md): never forced on the first tap. Perfil → Inteligencia artificial (*ajustes*, also opened from the engine label) shows **"Lector de Luca · sin IA"** as the engine in use and the three options below as improvements: *Tu propia clave* is available; *En tu celular* and *Gratis en la nube* show **"Todavía no disponible"** with the reason (no dead buttons). 3 steps max, with a progress indicator.

### B1. Choose how Luca understands you (`ia-elegir.png`)

Three **`ai-option-card`** radio cards. Once more than one is available, Luca pre-selects one based on the phone (enough storage/RAM → local) and marks it **Recomendado**; until then *Tu propia clave* is selected and the other two carry "Todavía no disponible":

| Option | Card copy | Trade-off shown |
| --- | --- | --- |
| **En tu celular** | Tus audios nunca salen del teléfono. Funciona sin internet. | Descarga única (size shown), may be slower on older phones |
| **Gratis en la nube** | Lo más fácil: funciona de una. | Your text is sent to a named provider; free limits may apply |
| **Tu propia clave** | Para usuarios avanzados: elige proveedor y modelo. | Requires an API key |

Each card shows two facts with icons (privacy, speed/requirement), no jargon. "¿Qué significa esto?" opens a plain-language explainer.

### B2a. Local model download (`ia-descarga.png`)

- Progress bar with size and remaining time, "Puedes seguir usando Luca mientras tanto. La descarga sigue aunque salgas de esta pantalla." (no finished notification is promised).
- Wi-Fi only by default (toggle to allow mobile data); on mobile data it waits (esperando-wifi) and resumes by itself.
- Pause / resume, cancel (deletes the partial file), not-enough-space and error states with *Intentar otra vez*.
- Done state: _"Listo. Ya puedes contarme tus movimientos."_ + button "Probar ahora", and *Borrar la IA de este celular* (confirm sheet).
- States: `screens/06-perfil/inteligencia-artificial/descarga-local` (audit AI-1…AI-3). While the on-phone AI fills what the reader left open, Cuéntale shows `04-cuentale#entendiendo-ia` with *Seguir sin la IA*; the screen warms the model up when it opens (audit AI-4).

### B2b. Cloud consent

- Names the provider and states exactly what is sent (_"el texto o audio de lo que me cuentas"_) and what is not (_"nunca tus correos ni tus claves del banco"_).
- Two buttons: "Aceptar y continuar" / "Elegir otra opción". Consent is stored and revocable in Perfil.

### B2c. Your own key (`ia-clave.png`)

- Fields with visible labels: **Proveedor** (select: OpenAI, Anthropic, Google, Groq, OpenRouter, Personalizado / compatible con OpenAI), **Modelo** (select populated after the key is validated, free text for custom), **Clave de API** (masked, paste button), **URL base** (only for Personalizado).
- "Probar conexión" validates the key and shows a success or a clear error next to the field.
- Note under the key field: _"Tu clave se guarda cifrada en este celular. Luca nunca la ve."_
- Link "¿Cómo consigo una clave?" opens a short guide per provider.

## Rules

- AI output, and the reader's, is always a draft; the user confirms.
- Luca's reader runs first; text leaves the phone only when the reader can't finish and an AI the user chose (and consented to) is set.
- The active engine is always visible on the capture screen.
- Technical words (API, modelo, endpoint) appear only inside "Tu propia clave".
- Every cloud option names the provider before the first use.
