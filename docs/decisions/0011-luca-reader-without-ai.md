# 0011. Cuéntale a Luca works without AI first (Luca's own reader)

- **Status:** Accepted by the owner on 2026-12-15 ("Yes, I agree").
- **Affects:** `04-cuentale` (capture, revisión), `06-perfil/inteligencia-artificial` (+ `tu-propia-clave`, `consentimiento-nube`, `descarga-local`), the tab-bar voice button, `luca-app` (`@luca/app` `tell/`, capture screens, AI settings).
- **Principles:** [UX principles](../design/ux-principles.md) P1 (nothing saved without the user), P4 (honest states), P7 (never invent data), P8 (offline first).
- **Supersedes in part:** [voice-and-ai-setup](../design/voice-and-ai-setup.md) Flow B ("AI not configured → open the wizard").

## Context
Milestone 4 assumed an AI engine (on-phone model, free cloud through the Worker, or the user's key) before anything could be told to Luca. None of them can ship yet: the on-phone model needs a speed test on a modest real phone, the free cloud needs a provider account and a Worker secret set by the owner, and voice needs a real microphone. Typed sentences are short and regular ("Pagué 25 mil de almuerzo con Nequi"), so a deterministic reader on the phone can understand most of them offline and for free.

## Decision
1. **Luca's reader is the base engine, always on.** A rule-based Spanish (es-CO) reader in `@luca/app` turns typed text into drafts: amounts ("25 mil", "25.000", "$25k", "1,5 millones", "medio millón"), type (pagué/compré/gasté → Gasto; me pagaron/me llegó/recibí → Ingreso; pasé/transferí de X a Y → Transferencia; le presté a / me prestó / quedé debiendo → Préstamo; le aboné / me devolvió → abono), account (names and institutions the user has, plus "efectivo"), category (keyword list per default category), person for loans, date ("hoy", "ayer", "anteayer", "el lunes", "el 3 de diciembre"). Several movements in one sentence are split on "y", "," and "también". It never guesses: a missing or ambiguous account, amount or type becomes a question on the draft (`draft-record-question`), and saving stays blocked until it is answered. Text it can't read at all shows *no-entendi*.
2. **Capture opens in text mode until a voice engine exists.** The coral button opens *Cuéntale a Luca* in the *escribiendo* state. The mic switch is hidden (not disabled) until a voice engine is set up; the engine label reads **"Lector de Luca · sin IA"** and opens Perfil → Inteligencia artificial. The first tap no longer forces the AI wizard.
3. **Revisión is unchanged**: drafts are editable, *Guardar N movimientos*, toast *"Listo, guardamos N movimientos"* with Deshacer (8 s, decision 0010). Each draft shows a small "Entendido por: Lector de Luca" / "{proveedor}" line.
4. **Inteligencia artificial (Perfil) shows the reader as the current engine** and the three AI options as improvements: *Tu propia clave* is available (OpenAI-compatible providers: OpenAI, Anthropic, Google, Groq, OpenRouter, Personalizado; key stored encrypted on the phone, "Probar conexión", named provider and the *consentimiento* before first use). *En tu celular* and *Gratis en la nube* show **"Todavía no disponible"** with the reason, not a dead button (P4).
5. **With an AI engine set, the reader still runs first.** If every draft is complete, no text leaves the phone. Only when the reader leaves questions or can't read the text is the sentence sent to the chosen provider (after consent), and its answer goes through the same validation and the same review. If the provider fails or there's no connection, the reader's drafts are shown with their questions and a note "No pudimos usar {proveedor}; revisa lo que entendí".
6. **Nothing is learned silently.** Category corrections made in Revisión follow decision 0010 §1 ("Luca recordará…") once category learning exists.

## Consequences
- Milestone 4 can ship text capture without any account, key or download, offline.
- The reader's coverage is measured with a test corpus of typed sentences in `luca-app` (`packages/app/test/tell-corpus.test.ts`); phrases it misses are added there first.
- Voice (on-phone Whisper or cloud) and the on-phone model stay open: spike O2 needs the owner's phone; free cloud needs the owner to create the provider account and set the Worker secret.

## Implementation status update (UX audit batch C, 2026-12-16)
- **Designed and built:** closing Cuéntale with text typed asks *¿Descartar lo que me contaste?* (`04-cuentale#descartar-texto`, D-B-18); Revisión's *Descartar*, back arrow and Android back always ask *¿Descartar {N} movimientos?* and go back to the sentence, kept (`revision#confirmar-descartar`, D-B-19); every card has *Quitar* when there are two or more, with *Quitamos {descripción} · Deshacer* (`revision#quitado`, D-B-20); loan and abono cards always show *A quién* / *Cuenta* / *Fecha* (D-B-21); *Fecha* opens the shared DatePicker (nothing after today) instead of Hoy / Ayer / Anteayer.
- **Still open:** the voice states (`sin-conexion` queues audio that no screen shows, D-B-17) and a retry link in `proveedor-fallo` (D-B-63) wait for an owner decision.
