# Decision log

Decisions that change the product, the data model or the architecture. Each has a status:
- *Proposed:* waiting for the owner.
- *Accepted:* binding. Propagate it across the repo per `AGENTS.md`.
- *Rejected* or *Superseded:* kept for history.

| # | Decision | Status | Where |
| --- | --- | --- | --- |
| 0001 | Loans between people are their own movement type (Préstamo), excluded from spending and budgets | Accepted | [0001-loans-between-people.md](0001-loans-between-people.md) |
| 0002 | Default categories: 12 spending + Otros, 7 income; savings and card payments are transfers | Accepted | [0002-default-categories.md](0002-default-categories.md) |
| 0003 | Credit cards: card = account holding debt; purchases are spending on the purchase date; paying the card (e.g. RappiCard from Lulo) is a card payment (transfer), never spending; cut-off, due date, cuotas, reminders | Accepted | [0003-credit-cards.md](0003-credit-cards.md) |
| A1 | Stack: Expo/React Native, money data in encrypted SQLite on the phone (not D1), Cloudflare (Workers, D1, Durable Objects, Email Workers) for accounts, encrypted backup and forwarding | Accepted | [../architecture/stack.md](../architecture/stack.md) |
| A2 | Backup keys: end-to-end. The data key syncs through the platform (Android Block Store, later iCloud Keychain) and a one-time recovery code covers other platforms; Luca never holds keys | Accepted | [../architecture/README.md](../architecture/README.md#4-security-and-privacy) |
| 0004 | App architecture: domain rules → use cases → ports/adapters; alert pipeline (inbox first, idempotent, parse, dedupe, pair, review); raw alert text encrypted on the phone for 30 days, never synced | Accepted | [0004-app-architecture.md](0004-app-architecture.md) |
| 0005 | Real balances and the review queue: each account/card has a balance anchor (typed by the user, or read from a bank certificate/statement); unknown balances show "—", never invented; drafts listed in Por revisar with one question each and never hidden | Accepted | [0005-balances-and-review.md](0005-balances-and-review.md) |
| 0006 | Scan flow: choose dates (default 1st of this month → today), live per-source progress (rate-limit pauses shown), review every found movement before saving (all selected, editable; deselected ones dismissed for good) | Accepted | [0006-scan-flow.md](0006-scan-flow.md) |
| 0007 | Crash reports ship (Sentry, on by default, scrubbed on the phone: no amounts, names, alert text or Gmail data); Gmail-derived movements go into the end-to-end encrypted backup like any other | Accepted | [0007-crash-reports-and-backup-scope.md](0007-crash-reports-and-backup-scope.md) |
| 0008 | Statements read during the scan: statement PDFs from known senders are opened on the phone (document number asked once, stored encrypted only on the phone) and their balances become anchors unless a newer one exists | Accepted | [0008-statements-in-the-scan.md](0008-statements-in-the-scan.md) |
| 0009 | Organizing detected accounts: every detected account/card opens Detalle de cuenta with Cambiar nombre, Unir con otra cuenta (confirmed) and Dejar de seguir (undoable; hidden from totals, future alerts ignored, never recreated) | Accepted | [0009-organizing-detected-accounts.md](0009-organizing-detected-accounts.md) |
| 0010 | Owner decisions from the UX audit: Lo que Luca aprendió, Categorías, editing loans + Préstamo type, recovering dismissed movements, hiding amounts, tips/notices/subscriptions open their movements, Solo desde hoy, disconnect with optional delete, per-sender switches, one statement-password flow, import review, forwarding states, account/recovery/delete-all clarity | Accepted | [0010-ux-audit-owner-decisions.md](0010-ux-audit-owner-decisions.md) |
| 0011 | Cuéntale a Luca works without AI first: a rule-based Spanish reader on the phone turns typed text into drafts (questions instead of guesses); capture opens in text mode until a voice engine exists; *Tu propia clave* available, on-phone and free-cloud AI marked "Todavía no disponible"; with AI set, the reader runs first and text leaves the phone only when it can't finish | Accepted | [0011-luca-reader-without-ai.md](0011-luca-reader-without-ai.md) |
| A3 | Android first. iPhone later (Apple developer programme, Sign in with Apple, iPhone alert workarounds) | Accepted | [../architecture/stack.md](../architecture/stack.md#decisions) |

0001–0003 and A1–A3 were accepted by the owner on 2026-12-14, 0004, 0005, 0006 and 0007 on 2026-12-15, 0008 on 2026-12-16, 0009, 0010 and 0011 on 2026-12-15 (owner's reply dated by the server clock).

When a decision is accepted, change its status here and in its file, then update every screen, doc and index it affects in the same commit.
