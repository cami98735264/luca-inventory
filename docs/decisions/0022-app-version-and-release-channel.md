# 0022: App version and release channel

- **Status:** Owner's points **Accepted 2026-12-18 (owner, chat)**: the version is updated automatically at every build, has the form `MAJOR.MILESTONE.BUILD` (e.g. `0.7.412`, Android versionCode `412`), and the value comes from the API and is shown in every Luca product (app, site, repositories). The detailed choices below (counter, release record, copy, where it shows) are **Accepted 2026-12-18 (owner, chat)** too: the owner answered *yes to all* to the owner decisions 1–6 below.
- **Affects:** [`screens/06-perfil`](../../screens/06-perfil/) (version line + state `version-nueva`), [`docs/site/landing-page.md`](../site/landing-page.md#footer) (footer), [`docs/architecture/README.md`](../architecture/README.md) (Cloud: `GET /v1/version`, D1 `app_build`), [`AGENTS.md`](../../AGENTS.md) (change propagation: the version is never hand-edited), this repo's README (*Status* version line). luca-app: `release.json`, `scripts/version/release.mjs`, `apps/mobile/scripts/build-apk.sh`, `apps/mobile/app.config.js`, `apps/api` (route + migration 0003), README + `docs/RELEASES.md`. luca-landing-website: footer, `release.json` fallback.
- **Principles checked:** P4/P7 (calm, honest: the update line is one quiet sentence, never a dialog, a badge or a repeated notice), P9 (local-first: the app never waits for the check; offline shows nothing), P12 (honest data: the number on screen is the one the build really carries, and Luca never claims a newer version exists without the server saying so).

## Context

Every APK so far was `1.0.0` / versionCode `1`, typed by hand in `app.json`; the owner's phone, the emulator and crash reports couldn't tell builds apart, and Android only upgrades an app over a **higher** versionCode (Google Play also refuses a versionCode that isn't higher than the last one uploaded). The owner asked (2026-12-18) for a version that updates itself over time and is read from the API wherever Luca shows it.

## Decision

### 1. Format (owner)
`MAJOR.MILESTONE.BUILD`, e.g. **0.7.412 (412)**:
- **MAJOR** = `0` until the public launch (then `1`).
- **MILESTONE** = the luca-app ROADMAP milestone in progress (`7` = Release today).
- **BUILD** = one number that only goes up, shared by every release ever made; it **is** the Android `versionCode`. It is never reset when the milestone changes (`0.7.430` → `0.8.431`), so ordering by BUILD alone is always right.

### 2. Where each part comes from (single source of truth)
| Part | Source | Who changes it |
| --- | --- | --- |
| MAJOR, MILESTONE | luca-app `release.json` (`{ "major": 0, "milestone": 7 }`) | Edited only in the commit that moves ROADMAP's current milestone (a check in `pnpm check` fails when the milestone in `release.json` is a ROADMAP row marked **Done** or doesn't exist) |
| BUILD | The API's D1 table `app_build` (`build INTEGER PRIMARY KEY AUTOINCREMENT`) | Allocated by the release step, never typed |
| The published "current version" | `GET /v1/version` (latest row with `released_at`) | Written by the release step |

`app.json` carries **no** version anymore; `app.config.js` sets `version` (versionName) and `android.versionCode` from the stamp the build script exports. Hand edits are refused by the same check.

### 3. How BUILD is computed (compared, then chosen)
| Option | Rebases / squashes | Builds from branches / worktrees | PC builds (rsync without `.git`) | Never reused | Verdict |
| --- | --- | --- | --- | --- | --- |
| `git rev-list --count HEAD` | A squash merge or history rewrite lowers or repeats the count | A branch 3 commits ahead of main gets the number main reaches later (collision) | No `.git` on the PC copy → no number | No | Rejected |
| Build timestamp (minutes since a date) | Fine | Fine | Fine | Yes, but numbers like 1 245 783 instead of 412, and two machines' clocks can disagree | Rejected (owner's format wants a small counter) |
| Local counter file on the VPS | Fine | Fine | Must be fetched from the VPS | Lost if the VPS is rebuilt; two build hosts diverge | Rejected |
| **Counter in D1, allocated by the release step** | Not affected (keyed by commit, not by history) | Every release gets the next number, whatever branch; branch builds are refused for release (below) | The VPS allocates and passes the stamp to the PC build | **Yes:** SQLite `AUTOINCREMENT` never hands out a deleted number again | **Chosen** |

Rules:
- **Release builds** (`LUCA_RELEASE=1`, every APK that leaves the build machine — the owner's phone counts): the script refuses unless the tree is clean, on `main`, and `HEAD` is already on `origin/main` (pushed), and unless the latest released commit is an ancestor of `HEAD` (releases only move forward). It then looks up this commit's row in `app_build` and inserts one only when there is none (an ignored `INSERT OR IGNORE` would still advance SQLite's AUTOINCREMENT and burn a number), through `wrangler d1 execute luca-directory --remote` — **idempotent per commit** (`commit_sha` is UNIQUE): a failed Gradle run retried on the same commit gets the same number, and the two-ABI PC APK and the arm64 VPS APK of one commit are one release. A commit whose allocated number is lower than a number already released is refused (it would make versionCode go down).
- **Dev builds** (default, emulator only): no write anywhere. versionCode = the latest **released** BUILD (public `GET /v1/version`, falling back to the last entry of luca-app `docs/RELEASES.md` when offline), versionName = `0.7.<that>-dev` (`-dev.<branch>` off `main`). Same versionCode as the release already installed, so `adb install -r` works both ways, and a dev build can never claim a number nobody released.
- A build without any stamp (`expo start`, web export, a plain `expo run:android`) is `0.<milestone>.0-dev`, versionCode 1.
- Credentials: the write goes through the wrangler login the VPS already has on the owner's Cloudflare account (D1 write). **No new secret, no write endpoint on the API**, nothing in the repo. CI never allocates.
- Seed: migration 0003 inserts row 1 = *every test APK before this decision* (`1.0.0`/1, never served), so the first release is **0.7.2 (2)** and installs over the `1.0.0` builds on the owner's phone (versionName may go "down"; Android compares only versionCode).

### 4. The release record
`app_build(build, major, milestone, commit_sha UNIQUE, branch, created_at, released_at, apk_sha256, notes, min_supported_build)`. The build script:
1. allocates (section 3) **before** Gradle and exports `LUCA_VERSION_NAME`/`LUCA_VERSION_CODE`/`LUCA_COMMIT`;
2. after a successful build, records it: `UPDATE app_build SET released_at = coalesce(released_at, ?), apk_sha256 = coalesce(apk_sha256, ?), notes = coalesce(?, notes) WHERE build = ?` (idempotent; the first APK's hash is kept);
3. writes the generated lines (section 7).
Only rows with `released_at` are public. `notes` is one short Spanish line (`LUCA_RELEASE_NOTES`), optional. `min_supported_build` is reserved (null): for a future server change old APKs can't follow; the app treats it like "newer" today (owner question 3).

### 5. API: `GET /v1/version` (public)
```json
{ "version": "0.7.412", "build": 412, "commit": "1a2b3c4", "releasedAt": "2026-12-19T02:10:00.000Z", "notes": null, "minSupportedBuild": null }
```
- No session, no body, no identifiers; 404 `{ "error": "no_release" }` until the first release.
- `cache-control: public, max-age=300` (60 on 404), CORS for the site origins (`SITE_ORIGINS`, default `https://luca.web-projects.app`), like `/v1/config`.

### 6. App
- **Perfil**, below the last group (replaces the old `Luca · versión 1.0.0`): `Luca · versión 0.7.412 (412)` — versionName and versionCode the APK really carries (`Constants.expoConfig` stamped at build; Sentry's release name follows it).
- When `GET /v1/version` answers a higher `build`: one more caption line under it, **`Hay una versión nueva (0.7.430)`**, muted ink, no button, no dot, no notification, no repeat elsewhere (state [`06-perfil#version-nueva`](../../screens/06-perfil/)). Sideloaded APKs have no store page to open, so there is nothing to tap yet (owner question 2).
- The check runs at most once per app session, in the background after Perfil opens, with a 5 s timeout; offline, an error, `LUCA_API_URL=off` or a dev/unstamped build = nothing shown. It never blocks or delays anything and sends nothing about the person (no session header).

### 7. Site and repositories
- **Site footer** (first item): `Luca 0.7.412 · versión de prueba` (until the first release: just `Luca`). `pnpm build:publish` fetches `GET /v1/version` (5 s timeout); offline or failing, it uses the committed `release.json` (last known release), so the page builds offline and works without JS. **No client-side refresh:** it would make every visit call the API for a footer label; the release step updates the committed fallback instead, and the next site deploy carries it (owner question 4).
- **luca-app README:** a generated line between `<!-- luca:version -->` markers (`Versión actual: **0.7.412** (build 412) · 2026-12-19 · …`), plus a new entry on top of `docs/RELEASES.md` per release (version, build, date, commit, notes) — both written by `node scripts/version/release.mjs docs` from the release record (idempotent: an entry already there isn't added twice). No third-party badge.
- **luca-inventory README** *Status*: the same generated line between the same markers (written when the script finds this repo at `$LUCA_INVENTORY_DIR` or `../../documents/luca-inventory`). README-only commits don't need a `design/` pin bump.
- The site fallback is written the same way when the site repo is found (`$LUCA_SITE_DIR` or `../luca-landing-website`).

### 8. Privacy
`GET /v1/version` and the existing `GET /v1/config` are the two calls a phone without an account makes to Luca's server; neither carries anything about the person (Cloudflare sees the IP while answering, as for every connection). Policy 1.3 §3.1 lists what leaves the phone without an account and doesn't mention these checks: proposed sentence for the next policy version — *"Preguntas sin datos tuyos al servidor de Luca: si hay una versión nueva de la app y si los formularios de aportes están abiertos. No enviamos nada tuyo; como en toda conexión, Cloudflare ve la dirección IP mientras responde."* (owner question 5).

## Owner decisions (numbered, each with a recommendation)
Answered 2026-12-18 (owner, chat): **yes to all** (1–6). Question 5 is recorded as a launch note for policy 1.4 ([docs/launch/politica-de-privacidad.md](../launch/politica-de-privacidad.md) note 6f).

1. **Counter in the API's D1, allocated by the release step; dev builds reuse the latest released number with `-dev`.** Recommend: yes (rebases, branches and PC builds can't break it; no new secret).
2. **The update line is text only** (no link, no button) until Luca is on Google Play; then it opens the Play listing. Recommend: yes.
3. **`minSupportedBuild` stays unused** until a server change can't serve old APKs; then the app shows *Actualiza Luca para seguir respaldando* (designed when needed). Recommend: yes.
4. **Site: build-time version only**, no visitor-side refresh. Recommend: yes (no extra request per visit; the release step updates the fallback and the site redeploys).
5. **Mention the two no-data checks in policy 1.4** with the sentence in §8, bundled with the next policy change. Recommend: yes, not a blocker (the `/v1/config` check already works this way).
6. **First release = 0.7.2 (2)** (row 1 reserved for the old `1.0.0` builds). Recommend: yes.

## Implementation status
Built 2026-12-18 in luca-app branch `version-v1`, merged into luca-app main 2026-12-18, in use since the first versioned releases: migration `apps/api/migrations/0003_app_build.sql`, `GET /v1/version` with tests (CORS, caching, no release), `@luca/core` `version.ts`, Perfil line + `Hay una versión nueva`, `scripts/version/release.mjs` (stamp / allocate / record / docs / check, dry-run), `build-apk.sh` stamping, README marker + `docs/RELEASES.md`; site footer + `release.json` fallback in luca-landing-website `version-v1`. The migration and the API are deployed; `GET /v1/version` serves the newest released APK (0.7.9 on 2026-12-22).
