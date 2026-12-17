# Motion

> How things move in Luca. Motion explains **where something came from and what just happened**; it's never decoration. Money must feel calm and certain, so nothing that shows an amount bounces, spins or rolls. These are design rules for the future app; the mockups are static. Values are mirrored as CSS custom properties (`--motion-*`) in [`screens/_kit/kit.css`](../../screens/_kit/kit.css) so prototypes can use them.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `duration-instant` | 100 ms | Press feedback (button darkens to `-pressed`), ripples |
| `duration-fast` | 150 ms | Switches, checkboxes, chips, segmented controls, tab changes (crossfade), reduced-motion fades |
| `duration-base` | 250 ms | Bottom sheets and toasts entering, expanding a card, an alert appearing |
| `duration-slow` | 350 ms | Full-screen transitions: opening voice capture, onboarding steps |
| `duration-chart` | 400 ms | First chart entrance only (+30 ms stagger per bar, max 8) |
| `duration-skeleton` | 1200 ms | One skeleton pulse (opacity 1 → 0.45 and back), shared by every placeholder on the screen ([decision 0016](../decisions/0016-loading-states-and-skeletons.md)) |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Things that move on screen |
| `ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Things arriving (decelerate) |
| `ease-exit` | `cubic-bezier(0.3, 0, 1, 1)` | Things leaving (accelerate) |

**Exits are faster than entrances**: about 75 % of the entry duration (a sheet enters in 250 ms and leaves in 200 ms).

## Patterns

- **Navigation between screens:** use the **platform's native transitions** (iOS push/pop with the edge-swipe back gesture; Android predictive back with shared-axis X). Don't invent custom page transitions.
- **Tabs:** no sliding; the content crossfades in 150 ms. The active tab icon fills in 150 ms.
- **Bottom sheets** (filters, confirmations, editing): slide up from the bottom in 250 ms `ease-enter` while the scrim fades in. They follow the finger while dragging and dismiss past 30 % of their height or on a fast flick.
- **Toasts:** slide up 16 px and fade in (250 ms), stay 5 s (longer if they have "Deshacer"), and fade out in 200 ms. Only one at a time; a new one replaces the old.
- **Voice capture (Cuéntale a Luca):**
  - **Open:** the coral button expands into the full-screen Forest surface in a circular reveal from the button, 350 ms `ease-standard`.
  - **Level meter:** driven by the real microphone level, smoothed, updated at most 12 times a second. It means "I'm hearing you", not "I'm busy".
  - **Live transcript:** each new word fades in over 120 ms; no typing effect.
  - **Close:** the reverse, 250 ms.
- **Saving AI drafts:** each draft card collapses into the list (250 ms) and the toast "Guardé 2 movimientos" appears. The check mark draws once (300 ms).
- **Numbers:**
  - **Amounts never count up, roll or tick.** Changes appear immediately with a 150 ms crossfade at most. Rolling numbers feel like a slot machine and make the user doubt the value.
  - Progress bars (scan, model download, backup) animate linearly to the real value, and never fake progress.
- **Charts:** bars and lines grow in only the **first time a chart is shown in a session** (400 ms, small stagger). Changing period or filter crossfades (150 ms) without regrowing. Tapping a point highlights it in coral instantly.
- **Loading** ([decision 0016](../decisions/0016-loading-states-and-skeletons.md)): the screen frame paints at once; nothing loading-related appears for the first 300 ms; after that the data regions show a skeleton that repeats the real layout and pulses gently (one shared 1.2 s opacity pulse, `duration-skeleton`), stays at least 500 ms, and is replaced by the real content with no animation (amounts never animate). `spinner` rotates linearly, 1 s per turn, only inside a button that is saving or while connecting (waits under ~10 s); long or measurable work uses determinate progress.
- **Errors:** an alert appears with a 250 ms fade and a slight 8 px slide. **No shaking**, not even for a wrong app password: shaking reads as scolding.
- **Celebration:** only when a savings goal is reached. One short burst of coral and green dots (≤ 1 s), never repeated, never for ordinary saves or for spending less.

## Haptics (phones that support them)

- **Selection tick:** switches, segmented controls, picking a scheme.
- **Light impact:** saving movements, finishing onboarding.
- **Warning:** opening a destructive confirmation (delete, disconnect, delete all data).
- **Never** on incoming alerts or every new movement; that would turn spending into buzzing.

## Reduced motion

When the phone's "Reduce motion" (iOS) or "Remove animations" (Android) setting is on:
- Every movement becomes a **150 ms opacity fade**; sheets and toasts fade in place.
- The circular reveal becomes a crossfade, charts don't grow, and the voice level meter shows static bars that change only their colour intensity.
- Spinners and determinate progress keep working (they carry information). Skeletons stop pulsing and stay still.
- No celebration burst.

## Don't

- Don't animate anything that loops forever as decoration. A skeleton is not forever: after 10 s it says the load is slow and at 30 s it becomes an error (decision 0016).
- Don't use parallax, bouncy springs on money, or motion that delays a tap's result. The UI reacts within 100 ms, even if the data takes longer.
- Don't make the user wait for an animation to finish before they can act.
