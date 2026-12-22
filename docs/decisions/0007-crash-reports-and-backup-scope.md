# 0007. Crash reports, and Gmail-derived movements in the backup

- **Status:** Accepted by the owner on 2026-12-15 (both points); provider **Sentry** (owner, 2026-12-16); reports **off until the person says yes**, asked once (addendum below, accepted by the owner 2026-12-18; it replaces *on by default* of 2026-12-16).
- **Affects:** `docs/launch/` (privacy policy, Play Data safety, Gmail verification), the architecture doc, `luca-app` (a crash-report adapter; the backup in milestone 6).

## Context
The launch paperwork had two open questions that change what Luca declares to users, to Google Play and to Google's Gmail review:
1. Whether a crash reporter ships.
2. Whether movements that came from Gmail go into the end-to-end encrypted backup before Google's verification and CASA assessment are settled, or stay on the phone only.

## Decision
### 1. A crash reporter ships
- Luca sends **crash reports and error diagnostics** (stack trace, app version, Android version, device model, a random install id) so failures that users never report can be fixed. The owner's real-device tests showed why: the first Gmail failures on the phone left no trace until logging was added.
- **Never in a crash report:** amounts, balances, merchants, account or card numbers, names, alert text (SMS, notification or email), email addresses, OAuth tokens, or anything read from Gmail/Outlook. Reports are scrubbed on the phone before sending (`beforeSend`), breadcrumbs from network calls and the console are off, and screenshots/session replay are off.
- Users can turn crash reports off (*Perfil > Privacidad y datos*). They start off until the person says yes (addendum 2026-12-18).
- Declared in Play Data safety as *App info and performance → Crash logs, Diagnostics*: collected, not shared (the provider is a processor), purpose *App functionality*, optional.

### 2. Gmail-derived movements go into the encrypted backup
- When the user has an account (milestone 6), movements are backed up **end-to-end encrypted** whatever source they came from, Gmail included. Luca's servers can't read them and hold no keys (A2).
- What never leaves the phone stays the same: the **text** of alerts and emails (30 days, on the phone only, decision 0004) and the OAuth tokens.
- This is the behaviour already described to Google in `docs/launch/gmail-oauth-verification.md` ("movements are included only in an end-to-end encrypted backup"); it is now a decision rather than an open point.

## Provider and default (owner, 2026-12-16)
- **Sentry** (`@sentry/react-native`, free Developer plan), behind a provider-neutral `CrashReporter` port in the app.
- ~~**On by default**~~ (replaced 2026-12-18: off until the person says yes, see the addendum), switch in *Perfil > Privacidad y datos > Reportes de fallos*.
- ~~Still needed from the owner: the Sentry account and the project's DSN.~~ Received 2026-12-18 (addendum below).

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

## Addendum (2026-12-18): asked once, off until the person says yes; the DSN is set

- **Status:** Accepted (owner, 2026-12-18).
- **Why:** the privacy policy promises prior, express authorization for what leaves the phone (Ley 1581 art. 9), and an outside review of the live site (2026-12-17) found that *on by default* didn't match it. Scrubbed reports are still personal data in the provider's hands (install id, device model).
- **Decision:**
  - Crash reports are **off until the person answers**. Luca asks **once**, in a sheet on Inicio: *¿Nos ayudas a arreglar fallos?* with what is sent, what is never sent, who receives it (Sentry, Estados Unidos) and where to change it, and two buttons, **Sí, enviar reportes** / **Ahora no** (design `02-inicio#reportes-de-fallos`). Closing the sheet (back, scrim) = *Ahora no*. Both answers are saved with their date on this phone only (settings `privacy.crash_reports` = `on`/`off` and `privacy.crash_reports_at`; never synced: each phone answers for itself) and confirmed by a toast that points to the switch.
  - **Existing installs** that never answered (no `privacy.crash_reports` value) are treated as **off** and see the same sheet once after updating; `on` written by the switch before this change was the person's own choice and is kept. *Borrar todos mis datos* deletes the answer, so the question comes back.
  - The switch in *Perfil > Privacidad y datos > Reportes de fallos* stays and changes the answer at any time (shows off while unanswered).
  - The reporter never starts before the answer is *yes*: no SDK import, no init, no event. Lazy loading after the first frame (addendum 2026-12-17) and the scrubber (addendum AU5-6/AU5-7) are unchanged.
  - **DSN:** release builds carry the project's DSN by default (a public value; Sentry, region US), like `LUCA_API_URL`: `EXPO_PUBLIC_SENTRY_DSN` or `LUCA_SENTRY_DSN` at build time override it and `LUCA_SENTRY_DSN=off` removes it. Dev builds and the web export have no DSN unless one is set explicitly, so they never ask and never send.
  - **No source maps are uploaded** (no Sentry auth token; owner: not needed). Stack traces arrive minified; when one is needed it is symbolicated locally from that build's own source map (`metro-symbolicate` on `index.android.bundle.map`, kept with each build).
- **Where the question lives, and why (P1–P12):** one sheet on Inicio instead of a step inside setup. Setup ends in five places (no sources, a scan, a scan review, Tus saldos, account restore), and existing installs never see setup again: Inicio is the one place every person reaches, so one rule covers new and old installs (P8). It comes after the source and permission screens, so it is not mixed with the Play prominent disclosures, which must stay separate (Play User Data policy). It is calm and one-time (asked after Inicio has painted, never over another sheet, never again once answered), says what is sent and what never is (P11), offers a real *no* that is as easy as *yes* (P2, P6: back = *Ahora no*), confirms the choice and points to the switch (P5, P11), and both buttons are full-width ≥ 44 pt (P9).
- **Consequences:** privacy policy 1.2 (*Reportes de fallos*: start off, sent only if you said yes; the summary and §3.1 lines), Play Data safety (crash logs/diagnostics: optional, off until the user opts in), OWNER-TODO *Crash reports on by default vs prior, express consent* → Done. The app's stored policy version becomes `1.2` for new acceptances (decision 0014 addendum); older records keep theirs.
- **Implementation status:** built in luca-app on branch `setup-consent` (2026-12-18): `@luca/app` `crash.ts` (`crashReportsEnabled` = only `on`, `crashReportsAnswered`, `answerCrashReports`), app `components/CrashConsentSheet.tsx` on Inicio, `adapters/sentry.ts` + `app.config.js` (`extra.lucaSentryDsn`, `resolveSentryDsn` in `crash-reporter.ts`), tests in `packages/app/test/crash.test.ts` and `apps/mobile/test/crash-reporter.test.ts`. Checked with vitest and the web export; not yet on the emulator or a phone.

## Addendum (2026-12-21): problems reading bank alerts are reported too
Status: Accepted 2026-12-21 (owner, chat). Built in luca-app (0.7.8 candidate).

Until now, failures on the alert path (draining the native queue, sending the reading switches to the readers, the listener not bound when Luca opens, a failed repair, the SMS catch-up, steps of *Borrar todos mis datos*, errors the native listener/SMS receiver swallow) only went to `console.warn`, so a phone that silently stopped reading never showed up anywhere. With crash reports **on** (still off until the person says yes), each such problem is sent as a handled **warning**: message `alerts.<code>`, tag `area=alerts`, a fixed code (`drain_failed`, `mirror_failed`, `sweep_unbound`, `allowlist_empty_while_setup`, `listener_not_bound_on_open`, `listener_repair_failed`, `source_mismatch`, `sms_catchup_failed`, `sms_recovered`, `native_error`, `wipe_step_failed`; from 0.7.9, 0019 addendum 2026-12-21: `listener_not_bound` found by the background check and sent at the next open, `fgs_start_failed` when Android refuses *Lectura constante*) and only fixed flags/counts (permission, bound, set up, switch on, list size, queue size, a count). **At most once per code per Colombian day.** Never alert text, sender codes or app packages, names, amounts or identifiers: the same `scrubCrashEvent` allowlist runs on these events, and it keeps tags only for `area=alerts` with a known code and boolean/number values. The native listener can't use the SDK (native capture stays off, AU5-7): it counts its swallowed errors and the app reports the count. The rate-limit marks are phone-only settings (`diag.report.<code>`). Privacy policy: same data class as the crash reports section 6 already describes (technical, cleaned before leaving, opt-in); a clarifying sentence is flagged for 1.4 (launch doc note 6h).

## Addendum (2026-12-22): Android's own backup takes none of Luca's files (quality audit SEC-05)
- **Status:** Accepted by the owner on 2026-12-22 ("Yes to all", chat).
- **Before:** the packaged rules (the default ones of the key-storage library) included every small preferences file except the key store, for the Google cloud backup and for phone-to-phone transfer. Scheduled notices live in one of those files, unencrypted, and their text can hold a name and an amount. The SMS diary (code and time, no text) is in another. The database was never included.
- **Decision:** Luca packages its own rules, which exclude every kind of file from both, and turns Android's app backup off. Android 12 and later can still copy an app between phones with the backup off, so the rules cover that path too.
- **What changes for the person:** nothing they can see. Those files never brought movements back on their own. Moving to another phone still works through Luca's encrypted backup, *Descargar mis datos*, or starting again.
- **Not proven:** a real Google backup was never opened. The rules in the packaged 0.7.9 app are the evidence. Checking a build: `bmgr` and the merged manifest (luca-app `docs/OWNER-TODO.md`).
