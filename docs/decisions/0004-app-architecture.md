# 0004. App architecture: layers, ports and the alert pipeline

- **Status:** Accepted by the owner on 2026-12-15. Addendum 2026-12-16 ([0014](0014-account-sign-in-and-sync.md)): ids of what the pipeline creates from alerts are derived, not random (see *Addendum* at the end).
- **Affects:** `luca-app` (all packages), [architecture](../architecture/README.md), [launch drafts](../launch/README.md) (alert-text retention)

## Context

Milestones 0–2 put the money rules (`@luca/core`), the encrypted database (`@luca/db`) and the first bank parsers (`@luca/parsers`, from real alerts) in place, with screens calling the database directly. Milestone 3 adds the riskiest part: reading SMS, notifications and email in the background and turning them into movements. That needs an explicit structure so new banks and sources can be added without breaking the rest, alerts are never lost or counted twice, and everything can be tested without a phone.

## Decision

### 1. Local-first (unchanged, A1/A2)
All money data lives in the encrypted SQLite database on the phone. Cloudflare only holds accounts and end-to-end encrypted backups, and the forwarding inbox seals movements to the device key.

### 2. Layers, dependencies pointing inwards
| Layer | Package | Knows about | Never imports |
| --- | --- | --- | --- |
| **Domain rules** | `@luca/core` | nothing (pure functions: money, categories, loans, card debt, what counts as spending) | storage, React Native, network |
| **Parsers** | `@luca/parsers` | `@luca/core` | storage, React Native, network |
| **Use cases** | `@luca/app` (new) | core, parsers, and **ports** (interfaces) it defines | Drizzle, Expo, React |
| **Adapters** | `@luca/db` (storage ports), `apps/mobile/src/adapters/*` (SMS, notifications, Gmail, Outlook, statements, voice, sync, clock, key store) | the port they implement | screens |
| **UI** | `apps/mobile/src/app` | use cases (through one composition root) | Drizzle queries, native modules |

Ports stay small (interface segregation): `MovementStore`, `AlertInbox`, `Clock`, `IdGen`, `KeyStore`, `AlertSource`. The composition root (`apps/mobile/src/composition.ts`) wires adapters into use cases once (dependency inversion). Tests wire in-memory SQLite and a fake clock.

### 3. The alert pipeline
`AlertSource` → **inbox** → parse → dedupe → pair → auto-save or review → movement

1. **Every source emits the same `RawAlert`** (`channel`, `sender`, `subject?`, `text`, `receivedAt`). Adding Outlook or statements adds an adapter, nothing else (open/closed, substitution).
2. **Inbox first.** The alert is written to `alert_inbox` before any processing, keyed by `sha256(channel + sender + text + receivedAt)`. A repeat delivery is a no-op (idempotent). A crash halfway leaves the row `pending`, and it is retried on the next start. On Android the SMS and notification listeners are native (Kotlin) and write to the inbox even when the JS app isn't running.
3. **Parse** with the registry: one parser per real format (single responsibility). Each processed alert records `parser_id` and `parser_version`.
4. **Dedupe** against movements already saved (same institution, amount, account hint, within a time window, or the same bank reference), e.g. the same Davivienda movement by SMS and email.
5. **Pair** the two halves of a transfer or card payment (`pairMovements`): same amount, different institutions, ≤ 15 minutes, outgoing side on a movable rail, never a card purchase.
6. **Decide:** confidence ≥ 0.8 and no pairing question → saved as a movement. Otherwise (low confidence, a proposed pair the user hasn't confirmed before, or no parser matched) → **Revisión**. Nothing is dropped silently; alerts that move no money (declined, failed, promotions) are marked `ignored` with the reason.
7. Every movement keeps `source`, `alert_id`, `parser_id` and `parser_version`, so it can be re-read after a parser fix.

### 4. Raw alert text: 30 days, phone only
- The original alert text is kept **encrypted on the phone for 30 days**, then deleted by a daily cleanup. It powers "¿Por qué este movimiento?" and lets a fixed parser re-read recent alerts.
- It **never leaves the phone**: it is excluded from the backup and from sync, and never sent to Luca or any AI provider (cloud AI only receives text the user dictates). After 30 days only the movement and a hash remain.
- Alerts from senders that aren't banks or wallets are never stored at all (filtered before the inbox).

### 5. Reliability
- Each use case runs in one database transaction.
- Schema changes are versioned migrations, checked in CI.
- Backup sync uses an outbox, retried with backoff until the server confirms.
- Parsers are plain TypeScript, so a broken bank format can be fixed with an over-the-air update (EAS Update) without a Play Store release.
- CI on every push: type checks, all package tests (including every real fixture), migrations up to date, tokens in sync, Android export.

### 6. Scaling
Processing happens on each phone. The Worker is stateless, D1 holds only the account directory, and each user's encrypted backup is its own Durable Object, so load grows with the number of users, not with how much each one does. Free plan until roughly 5–10 thousand daily users, then Workers Paid (USD 5/month) — see [stack](../architecture/stack.md).

## Consequences
- Screens stop calling `@luca/db` directly; milestone 3 moves them behind use cases.
- New packages/folders: `packages/app` (use cases + ports), `apps/mobile/src/adapters`, `apps/mobile/src/composition.ts`.
- Two new tables: `alert_inbox` (status `pending | saved | review | ignored | failed`, encrypted text, hash, received/processed times, parser id/version) and the movement → alert link.
- The privacy policy and the Play declaration say that bank alert text stays on the phone, encrypted, for 30 days.
- Resolves open question O4 in the architecture doc (was "7 days or never").

## Addendum (2026-12-16, milestone 6, [0014](0014-account-sign-in-and-sync.md))
- The movement an alert creates gets the id `am-<first 32 hex of the alert id>` and an account the pipeline detects gets `ad-<sha256(institution, product, last digits)[:32]>`. Two phones reading the same mailbox before they've synced therefore write the same records, and account sync collapses them instead of duplicating. Rows created earlier keep their random ids. Sync runs through the use cases' ports untouched: change capture is SQLite triggers (luca-app `docs/architecture/sync-protocol.md` §5).


## Addendum (2026-12-21, quality audit round 1): a repair never stops Luca from opening
Status: Recorded 2026-12-21; owner review pending. Finding CODE-05 in the [quality audit](../audits/2026-12-21-quality-audit.md).

- Only opening the database, its migrations and its default data can stop the app from opening. Every start-up repair and clean-up is in one shared list (`@luca/db` `runOpenRepairs`), used by the app and by the background check, and each one runs on its own: if one fails, its partial changes are undone, the others still run and it is tried again on the next open.

## Addendum (2026-12-22, quality audit round 2): a lost database key, and one alert that can't be stored
Status: Recorded 2026-12-22; owner review pending. Findings R2-15 and R2-16 in the [quality audit](../audits/2026-12-21-quality-audit.md).

1. **Luca never makes a new key over an existing data file (R2-15).** A new key is created only when there is no data file. If the file is there and no stored key opens it, nothing is written: the start screen says *No podemos abrir los datos de este celular* (`01-bienvenida#sin-llave`) and offers *Restaurar mi copia*, *Empezar de cero* (with a confirmation) and *Intentar de nuevo*. It also covers phones where an older version already replaced the key. Other opening errors (a full disk, a damaged table) keep the *No pudimos abrir tus datos* screen, which never offers to start over.
2. **Starting over sets the old file aside, it doesn't delete it.** Before that, the key is tried once more, in case Android had only failed to answer. One set-aside file is kept (the newest); it can't be read without its key, and *Borrar todos mis datos* deletes it.
3. **In the background nothing changes the data.** With the key missing, the background check and the alert task stop, and the alerts stay in the phone's queue until Luca opens its data again.
4. **One bad alert never holds back the others (R2-16).** Alerts waiting on the phone are stored together; if that fails, one by one. One that keeps failing is tried again at least 5 times over at least an hour, then it is left out and *Lo último que Luca vio* lists it as *No se pudo leer* (bank and time, never its text). If the whole database is failing, nothing is given up. Refines point 5 of the [0019](0019-unknown-alert-formats-and-own-transfers.md) addendum *quality audit round 1*.
