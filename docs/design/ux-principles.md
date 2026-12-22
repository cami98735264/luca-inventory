# UX principles

> The twelve rules every Luca screen, flow and data item is checked against (P1–P12). Accepted by the owner on 2026-12-15; audits and agents cite them by ID.

The owner's words: "It's a basic principle for ui/ux. Do a full audit of the current application so decisions like this are recorded and taken into account from now on." Before adding or changing a screen, check it against this list, and record any gap you leave open in the newest audit under [`docs/audits/`](../audits/).

| ID | Principle | What it means in Luca |
| --- | --- | --- |
| P1 | **Control over what Luca created** | Anything Luca creates or detects on its own (accounts, movements, categories, pairs, learned routes, loans, installment plans, balances) can be viewed, corrected, and removed or hidden by the user from where it is shown. Removal must survive the next alert: Luca must not recreate it. Example: [decision 0009](../decisions/0009-organizing-detected-accounts.md). |
| P2 | **Undo or confirm destructive actions** | Irreversible actions ask first and say what will be lost. Reversible ones act at once and offer *Deshacer* in a toast, or a visible way back. |
| P3 | **Every list and number has a way in** | Each row and summary figure leads somewhere that explains it (detail, filtered list). No dead taps, no chevrons without a target, no figures without a source. |
| P4 | **Full state coverage** | Each screen defines default, empty, loading, error/offline and, where relevant, partial or first-run states, with copy that says what happened and what to do. |
| P5 | **Feedback for every action** | Saves, deletes, syncs and long tasks confirm the result or show progress. Errors appear next to their cause. |
| P6 | **Predictable navigation** | Back (button and Android gesture) closes the topmost sheet first and never silently loses entered data; every screen has a way out; deep links and notifications land on a screen that makes sense alone. |
| P7 | **Honest data** | Never invent numbers. Unknown values show "—" with a way to fill them. Totals say what they leave out. Example figures in mockups add up. |
| P8 | **Consistency** | Same action, same words, same component, same place. Design and app agree. |
| P9 | **Accessibility** | WCAG AA contrast, touch targets ≥ 44 pt, labels on icon-only controls, states announced (checked, selected, progress), text to 200 % without clipping, no meaning by colour alone. |
| P10 | **Forms** | Visible labels, the right keyboard, formatted input, errors next to the field, a disabled primary button says why, the keyboard never covers the focused field or the submit button. |
| P11 | **Privacy in the open** | Wherever Luca reads, stores or sends something, the user can see it there and turn it off or delete it (sources, document number, crash reports, AI). |
| P12 | **Escape hatches for automation** | Every automatic decision (parsing, pairing, categorizing, statement balances, learned rules) can be overridden, and the override sticks. |

## How to use it
- **Designing a screen:** for each state, ask P1–P12. Missing states (P4) and undefined back behaviour (P6) are the most common gaps.
- **Leaving:** typed or picked data is never dropped by Volver, Android back, *Ahora no* or a tap outside a sheet without one question (P6). It also asks while something is being sent, and the sending goes on behind the question. A one-time message (*Eliminaste la idea*) shows on the screen the person returns to, or nowhere (P5).
- **Building in luca-app:** a Pressable without a target must not look tappable (P3); every absolute sheet uses the shared `Sheet` component (back closes it, it lifts above the keyboard; P6, P10); destructive actions use a confirm sheet or a `Toast` with *Deshacer* (P2).
- **Reviewing:** findings cite the principle ID and go into the current audit with a status.
