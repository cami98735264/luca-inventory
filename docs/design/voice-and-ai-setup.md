# Tell Luca (voice/text) and AI setup: UX flows

> Screen-by-screen design of the voice/text capture feature and the AI setup wizard. Product rationale is in [`docs/product/description.md`](../product/description.md); component tokens are in [`DESIGN.md`](../../DESIGN.md); copy rules in [`docs/brand/voice-and-tone.md`](../brand/voice-and-tone.md). Mockups: [`screens/04-cuentale/`](../../screens/04-cuentale/) and [`screens/06-perfil/inteligencia-artificial/`](../../screens/06-perfil/inteligencia-artificial/).

## Flow A: Tell Luca

Entry point: the coral **voice button** in the centre of the tab bar, available on every main screen. Long-press starts recording immediately; tap opens the capture screen.

### A1. Capture (`cuentale-escuchando.png`)

- Full-screen **Forest** surface (`voice-capture-surface`), so it feels like a distinct "conversation mode".
- Top: close (X), and the active AI engine as a small label ("IA en tu celular"), tappable to change it.
- Centre: live transcript in large white text (`headline-md`); words still being recognised are shown in `on-brand-deep-muted`.
- A calm level meter (bars) shows Luca is listening. Respect reduced motion: static bars when it's on.
- Bottom: the coral voice button becomes a **stop** button labelled **"Terminar"**. It's the only way to finish: it ends listening and opens the review, discarding nothing. To its left, "Escribir" switches to the keyboard. (An earlier version also had a "Listo" button; the [expert review](../research/expert-review-round-1.md) removed it as ambiguous.)
- Hint text before the user speaks: _"Cuéntame qué movimientos hiciste. Ej.: Pagué 25 mil de almuerzo con Nequi"_.

### A2. Review drafts (`cuentale-revision.png`)

- Light screen, title _"Esto fue lo que entendí"_ and the original sentence quoted in small text (so users can check what was heard).
- One **`draft-record`** card per movement: category icon, merchant/description, amount (income green `+` / expense Ink `−` / loan neutral with no sign), account, date. Every field is tappable to edit in a bottom sheet. Loans ("le presté…", "me prestó…", "quedé debiendo…") become a **Préstamo** draft ("Le prestaste a tu hermano · Préstamo · Te debe"), never an expense ([decision 0001](../decisions/0001-loans-between-people.md)).
- If something is missing or ambiguous, the card shows a **`draft-record-question`** with quick answers as chips (_"¿Con qué cuenta pagaste?"_ → Nequi · Daviplata · Efectivo). Never guess silently.
- Primary button: **"Guardar 2 movimientos"** (count in the label). Disabled until every question is answered. Secondary: "Descartar".
- After saving: toast _"Listo, guardamos 2 movimientos"_ with "Deshacer" for 5 s.

### States and errors

| State | Design |
| --- | --- |
| No microphone permission | Explain why, button to open settings; offer "Escribir" instead |
| Nothing understood | _"No te entendí bien. ¿Lo intentas de nuevo o lo escribes?"_ |
| AI not configured | Open the AI setup wizard (Flow B), with "Agregar a mano" as an always-available alternative |
| Offline + cloud AI | Save the recording as pending; process it when back online (badge on Movimientos) |

## Flow B: AI setup wizard

Shown the first time the user taps the voice button (or from Perfil → Inteligencia artificial). 3 steps max, with a progress indicator.

### B1. Choose how Luca understands you (`ia-elegir.png`)

Three **`ai-option-card`** radio cards. Luca pre-selects one based on the phone (enough storage/RAM → local) and marks it **Recomendado**:

| Option | Card copy | Trade-off shown |
| --- | --- | --- |
| **En tu celular** | Tus audios nunca salen del teléfono. Funciona sin internet. | Descarga única (size shown), may be slower on older phones |
| **Gratis en la nube** | Lo más fácil: funciona de una. | Your text is sent to a named provider; free limits may apply |
| **Tu propia clave** | Para usuarios avanzados: elige proveedor y modelo. | Requires an API key |

Each card shows two facts with icons (privacy, speed/requirement), no jargon. "¿Qué significa esto?" opens a plain-language explainer.

### B2a. Local model download (`ia-descarga.png`)

- Progress bar with size and remaining time, "Puedes seguir usando Luca mientras tanto".
- Wi-Fi only by default (toggle to allow mobile data).
- Done state: _"Listo. Ya puedes contarme tus movimientos."_ + button "Probar ahora".

### B2b. Cloud consent

- Names the provider and states exactly what is sent (_"el texto o audio de lo que me cuentas"_) and what is not (_"nunca tus correos ni tus claves del banco"_).
- Two buttons: "Aceptar y continuar" / "Elegir otra opción". Consent is stored and revocable in Perfil.

### B2c. Your own key (`ia-clave.png`)

- Fields with visible labels: **Proveedor** (select: OpenAI, Anthropic, Google, Groq, OpenRouter, Personalizado / compatible con OpenAI), **Modelo** (select populated after the key is validated, free text for custom), **Clave de API** (masked, paste button), **URL base** (only for Personalizado).
- "Probar conexión" validates the key and shows a success or a clear error next to the field.
- Note under the key field: _"Tu clave se guarda cifrada en este celular. Luca nunca la ve."_
- Link "¿Cómo consigo una clave?" opens a short guide per provider.

## Rules

- AI output is always a draft; the user confirms.
- The active engine is always visible on the capture screen.
- Technical words (API, modelo, endpoint) appear only inside "Tu propia clave".
- Every cloud option names the provider before the first use.
