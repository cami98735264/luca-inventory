# Architecture

- **Status:** Accepted on 2026-12-14 (A1 stack, A2 backup keys, A3 Android first; see [the decision log](../decisions/README.md)). Open questions in §5 are for technical spikes.
- **Stack and free-tier budget:** [`stack.md`](stack.md)
- **Scope:** how the app described in [`docs/product/description.md`](../product/description.md) and drawn in [`screens/`](../../screens/) would be built. No code lives in this repo; the app will be a separate repository that consumes this one (tokens, screens, specs).

## 1. Shape of the system: local-first

The phone is the home of the user's money data. The cloud only does what a phone can't:

| Lives on the phone (always) | Lives in the cloud (only with an account) |
| --- | --- |
| Every movement, account, category, budget, goal and loan, in an encrypted SQLite database | The account record: provider id, devices, public key |
| Reading alerts: Gmail and Outlook through their APIs from the phone, SMS and notifications on Android, statement imports | An **encrypted backup and sync log** that the server can't read |
| Parsing alerts into movements (shared parser package) | The **forwarding inbox** for alert emails (account-only feature) |
| Local AI (speech-to-text and a small model), if chosen | A thin proxy for the free cloud AI option, which keeps Luca's provider key off the phone |

**Offline mode** is simply the app with the right-hand column switched off: no account row, no backup, no forwarding, and no network calls except the cloud AI option if the user picks it (with its own consent screen).

This shape follows from promises already in the design:
- "Tus datos se guardan solo en este celular" (offline mode)
- "Copia de seguridad cifrada… Luca can't read them" (account mode)
- "Gmail is read on the phone only" ([alert-access](../product/alert-access.md)), which is Luca's best case against Google's yearly security audit (CASA). Google's pages disagree on whether CASA applies anyway, so it is budgeted ([launch drafts](../launch/README.md)).

```mermaid
flowchart LR
  subgraph Phone["Phone (Expo / React Native)"]
    SRC["Alert readers<br/>Gmail/Graph API · SMS · notifications · statements"] --> PAR["@luca/parsers"]
    VOICE["Voice / text<br/>whisper.rn · llama.rn or cloud"] --> DRAFT["Draft review"]
    PAR --> DRAFT --> DB[("SQLite + SQLCipher<br/>source of truth")]
    DB --> UI["Screens"]
    DB <--> SYNC["Sync engine<br/>encrypt → push / pull → decrypt"]
  end
  subgraph CF["Cloudflare (account mode only)"]
    API["Worker API (Hono)<br/>auth · sync · account"]
    D1[("D1<br/>accounts, devices")]
    DO[("Durable Object per user<br/>encrypted change log")]
    MAIL["Email Routing → Email Worker<br/>forwarded alerts"]
    AIP["AI proxy<br/>free cloud AI"]
  end
  SYNC <-->|"ciphertext only"| API
  API --- D1
  API --- DO
  MAIL -->|"parsed, sealed to device key,<br/>raw email dropped"| DO
  VOICE -.->|"only if user picked cloud AI"| AIP
```

**Deployed (2026-12-16):** the Worker `luca-api` answers at `https://luca.api.web-projects.app` (Workers Custom Domain, free plan) with D1 `luca-directory` and the `UserVault` Durable Object; Email Routing (forwarding) and the AI proxy are not deployed yet. Protocol: luca-app `docs/architecture/sync-protocol.md`.

## 2. Components

Code structure (layers, ports, composition root) and the alert pipeline are decided in [0004](../decisions/0004-app-architecture.md): domain rules (`@luca/core`) and parsers (`@luca/parsers`) are pure; use cases (`@luca/app`) depend only on small ports; storage, sources and sync are adapters wired in one place.


### Mobile app
- **Alert readers** run in the background and write every bank alert to the **inbox** first (idempotent, retried after a crash), then the pipeline parses it ([0004](../decisions/0004-app-architecture.md)):
  - Gmail and Outlook are read through their APIs, with tokens kept in the secure store and calls made from the phone. Several mailboxes can be connected (one Google account, one or more Microsoft accounts); each has its own token, cursor and background marks (decision 0006 addendum).
  - **First scan ([0006](../decisions/0006-scan-flow.md)):** the user picks the dates (default: the 1st of this month to today); sources report progress, wait out provider rate limits (Gmail's per-user quota, Graph 429) instead of failing, and save everything as `pending_review` under one `scan_id` until the user approves it in Revisa lo que encontramos. Later reads of new alerts are saved directly, with doubtful ones in Por revisar ([0005](../decisions/0005-balances-and-review.md)).
  - Android SMS and notification listeners are custom native modules (Kotlin, Expo Modules API). They queue each bank alert and start a Headless JS task that saves it through the pipeline and posts any notice it causes, even with Luca closed; a periodic background check (expo-background-task, ≥ 15 min) catches what a headless start missed ([0013](../decisions/0013-local-notifications.md), *Background checks*). Email has no push to the phone: the same periodic check reads each connected mailbox from its last read (sender-restricted queries, no statements, switch *Revisar mi correo en segundo plano*), and scans read it on demand; instant email alerts would need forwarding (later).
  - Statement import (PDF, Excel, CSV) includes PDFs with passwords. *Built so far:* PDF statements read for balances during the scan and in Importar extracto (balance-only), plus RappiCard installment rows ([0008](../decisions/0008-statements-in-the-scan.md), [0012](../decisions/0012-installment-purchases.md)); statement movements, Excel and CSV are not read yet.
- **Parsers (`@luca/parsers`)** are deterministic, one per sender format (Bancolombia email, Nequi push, DaviPlata SMS…), tested against a fixtures corpus. The same TypeScript package runs on the phone and in the Email Worker. AI is used only for voice input and for alerts no parser recognizes, and its output is always a draft.
- **Dedupe and matching:**
  - The same movement arriving by email and SMS is merged, using account, amount, time window and reference number.
  - Transfers between your own accounts are paired, including **card payments** (e.g. Lulo → RappiCard), which are never counted as spending ([0003](../decisions/0003-credit-cards.md)). A credit card's balance is debt, shown apart from the money you have.
  - Loan repayments are suggested, never applied automatically ([0001](../decisions/0001-loans-between-people.md)).
- **Database:** SQLite encrypted with SQLCipher, with the key in the Keychain or Keystore. Typed queries and migrations go through an ORM.
- **Sync engine** (account mode): every change is written to a local outbox, encrypted on the phone and pushed. On pull, changes are decrypted and merged last-writer-wins per record, using a hybrid logical clock. Personal finance data is rarely edited on two phones at once, so this is enough. No CRDT library is needed. Rows Luca creates from alerts (movements, detected accounts) get ids derived from the alert, so two phones reading the same mailbox before syncing write the same record. What Luca reads by itself ranks below any person's edit, so a phone that reads an email late never undoes a change made on another ([0014](../decisions/0014-account-sign-in-and-sync.md) addendum 2026-12-22). Sync runs when the app opens, returns to the foreground or goes to the background, every few minutes while open, and on *Respaldar ahora* ([0014](../decisions/0014-account-sign-in-and-sync.md)); there is no OS-scheduled background sync yet (audit M6-3).

### Cloud (account mode only)
- **Worker API:**
  - Verifies Google, Apple and Microsoft ID tokens against each provider's published keys, then issues Luca's own short-lived session token.
  - Endpoints: `POST /v1/session` (+ `/refresh`, `/logout`), `POST /v1/sync/push`, `GET /v1/sync/pull`, `GET|PUT /v1/keys`, `POST /v1/sync/reset` (Empezar de cero), `GET /v1/devices`, `DELETE /v1/devices/:id`, `DELETE /v1/account` (luca-app `docs/architecture/sync-protocol.md`); decision [0020](../decisions/0020-sample-contributions-roles-and-admin.md): `GET /v1/me` (role), `POST /v1/auth/refresh-identity` (fresh ID token of the session's own account: email + owner role without signing in again; 0020 addendum 2026-12-20), `POST /v1/contributions` (sample uploads, anonymous or with a session), `/v1/admin/contributions*` and `/v1/admin/users*`, `/v1/admin/audit` (role-checked); decision [0022](../decisions/0022-app-version-and-release-channel.md): `GET /v1/version` (public, no session: the latest released `{version, build, commit, releasedAt, notes, minSupportedBuild}`, CORS for the site, cached 5 min) — the single source of the version shown in the app, the site and the repositories.
  - An account is created only with the accepted privacy-policy version (the phone's consent checkbox, [0014](../decisions/0014-account-sign-in-and-sync.md)); the directory keeps no name; since decision 0020 it keeps the verified sign-in email, last sign-in, role (`user`/`developer`/`owner`) and status (`active`/`suspended`) for the owner-only admin panel.
- **D1:** small directory tables (`user`, `device`, `identity`, `forwarding_address`; decision 0020 adds `owner_binding`, `contribution`, `contribution_image`, `suggestion`, `suggestion_image` (ideas box, §9), append-only `admin_audit`; decision 0022 adds `app_build`, the release counter: `build` AUTOINCREMENT = Android versionCode, never reused, one row per released commit, written only by the release step through `wrangler d1 execute`). No money data.
- **Contribution images (decision 0020):** a SQLite-backed Durable Object `ContributionStore` behind a `BlobStore` port (R2 later by adding a binding); checked on arrival by Workers AI (`@cf/cloudflare/clef-flash`); a daily cron deletes them 90 days after review.
- **Durable Object per user:** the encrypted change log (opaque blobs with sequence numbers) and the queue of forwarded alerts. One object per user also isolates users from each other and keeps every user's writes in order.
- **Forwarding inbox:**
  1. The user forwards bank emails to `<random>@alertas.web-projects.app`.
  2. Email Routing hands each message to an Email Worker. The Worker runs `@luca/parsers` and **seals the movement to the user's device public key**, so only the phone can open it. It stores the sealed movement in the user's Durable Object and **drops the raw email**.
  3. This is the promise on the `reenvio-sin-cuenta` screen.
  4. Status 2026-12-17: **not built** (no Email Worker). Email Routing is enabled on `luca.web-projects.app` for Luca's public addresses (`soporte@`, `privacidad@`, `desarrollo@luca.web-projects.app`, see [email-setup](../launch/email-setup.md)); the forwarding inbox will add its own routing on the `alertas` subdomain without touching those records.
- **AI proxy:** the free cloud AI option (the design names Groq) needs Luca's own provider key, which can't ship inside the app. The Worker forwards the request without storing it and rate-limits per device. "Tu propia clave" calls the provider straight from the phone with the user's key, so the Worker isn't involved.

## 3. Data model (phone)

**Implemented** in luca-app `packages/db/src/schema.ts` (checked 2026-12-18): account, credit_card, category, loan, movement, alert_inbox, setting, budget, goal, goal_contribution, installment_plan, balance_check, notice, learned_rule (decision 0021), and the sync tables `sync_outbox`, `sync_version`, `sync_state` (migrations 0000–0018). **Sketch only, not built:** `statement` and `source` (sources are kept as settings, `source.<mailbox>.*`). Learned rules (routes, category rules, alert formats, destinations, dismissed subscriptions/income) live in one synced table `learned_rule` ([0021](../decisions/0021-self-learning-v2.md)); the older synced settings `pair.route.*`, `category.rule.*`, `alert.format.*`, `subscription.dismissed.*` are migrated into it on app open (idempotent) and stay in the sync allowlist so a phone on an older version can still send them. Accounts added by hand are ordinary `account` rows marked by the synced setting `account.manual.<id>` ([0009](../decisions/0009-organizing-detected-accounts.md) addendum, no migration). If this sketch and the schema disagree, update both in the same change.

Amounts are **integers in centavos** (`amount_cents`). Some bank alerts show `$50.000,00`, and integers avoid floating-point errors. The UI shows pesos without decimals, as in [voice-and-tone](../brand/voice-and-tone.md).

```
account(id, institution, kind: savings|checking|wallet|credit_card|cash, name, last4?, currency='COP',
        opening_balance_cents, archived,       -- for a credit_card the balance is debt, never added to Saldo total
        balance_anchor_cents, balance_anchor_at, balance_source,  -- decision 0005: user | certificate | statement | start; null = unknown, never invented
                                       -- since 0015 a cache of the newest balance_check row, kept by database triggers
        merged_into_id, unfollowed_at)  -- decision 0009: merged alias (alerts with its digits land in the target) / stopped following (hidden, never recreated)
credit_card(account_id, cutoff_day, due_day, limit_cents?, dates_from_statement?)   -- see decisions/0003; dates_from_statement = statement date when a statement set the days (audit PH-4), null when typed
balance_check(id, account_id → account, cents, at, source: user|statement|certificate|start|opening, created_at, updated_at)
                                       -- opening (0015 addendum 2026-12-18): one per account (id opening:<account>) on the first day read;
                                       -- its amount is recomputed from the first real balance after it, never a movement
                                       -- decisions/0015: every confirmed balance, never overwritten; balance at t = last check ≤ t + confirmed
                                       -- movements after it; gap between two checks ("Lo que Luca no vio") is computed, never stored
statement(…)                                                   -- see decisions/0003 (not built)
installment_plan(movement_id PK → movement, count 2..48, cuota_cents?, source: user|statement,   -- decisions/0012: a card purchase a N cuotas;
                 rate_monthly_pct?, rate_annual_pct?, statement_as_of?, statement_index?,   -- read from a card statement's installment rows
                 settled_at?, settled_by?: user|payment|statement, settled_payment_id?)     -- paid off early (0012 §6)
                                       -- spending and debt keep the full amount; cuotas billed and "te falta" are derived from the card's cut-off day
                                       -- (a statement's "i de N" wins); cuotas por facturar are shown apart from Debes hoy, never added
source(id, kind: gmail|outlook|sms|notification|statement|forwarding|voice|manual, status, last_seen_at)
movement(id, type: expense|income|transfer|card_payment|loan|loan_repayment, amount_cents (> 0), account_id,
         to_account_id? (transfer, card_payment), title, counterparty?, merchant?, category_id?, refund_of_category_id?,
         occurred_at, source: manual|voice|email|sms|notification|statement|forwarding, source_ref_hash?,
         status: draft|confirmed|pending_review|dismissed, scan_id?, review_reason?, loan_id?, note?, alert_id?, parser_id?, parser_version?, rail?, learned_by? (JSON rule ids, 0021), created_at, updated_at)
                                       -- review_reason: why it waits in Por revisar / why Luca removed it; rail: how the money moved (card, pse, bre-b…), used for pairing; versions for sync live in sync_version.hlc
                                       -- pending_review/scan_id: first-scan review, dismissed = left out, never re-imported (decisions/0006)
category(id, kind: expense|income, name, icon, is_default, is_hidden, sort)   -- see decisions/0002 and 0010 §2; learned rules = learned_rule kind category
learned_rule(id = <kind>:<key>, kind: route|category|format|destination|recurring, key, v, state: learning|learned|ambiguous|demoted, answer?,
             evidence (JSON answer → count), reversals, data (JSON: label, masked wording…), first_at, learned_at?, updated_at)
                                       -- decision 0021: one learning engine; synced; demoted = reversed twice, always asked
loan(id, direction: lent|borrowed, kind: money|fiado|earlier, counterparty_name, principal_cents, opened_at,
     due_on? (Recordarme day, local YYYY-MM-DD), remind_every?: week|month, status: open|closed|forgiven, sender_alias?, note?)
                                       -- decisions/0001: money = has its own `loan` movement; fiado = the purchase is an expense
                                       -- with loan_id that moves no balance (no account); earlier = from before Luca, no own movement.
                                       -- outstanding = principal − Σ confirmed loan_repayment (derived); reminders: loanReminders()
budget(id, category_id, period: week|month, limit_cents, alert_pct?)   -- one per expense category (checked on save); spent = Estadísticas
goal(id, name, icon, target_cents, target_month, account_id?, start_cents?)   -- saved = account balance, else Σ goal_contribution
goal_contribution(id, goal_id, amount_cents, occurred_at)                   -- "Lo anoto yo en Luca"
setting(key, value)                    -- appearance (ui.scheme, ui.mode), AI choice, source.<mailbox>.* cursors: phone only. Synced (allowlist in
                                       -- @luca/app sync/policy.ts): pair.route.*, category.rule.*, alert.format.*, subscription.dismissed.* (legacy learned rules, migrated into learned_rule by 0021), loan.suggest.no.*, ui.hide_amounts,
                                       -- source.<mailbox>.sender.*, source.<sms|notifications>.restore (read only by a restore; the switches source.sms and source.notifications are per phone: 0006 addendum 2026-12-21, quality audit; source.<sms|notifications>.reactivate and source.notifications.unbound and diag.sms.* (0019 addendum 2026-12-21) stay on the phone), notify.pref.*, notify.style.*, notify.timing.*, notify.quiet, reminder.item.<id> (0013 addendum
                                       -- 2026-12-18), tip.*, account.manual.<id>; notice.* (seen_at, movements_after, channel.<type>) stays on the phone
notice(id, kind: budget_alert|budget_over|card_due|card_cutoff|loan|movement|movement_review|reminder|goal_reached|sync_reconnect, at, data)   -- decision 0013: Notificaciones inbox, device-local
                                       -- (never synced; each phone derives its own), id = idempotency key (e.g. budget_over:<budget>:<period>)
sync_outbox(seq, tbl, pk, at) · sync_version(tbl, pk, hlc) · sync_state(key, value)   -- account mode only (luca-app sync-protocol.md §5)
alert_inbox(id = sha256(channel|sender|text|received_at), channel, sender, subject?, text, received_at,
            status: pending|held|saved|review|ignored|failed, reason?, parser_id?, parser_version?, movement_id?, processed_at?, mailbox?)
                                       -- held = read by a scan, waits for its review (reason scan:<id>, audit AU1-2); mailbox = which mailbox read it (gmail, outlook, outlook-2…; decision 0006 addendum *Several mailboxes*)
                                       -- decision 0004; text deleted after 30 days; text never synced (only an encrypted processed-alert marker)
```

- `source_ref_hash` is a hash of the bank's own reference, or of sender + amount + time. It's how duplicates are spotted without storing raw alert text.
- **Raw alert text stays on the phone only:** kept encrypted in `alert_inbox` for **30 days** (for "¿Por qué este movimiento?" and re-reading after a parser fix), then deleted. It is never synced, backed up or sent to Luca or an AI provider ([0004](../decisions/0004-app-architecture.md)). **Exception (sync, milestone 6):** a *processed-alert marker* (a keyed hash of the alert id plus its outcome: saved, paired, duplicate, dismissed) travels inside the end-to-end encrypted backup, with no text, sender or subject, so a second phone doesn't re-read alerts the first one already handled (luca-app `docs/architecture/sync-protocol.md`). Alerts from non-bank senders are never stored.

## 4. Security and privacy

- **On the phone:** SQLCipher database, keys in the iOS Keychain or Android Keystore, optional app lock with fingerprint or face ("Bloquear con huella", designed, not built yet), and no analytics on money data. Crash reports ship but are scrubbed on the phone first: no amounts, names, alert text or Gmail data ([0007](../decisions/0007-crash-reports-and-backup-scope.md); Sentry, off until the person says yes in a one-time question on Inicio (0007 addendum 2026-12-18), switch in Privacidad y datos).
- **Backup scope ([0007](../decisions/0007-crash-reports-and-backup-scope.md)):** every movement goes into the end-to-end encrypted backup, Gmail-derived ones included; alert text and OAuth tokens never leave the phone. Android's own app backup and phone-to-phone copy are off for all of Luca's files (0007 addendum 2026-12-22, owner review pending).
- **In the cloud:** only ciphertext, plus the minimum metadata needed to route it (user id, device ids, sizes, timestamps).
- **Key management for backups (decision A2, accepted):** the approach, which keeps "Luca can't read your backup" true:
  1. A random **data key** is created when the first backup is made. It encrypts everything (XChaCha20-Poly1305 via `@noble/ciphers` on the phone, which also reads AES-256-GCM records from the web build; [0014](../decisions/0014-account-sign-in-and-sync.md)).
  2. The data key is kept in the platform's end-to-end encrypted key sync: **iCloud Keychain** on iPhone, **Android Block Store** on Android. That way, signing in on a new phone **of the same platform** restores everything with no extra step, which matches the current `entrar` screen. *Implementation status (2026-12-16):* Block Store isn't built yet; the key sits in the phone's secure store only, so every new phone asks for the recovery code, which is therefore mandatory (no *Más tarde*; owner, 2026-12-16), and the app copy says so (0014).
  3. A **recovery code** shown once, when the backup is created, covers moving between iPhone and Android, or a phone without key sync. The server stores the data key encrypted with a key derived from that code (Argon2id, computed on the phone).
  4. **Screens:** `06-perfil/cuenta/codigo-recuperacion` (offered right after the first backup, and kept as a row in Tu cuenta) and `elegir-cuenta` state `pedir-codigo` (restore when the key isn't on the phone). The rejected alternative was Luca holding the keys.
  5. **Android first (A3):** at launch only Android Block Store is needed. iCloud Keychain is added with the iPhone version.
- **Ley 1581 (Colombian data protection law):** an explicit consent screen already exists for cloud AI. The privacy policy must list the cloud parts above, and "Eliminar mi cuenta" deletes the D1 rows and the user's Durable Object.

## 5. Open questions

| # | Question | Blocks |
| --- | --- | --- |
| O1 | Do iOS Shortcuts automations still pass bank SMS text to apps reliably? (half-day spike; deferred to the iPhone phase, A3) | iPhone SMS screen |
| O2 | Can a ~1B-parameter local model on a mid-range Android phone (4 GB RAM) parse Colombian voice notes in under 3 s? | "Local" AI option and its default. **Partial (2026-12-16, emulator on the owner's PC):** llama.rn + Qwen2.5 0.5B/1.5B Q4_K_M work; ~6 s per sentence after a 41–44 s cold first prompt, 0.6/1.3 GB RAM; with Luca's reader first (decision 0011) 29/30 bench sentences right, no new unsafe drafts. Warm-up when Cuéntale opens (2026-12-16) removes the cold first prompt (first sentence 44 s → 4 s on the emulator: 825 → 19 prompt tokens), and the native libraries are trimmed to 3 arm64 CPU builds (+44 MB APK instead of ~115 MB). **Measured on the owner's phone (2026-12-16, Redmi Note 13 Pro, 8 GB):** 0.5B ~6.8 s per sentence, ~0.9 GB, 27/30; 1.5B ~10.6 s, ~2.25 GB, 29/30 — over 3 s, so the user picks *Rápida* / *Más precisa* and Luca recommends one ([0011](../decisions/0011-luca-reader-without-ai.md) addendum); still only in `LUCA_LOCAL_AI=1` builds. Voice is Android's speech recognizer, not a local model (0011 addendum 2026-12-17). Numbers: luca-app `docs/research/on-phone-ai-spike.md` |
| O3 | Does a typical HTML bank email parse within the Workers Free plan's **10 ms CPU** limit? If not, forwarding needs Workers Paid (USD 5/month) | Free-only forwarding |
| O4 | ~~Keep raw alert text for 7 days or never?~~ **Resolved by 0004:** 30 days, encrypted, phone only | Privacy copy |
| O5 | Groq's free tier is shared by every user of the free cloud AI option. At what usage does it run out, and what's the fallback? | "Gratis en la nube" |
