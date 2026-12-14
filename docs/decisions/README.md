# Decision log

Decisions that change the product, the data model or the architecture. Each has a status:
- *Proposed:* waiting for the owner.
- *Accepted:* binding. Propagate it across the repo per `AGENTS.md`.
- *Rejected* or *Superseded:* kept for history.

| # | Decision | Status | Where |
| --- | --- | --- | --- |
| 0001 | Loans between people are their own movement type (Préstamo), excluded from spending and budgets | Proposed | [0001-loans-between-people.md](0001-loans-between-people.md) |
| 0002 | Default categories: 12 spending + Otros, 7 income; savings and card payments are transfers | Proposed | [0002-default-categories.md](0002-default-categories.md) |
| 0003 | Credit cards: card = account holding debt; purchases are spending on the purchase date; paying the card (e.g. RappiCard from Lulo) is a card payment (transfer), never spending; cut-off, due date, cuotas, reminders | Proposed | [0003-credit-cards.md](0003-credit-cards.md) |
| A1 | Stack: Expo/React Native, money data in SQLite on the phone, Cloudflare (Workers, D1, Durable Objects, Email Workers) for accounts, encrypted backup and forwarding | Proposed | [../architecture/stack.md](../architecture/stack.md) |
| A2 | Backup keys: platform key sync + recovery code (end-to-end) vs. Luca-held keys | Proposed | [../architecture/README.md](../architecture/README.md#4-security-and-privacy) |

When a decision is accepted, change its status here and in its file, then update every screen, doc and index it affects in the same commit.
