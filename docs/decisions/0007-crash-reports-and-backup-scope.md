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

## Addendum (2026-12-17, full audit): what really leaves in a crash report (AU5-6, AU5-7)
- **Status:** Recorded 2026-12-17; owner review pending.
- **Messages are an allowlist of words, not a list of patterns (AU5-6).** The old cleaner only caught names written in CAPITALS, so "Transferencia a Juan Pérez", "doña Clarita" or "Compra en Tiendas Ara" went out as written. Now, after removing emails, links, amounts, tokens, long numbers and card endings (`*123`), every word of an error message that isn't error vocabulary (English and Luca's own Spanish error words) or code (`snake_case`, `lowerCamelCase`, `a.b` paths, `…Error` names, 1–3 digit codes such as 403) becomes `[x]`: "No pude leer: Compra en Tiendas Ara aprobada" → "No pude leer: [x] en [x]". The error type is kept only when it is a class name. Stack frames keep file, function and line only (unchanged). Code: `@luca/app` `crash.ts` (`scrubText`, `scrubCrashEvent`) + `test/crash.test.ts`.
- **Only events that passed the scrubber are sent (AU5-7).** The Android SDK's own crash, ANR and NDK handlers (and tombstones) build events natively and would skip the on-phone scrubber, so they are off (`enableNativeCrashHandling`, `enableNdk`, `enableTombstone` false; failed-request capture, app-start/frames/stall tracking off too). Consequence: a crash inside native code (a Kotlin module, llama.rn) isn't reported until a native scrubber exists; JS errors, which are most of Luca's code, still are.
- **The switch acts at once.** Turning *Reportes de fallos* off closes the reporter (JS and native) immediately; turning it on starts it again. Before, only new JS events were dropped until the next start. Code: app `src/adapters/sentry.ts`.

## Addendum (2026-12-17, speed audit): the reporter loads after the first frame

- **Status:** Accepted by the owner on 2026-12-17.
- **Decision:** the Sentry SDK (~1.6 MB of start-up JS) is no longer loaded before Luca's first frame. It is imported and started right after Inicio (or the first screen) has painted, still only when *Reportes de fallos* is on and a DSN exists. The scrubber and the native-handler rules of the addendum above are unchanged.
- **Cost, accepted:** a crash in the moment between launch and that first frame is not reported. Start-up crashes are rare and also show up in Play Console's Android vitals.
- **Implementation status:** built in luca-app 481bf29 (2026-12-17): app `src/adapters/crash-reporter.ts` imports the SDK with `import()` after the first screen has painted, only with reports on and a DSN; tests check no load before the first frame, without a DSN or while off. No DSN is set yet (luca-app `docs/OWNER-TODO.md`), so no report leaves today; on the emulator (2026-12-17) no JS SDK started.
- **Why:** faster start-up (speed audit phase 2, luca-app `docs/research/performance-audit.md`, cause C8; target cold start ≤ 2 s).

