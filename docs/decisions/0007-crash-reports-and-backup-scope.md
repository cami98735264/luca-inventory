# 0007. Crash reports, and Gmail-derived movements in the backup

- **Status:** Accepted by the owner on 2026-12-15 (both points); provider **Sentry**, reports **on by default** (owner, 2026-12-16).
- **Affects:** `docs/launch/` (privacy policy, Play Data safety, Gmail verification), the architecture doc, `luca-app` (a crash-report adapter; the backup in milestone 6).

## Context
The launch paperwork had two open questions that change what Luca declares to users, to Google Play and to Google's Gmail review:
1. Whether a crash reporter ships.
2. Whether movements that came from Gmail go into the end-to-end encrypted backup before Google's verification and CASA assessment are settled, or stay on the phone only.

## Decision
### 1. A crash reporter ships
- Luca sends **crash reports and error diagnostics** (stack trace, app version, Android version, device model, a random install id) so failures that users never report can be fixed. The owner's real-device tests showed why: the first Gmail failures on the phone left no trace until logging was added.
- **Never in a crash report:** amounts, balances, merchants, account or card numbers, names, alert text (SMS, notification or email), email addresses, OAuth tokens, or anything read from Gmail/Outlook. Reports are scrubbed on the phone before sending (`beforeSend`), breadcrumbs from network calls and the console are off, and screenshots/session replay are off.
- Users can turn crash reports off (*Perfil > Privacidad y datos*). Whether it starts on or off is open (below).
- Declared in Play Data safety as *App info and performance → Crash logs, Diagnostics*: collected, not shared (the provider is a processor), purpose *App functionality*, optional.

### 2. Gmail-derived movements go into the encrypted backup
- When the user has an account (milestone 6), movements are backed up **end-to-end encrypted** whatever source they came from, Gmail included. Luca's servers can't read them and hold no keys (A2).
- What never leaves the phone stays the same: the **text** of alerts and emails (30 days, on the phone only, decision 0004) and the OAuth tokens.
- This is the behaviour already described to Google in `docs/launch/gmail-oauth-verification.md` ("movements are included only in an end-to-end encrypted backup"); it is now a decision rather than an open point.

## Provider and default (owner, 2026-12-16)
- **Sentry** (`@sentry/react-native`, free Developer plan), behind a provider-neutral `CrashReporter` port in the app.
- **On by default**, switch in *Perfil > Privacidad y datos > Reportes de fallos*.
- Still needed from the owner: the Sentry account and the project's DSN (a public value, not a secret). Until the DSN is set, the app sends nothing.

## Consequences
- Privacy policy: section *Reportes de fallos* and Sentry in the provider table.
- Play Data safety: *Crash logs* and *Diagnostics* = Yes.
- Gmail verification: the open point about the backup is closed; the data-handling paragraph adds that crash reports never include Gmail data.
- Architecture: a crash-report adapter on the phone; nothing changes on the server.
