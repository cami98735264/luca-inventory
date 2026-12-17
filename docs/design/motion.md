# Motion

> How things move in Luca. Motion explains **where something came from and what just happened**; it's never decoration and never a reason to wait. Money must feel calm and certain, so nothing that shows an amount bounces, spins or rolls. This file is the pattern spec; [decision 0017](../decisions/0017-motion-system.md) records the decision, the inventory of every motion moment (89), the performance budget and the luca-app contract. Token values live in the [`DESIGN.md`](../../DESIGN.md) front matter (group `motion`) and are generated into `tokens/tokens.json` and `tokens/luca.css` (`--motion-*`). Renders are still frames; the clickable prototype moves (`screens/_kit/kit.css`), and [`screens/_kit/motion.html`](../../screens/_kit/motion.html) demonstrates every pattern live.

## Rules

1. **State first, animation second.** The data and the UI change at once; the animation only shows the change. Nothing waits for an animation: a save isn't held for it, navigation doesn't wait for a sheet to finish leaving, Deshacer works from the toast's first frame.
2. **UI thread only.** In the app every animation runs on the UI thread (Reanimated 4 or native components), so it stays smooth while the JS thread reads SQLite. No JS-timer animations, no React Native `LayoutAnimation`, no `Animated` without the native driver.
3. **Interruptible.** Every animation can reverse or retarget from where it is; taps work during it.
4. **Exits are faster than entrances**: about 75 % of the entry duration (a sheet enters in 250 ms and leaves in 200 ms).
5. **Transform and opacity only** (plus one measured height for expand/collapse), within the performance budget of [0017 §5](../decisions/0017-motion-system.md#5-performance-budget): 60 fps on a mid-range phone, at most ~12 views moving at once, sibling layout transitions only in lists of ≤ 30 mounted rows.
6. **Nothing animates on first paint** of a screen or a list (frame, then data: [decision 0016](../decisions/0016-loading-states-and-skeletons.md)); the only first-time motion is a chart growing once per session.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `duration-instant` | 100 ms | Press feedback (button darkens to `-pressed`, scale, ripple), live-transcript words |
| `duration-fast` | 150 ms | Switches, checkboxes, chips, segmented controls, tab changes (crossfade), amount crossfades, content fades, reduced-motion fades |
| `duration-base` | 250 ms | Bottom sheets and toasts entering, expanding a card, a list row entering, an alert appearing, progress steps |
| `duration-base-exit` | 200 ms | Sheets and toasts leaving, collapsing, a list row leaving |
| `duration-slow` | 350 ms | Opening voice capture |
| `duration-slow-exit` | 250 ms | Closing voice capture |
| `duration-chart` | 400 ms | First chart entrance only |
| `duration-chart-stagger` | 30 ms | Delay per bar in that entrance (max 8 bars) |
| `duration-skeleton` | 1200 ms | One skeleton pulse (opacity 1 → 0.45 and back), shared by every placeholder on the screen ([decision 0016](../decisions/0016-loading-states-and-skeletons.md)) |
| `duration-toast` | 5000 ms | How long a toast without an action stays |
| `duration-toast-undo` | 8000 ms | How long a toast with *Deshacer* stays |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Things that move on screen |
| `ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Things arriving (decelerate) |
| `ease-exit` | `cubic-bezier(0.3, 0, 1, 1)` | Things leaving (accelerate) |
| `ease-pulse` | `cubic-bezier(0.42, 0, 0.58, 1)` | The skeleton pulse |
| `ease-linear` | `cubic-bezier(0, 0, 1, 1)` | Determinate progress, spinners |
| `scale-press` | 0.97 | Pressed buttons, chips, small cards |
| `scale-press-fab` | 0.94 | The pressed coral voice button |
| `distance-toast` | 16 px | How far a toast rises as it appears |
| `distance-alert` | 8 px | How far an alert slides as it appears |
| `dismiss-fraction` | 0.3 | A dragged sheet closes past 30 % of its height… |
| `dismiss-velocity` | 800 px/s | …or on a downward flick faster than this |

## Patterns

- **Navigation between screens:** use the **platform's native transitions** (Android's default, iOS push/pop with the edge-swipe back gesture). Full-screen tasks (Agregar a mano, Nueva meta, Nuevo presupuesto) slide up from the bottom. Don't invent custom page transitions. Android's predictive back gesture is turned on once the sheet and unsaved-changes back handling are checked with it ([0017 §4](../decisions/0017-motion-system.md#4-navigation-per-route-type)).
- **Tabs:** no sliding; the content crossfades in 150 ms. The active tab icon and label change colour in 150 ms.
- **Press feedback:** every pressable answers within 100 ms. Buttons, chips and small cards darken to their pressed colour and shrink to `scale-press` (the coral voice button to `scale-press-fab`); full-width rows and icon buttons get the Android ripple (a pressed tint on iOS and web) and never scale. Disabled controls don't react.
- **Bottom sheets** (filters, confirmations, editing): slide up from the bottom in 250 ms `ease-enter` while the scrim fades in, and leave in 200 ms `ease-exit`. They follow the finger while dragging (the scrim follows too) and dismiss past `dismiss-fraction` of their height or on a fast flick; otherwise they settle back. A sheet with a field rides on the keyboard as it opens. When the sheet's content changes (a confirmation step), its height animates and the content crossfades; it doesn't slide again.
- **Toasts:** slide up 16 px and fade in (250 ms), stay 5 s (8 s if they have *Deshacer*), and fade out in 200 ms. Only one at a time; a new one replaces the old. A toast left for the screen you go back to appears once the back transition has started.
- **Lists:** a row removed in place (answering in Por revisar, quitting a draft, Recuperar, Olvidar) collapses in 200 ms while the rows below close the gap; *Deshacer* reopens it at its old place in 250 ms. Rows that change off screen, or arrive while the list is loading, appear without animation. A row arriving on its own while visible fades in (150 ms) without pushing what the user is reading. Long lists (more than 30 rows mounted) only fade the touched row; the rest close the gap at once. Luca has no drag-to-reorder.
- **Expand / collapse** (Cómo llegamos, De dónde salió, Cerrados, Compras a cuotas, inline notes): height and content fade in 250 ms `ease-standard` (collapse 200 ms); the chevron turns with it; content below moves, never jumps.
- **Switches, checkboxes, chips, segmented controls:** 150 ms; a segmented control's thumb slides to the new option.
- **Keyboard:** the bottom bar and the focused field move with the keyboard, frame by frame, on its own curve; the keyboard never covers the field or the submit button (P10).
- **Voice capture (Cuéntale a Luca):**
  - **Open:** the coral button expands into the full-screen Forest surface in a circular reveal from the button, 350 ms `ease-standard`.
  - **Level meter:** driven by the real microphone level on the UI thread, smoothed, updated at most 12 times a second. It means "I'm hearing you", not "I'm busy".
  - **Live transcript:** each new word fades in over 100 ms (`duration-instant`); no typing effect.
  - **Close:** the reverse, 250 ms.
- **Saving AI drafts:** each draft card collapses into the list (250 ms) and the toast "Guardé 2 movimientos" appears. The check mark draws once (250 ms).
- **Numbers:**
  - **Amounts never count up, roll or tick.** Changes appear immediately with a 150 ms crossfade at most (Ocultar montos, Deshacer), never on first load. Rolling numbers feel like a slot machine and make the user doubt the value. Counts and badges ("3 por revisar") change instantly.
  - Progress bars (scan, model download, backup) animate linearly to the real value, and never fake progress. Budget, goal and credit-limit meters appear already filled and move (250 ms) only when their value changes while visible.
- **Charts:** bars and lines grow in only the **first time a chart is shown in a session** (400 ms, 30 ms stagger, max 8). Changing period or filter crossfades (150 ms) without regrowing. Tapping a point highlights it in coral instantly.
- **Loading** ([decision 0016](../decisions/0016-loading-states-and-skeletons.md)): the screen frame paints at once; nothing loading-related appears for the first 300 ms; after that the data regions show a skeleton that repeats the real layout and pulses gently (one shared 1.2 s opacity pulse, `duration-skeleton`), stays at least 500 ms, and is replaced by the real content with no animation on amounts (other content may fade in 150 ms). `spinner` rotates linearly, 1 s per turn, only inside a button that is saving or while connecting (waits under ~10 s); long or measurable work uses determinate progress.
- **Errors:** an alert appears with a 250 ms fade and a slight 8 px slide. **No shaking**, not even for a wrong app password: shaking reads as scolding.
- **Celebration:** only when a savings goal is reached. One short burst of coral and green dots (≤ 1 s), never repeated, never for ordinary saves or for spending less.
- **Scrolling:** native scrolling and overscroll only. No parallax, no collapsing headers, no scroll-linked animation, no pull-to-refresh (reading new alerts is the explicit *Buscar movimientos nuevos*).

## Haptics (phones that support them)

- **Selection tick:** switches, segmented controls, picking a scheme.
- **Light impact / confirm:** saving movements, finishing onboarding, a goal reached.
- **Warning:** opening a destructive confirmation (delete, disconnect, delete all data).
- **Never** on incoming alerts or every new movement (that would turn spending into buzzing), on scrolling, or on errors (a buzz for a wrong password scolds).
- Implementation: `expo-haptics` (installed in luca-app 2026-12-17; it adds only the normal `VIBRATE` permission). On Android use `performAndroidHapticsAsync` (`Segment_Tick`, `Toggle_On`/`Toggle_Off`, `Confirm`, `Reject`), which follows the phone's touch-feedback setting ([0017 §7](../decisions/0017-motion-system.md#7-haptics)).

## Reduced motion

When the phone's "Reduce motion" (iOS) or "Remove animations" (Android, *Quitar animaciones*) setting is on, read live (it can change while Luca is open):
- Every movement becomes a **150 ms opacity fade**; sheets and toasts fade in place; list rows fade; nothing scales on press.
- The circular reveal becomes a crossfade, charts don't grow, and the voice level meter shows static bars that change only their colour intensity.
- Spinners and determinate progress keep working (they carry information). Skeletons stop pulsing and stay still.
- No celebration burst. Haptics are unaffected (they follow the touch-feedback setting).

## Don't

- Don't animate anything that loops forever as decoration. A skeleton is not forever: after 10 s it says the load is slow and at 30 s it becomes an error (decision 0016).
- Don't use parallax, bouncy springs on money, or motion that delays a tap's result. The UI reacts within 100 ms, even if the data takes longer.
- Don't make the user wait for an animation to finish before they can act.
- Don't stagger list entrances or animate a list's first render.
- Don't animate on the JavaScript thread (timers, per-frame state updates): Luca reads its database there and the animation would freeze.
