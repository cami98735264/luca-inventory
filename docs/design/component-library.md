# Component library (design-phase recommendation)

> Which prebuilt component library Luca's components are modelled on, so that the future app can use accessible, tested components instead of custom ones. **Nothing here is implemented yet**: this is a design decision record. The final choice depends on the app's tech stack, which is now decided (Expo/React Native, so the React Native column applies): see [`docs/architecture/stack.md`](../architecture/stack.md).

## Recommendation

| Layer | Recommendation | Why |
| --- | --- | --- |
| Component primitives | **shadcn/ui** patterns (built on Radix) for web; **React Native Reusables** (the shadcn/ui port for React Native) if the app is React Native | Unstyled, accessible primitives (focus, keyboard, screen readers, disabled states) that take Luca's tokens directly; widely known by developers and AI coding agents |
| Icons | **Lucide** (`lucide`, `lucide-react`, `lucide-react-native`) | Rounded caps/joins at 2 px, matching the L in the icon; same set on every platform |
| Charts | **Recharts** (web) or **Victory Native** (React Native); luca-app draws them with plain `react-native-svg` (`ColumnChart`) | Mature, support custom colours, tooltips, accessible labels; both cover every chart type in [`data-visualization.md`](data-visualization.md) |
| Font | Plus Jakarta Sans via Google Fonts / `@expo-google-fonts/plus-jakarta-sans` | Same family as the wordmark |

If the stack ends up being Flutter, the equivalent is Material 3 components themed with Luca tokens and `fl_chart`.

## Mapping: Luca component → standard primitive

| Luca component (DESIGN.md) | shadcn/ui / Radix primitive |
| --- | --- |
| `button-primary`, `button-secondary`, `button-text` | Button (variants: default, secondary, ghost) |
| `card`, `card-balance`, `stat-tile`, `draft-record` | Card |
| `category-chip` | Toggle Group (multiple) |
| `segmented-control` | Tabs / Toggle Group (single) |
| `ai-option-card` | Radio Group (card style) |
| `badge-new`, `badge-recommended` | Badge |
| `input`, `input-label` | Input + Label (+ Form for validation) |
| Provider / model pickers | Select |
| `alert-*` | Alert |
| `insight-banner` | Alert (custom variant) |
| `progress-track` / `progress-fill` | Progress |
| Edit sheets, filters | Drawer / Sheet (bottom) |
| Save confirmation with undo | Toast (Sonner) |
| `switch` / `switch-on` | Switch |
| `checkbox` / `checkbox-checked` | Checkbox |
| `radio` / `radio-selected` | Radio Group |
| `search-field` | Input (with leading icon) / Command for search suggestions |
| `list-group`, `list-row` | Item / custom list built on Button (navigating rows) or Label + Switch (toggle rows) |
| `bottom-sheet`, `scrim` | Drawer (Vaul) on web; on React Native luca-app keeps its own in-screen `components/Sheet.tsx` (a RN `Modal` loses the theme and the keyboard events) and animates it with Reanimated + Gesture Handler (`AnimatedSheet`, [decision 0017](../decisions/0017-motion-system.md)) rather than adding `@gorhom/bottom-sheet` |
| `spinner` | Spinner (or `ActivityIndicator` on React Native) |
| `skeleton` | Skeleton (shadcn/ui) on web; on React Native the app's own `components/skeleton/` primitives (one shared native-driver pulse, [decision 0016](../decisions/0016-loading-states-and-skeletons.md)) |
| `tag` | Badge (`variant="secondary"`) |
| `credit-limit-track`, `credit-limit-fill` | Progress |
| `recovery-code` | Custom block (monospace text + Copy/Share buttons); no library equivalent |
| `budget-meter-*`, `step-indicator` | Progress |
| `empty-state` | Empty |
| `alert-success` | Alert |
| `sign-in-button` | Button (outline) + the provider's **official** mark; Apple: `AppleAuthenticationButton` (expo-apple-authentication, style `WHITE_OUTLINE`, type `CONTINUE`) so it matches the other two, never a hand-drawn Apple logo. Google on Android: Credential Manager / official button |
| `brand-tile`, `bank-icon` | Avatar (square) showing an official file from `assets/third-party/` |
| Charts | Chart (shadcn wrapper over Recharts) |

## Motion primitives (React Native)

Defined by [decision 0017](../decisions/0017-motion-system.md) and [`motion.md`](motion.md); built in luca-app `src/motion/` on **Reanimated 4** (UI thread) with tokens generated from the DESIGN.md `motion` group. No other animation library.

| Primitive | What it does | Used by |
| --- | --- | --- |
| `PressableScale` / `PressableRow` | Press feedback within 100 ms: `scale-press` (buttons, chips, tiles; `scale-press-fab` for the voice button) or the Android ripple (rows, icon buttons) | `Button`, `Chip`, rows, `TabBar` |
| `AnimatedSheet` | Slide up/down with scrim, drag to dismiss (`dismiss-fraction`, `dismiss-velocity`), rides on the keyboard | every `bottom-sheet` |
| `AnimatedToast` | Rise 16 px + fade in, fade out; 5 s / 8 s with Deshacer | `Toast`, `FlashToast` |
| `FadeIn`, `Collapse`, `Crossfade` | Content fade, expand/collapse with measured height, value swaps (amounts only crossfade) | cards, inline notes, Ocultar montos |
| `rowEnter` / `rowExit` / `listLayout` | List row enter/exit and gap closing (siblings only in lists of ≤ 30 rows) | Por revisar, Cuéntale revisión, Movimientos que quitaste… |
| `useReducedMotion` | Live Reduce motion / Remove animations; presets switch to 150 ms fades | all of the above |

## Theming

Map Luca tokens onto the library's semantic variables (e.g. shadcn's `--primary` → `primary-strong`, `--background` → `surface-alt`, `--card` → `surface`, `--muted-foreground` → `ink-muted`, `--ring` → `primary`, `--chart-1…5` → `chart-1…5`). The mapping should be generated from `DESIGN.md` when implementation starts, never hand-copied.
