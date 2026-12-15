# 0007. Crash reports, and Gmail-derived movements in the backup

- **Status:** Accepted by the owner on 2026-12-15 (both points). The crash-report provider is still open (see "Open").
- **Affects:** `docs/launch/` (privacy policy, Play Data safety, Gmail verification), the architecture doc, `luca-app` (a crash-report adapter; the backup in milestone 6).

## Context
The launch paperwork had two open questions that change what Luca declares to users, to Google Play and to Google's Gmail review:
1. Whether a crash reporter ships.
2. Whether movements that came from Gmail go into the end-to-end encrypted backup before Google's verification and CASA assessment are settled, or stay on the phone only.

## Decision
### 1. A crash reporter ships
- Luca sends **crash reports and error diagnostics** (stack trace, app version, Android version, device model, a random install id) so failures that users never report can be fixed. The owner's real-device tests showed why: the first Gmail failures on the phone left no trace until logging was added.
- **Never in a crash report:** amounts, balances, merchants, account or card numbers, names, alert text (SMS, notification or email), email addresses, OAuth tokens, or anything read from Gmail/Outlook. Reports are scrubbed on the phone before sending (`beforeSend`), breadcrumbs from network calls and the console are off, and screenshots/session replay are off.
- Users can turn crash reports off (*Ajustes > Privacidad*). Whether it starts on or off is open (below).
- Declared in Play Data safety as *App info and performance → Crash logs, Diagnostics*: collected, not shared (the provider is a processor), purpose *App functionality*, optional.

### 2. Gmail-derived movements go into the encrypted backup
- When the user has an account (milestone 6), movements are backed up **end-to-end encrypted** whatever source they came from, Gmail included. Luca's servers can't read them and hold no keys (A2).
- What never leaves the phone stays the same: the **text** of alerts and emails (30 days, on the phone only, decision 0004) and the OAuth tokens.
- This is the behaviour already described to Google in `docs/launch/gmail-oauth-verification.md` ("movements are included only in an end-to-end encrypted backup"); it is now a decision rather than an open point.

## Open (needs the owner)
- **Provider for crash reports.** Must have a free tier and support React Native/Expo with on-device scrubbing. Candidates to compare: Sentry (free Developer plan) and Firebase Crashlytics. Not chosen yet; the app gets a provider-neutral `CrashReporter` port first, so the choice only adds an adapter.
- **On or off by default.** Proposed: on, explained in the privacy policy, with the switch in *Ajustes > Privacidad* (diagnostics carry no financial data). Off by default is safer for review but most crashes would go unreported.
- The provider's account (only the owner can create it), then its row in the privacy policy's provider table.

## Consequences
- Privacy policy: new section on crash reports; provider table gets a row once chosen.
- Play Data safety: *Crash logs* and *Diagnostics* = Yes.
- Gmail verification: the open point about the backup is closed; the data-handling paragraph adds that crash reports never include Gmail data.
- Architecture: a crash-report adapter on the phone; nothing changes on the server.
