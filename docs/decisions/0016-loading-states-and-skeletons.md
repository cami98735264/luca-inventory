# 0016: Loading states and skeletons

- **Status:** Accepted 2026-12-17; built in luca-app b5d6d26
- **Owner's ask (2026-12-17):** *"adding skeletons globally across the app following good scalable and solid practices would be a good idea too."*
- **Affects:** every screen that reads data (new state `cargando` in 17 screens, plus `cargando-lento` and `error-carga` in [`03-movimientos`](../../screens/03-movimientos/) as the reference for the slow and failed cases), the mockup kit ([`screens/_kit/kit.css`](../../screens/_kit/kit.css): `sk-*` classes; [`kit.js`](../../screens/_kit/kit.js): placeholders are never tappable in the prototype), [`DESIGN.md`](../../DESIGN.md) component `skeleton`, [`docs/design/motion.md`](../design/motion.md) (`duration-skeleton`, Loading, Reduced motion), luca-app (screens, `components/skeleton/`, `useScreenData`).
- **Principles checked:** P4 (every screen gets a loading state, a slow state and an error state), P5 (a tap always shows a reaction within 100 ms), P6 (header, back and tabs work during a load), P7 (a skeleton never shows invented figures; stale data is real last-known data), P8 (one set of primitives everywhere), P9 (one announcement, hidden placeholders, no focus traps, static under Reduce motion, scales with large text), P3 (placeholders are not tappable). P1, P2, P10, P11 and P12 are not affected.

## Context

A performance audit of luca-app (throttled web build, ~4,200 movements, 2026-12-17) measured: opening the Filtros sheet in Movimientos ~10 s, back from Cuentas ~4.8 s, the Movimientos tab ~1.8 s, Cuentas ~1 s, many screens 1–1.4 s; the queries alone: Movimientos list 304 ms, Estadísticas year 249 ms, Inicio 241 ms. During all of that the screen shows **nothing new**: the tap looks ignored. The root causes are fixed separately; this decision is about what the user sees while data loads, and it must not hide real slowness.

**The technical fact the design has to work around:** the app reads SQLite **synchronously on the JavaScript thread** (Drizzle sync drivers, decision 0004). A screen component that runs its queries while rendering cannot paint anything, not even its header, until they finish, and a JavaScript timer can't fire while a query runs. So a skeleton only works if screens are changed to **render their frame first and run the load right after the first paint** (deferred load), which the implementation contract below requires. Animations that run on the native driver keep running while the JavaScript thread is busy, so a skeleton painted *before* a long query keeps pulsing during it.

## Research

| Source | What it says | Used for |
| --- | --- | --- |
| Material Design 3, [Progress indicators › Guidelines](https://m3.material.io/components/progress-indicators/guidelines) | Instant (under 200 ms): no indicator; short (200 ms–5 s): loading indicator; long (over 5 s): progress indicator. Use one indicator for a group of things loading. | The "nothing first" window; one skeleton per screen, not one spinner per card. |
| NN/g, [Skeleton Screens 101](https://www.nngroup.com/articles/skeleton-screens/) and [Skeleton screens vs. progress bars vs. spinners](https://www.nngroup.com/videos/skeleton-screens-vs-progress-bars-vs-spinners/) | Skeletons for full-page loads under ~10 s; spinners for one module; progress bars beyond 10 s; under ~1 s a flash of placeholders is annoying; "frame-only" skeletons (header and empty background) look broken on long waits; a gentle pulse signals work. | Skeleton = wireframe of the content, not an empty frame; pulse; 10 s limit. |
| NN/g, [Response times: the 3 important limits](https://www.nngroup.com/articles/response-times-3-important-limits/) and [Progress indicators](https://www.nngroup.com/articles/progress-indicators/) | 0.1 s feels instant, 1 s keeps the flow, 10 s is the limit of attention; looped animations for 2–10 s waits, percent-done beyond. | React within 100 ms (the frame), a visible state before 1 s, a "slow" message at 10 s. |
| React, [`FALLBACK_THROTTLE_MS`](https://github.com/reactjs/react.dev/issues/8490) (Suspense reveals fallbacks/content in 300 ms batches) and [`useDeferredValue`](https://react.dev/reference/react/useDeferredValue) ("show stale content while fresh content is loading") | 300 ms is React's own threshold for not flashing loading states; keep showing the previous content instead of a fallback when there is one. | 300 ms show delay; stale data instead of a skeleton when returning. |
| Apple HIG, [Loading](https://developer.apple.com/design/human-interface-guidelines/loading) | Show something as soon as possible; an empty screen reads as a broken app; placeholders replaced as content arrives. | Frame first, sections independent. |
| Atlassian Design System, [Skeleton](https://atlassian.design/components/skeleton/usage) | Match the size and shape of the content so the page doesn't jump; design tokens for colours, subtle; avoid shimmer for very short loads and dense lists. | Same-size rule; pulse instead of shimmer; token colours. |
| Chrome for Developers, [Skeleton loading pattern](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/skeleton); web.dev, [Optimize CLS](https://web.dev/articles/optimize-cls) | `aria-busy` on the loading region, one status message, placeholders hidden from assistive tech, animation only under `prefers-reduced-motion: no-preference`; reserve the space content will take. | Accessibility rules; "nothing jumps" rule. |
| Meta Engineering, [Shimmer for Android](https://engineering.fb.com/2015/03/05/android/shimmer-for-android/); Luke Wroblewski, [Avoid the spinner](https://www.lukew.com/ff/1797/mobile-design-details-avoid-the-spinner) | Facebook's content placeholders; a spinner draws attention to the wait, showing the structure makes it feel shorter. | Skeletons over spinners for screens. |
| React Native, [InteractionManager](https://reactnative.dev/docs/interactionmanager) (deprecated: use `requestIdleCallback`), [AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo), [Accessibility](https://reactnative.dev/docs/accessibility) (`accessibilityLiveRegion`) | `runAfterInteractions` no longer defers anything useful; reduce-motion and announcements APIs. | How to defer the load; a11y implementation. |

Nubank and Nequi publish no loading guidelines that could be checked, so nothing here is copied from their apps.

## Decision

### 1. Which indicator, when

| Wait | What the user sees |
| --- | --- |
| Always, within 100 ms of the tap | The **screen frame**: native transition, header/title, back button, tabs, search, period switch, chips, static labels and actions that don't need the data. |
| Data ready in **under 300 ms** | Nothing loading-related: the data area stays empty (screen background) for that moment, then the content appears. No flash of placeholders. |
| Data not ready after **300 ms** | The screen's **skeleton** (state `cargando`). Once shown it stays **at least 500 ms**, so it never flashes. |
| Still loading after **10 s** | The skeleton stays and a note appears above it: *"Esto está tardando más de lo normal. Sigue cargando; puedes ir a otra pestaña y volver."* (state `03-movimientos#cargando-lento`; the status line says *"Sigue cargando: esto está tardando más de lo normal."*). |
| The load **fails**, or an asynchronous load passes **30 s** | The data region becomes the screen's error state: *"No pudimos cargar {qué}"* + *"Tus datos siguen guardados en tu celular. Intenta otra vez; si sigue pasando, cierra y abre Luca."* + **Intentar otra vez** (state `03-movimientos#error-carga`). The frame keeps working. A skeleton never pulses forever. |
| Long or measurable work (scan, statement import, model download, backup upload, export) | **Determinate progress** on the screens that already exist for it (`primer-escaneo`, `descarga-local`, `respaldar#subiendo`, `exportar-datos#preparando`…). Never a skeleton, never fake progress. |
| Saving, connecting (under ~10 s, nothing to measure) | The existing `spinner`, **inside the button** that was tapped (the button keeps its size and is disabled). Never a full-screen spinner. |

Why 300 ms: Material says no indicator under 200 ms, React reveals loading states in 300 ms steps, and an Android screen transition takes about 300 ms, so a load that ends during the transition shows no skeleton at all. 500 ms minimum: a skeleton seen for 50 ms reads as a glitch. These numbers are for perceived speed only; any screen that needs a skeleton on a mid-range phone is a performance bug to fix (§8).

### 2. A skeleton mirrors the real layout (nothing jumps)

- It is the screen's own layout with the data replaced by placeholders: the **same boxes at the same heights**. Text becomes bars as tall as one line of the text style it replaces (bar 0.72 em, box = the style's line height, so large text scales them too); icons, logos and avatars become circles/rounded squares of the same size; charts become one block of the chart's size; progress tracks stay, their fills disappear; tinted cards (tips, notes, questions) load as neutral cards.
- **Real content never moves when data arrives.** Fixed sections (balance card, chart cards, detail cards) keep exactly the loaded height. Lists show skeleton rows of the standard row height until the viewport is full (about 8 on a 6.1" phone), never more, and are replaced as a whole by the real, virtualised list.
- Optional sections (Inicio's Tarjetas/Préstamos lines, the tip, Por revisar's line in Movimientos) are reserved when the last load had them; on a first open they are not reserved and appear when known, moving only placeholders, never real content.
- Mockups: every `cargando` state was generated from the screen's loaded state and checked block by block (same top and height for every section).

### 3. A small set of primitives, built from tokens

Text line, amount (a text line in an amount style), circle (icon/avatar/logo), block (card, chart, pill, chip, button), row (list row: 40 px circle + two lines + amount, 64 px), menu row (40 px tile + two lines), card, chart. Colour: `surface-sunken` on cards and on the screen background, in every scheme and in dark mode (it is already scheme- and mode-aware); on the Forest hero, `on-brand-deep` at 16 % opacity. **No new colour tokens.** DESIGN.md gets the component `skeleton` (`surface-sunken`, `rounded.sm`).

### 4. Pulse, not shimmer

All placeholders on a screen share **one opacity pulse** (1 → 0.45 → 1, `duration-skeleton` 1.2 s, ease-in-out), driven by one native-driver animation. A shimmer needs a moving gradient per element (heavier on React Native, distracting in dense lists per Atlassian) and doesn't run reliably while the JavaScript thread is busy. With **Reduce motion / Remove animations** on, the skeleton is static. Real content replaces it without a crossfade on amounts (motion.md: amounts never animate); other content may fade in 150 ms.

### 5. Accessibility

- The data region is marked busy (`accessibilityState={{ busy: true }}`, `aria-busy` on web) and **one** polite status line per screen says what is loading: *"Cargando tus movimientos…"*, announced only if the skeleton actually appears (not for loads under 300 ms). Every placeholder is hidden from screen readers (`importantForAccessibility="no-hide-descendants"` / `aria-hidden`).
- Focus stays where it was (the header after navigation); nothing in the skeleton is focusable or tappable; the frame's controls stay reachable, so there is no focus trap.
- When the data arrives, nothing is announced for a normal load (the content is there to read); the slow note and the error are announced once.
- Placeholders are decorative and exempt from text contrast; they keep a visible shape on cards and background in light and dark (checked in the renders).

### 6. Last-known data beats a skeleton

When the screen has data from earlier in the session (returning to a tab, back from a detail, a period already seen in Estadísticas), it **shows that data at once** and refreshes it quietly; the new figures replace the old in place. No skeleton, no spinner. A detail screen opened from a row shows what the row already knew (name, logo, amount) and only loads the rest (Detalle de cuenta, Detalle de préstamo, Tarjeta, Detalle de categoría). The data shown is always real data Luca had, never invented (P7).

### 7. Sections load on their own; sheets never load

- Screens with independent parts load them separately, top first, and each shows its own skeleton only for itself: Inicio (balance, cards/loans lines, tip, recent movements), Estadísticas (cash flow, categories, tiles), Tarjeta (debt card, dates, purchases, installments), Detalle de categoría.
- **Sheets open instantly** with data the screen already has (Filtros, elegir cuenta, elegir categoría, Cómo sumamos…). A sheet needing a query gets its data loaded with its screen. No skeleton or spinner inside sheets: Filtros taking ~10 s is a bug to fix, not a state to design.
- Actions that need the data (Guardar saldos, Registrar abono, Registrar pago, Eliminar préstamo) are disabled until it arrives; actions that don't (back, tabs, +, search, Nuevo presupuesto, the eye that hides amounts) work during the load.

### 8. Navigation and honesty about speed

The native transition and the header appear on tap; the load starts after the first paint, so the transition never waits for data. In development builds every load logs its duration (`[load] movimientos 1840 ms`), and any screen that shows a skeleton on the owner's phone is a performance finding in the current audit. The skeleton is what the user sees while that work is done, never the fix.

## Implementation contract (luca-app)

1. **`apps/mobile/src/components/skeleton/`**: `SkeletonGroup` (label, busy state, one shared `Animated.Value` pulse with `useNativeDriver`, reduce motion via `AccessibilityInfo.isReduceMotionEnabled()` + the `reduceMotionChanged` listener, hides children from assistive tech), and primitives `SkeletonText({ variant, width, lines })`, `SkeletonAmount({ variant, align })`, `SkeletonCircle({ size })`, `SkeletonBlock({ width, height, radius })`, `SkeletonRow`, `SkeletonMenuRow`, `SkeletonCard`, `SkeletonChart({ height })`, `SkeletonList({ row })` (row count from the available height). Sizes come from the typography tokens (`lineHeight × fontScale`) and the same constants the real components use (row 64, icon 40); colours from `useTheme().p` (`surfaceSunken`; `tone="onBrand"` uses `onBrandDeep` at 16 %). No hex values.
2. **`apps/mobile/src/lib/useScreenData.ts`**: `useScreenData(key, load, deps, { showAfterMs = 300, minShowMs = 500, slowMs = 10000, timeoutMs = 30000 })` → `{ phase: "frame" | "skeleton" | "ready" | "slow" | "error", data, stale, retry }`.
   - First render never runs the query: it returns the session cache for `key` (`phase: "ready"`, `stale: true`, then refreshes) or `phase: "frame"`.
   - After the first paint (`requestAnimationFrame` then `setTimeout(0)`; not `InteractionManager`, deprecated and a no-op in current React Native) it runs `load`.
   - **Synchronous loads** (today's SQLite reads) can't be interrupted by a timer, so the hook predicts: if this key's last measured load took ≥ 300 ms (or it is the first load in the session of a screen marked heavy: Inicio, Movimientos, Estadísticas, Tarjeta, Detalle de categoría), it switches to `skeleton`, waits one frame so it paints, then runs the load; otherwise it runs at once and shows no skeleton. A predicted skeleton whose load then takes under 300 ms is replaced at once (no artificial wait); otherwise `minShowMs` applies. Durations are kept in memory per key.
   - **Asynchronous loads** (a future async driver or a worker) use real timers: `skeleton` at 300 ms, `slow` at 10 s, `error` at 30 s.
   - A thrown error → `error`; `retry()` runs the load again (back to `skeleton`).
   - Multi-section screens call it once per section, chained top first with a frame between sections so earlier sections paint.
3. **Per-screen skeleton layouts** live next to their screen (`movimientos.skeleton.tsx` beside `movimientos.tsx`, or a `Skeleton` export in the same file), composed only of the primitives, and match the screen's `cargando` mockup.
4. **Tests:** hook tests with fake timers (fast load → no skeleton; slow → skeleton ≥ 500 ms; predicted-but-fast → no wait; cached → data at once and a quiet refresh; error and retry; slow and timeout); a web-export layout check per screen comparing each section's top and height in skeleton vs loaded (±1 px, lists fill the viewport); axe with 0 violations on skeleton states; a TalkBack pass on the emulator (one announcement, focus on the header, nothing focusable in placeholders).

## Consequences

- Every data screen needs one refactor: queries move out of render into `useScreenData`. That is also the seam the performance fixes need (moving reads off the render path, caching, an async driver later).
- New design states: `cargando` in 02-inicio, notificaciones, por-revisar, prestamos, detalle-prestamo, tarjeta, 03-movimientos (+ `cargando-lento`, `error-carga`), 05-estadisticas, detalle-categoria, suscripciones, cuentas-y-fuentes, detalle-cuenta, movimientos-quitados, saldos, categorias, lo-que-luca-aprendio, presupuestos-y-metas. Screens that read one small setting or open from data already in hand (Perfil, Apariencia, Detalle de movimiento, the forms) get no skeleton.
- The design kit can now show any state as loading: add `is-loading` and the `sk-*` classes (see the kit) to a copy of the loaded state.

## Implementation status

Built in luca-app b5d6d26 (2026-12-17, together with performance audit phase 2; numbers in luca-app `docs/research/performance-audit.md`):
- `apps/mobile/src/lib/screen-load.ts` (the timing rules, no React) + `lib/useScreenData.ts` (the hook: first render never reads SQLite, cached data per key shown at once and refreshed quietly, read after `requestAnimationFrame` + `setTimeout(0)`, skeleton predicted from the key's last measured duration or a heavy screen's first load, 500 ms minimum unless the predicted load took < 300 ms, async loads: skeleton 300 ms / slow 10 s / error 30 s, `retry`, `wait` for sections top first, re-read when a table it read is written, on focus for screens in the background). Tests with fake timers: `apps/mobile/test/screen-load.test.ts` (fast, slow ≥ 500 ms, predicted-but-fast, cached + quiet refresh, error + retry, async slow and timeout).
- `apps/mobile/src/components/skeleton/`: `SkeletonGroup` (busy, one polite status line, placeholders hidden from assistive tech, one native-driver pulse, static with Reduce motion), `SkeletonText`, `SkeletonAmount`, `SkeletonCircle`, `SkeletonBlock`, `SkeletonRow`, `SkeletonMenuRow`, `SkeletonCard`, `SkeletonChart`, `SkeletonList`, plus `LoadingRegion` (frame / skeleton / slow note / error with *Intentar otra vez*). Colours `surface-sunken` and `on-brand-deep` 16 % from the palette, sizes from the type tokens × font scale.
- Screens: the 17 with a `cargando` state (Inicio in two sections: balance + lines + tip, then recent movements; Movimientos, Estadísticas, Tarjeta, Detalle de categoría marked heavy) load through `useScreenData`; Tus saldos fills its form only from a fresh read (never last-known figures). Filtros reads nothing when it opens (§7).
- Not done yet: Estadísticas, Tarjeta and Detalle de categoría load as one section each (their loads now take ~60–80 ms in node after the phase-2 query fixes; split if the phone shows a skeleton there); the skeleton → content and load-error fades came with decision 0017 (luca-app 0cf2605); on the Android emulator (2026-12-17 walk) the 17 screens opened on the test data without a skeleton flash or a stuck *Cargando*; the per-screen layout check (skeleton vs loaded tops/heights on the web export), axe on skeleton states and the TalkBack pass on the emulator are still to run.

## Addendum (2026-12-17, owner): start-up repairs stay before the first frame

- **Status:** Decided by the owner on 2026-12-17 (he answered *no* to moving the repairs after the first paint).

The speed audit proposed running the start-up repairs (balance and data consistency fixes) after Inicio's first paint. The owner declined (2026-12-17): a balance must never change on screen right after it appears (P3, honest numbers). Repairs stay before the first frame; start-up gets faster by making them cheaper, not by moving them.


## Addendum (2026-12-20): a refresh that fails never keeps old data on screen

- **Status:** Recorded 2026-12-20; owner review pending. It applies §1's accepted rule ("the load fails → the data region becomes the error state") to the quiet refresh of §6, which the app had left out.

Owner report 2026-12-20 (0.7.4): a cash expense typed by hand was saved (Efectivo went to −$55.000) but the Movimientos tab kept showing its old list; a freshly opened list (Detalle de Efectivo → Ver movimientos) showed it. The data layer lists every saved movement of every account, Efectivo and movements added by hand included, and the save marks the list as changed (luca-app `packages/db/test/manual-movimientos.test.ts`). Two screen-side gaps could leave the old list in place with no sign, and both are closed:

1. **A failed quiet refresh** (returning to a tab, after a save) used to keep the last-known data on screen as if it were current. Now it shows `error-carga` (*No pudimos cargar {qué}* + **Intentar otra vez**) like a failed first load; last-known data is only shown while a refresh is still running (§6). Every screen that loads through `useScreenData` follows it (luca-app `shownData` in `apps/mobile/src/lib/screen-load.ts`).
2. **Movimientos on Android** no longer uses React Native's `removeClippedSubviews` on its virtualised list (documented upstream as "may have bugs (missing content)"); a row added while the tab was in the background could stay missing. Virtualisation (only a window of rows mounted) is unchanged.

Not checked on a phone or the emulator yet (the PC was off): the owner should add a cash movement from Cuéntale and from + and see it at the top of Movimientos.
