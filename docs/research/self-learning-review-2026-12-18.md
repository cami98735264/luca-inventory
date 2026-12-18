# Self-learning review: what Luca learns, how, and what to improve (2026-12-18)

> Owner ask (2026-12-18): *"diagnose what other improvements could be done or added to the current Luca's self learning mechanism"*, together with the accepted learned-alert-formats feature ([0019 addendum](../decisions/0019-unknown-alert-formats-and-own-transfers.md#addendum-2026-12-18-luca-learns-the-alert-formats-you-answer)). Audit of luca-app at the learned-formats commit (design pin = this repository's commit that added this file) against the design docs and the UX principles [P1–P12](../design/ux-principles.md). Findings are research; decisions at the end are **proposals**, nothing here is built unless marked *built*.

## 1. Inventory: every way Luca learns or adapts today

| # | Mechanism | What it learns | From what signal | Stored / synced | How the user sees and undoes it | Code |
| --- | --- | --- | --- | --- | --- | --- |
| L1 | **Transfer and card-payment routes** (0003, 0010 §1, 0019 §3) | "Money from institution A to institution B is between my own accounts" | ONE answer: *Sí, es mi {tarjeta}*, *Sí, es entre mis cuentas*, *A otra cuenta mía → {cuenta}*, *¿Desde qué cuenta pagaste?* | setting `pair.route.<kind>.<from>><to>` = `confirmed`; synced (E2E) | *Lo que Luca aprendió* (Pagos de tarjeta / Transferencias, count, trash + Deshacer); *Deshacer* on the pair toast forgets a route that answer taught | `@luca/app` pipeline `confirmRoute`, `@luca/db` learned.ts |
| L2 | **Merchant → category rules** (0002 addendum) | "Rappi is Domicilios" | ONE edit: category changed in Editar movimiento, the scan review edit sheet, Cuéntale's Revisión | setting `category.rule.<kind>.<pattern>` (JSON); synced | Toast with *Deshacer* (also refills); *Lo que Luca aprendió › Categorías* (opens its movements, trash + Deshacer) | `@luca/core` `merchantKey`/`defaultCategoryFor`, `@luca/db` category-rules.ts |
| L3 | **Default category keywords** (0002) | (built-in knowledge, not learned) | merchant words | code | Category is editable; a user rule wins | `@luca/core` category-rules.ts |
| L4 | **Learned alert formats** (0019 addendum, *built 2026-12-18*) | "This DaviPlata wording is money in / out / not a movement" | the SAME answer TWICE (Entró / Salió / No es un movimiento; keeping or removing an inferred draft) | setting `alert.format.<hash>` (masked wording + counts); synced | Hint under the question after one answer; toast *Luca aprendió este formato · Deshacer*; *Lo que Luca aprendió › Formatos de alertas* (Olvidar + Deshacer); Editar movimiento note | `@luca/core` learning.ts, `@luca/parsers` template.ts, `@luca/app` formats.ts, `@luca/db` learned-formats.ts |
| L5 | **Loan sender alias** (0001, M5-5) | "Payments from 'JUAN P PEREZ' are my brother paying back" | typed in *Nombre en tus alertas*, or silently set from the first accepted *Sí, es un abono* | `loan.sender_alias` (table column); synced | Field in Detalle de préstamo (edit/Quitar); suggestions dismissed per movement (`loan.suggest.no.<id>`) | `@luca/db` loans.ts `setLoanSender`, `repaymentSuggestions` |
| L6 | **Subscriptions** (0010 §9) | "Netflix charges me monthly" | detector: ≥3 charges 24–38 days apart, ±15 % | nothing stored but dismissals `subscription.dismissed.<key>`; synced | *No es una suscripción* (no Deshacer on the list) | `@luca/db` subscriptions.ts |
| L7 | **Account matching / digits** (0009, AU) | "Card ending 1234 is this Lulo account" | first alert with digits on an account without them | `account.last4` (written silently in `findAccount`) | Not shown as learned; account can be renamed/merged/unfollowed | `@luca/db` adapters.ts `findAccount` |
| L8 | **Merged / unfollowed accounts** (0009) | "This detected account is that one" / "ignore this one" | user action | `account.merged_into_id` / `unfollowed_at`; synced | Cuentas y fuentes (undo per action) | `@luca/db` repo.ts |
| L9 | **Per-sender switches** (0010 §12) | "Don't read this mail sender" | user switch | `source.<mailbox>.sender.<domain>`; synced | Detalle de fuente | `@luca/app` sources/senders.ts |
| L10 | **Budget limit suggestion** (milestone 5) | (not stored) a limit prefilled from last period's spending | data | none | Editable field | `@luca/db` budgets.ts `previousPeriodSpent` |
| L11 | **Suggestions engine** (0015 addendum) | one rule (`merge_past`) offering an action once | detector over data | `suggestion.dismissed/done.<key>`; synced | Inicio tip slot with *Deshacer*; never repeats | `@luca/db` suggestions.ts |
| L12 | **Cuéntale reader** (0011) | nothing persistent beyond L2 (descriptions → category rules, 0002 addendum 2026-12-18) | — | — | — | `@luca/app` tell/ |
| L13 | **Re-reading old alerts** (0019 §4) | not learning: newer readers re-read kept unread alerts once per reader revision | reader revision | inbox `parser_version` | — | `@luca/app` `rereadUnreadAlerts` |

Shape check (owner's engineering ask): L1, L2 and L4 share *key → evidence → rule → apply → forget/undo → list*. L1 and L2 learn from ONE answer because that answer **is** a rule statement ("this route is mine", "this merchant is this category"); L4 needs TWO because one answer only describes one alert. The genuinely shared, risky part — the evidence → verdict reducer — is now one pure, tested function (`@luca/core` learning.ts: `addEvidence`, `verdictOf`, `cleanEvidence`), ready for any future learner that needs repeated evidence (D3, D6 below). A shared storage layer for L1/L2/L4 was **not** extracted: their keys and values differ (route flag, category JSON keyed by merchant prefix with longest-match, format JSON keyed by hash), the migration would touch synced data on users' phones, and the saving would be ~40 lines. Recommended only if a fourth settings-backed learner appears (decision 9).

## 2. Findings per mechanism

### L1 Routes
- **Granularity is the institution, not the account.** A route `lulo>rappicard` also auto-confirms a payment from a *second* Lulo account or to a second card of that issuer. Rare today; grows with *Cuentas a mano* and two cards per bank. (P12: the override sticks only per institution.)
- **One answer is forever.** A route never expires; a user who once moved money Nequi → Lulo for a friend (and answered *Sí*) gets every later Nequi → Lulo pair saved as own-account transfers. *Lo que Luca aprendió* shows it, but nothing tells the user a pair was saved *because* of the route (no "why" on the movement, unlike formats' Editar note).
- **Undo is good** (toast + list); a pair saved automatically can be split in Editar (type change) — but the route keeps confirming the next ones (no "stop doing this" from the movement itself).

### L2 Category rules
- **A one-off correction rewrites the rule for everything.** Changing one Rappi charge to Mercado (groceries via Rappi) replaces *Rappi → Domicilios* for all future Rappi charges and refills Otros. The toast offers *Deshacer*, but there is no "solo esta vez". Most finance apps (Monarch, Copilot, YNAB-style rules) ask *"¿Siempre o solo esta vez?"* or learn only after repetition.
- **Prefix matching can over-reach.** Pattern `rappi` matches `rappi dl`, `rappi pay`, `rappi prime`; a rule learned from `RAPPI` files RappiPay transfers too (they're not expenses, so it's limited to expense/income kinds, but "income" from Rappi Pay cash-back could be filed).
- **Per-insert cost is not O(1).** `categoryFor` (run in `insertMovement` for every alert) recomputes `institutionKeys` (all accounts + alias table) and reads every rule with a LIKE scan. Fine at 42 rules (bench), linear in rules and accounts; cache per transaction or a rules index keyed by first word would make it constant.
- **No learning from Cuéntale's type/person**, only category (by description).

### L4 Learned formats (new)
- Masking is conservative by design: an unmasked name only makes more formats (slower learning, never a wrong answer); Title Case names without a cue word ("Juan Pérez te envió…") still split formats. Measured: every real fixture masks to a wording with no digits; Davivienda SMS merchants after *Lugar* are masked.
- A learned *Salió* still asks *¿A quién le enviaste esta plata?* for transfers with no stated destination (recorded detail): the format teaches direction, not destination (see decision 3).
- Alerts ignored by a learned *No es un movimiento* leave no visible trace except the count in *Lo que Luca aprendió* (see decision 4).
- Pairs and first-scan review answers don't teach formats (recorded detail).

### L5 Sender aliases
- Set silently from the first accepted repayment suggestion (visible in the loan, editable) — acceptable, but there's no toast saying "Luca recordará que JUAN P PEREZ es Tu hermano".
- **Only lent loans get suggestions.** Money the user *owes* (borrowed, fiado) and pays back by transfer isn't suggested as an abono; the same alias could match outgoing transfers.
- Matching is substring on words; two people sharing a first name both match ("never matched without asking" keeps it safe).

### L6 Subscriptions
- **Key differs from category rules' key.** `subscriptionKey` = lower-cased raw merchant; `merchantKey` strips `*DL`, `S.A.S.`, digits. "NETFLIX.COM 1234" vs "NETFLIX.COM 5678" are two subscriptions; dismissing one doesn't dismiss the other.
- **Amounts aren't learned**: ±15 % from the latest charge; a price rise of 20 % breaks the chain and the subscription disappears until three new charges.
- **No Deshacer** on *No es una suscripción* (P2 gap) and no list of dismissed ones to bring back (P1).
- Annual/weekly subscriptions and recurring **income** (salary, rent received) aren't detected.

### L7 Account digits
- `findAccount` writes `last4` the first time an alert quotes digits for an account without them — silent, never listed, no undo. If the first alert quoted a *card* number (debit card) the account takes the card's digits; a later alert with the account's own digits then matches by the "only account of that kind" rule, so it works, but the stored digits shown in Cuentas may be the card's.

### L10–L11 Budgets and suggestions
- Budget limits are prefilled from last period but nothing adapts (e.g. "you went over three months in a row: raise it?"). The suggestions engine is the right place for that (pure detector + one action + dismissal + Deshacer).

### Cross-cutting gaps (vs P1–P12)
1. **"Why did Luca do this?" (P7, P12)** — only learned formats explain themselves on the movement. Pairs saved by a route, categories set by a rule and subscriptions don't say which rule did it or offer "dejar de hacerlo" from there.
2. **Learning from edits in Editar movimiento** — changing a type (Gasto → Transferencia entre mis cuentas) or splitting an auto-saved pair teaches nothing; the next identical case repeats the mistake.
3. **No decay or confidence** — every rule is equally certain forever; contradictions are only handled for formats (ambiguous). A route or category rule contradicted by later edits keeps applying.
4. **Export/import** — `exportJson` includes routes, category rules and (now) formats, but there is no import: a user who wipes data or changes phone without the E2E account loses everything Luca learned.
5. **Privacy** — all learned data stays in settings synced only through the user's E2E backup; formats store masked wording only. Nothing is shared. The future *Ayúdanos a leer tu banco* contribution flow must stay opt-in per format and show exactly what is sent.
6. **Multi-phone conflicts** — settings are last-writer-wins: two phones answering the same format offline can lose one count; a route forgotten on one phone can come back from the other if it was re-confirmed there. Acceptable today (one phone per user), noted for the sync protocol.

## 3. Bug fixes made in this pass
- **Times wrapped as "5:54 a." / "m."** on Por revisar cards (owner report): the app's `time()` now prints no-break spaces inside the time (`5:54 a. m.` never splits), so does the loan reminder helper; every mockup's times use no-break spaces too (13 screens; the two that wrapped, Por revisar and Notificaciones, re-rendered).
- **Lo que Luca aprendió's stale doc comment** ("Category rules are not learned yet") corrected.
- No other defects found in the learning code paths audited; the gaps above are behaviour proposals, not bugs.

## 4. Improvements ranked by value / risk

| Rank | Proposal | Value | Risk | Size |
| --- | --- | --- | --- | --- |
| 1 | **"¿Siempre o solo esta vez?"** when a category change would rewrite an existing rule (L2) | High: stops one-off edits from re-filing all future charges | Low (one sheet, rule code unchanged) | S |
| 2 | **"Why" note + "Dejar de hacerlo" on every automatic decision** (route pair, category rule, subscription), like formats' Editar note | High (P7/P12, trust) | Low | S–M |
| 3 | **Learn destinations for learned money out** (same person/destination answered twice → saved as spending/transfer) | Medium–high for wallets that never state a destination | Medium (needs a destination key; names are masked in formats) | M |
| 4 | **Alertas que Luca ignoró** list (from learned *No es un movimiento*) with *Recuperar* | Medium (P1: nothing invisible) | Low | S |
| 5 | **Learn from Editar movimiento type changes** (auto-saved pair split → forget that route after 2 contradictions; ignored-format alert recovered → ambiguous) using the shared evidence reducer | Medium | Medium | M |
| 6 | **Unify merchant keys** (subscriptions use `merchantKey`) + dismissal *Deshacer* and a dismissed list | Medium | Low (one-time re-key of `subscription.dismissed.*`) | S |
| 7 | **Recurring income detection** (salary, rent) and annual/weekly subscriptions, as suggestions-engine rules | Medium | Low (read-only detectors) | M |
| 8 | **Per-account routes** (account ids instead of institutions, keep institution routes as fallback) | Medium for multi-account users | Medium (migration of `pair.route.*`) | M |
| 9 | **Shared settings-rule store** for routes/categories/formats (list/forget/restore/export in one place) | Low–medium (code hygiene) | Medium (touches synced keys) | M |
| 10 | **Confidence decay**: rules unused for 12 months fade from automatic to asked | Low today | Medium (surprising if silent; needs copy) | M |
| 11 | **Import of the exported JSON** (learned rules only, merge with Deshacer) | Medium for no-account users | Low–medium | M |
| 12 | **Budget adaptation suggestions** ("Te pasaste 3 meses seguidos en Mercado: ¿subir a $…?") | Low–medium | Low | S |
| 13 | **Contribution link** from a learned format to *Ayúdanos a leer tu banco* (opt-in, shows the masked text) | Medium for the product (exact parsers) | Low if opt-in | S (after that screen exists) |
| 14 | **Cache category rules per transaction** in `insertMovement` (O(1) per alert) | Low now (perf) | Low | S |

## 5. Owner decisions (numbered; reply per number or "yes to all")

1. **Category rule overwrite** — when changing one movement's category would replace an existing rule, ask *"¿Siempre o solo esta vez?"* (Siempre = today's behaviour). **Recommend: yes.**
2. **"Why" on automatic movements** — every movement saved by a learned route, category rule or format says why in Editar movimiento, with *Dejar de hacerlo* (forgets that rule, Deshacer). **Recommend: yes.**
3. **Learned destinations** — after the same *¿A quién le enviaste esta plata?* answer twice for the same wording and destination (A otra persona / a cuenta mía X), save the next one that way. **Recommend: yes, after 1–2 ship** (needs a destination key that keeps names on the phone only).
4. **Alertas que Luca ignoró** — a list under *Lo que Luca aprendió › Formatos* (or *Movimientos que quitaste*) of alerts ignored by a learned *No es un movimiento*, with *Recuperar*. **Recommend: yes.**
5. **Learn from contradictions** — an automatic decision the user reverses twice (splits a route pair, recovers an ignored alert, re-categorises a rule's movement) turns that rule back into a question. **Recommend: yes.**
6. **Subscriptions cleanup** — same merchant key as category rules, *Deshacer* on *No es una suscripción*, and a way to see/restore dismissed ones. **Recommend: yes.**
7. **Recurring income and annual/weekly subscriptions** as suggestion rules. **Recommend: yes, low priority.**
8. **Per-account routes** (instead of per-institution). **Recommend: defer** until a user has two accounts at one bank.
9. **Shared settings-rule store** for routes, categories and formats. **Recommend: defer** until a fourth settings-backed learner (e.g. decision 3) is built; then extract it with that work.
10. **Confidence decay** for rules unused 12 months. **Recommend: no for now** (surprising; revisit with usage data).
11. **Import learned rules** from *Descargar mis datos* JSON. **Recommend: yes, low priority** (account sync covers most users).
12. **Contribution link** from a learned format to *Ayúdanos a leer tu banco* (opt-in, shows the exact masked text sent). **Recommend: yes, once that screen is accepted.**
13. **Learned-formats details recorded today** (0019 addendum, *details* marked there: money out with no destination still asks; pairs and scan-review answers don't teach; Editar note; last-writer-wins sync). **Recommend: accept as recorded.**

## 6. Owner answers (2026-12-18, chat)

The owner answered every proposal the same day (numbering = §5): **1–9, 11, 12: yes, all now, same priority** (8 and 9 included, not deferred: *"scalable, reliable, solid and robust principles across the codebase"*; 9 built first so the others build on it), **10: no** (no confidence decay), **13: accepted as built**. Recorded as [decision 0021](../decisions/0021-self-learning-v2.md) (L1–L13 there = 1–13 here), where the design details are listed (accepted by the owner 2026-12-18). This document stays the research record; 0021 is the decision.
