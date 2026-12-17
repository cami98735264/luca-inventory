# 0017: Motion system

- **Status:** Accepted 2026-12-17; built in luca-app 1a68550. Owner's ask (2026-12-17): *"It'd be a very good improvement to globally implement smooth animations across the application to give the users that smooth and fluent experience using the application."*
- **Affects:** [`DESIGN.md`](../../DESIGN.md) front matter (new token group `motion`, exported by [`scripts/build-tokens.mjs`](../../scripts/build-tokens.mjs) to `tokens/tokens.json` → `motion` and `tokens/luca.css` → `--motion-*`), [`docs/design/motion.md`](../design/motion.md) (the pattern spec; this record holds the decision, the inventory and the app contract), the mockup kit ([`screens/_kit/kit.css`](../../screens/_kit/kit.css), [`kit.js`](../../screens/_kit/kit.js): the clickable prototype now moves) and the live reference [`screens/_kit/motion.html`](../../screens/_kit/motion.html), [`docs/design/component-library.md`](../design/component-library.md), audit section [AU7](../audits/2026-12-17-full-audit.md#au7--motion-added-2026-12-17-decision-0017), luca-app (`src/motion/`, `components/Sheet.tsx`, `components/Toast.tsx`, `components/Button.tsx`, `components/Chip.tsx`, `components/TabBar.tsx`, `app/_layout.tsx`, `app/(tabs)/_layout.tsx`, lists, voice, charts).
- **Principles checked:** P5 (every tap answers within 100 ms with press feedback; saves and undos are seen happening), P6 (back closes the sheet with its exit, transitions follow the platform, nothing traps the user mid-animation), P7 (amounts never roll or count, progress never runs ahead of the work), P8 (one set of primitives and tokens; the same thing always moves the same way), P9 (Reduce motion / Remove animations honoured, no meaning carried by motion alone, WCAG 2.3.3), P10 (the keyboard never covers the field or the button while it moves), P2 (Deshacer shows where a row went and brings it back to the same place), P4 (loading motion follows [0016](0016-loading-states-and-skeletons.md)). P1, P3, P11 and P12 are not affected.

## Context

[`motion.md`](../design/motion.md) has defined tokens and patterns since the design phase, but the app implements almost none of it. Checked in luca-app on 2026-12-17 (read-only):

- `apps/mobile/src`: **0 files** use `Animated.`, `useAnimatedStyle` or `LayoutAnimation`. `react-native-reanimated` 4.7.1 (with `react-native-worklets` 0.13) and `react-native-screens` 4.31 are installed but unused for animation; `react-native-gesture-handler` is present only as a transitive dependency of expo-router (not a direct dependency, no `GestureHandlerRootView`); `expo-haptics` is not installed; `react-native-keyboard-controller` is not installed.
- **Navigation:** expo-router native `Stack` with default options; `agregar` and `cuentale` use `presentation: "modal"`, `auth` uses `animation: "none"`; onboarding is a plain nested `Stack`. `app.json` sets `android.predictiveBackGestureEnabled: false`.
- **Tabs:** `(tabs)/_layout.tsx` uses the custom `TabBar` with no `animation` option, so tab content switches with no crossfade (bottom tabs support `animation: "fade"`, 150 ms by default).
- **Sheets:** `components/Sheet.tsx` is an absolutely positioned View: it appears and disappears in one frame, the scrim pops, the grab handle can't be dragged, and it lifts above the keyboard only after `keyboardDidShow` (a jump after the keyboard has finished). 32 files render `<Sheet>` (73 uses).
- **Toasts:** `components/Toast.tsx` (+ `FlashToast.tsx`, 24 files) appears and disappears without transition; the 8 s timeout is a JS `setTimeout` (fine: it is not an animation).
- **Press feedback:** `Button`, `Chip`, rows and `TabBar` Pressables have no pressed style and no `android_ripple` (0 uses). Because SQLite reads are synchronous on the JS thread (0016), a tap that triggers a slow read shows nothing at all until it ends.
- **Lists:** Movimientos renders its groups with `ScrollView` + `.map` (not virtualised); removed or restored rows jump.
- **Voice:** the level meter is React state updated every 120 ms (`volumechange` → `setLevel` → re-render), bar heights jump without smoothing; Reduce motion is read once (`AccessibilityInfo.isReduceMotionEnabled()`, no change listener).
- **Keyboard:** `KeyboardAvoidingView` in `agregar`, `cuentale`, `saldos` (Android `behavior` undefined in two of them).

So the gap is the whole layer, not a few screens. The owner's goal is a smooth, fluent feel; the risk is the opposite one: animation that makes Luca *feel* slower (waiting for transitions) or *be* slower (JS-thread animation competing with synchronous SQLite reads).

## Research

| Source | What it says | Used for |
| --- | --- | --- |
| Material Design 3, [Easing and duration](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs) and [Transition patterns](https://m3.material.io/styles/motion/transitions/transition-patterns) | Standard easing `cubic-bezier(0.2, 0, 0, 1)`, decelerate `(0, 0, 0, 1)` for entering, accelerate `(0.3, 0, 1, 1)` for leaving; short durations (50–200 ms) for small utility motion, medium (250–400 ms) for elements that cross the screen; container transform, shared axis, fade through, fade. | `ease-*` tokens (already in motion.md), the 100/150/250/350/400 ms scale, fade-through for tabs. |
| Android Developers, [Predictive back design](https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back) | Back is previewed while the user swipes (back-to-home on Android 15+ when the app opts in; in-app previews from the navigation framework); the app must not intercept back in ways the preview can't predict. | Navigation rule; why predictive back is enabled only after a check (AU7-11). |
| Android, [`Settings.Global.ANIMATOR_DURATION_SCALE`](https://developer.android.com/reference/android/provider/Settings.Global#ANIMATOR_DURATION_SCALE) and Accessibility › *Quitar animaciones* | *Remove animations* sets the animator scale to 0; system transitions and ripples stop. React Native's `AccessibilityInfo.isReduceMotionEnabled()` reports it on Android. | Reduce-motion detection; native transitions need no extra work. |
| Apple HIG, [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) | Add motion purposefully; brevity and precision in feedback; avoid motion on frequent interactions; don't make people wait for an animation; never use motion as the only way to communicate; honour Reduce Motion. | "Never delays input", no decoration, Reduce motion, the iPhone release later. |
| NN/g, [Executing UX animations: duration and motion characteristics](https://www.nngroup.com/articles/animation-duration/) and [The role of animation and motion in UX](https://www.nngroup.com/articles/animation-usability/) | Most UI animations belong in about 100–500 ms; aim for the shortest time that isn't jarring; ~100 ms for small feedback; frequent or peripheral animation becomes distracting and annoying. | Duration scale; exits shorter; no motion on things people repeat dozens of times a day beyond 150 ms. |
| W3C, [Understanding SC 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html) | Motion triggered by interaction can be disabled unless essential; vestibular disorders. | Reduce motion turns movement into fades (opacity is not motion). |
| Reanimated 4: [Accessibility](https://docs.swmansion.com/react-native-reanimated/docs/guides/accessibility) | Every animation defaults to `ReduceMotion.System`: with Reduce motion on, entering/layout animations jump to their end and exiting animations are skipped; `useReducedMotion()` returns the value **at app start** only. | Presets choose an explicit opacity-only variant with `ReduceMotion.Never` (so the 150 ms fade still plays) and a live hook with a listener. |
| Reanimated 4: [Entering/exiting](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations), [Layout transitions](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/layout-transitions) (`LinearTransition`), Skipping layout animations (`LayoutAnimationConfig skipEntering`), List layout animations (`itemLayoutAnimation`), [CSS animations](https://docs.swmansion.com/react-native-reanimated/docs/css-animations/animation-name) and transitions (new in v4) | `exiting` runs when the component unmounts, so a conditionally rendered sheet/toast/row animates out with no API change; layout animations can be skipped on first mount; v4 adds declarative CSS-style transitions for simple state changes. | `AnimatedSheet`/`AnimatedToast` keep today's `{open && <Sheet/>}` call sites; list presets; no entering animation on first paint. |
| Reanimated 4: [Performance](https://docs.swmansion.com/react-native-reanimated/docs/guides/performance) | Prefer non-layout properties (transform, opacity); avoid animating too many components at once (FPS regressions); don't read shared values on the JS thread; FlashList items can blink if mounted while animations run; measure release builds, not debug. | The budget: transform/opacity only, a cap on simultaneous views, no layout animations inside FlashList, release-build measurements. |
| React Navigation / react-native-screens, [Native stack](https://reactnavigation.org/docs/native-stack-navigator) | `animation`: `default` (platform), `fade`, `fade_from_bottom`, `slide_from_bottom`, `slide_from_right`, `none`…; `animationDuration` only on iOS and not for `default`/modal; transitions run natively. Bottom tabs: `animation: "fade"` (150 ms default spec). | Route options per route type; Android durations stay native. |
| Shopify FlashList, [LayoutAnimation guide](https://shopify.github.io/flash-list/docs/guides/layout-animation); React Native, [Optimizing FlatList](https://reactnative.dev/docs/optimizing-flatlist-configuration) | Recycled lists need special handling (`prepareForLayoutAnimationRender`) for item animations; heavy item work costs scroll performance. | Long lists animate only the touched row, never every item. |
| Expo, [Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) | `expo-haptics` (SDK 58: ~58.0.x) adds the `VIBRATE` permission automatically; on Android the Vibrator API is not recommended for feedback: use `performAndroidHapticsAsync(AndroidHaptics.*)` (`Confirm`, `Reject`, `Toggle_On/Off`, `Segment_Tick`…), which follows the system touch-feedback setting. | Haptics mapping and how to add it. |

Nubank, Nequi and Bancolombia publish no motion guidelines that could be checked; nothing is copied from their apps.

## Decision

### 1. Motion explains, it never waits

Motion shows where something came from and what just happened (a sheet comes from the bottom edge and goes back there; a removed row closes its gap; Deshacer puts it back in the same place). It is never decoration and never a reason to wait. These rules are binding for every animation in the app:

1. **State first, animation second.** The data and the UI state change at once; the animation only shows that change. A save is never awaited on an animation; navigation never waits for a sheet's exit (the sheet's exit plays while the next screen's transition starts); a toast's Deshacer works from its first frame.
2. **UI thread only.** Every animation runs on the UI thread: Reanimated 4 (shared values, layout animations, CSS-style transitions) or native components (native-stack transitions, RN `Switch`, Android ripple). Never a JS timer or `requestAnimationFrame` loop that sets state per frame, never React Native's `LayoutAnimation` (global, can't be scoped or interrupted), never RN `Animated` without `useNativeDriver: true` (the 0016 skeleton pulse uses the native driver and may move to Reanimated). Synchronous SQLite reads block the JS thread for hundreds of ms (0016); UI-thread animations keep running through them.
3. **Interruptible.** Any animation can be retargeted from where it is (a sheet closing can be reopened mid-way; a second tap on a chip reverses it). Taps work during animations; only the view that is leaving ignores touches.
4. **Exits are faster** than entries, about 75 % (`duration-base` 250 → `duration-base-exit` 200; `duration-slow` 350 → `duration-slow-exit` 250).
5. **Only transform and opacity** move, plus height for `Collapse` (one measured block) and layout transitions within the budget (§5).
6. **Amounts never animate** beyond a crossfade of at most `duration-fast` 150 ms when a value changes in view; never on first load (0016); never count, roll or tick.
7. **Nothing animates on first paint** of a screen or a list (no staggered rows, no fly-ins): the frame, then the data, as 0016 says. The only "first time" motion is a chart's growth once per session.
8. **Nothing loops as decoration.** Loops are allowed only while they carry information: the skeleton pulse (bounded by 0016's 10 s / 30 s rules), the spinner inside a saving button, the voice level meter while listening.

### 2. Tokens (in the token pipeline)

The `motion` group is now in the DESIGN.md front matter and generated like every other token: `npm run build:tokens` writes it to `tokens/tokens.json` (group `motion`: `duration` with `{ value, unit: "ms" }`, `ease` as DTCG `cubicBezier` arrays, `scale`, `distance` in px, `dismiss` numbers) and to `tokens/luca.css` (`--motion-duration-base`, `--motion-ease-enter`, …). The design.md CLI accepts the group but doesn't export it, so `build-tokens.mjs` adds it; `check:tokens` keeps it in sync.

| Token | Value | Use |
| --- | --- | --- |
| `duration-instant` | 100 ms | Press feedback, ripple, live-transcript words |
| `duration-fast` | 150 ms | Switches, checkboxes, chips, segmented controls, tab crossfade, amount crossfade, content fades, every Reduce-motion fade |
| `duration-base` / `duration-base-exit` | 250 / 200 ms | Sheets, toasts, expand/collapse, list row enter/exit, alerts, progress steps |
| `duration-slow` / `duration-slow-exit` | 350 / 250 ms | Voice capture reveal and close |
| `duration-chart` / `duration-chart-stagger` | 400 / 30 ms | A chart's first appearance in the session (max 8 staggered bars) |
| `duration-skeleton` | 1200 ms | Skeleton pulse (0016) |
| `duration-toast` / `duration-toast-undo` | 5000 / 8000 ms | How long a toast stays: 5 s, or 8 s when it has Deshacer (owner's rule; 6 s was too short) |
| `ease-standard` / `ease-enter` / `ease-exit` | `(0.2,0,0,1)` / `(0,0,0,1)` / `(0.3,0,1,1)` | Moving on screen / arriving / leaving (Material 3) |
| `ease-pulse` / `ease-linear` | `(0.42,0,0.58,1)` / `(0,0,1,1)` | Skeleton pulse / determinate progress |
| `scale-press` / `scale-press-fab` | 0.97 / 0.94 | Pressed buttons, chips, small cards / the coral voice button |
| `distance-toast` / `distance-alert` | 16 / 8 px | Toast rise / alert slide |
| `dismiss-fraction` / `dismiss-velocity` | 0.3 / 800 px/s | A dragged sheet closes past 30 % of its height or on a downward flick faster than 800 px/s |

### 3. Inventory: every motion moment in Luca

*App today* = what luca-app does after the build of 2026-12-17 (luca-app 1a68550; emulator walk fixes 007a324); *device check pending* = verified on web and by tests, not yet on a phone; *emulator ✓* = seen on the Android emulator 2026-12-17 (feel and frame budget still need the phone). *RM* = with Reduce motion / Remove animations. Screens are named as in `screens/`.

**A. Screen navigation (7)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Push a screen | Every stack screen (details, Perfil sub-screens, Por revisar, Préstamos…) | Platform default (`animation: "default"`: Android's native transition, iOS push with edge-swipe back) | native | System (Android removes it; iOS: `fade`) | Native default ✓ |
| A2 | Back (button, Android back, iOS edge swipe) | Every stack screen | Reverse of A1; the gesture tracks the finger | native | System | Native default ✓ |
| A3 | Predictive back to home | App root on Android 15+ | System back-to-home preview | native | System | Off (`predictiveBackGestureEnabled: false`), AU7-11 |
| A4 | Open a full-screen task | `agregar-movimiento` (Agregar a mano), `nueva-meta`, `nuevo-presupuesto` | `presentation: "modal"` + `animation: "slide_from_bottom"` | native | `fade` | Built: Agregar, Nueva meta, Nuevo presupuesto = modal + `slide_from_bottom` (fade under Reduce motion) |
| A5 | Close a task (X, Guardar, back) | Same | Reverse of A4; Guardar closes at once and the toast appears on the opener (N1) | native | `fade` | Built: native reverse; the toast appears on the opener (FlashToast on focus) |
| A6 | Replace without history | `auth`, redirects (Bienvenida ↔ Inicio gate, onboarding done → Inicio) | None, or `fade` 150 ms where the content changes in place | `duration-fast` | none | Built: `(tabs)`/`(onboarding)` replace with `fade`, `auth` none |
| A7 | Open from a notification / deep link | Scan done, password needed, loan reminder… | Cold start: no animation (the screen is the first frame). Warm: A1 | native | System | Native |

**B. Tabs (2)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | Switch tab | Inicio, Movimientos, Estadísticas, Perfil | Content crossfade (`animation: "fade"`), never a slide | `duration-fast` | fade | Built: tabs `animation: "fade"`, `duration-fast` (fade-through on web) |
| B2 | Active tab icon and label | `TabBar` | Colour change | `duration-fast` | instant | Instant |

**C. Bottom sheets (6)** — Filtros, Cómo sumamos, elegir tarjeta/cuenta/categoría, confirmations, Editar abono, voz-google, IA consent…

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | Open | Every `Sheet` | Slide up from the bottom; scrim fades in with it | `duration-base`, `ease-enter` | fade 150 | Built; emulator ✓ after a fix: Reanimated's `entering` never played on the panel (it appeared at its final place), so on the phone the slide-up runs on the drag shared value (one window height → 0, `duration-base`, `ease-enter`); web keeps the CSS keyframe |
| C2 | Close (scrim, button, Android back) | Every `Sheet` | Slide down; scrim fades out | `duration-base-exit`, `ease-exit` | fade 150 | Built (exit through Reanimated `exiting`; Android back closes it first) |
| C3 | Drag to dismiss | Every `Sheet` (grab handle and sheet body when its content is scrolled to the top) | Follows the finger 1:1, scrim opacity follows; release past `dismiss-fraction` or faster than `dismiss-velocity` closes (C2 from the current position), otherwise settles back | `duration-base`, `ease-standard` | same gesture, fade on release | Partly: drag on the grab handle (thresholds tested; emulator ✓ settle back, long drag and flick close, after fixing a release crash on release of the handle: `easing()` was called inside the gesture worklet); dragging the body when scrolled to the top not built |
| C4 | Keyboard inside a sheet | Sheets with inputs (Editar abono, Nueva categoría, contraseña del extracto) | The sheet rides on the keyboard, frame-synced | keyboard's own curve | same (it follows the keyboard) | Built: frame-synced lift (react-native-keyboard-controller); emulator ✓ (Nueva categoría: field stays above the keyboard, no jump) |
| C5 | Content changes inside an open sheet (next step, confirmation) | e.g. Unir con otra cuenta → confirm | Height animates, content crossfades; the sheet doesn't re-slide | `duration-base` / `duration-fast` | fade | Instant |
| C6 | Sheet row opens another screen | elegir tarjeta → Tarjeta, Filtros → … | Sheet exit (C2) and the push (A1) start in the same frame; no sequencing | as C2 + A1 | — | Built: closing never waits, so the push starts in the same frame |

**D. Toasts (4)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| D1 | Appear | `Toast`, `FlashToast` (Guardamos…, Quitaste…, Pago registrado…) | Rise `distance-toast` + fade in | `duration-base`, `ease-enter` | fade 150 | Built (AnimatedToast) |
| D2 | Leave (time out, Deshacer, new screen) | Same | Fade out; stays `duration-toast` (5 s) or `duration-toast-undo` (8 s) with Deshacer | `duration-base-exit`, `ease-exit` | fade 150 | Built: fade out; 5 s / 8 s from the tokens (`useToastTimeout`) |
| D3 | Replaced by a newer toast | Same | Old fades out (D2) while the new one enters (D1); one at a time | as D1/D2 | fade | Built (keyed by text: the old one fades out as the new one enters) |
| D4 | Toast left for the screen you return to | `lib/flash` + `FlashToast` | Enters after the back transition has started (on focus), never before it | as D1 | fade | Built (read on focus, enters as the back transition runs) |

**E. Lists (9)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| E1 | Row removed in place | Por revisar (answered, Quitarlo), Cuéntale revisión (Quitar draft), Movimientos que quitaste (Recuperar), Lo que Luca aprendió (Olvidar), abonos/aportes deleted, Notificaciones | Row collapses (height + opacity); rows below close the gap in the same move (`LinearTransition`) | `duration-base-exit`, `ease-exit`; siblings `duration-base` `ease-standard` | row fades 150, gap closes at once | Partly: Por revisar, Cuéntale revisión, Lo que Luca aprendió; Movimientos que quitaste fades the row only (long list); abonos/aportes and Notificaciones not yet |
| E2 | Deshacer restores a row | Same lists, Movimientos | Row reopens at its old index (height + opacity) | `duration-base`, `ease-standard` | fade 150 | Partly: same lists as E1 |
| E3 | Row removed on another screen | Editar movimiento › Eliminar, Detalle de préstamo › Eliminar → back to the list | No row animation (the list was off screen); D4 toast | — | — | ✓ |
| E4 | Row added by the user | After Agregar, Cuéntale, Nueva categoría, Nuevo presupuesto/meta | Off screen: appears in place with no animation. Added in view (Nueva categoría in Categorías): E2 | `duration-base` | fade 150 | Instant (Categorías not animated yet) |
| E5 | Rows arriving on their own | A bank alert while Movimientos/Inicio is open; primer-escaneo's latest movements | Fade in only if in view; never pushes what the user is reading (keep the scroll anchor) | `duration-fast` | instant | Instant |
| E6 | Row edited in place | Category changed, Luca learned a rule and filled N movements | Changed text crossfades; the row doesn't move | `duration-fast` | instant | Instant |
| E7 | First render, skeleton → list, period/filter change | Every list | No entering animation (`LayoutAnimationConfig skipEntering`); filter/sort change crossfades the list once | `duration-fast` | instant | ✓ (`LayoutAnimationConfig skipEntering` on the animated lists) |
| E8 | Reorder | — | Luca has no drag-to-reorder (none designed). Sorting is a filter change (E7) | — | — | — |
| E9 | Selecting rows | revisar-escaneo (all selected), Filtros | Only the checkbox animates (H2); the row never moves | `duration-fast` | instant | Instant |

**F. Expand / collapse (5)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Card or section expands / collapses | Cómo llegamos (Detalle de cuenta), De dónde salió (Detalle de movimiento), Cerrados (Préstamos), Compras a cuotas (Tarjeta), Ver más rows | Height + content fade; chevron turns 180°; content below moves with it | `duration-base` open, `duration-base-exit` close, `ease-standard` | fade 150, height at once | Instant (`Collapse` primitive built, no screen uses it yet) |
| F2 | Inline note appears / disappears in a form | Balance notes (Agregar, Cuéntale), *antes del saldo* note, *Otra fecha* → inline date picker | As F1 | `duration-base` | fade 150 | Instant |
| F3 | Active filter chips row | Movimientos (Filtros applied, drill-down chips) | Chip enters with fade + width; removing one closes the gap | `duration-fast` | instant | Instant |
| F4 | Month change in the date picker | `DatePicker` | Crossfade of the grid, no slide | `duration-fast` | instant | Instant |
| F5 | Search results update | Movimientos search | None: results replace in place as you type (motion on every keystroke is noise) | — | — | ✓ |

**G. Press feedback (6)** — within 100 ms on every pressable (P5)

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| G1 | Buttons | `Button` (primary, secondary, destructive, text, danger-text) | Fill/text to the `-pressed` colour + `scale-press`; Android ripple inside the pill | `duration-instant`, `scale-press` | colour only, no scale | Built: `PressableScale` (CSS-transition scale, Forest when pressed, ripple) |
| G2 | Rows and menu rows | MovementRow, `.mi` menus, account/source rows, Notificaciones | Android ripple (`android_ripple`, bounded, ink at ~10 %); iOS/web pressed tint. Never scale | `duration-instant` | ripple (system) | Built: `PressableRow` (ripple on Android, tint on web/iOS) |
| G3 | Icon buttons | Back, close, eye (Ocultar montos), bell, ⋮ | Borderless ripple (radius 22) | `duration-instant` | system | Built: borderless ripple on 44 px icon buttons |
| G4 | Coral voice button | `TabBar` centre | `scale-press-fab` + ripple | `duration-instant` | colour only | Built: `scale-press-fab` + ripple |
| G5 | Chips and small cards | `Chip`, stat tiles, budget/goal cards, balance card | `scale-press` (chips, tiles) or ripple (full-width cards) | `duration-instant` | no scale | Built: chips scale; tiles and cards ripple |
| G6 | Disabled controls | Disabled primary with its reason | No press feedback (the reason text is already visible) | — | — | ✓ |

**H. Selection controls (6)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| H1 | Switch | Every RN `Switch` (`switchColors`) | Native thumb animation; selection haptic | native | system | Native ✓ + Toggle_On/Off haptic (`switchColors`) |
| H2 | Checkbox | `Checkbox`, revisar-escaneo | Fill + check fade | `duration-fast` | instant | Instant |
| H3 | Radio / option cards | AI engine, model choice, account choice | Border and fill change | `duration-fast` | instant | Instant |
| H4 | Segmented control | Semana/Mes/Año, Presté/Me prestaron, Gasto/Ingreso/Transferencia | The selected thumb slides; labels change colour; selection haptic | `duration-fast`, `ease-standard` | instant | Instant (no thumb slide, no tick) |
| H5 | Chips (filters, categories, quick answers) | `Chip` | Fill/border colour change | `duration-fast` | instant | Instant |
| H6 | Colour scheme / dark mode | Apariencia | Applies at once (the whole theme repaints); selection haptic on pick | — | — | Instant ✓ (no haptic on pick yet) |

**I. Loading → content (5)** — exactly [decision 0016](0016-loading-states-and-skeletons.md)

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| I1 | Load under 300 ms | Every data screen | Nothing loading-related | — | — | ✓ (0016, luca-app b5d6d26) |
| I2 | Skeleton | 17 `cargando` states | One shared opacity pulse 1 → 0.45 | `duration-skeleton`, `ease-pulse` | static | ✓ (0016; `ease-pulse` + live Reduce motion since 0017) |
| I3 | Skeleton → content | Same | Amounts appear at once; labels, icons and rows may fade in | `duration-fast` | instant | Built: content appears at once, the skeleton fades out over it |
| I4 | Last-known data refreshed | Returning to a tab, back from a detail | New values replace old in place, no animation (amounts) | — | — | Instant ✓ |
| I5 | Saving / connecting | Spinner inside the pressed button | Linear rotation, 1 s per turn | `ease-linear` | keeps turning (it carries information) | `ActivityIndicator` ✓ |

**J. Numbers (3)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| J1 | An amount changes in view | Saldo total after Deshacer, Debes hoy after Registrar pago, budget spent | Crossfade at most; never count/roll | `duration-fast` | instant | Instant ✓ |
| J2 | Ocultar montos | Eye in Inicio/Movimientos/Estadísticas | Every amount crossfades to the mask and back | `duration-fast` | instant | Instant |
| J3 | Counts and badges | "{n} por revisar", bell dot | Instant (a count that animates draws the eye every time) | — | — | ✓ |

**K. Charts (4)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| K1 | First appearance in the session | `ColumnChart` (Estadísticas, Detalle de categoría), category bars | Bars grow from the baseline, small stagger (max 8) | `duration-chart`, `duration-chart-stagger`, `ease-enter` | no growth | None |
| K2 | Period or filter change | ◀ ▶ period, Semana/Mes/Año | Crossfade, no regrow | `duration-fast` | instant | Instant |
| K3 | Tap a bar/point | Charts | Coral highlight at once | — | — | Instant ✓ |
| K4 | Budget, goal and credit-limit meters | Presupuestos y metas, Inicio tip, Tarjeta | Appear filled (no growth: they are amounts in lists); move only when their value changes in view (L2) | — | — | ✓ |

**L. Progress (4)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| L1 | Determinate progress | primer-escaneo, descarga-local, respaldar, exportar-datos, importar-extracto | Fill moves linearly to each real value reported; never ahead of the work | `duration-base`, `ease-linear` | keeps moving (information) | Jumps |
| L2 | A meter changes in view | Anotar aporte, budget after a movement | Fill moves to the new value | `duration-base`, `ease-standard` | instant | Instant |
| L3 | Rate-limit countdown | primer-escaneo | The number ticks once a second; no motion | — | — | ✓ |
| L4 | Step indicator | Onboarding steps | Next step fills | `duration-base` | instant | Instant |

**M. Voice — Cuéntale a Luca (7)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| M1 | Open | Coral button → `04-cuentale` | Circular reveal from the button to the Forest surface | `duration-slow`, `ease-standard` | crossfade 150 | Modal slide from the bottom (reveal not built), AU7-8 |
| M2 | abriendo-voz → escuchando | `VoiceScreens` | Crossfade of the status line; meter goes from flat to live | `duration-fast` | instant | Instant |
| M3 | Level meter | `ListeningView` | Driven by the real mic level on the UI thread (shared value), smoothed, ≤ 12 updates/s | `duration-instant` per update | static bars, only opacity follows the level | Built: shared value, smoothed, ≤ 12/s; static bars with opacity under Reduce motion |
| M4 | Live transcript | Same | Each new word fades in; no typing effect | `duration-instant` | instant | Instant |
| M5 | Ends on its own (pause) | terminando-solo | The pause bar empties linearly with the real remaining time | `ease-linear` | full bar, text only | Width from state ✓ |
| M6 | Close / Terminar | Same | Reverse reveal into the button | `duration-slow-exit`, `ease-exit` | crossfade 150 | Modal pop |
| M7 | Escribir (switch to typing) | Same | Crossfade to the text view; keyboard rises (O1) | `duration-fast` | instant | Instant |

**N. Success moments (6)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| N1 | Save a movement | Agregar, Editar | The task closes (A5) and D1 on the opener; light *confirm* haptic | as A5/D1 | fade | Built: task closes, toast on the opener, Confirm haptic |
| N2 | Save Cuéntale drafts | `04-cuentale/revision` → guardado | Draft cards collapse into the list (E1) and the check mark draws once | `duration-base` | fade | Partly: Confirm haptic; Quitar collapses a card (E1); the check mark doesn't draw |
| N3 | Savings goal reached | Presupuestos y metas | One burst of coral and green dots ≤ 1 s, once per goal, never repeated; *confirm* haptic | ≤ 1000 ms | none | None |
| N4 | Onboarding finished | revisar-escaneo / saldos → Inicio | Replace with crossfade (A6); light haptic; no celebration | `duration-fast` | fade | Built: replace with fade + Confirm haptic |
| N5 | Por revisar emptied | Por revisar | Last card collapses (E1), the empty state fades in; no celebration | `duration-fast` | fade | Partly: the last card fades out; the empty state appears without its fade |
| N6 | Scan finished | primer-escaneo → revisar-escaneo | Push (A1) | native | System | Native ✓ |

**O. Keyboard (3)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| O1 | Keyboard opens in a form | Agregar, Editar, Cuéntale text, Tus saldos, Nueva meta/presupuesto, tu-propia-clave | Bottom bar and focused field move with the keyboard, frame-synced (the keyboard's own curve) | system curve | same | Partly: Agregar, Cuéntale, Tus saldos follow the keyboard (keyboard-controller); emulator ✓ Agregar and Cuéntale (Agregar lifted its bar twice until 007a324: the old keyboard padding stayed next to the new view); other forms not yet |
| O2 | Keyboard in a sheet | C4 | Same | system curve | same | Built (= C4) |
| O3 | Focused field scrolled into view | Long forms | Native animated scroll | native | native | Native |

**P. Pull to refresh (1)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| P1 | Pull to refresh | — | Not used: data is local and reading new alerts is the explicit *Buscar movimientos nuevos*. If ever added: native `RefreshControl` only | — | — | — |

**Q. Onboarding (4)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| Q1 | Step to step | bienvenida → elegir-cuenta → conectar-fuentes → rango-escaneo → primer-escaneo → revisar-escaneo → saldos | Push (A1) | native | System | Native ✓ |
| Q2 | Android permission dialogs, Google/Microsoft sign-in | permiso-sms, permiso-notificaciones, elegir-cuenta | System UI; Luca adds nothing | — | — | ✓ |
| Q3 | Result states in place | elegir-cuenta (creando cuenta, error-respaldo…), conectar-correo | Content crossfade | `duration-fast` | instant | Instant |
| Q4 | Per-source scan steps | primer-escaneo | Step check fades in; progress per L1 | `duration-fast` | instant | Instant |

**R. Errors and alerts (6)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | Alert / note appears | `Alert` (info, warning, error, success) | Fade + `distance-alert` slide | `duration-base`, `ease-enter` | fade 150 | Instant |
| R2 | Field error | Forms | Fade in under the field; **no shake** | `duration-fast` | instant | Instant ✓ (no shake) |
| R3 | Load error replaces a skeleton | `error-carga` (0016) | Fade | `duration-fast` | instant | Built: the error fades in |
| R4 | Destructive confirmation opens | Eliminar, Desconectar, Borrar todos mis datos | Sheet (C1) + *warning/reject* haptic | as C1 | fade | Built: sheet (C1) + Reject haptic |
| R5 | Sync or source problem appears | Tu cuenta, Detalle de fuente | As R1 | `duration-base` | fade | Instant |
| R6 | Wrong password / recovery code | Contraseña del extracto, código de recuperación | R2 only; no shake, no error haptic (reads as scolding) | `duration-fast` | instant | ✓ |

**S. Scrolling (1)**

| # | Moment | Where | Motion | Tokens | RM | App today |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | Scroll | Everywhere | Native scrolling and overscroll only: no parallax, no collapsing or shrinking headers, no scroll-linked animation; re-tapping the active tab scrolls to top with the native animation | native | native | ✓ |

**Totals: 89 moments** — A 7, B 2, C 6, D 4, E 9, F 5, G 6, H 6, I 5, J 3, K 4, L 4, M 7, N 6, O 3, P 1, Q 4, R 6, S 1. Before the build 22 already behaved as designed, 4 partly, 2 don't apply and 61 needed app work. After the build (luca-app 1a68550, 2026-12-17): 25 built, 7 partly built, 24 unchanged and already as designed (the 22 above plus A7 and O3, native transitions that need no app work), 2 don't apply, 31 still to build (B2, C5, E4–E6, E9, F1–F4, H2–H5, J2, K1, K2, L1, L2, L4, M1, M2, M4, M6, M7, N3, Q3, Q4, R1, R5, plus A3 = AU7-11). As designed per category (built + already): A 6/7, B 1/2, C 4/6, D 4/4, E 2/8, F 1/5, G 6/6, H 1/6, I 5/5, J 2/3, K 2/4, L 1/4, M 2/7, N 3/6, O 2/3, P 0/0, Q 2/4, R 4/6, S 1/1. Native behaviour (ripple, haptics, sheet drag, keyboard, predictive back) is not yet checked on a device.

### 4. Navigation per route type

| Route type | Routes | Native-stack options |
| --- | --- | --- |
| Push (default) | every detail and settings screen, onboarding steps | `animation: "default"` (platform); Reduce motion → `"fade"` on iOS (Android removes it by itself) |
| Full-screen task | `agregar`, `nueva-meta`, `nuevo-presupuesto` | `presentation: "modal"`, `animation: "slide_from_bottom"` |
| Voice | `cuentale` | `presentation: "transparentModal"`, `animation: "none"`; the screen draws M1/M6 itself (Reanimated), so the reveal starts from the button |
| Replace / gate | `auth`, `(tabs)` ↔ `bienvenida` redirects, onboarding done → Inicio | `animation: "fade"` (or `"none"` for `auth`, which has no content) |
| Tabs | `(tabs)` | bottom tabs `animation: "fade"`, `transitionSpec` timing `duration-fast` |

Android durations stay native (`animationDuration` is iOS-only). **Predictive back** (`android.predictiveBackGestureEnabled`) is turned on only after an emulator check on Android 14 and 15 shows that `Sheet`'s Android-back handling (close the sheet first, P6) and the `beforeRemove` unsaved-changes guards still work with it; until then it stays off (AU7-11).

### 5. Performance budget

- **60 fps, measured on release builds**: during any animation on the owner's phone (mid-range Xiaomi), no frame over 33 ms and ≤ 5 % janky frames (`adb shell dumpsys gfxinfo co.luca.app framestats`); on the web bench, no long animation frame over 50 ms inside an animation window.
- **The JS thread may be busy, the animation may not stutter**: every animation must stay smooth while a 300 ms synchronous query runs (the 0016 case). This is the test that proves rule 1.2.
- **At most ~12 views animate at once** (8 chart bars + chrome). No staggered list entrances.
- **Layout animations only on short lists**: `exiting`/`entering` on the touched row anywhere, but `LinearTransition` on siblings only where at most **30 rows** are mounted (Por revisar, Cuéntale revisión, Inicio's recent movements, Notificaciones, Lo que Luca aprendió, Categorías). In longer lists (Movimientos, Movimientos que quitaste, revisar-escaneo with hundreds of rows) only the touched row fades out (`duration-fast`) and the rest close the gap at once. No layout animations inside a recycled list (FlashList), per Reanimated's own warning.
- **Transform and opacity only** (rule 1.5); no animated shadows, blurs or gradients; the voice reveal uses a clip on one layer.
- **No cost at startup**: nothing animates at launch (splash → first frame), and `src/motion` does no work on import.
- **Measured with the perf harness** (luca-app `scripts/perf`): new actions *abrir/cerrar sheet*, *cambiar de pestaña*, *quitar fila + Deshacer*, *abrir Cuéntale* in `ui-bench.mjs` (long animation frames in the window) and `phone-bench.mjs` (gfxinfo framestats per action); numbers go to the current audit.

### 6. Reduce motion

- **Detection:** `useReducedMotion()` in `src/motion` = `AccessibilityInfo.isReduceMotionEnabled()` + the `reduceMotionChanged` listener (live; Reanimated's own `useReducedMotion` only reads the value at start). On Android this is *Quitar animaciones* (animator scale 0), which also removes native-stack transitions and ripples by itself; on iOS, *Reducir movimiento*.
- **Behaviour** (motion.md): every movement becomes a `duration-fast` opacity fade (sheets and toasts fade in place, rows fade, the reveal becomes a crossfade); nothing scales; charts don't grow; the voice meter shows static bars that change only their intensity; skeletons are still; spinners and determinate progress keep moving (they carry information); no celebration burst. Haptics are not affected (they follow the system touch-feedback setting).
- **Implementation:** presets pick an opacity-only variant with `ReduceMotion.Never` when the hook is true, so the 150 ms fade plays; animations without a variant keep Reanimated's default `ReduceMotion.System` (jump to the end). Developer-option scales (0.5×, 2×) affect native transitions only; they are not a user setting and need nothing.

### 7. Haptics

`expo-haptics` ~58.0.8 is installed in luca-app (2026-12-17, `pnpm expo install`; an Expo SDK module that adds the normal `VIBRATE` permission, no Play declaration). On Android use `performAndroidHapticsAsync`, which follows the system touch-feedback setting; on iOS the selection/impact/notification APIs.

| Haptic | Android (`AndroidHaptics`) | When |
| --- | --- | --- |
| Selection tick | `Segment_Tick` (switch: `Toggle_On`/`Toggle_Off`) | Switches, segmented controls, picking a scheme |
| Confirm | `Confirm` | Saving movements, Cuéntale saved, onboarding finished, a goal reached |
| Warning | `Reject` | A destructive confirmation opens (delete, disconnect, Borrar todos mis datos) |
| Never | — | Incoming alerts, every new movement, scrolling, wrong passwords or field errors, every tap |

### 8. Implementation contract (luca-app)

1. **Tokens:** bump `design/` and extend `packages/tokens/scripts/build.mjs` to read `tokens.motion` into `generated.ts` (`motion.duration.*` in ms numbers, `motion.ease.*` as 4-number arrays, `motion.scale.*`, `motion.distance.*`, `motion.dismiss.*`). No literal durations or curves anywhere else.
2. **`apps/mobile/src/motion/`** (the only place that imports `react-native-reanimated`, besides components listed in the lint allowlist):
   - `tokens.ts`: `duration`, `easing` (`Easing.bezier(...)` from the token arrays), `scale`, `distance`, `dismiss`.
   - `useReducedMotion.ts`: live hook (§6) + a module-level getter for worklets.
   - `presets.ts`: `fadeIn/fadeOut`, `sheetEnter/sheetExit`, `toastEnter/toastExit`, `rowEnter/rowExit`, `listLayout` (`LinearTransition` with `duration-base`), `alertEnter`; each returns the Reduce-motion variant (§6).
   - `Press.tsx`: `PressableScale` (buttons, chips, tiles, the voice button: `scale-press`/`scale-press-fab`, `duration-instant`) and `PressableRow` (`android_ripple` bounded/borderless from theme colours; pressed tint on web/iOS). `Button`, `Chip`, rows, `TabBar` and icon buttons use them.
   - `FadeIn.tsx`, `Collapse.tsx` (measured height + fade, F1/F2), `Crossfade.tsx` (J1/J2, B1-style content swaps; amounts only through it).
   - `AnimatedSheet` = `components/Sheet.tsx` rebuilt on Reanimated + Gesture Handler: same props and call sites (`{open && <Sheet/>}` keeps working through `exiting`), C1–C6, scrim opacity derived from the sheet's position, Android back and `useBehindSheet()` unchanged, keyboard via `react-native-keyboard-controller` (Reanimated 4 deprecates `useAnimatedKeyboard`). Add `react-native-gesture-handler` as a direct dependency with `GestureHandlerRootView` at the root.
   - `AnimatedToast` = `components/Toast.tsx` with `toastEnter/toastExit`; `FlashToast` unchanged otherwise.
   - `navigation.ts`: the route options of §4, used in `app/_layout.tsx` and `(tabs)/_layout.tsx`.
   - `haptics.ts`: `tick()`, `confirm()`, `warn()`; no-op on web or when the module is missing.
3. **Screens:** lists in §5's short-list set wrap rows in `Animated.View` with `rowEnter/rowExit` + `listLayout` and `LayoutAnimationConfig skipEntering` around the first render; `ColumnChart` grows once per session (a module-level "seen" set per chart id); the voice meter moves to a shared value; progress fills use `withTiming` to each reported value.
4. **Tests and regression checks:**
   - Unit (vitest/jest with Reanimated's mock): every preset returns the opacity-only `duration-fast` variant when reduced; `useReducedMotion` follows the listener; exit durations are the `*-exit` tokens; amounts are never wrapped in anything but `Crossfade`.
   - **Motion lint** (`scripts/check-motion.mjs` in `pnpm check`): fails on `LayoutAnimation` imports, RN `Animated` without `useNativeDriver: true`, `react-native-reanimated` imported outside `src/motion` and the allowlist, numeric literals passed as `duration`, and `setInterval`/`requestAnimationFrame` callbacks that set state for styling.
   - Web flow: open/close a sheet and tap a row under it within 100 ms of starting the close (the tap must work); emulate `prefers-reduced-motion: reduce` and check no transform is applied.
   - Perf harness (§5) on the web bench in CI, phone numbers in the audit before the decision's *Implementation status* says built.

## Consequences

- One shared layer instead of per-screen animation code; `Sheet` and `Toast` change once and 50+ call sites move.
- Two new direct dependencies (`react-native-gesture-handler`, `react-native-keyboard-controller`) and an optional one (`expo-haptics`): all need a native build; checked on the emulator before the phone.
- The mockups stay static (PNG renders are still frames); motion is specified here and in motion.md, felt in the clickable prototype and in [`screens/_kit/motion.html`](../../screens/_kit/motion.html). No new screen states were needed: every moment above animates between states that already exist.

## Implementation status

Built in luca-app on 2026-12-17 (1a68550; commits f582b5c tokens, 849d85c motion layer, 0cf2605 sheet/toast/routes/tabs/skeleton fade, 00890c4 press feedback/lists/haptics/keyboard/voice meter, f257b27 + 1a68550 bench and follow-ups). Verified with `pnpm check` (unit tests incl. Reduce-motion store, presets under Reduce motion, sheet dismiss thresholds, toast 5 s / 8 s, haptics mapping, motion lint), the web export (sheets slide and leave, a tap behind a closing sheet works, no transform under `prefers-reduced-motion`) and the Android JS bundle export; numbers in luca-app `docs/research/performance-audit.md` (0017 section).

- **Built:** §2 tokens generated into `@luca/tokens` `motion`; `src/motion/` (spec, live `useReducedMotion`, presets with the 150 ms fade variants, `PressableScale`/`PressableRow`, `FadeIn`/`Collapse`/`Crossfade`, `AnimatedList`/`AnimatedRow`, level meter, haptics, route options, toast timing); `Sheet` = AnimatedSheet (slide + scrim, handle drag with 0.3 / 800 px/s, keyboard-controller lift, Android back first, `useBehindSheet` unchanged); `Toast` = AnimatedToast; tabs fade; route options per §4; press feedback on every button, chip, row and icon button; list exit/restore in four lists; skeleton → content and load-error fades; haptics (switches, saves, onboarding done, destructive confirmations); keyboard-controller avoiding views in Agregar, Cuéntale and Tus saldos; voice meter on a shared value. Dependencies added: `react-native-gesture-handler` ~3.3.0 (direct, `GestureHandlerRootView` at the root), `react-native-keyboard-controller` 1.22.7 (`KeyboardProvider`), `expo-haptics` ~58.0.8. Predictive back stays off (AU7-11).
- **Not built yet:** the inventory rows marked *still to build* above (Cuéntale circular reveal M1/M6, chart growth K1/K2, progress fills L1/L2/L4, expand/collapse F1–F4, segmented thumb H4, checkbox/radio/chip fades H2/H3/H5, amount crossfade for Ocultar montos J2, alert slide R1/R5, C5, E4–E6, E9, N3, Q3/Q4, B2).
- **Emulator walk 2026-12-17 (luca-app log *Emulator walk*; fixes b19273a, 007a324):** ripple and press scale, sheet slide/scrim/drag/back/tap-behind-closing-sheet, keyboard lift (Agregar, Cuéntale, Nueva categoría), toast rise and 8 s with Deshacer, list collapse/restore, haptic events (confirm, warning, toggle; none on taps), live *Quitar animaciones* (scales 0 ↔ 1 without restart) all seen on the Android emulator. Found and fixed there: the sheet slide-up never played; dragging the grab handle crashed the release app; Agregar's bar lifted twice over the keyboard; Android back skipped every unsaved-changes sheet (expo-router 58 has no `beforeRemove`; now `usePreventRemove`). Motion lint gained rules for `nativeID` on an entering view and `easing()` inside a worklet.
- **Device checks pending (owner's phone, luca-app OWNER-TODO):** the feel of haptics and of the keyboard ride, voice bars moving with real speech, frames with `phone-bench.mjs` (gfxinfo) per §5 (emulator numbers are indicative only).
