# 0018: Public site and waitlist

- **Status:** Accepted (owner, 2026-12-18: "I like it. Publish it"; decisions 1–8 given 2026-12-17). Live at https://luca.web-projects.app since 2026-12-18; code in the public repo `cami98735264/luca-landing-website`.
- **Affects:** [`docs/site/landing-page.md`](../site/landing-page.md) (the page design, copy, motion, states and claims), [`docs/launch/politica-de-privacidad.md`](../launch/politica-de-privacidad.md) (waitlist section; the site uses no cookies or analytics), [`docs/launch/README.md`](../launch/README.md), luca-app `apps/site` (static page + a Worker for `POST /avisame`, D1 `luca-site`).
- **Principles checked:** P9 (WCAG AA light and dark, keyboard, reduced motion), P7 (honest data: only verified claims, no invented figures), P11 (privacy: no cookies, no analytics, no third-party requests, an email stored only with consent).

## Context

`luca.web-projects.app` has shown a one-line "Muy pronto en Android" page since 2026-12-15. The owner asked for a real public site that explains Luca, lets visitors try it, and collects emails for the launch, with the brand, motion and quality rules in his brief. A proposal (concept "El punto": the coral dot as the thread of the page; chapters 0–9 + FAQ) was approved, and the owner answered its six open questions on 2026-12-17.

## Owner decisions (2026-12-17)

1. **No audience statistics on the page.** The tone uses the visitors' own words instead.
2. **"Luca nunca te llama" and "nunca te pide códigos" are stated publicly** as company promises (they are not app features).
3. **¿Cuánto cuesta?** The FAQ answer is just: *"Luca es gratis."* The owner chose this short answer on 2026-12-17; monetisation (possibly ads) is undecided and not public, so nothing on the site, in the design copy or in the privacy policy mentions it.
4. **Founder note signed with the first name only:** *"Cristián, quien hace Luca"*. The 4-line note in [`landing-page.md`](../site/landing-page.md) was approved by the owner on 2026-12-18 (v2 proposes its first sentence only, addendum below).
5. **The privacy policy is published with the site at `/privacidad`.** The page is built from the draft with the responsable's details as placeholders; they are filled only at publication, and the deploy script refuses to publish while placeholders remain.
6. **A separate D1 database `luca-site` stores the waitlist**, apart from the account directory (`luca-directory`).
7. **After approval the site moves to its own public repo** `cami98735264/luca-landing-website`, and luca-app `apps/site` is removed: the new repo becomes the only copy. Until then `apps/site` is built to be lifted out as-is: its own package.json, scripts, tests and wrangler.toml; no imports from luca-app packages; Luca's reader comes in as a generated bundle (`vendor/luca-tell.js`, regenerated from luca-app with `node scripts/vendor-site-tell.mjs`, header records the source commit); tokens, logos, screens and the policy draft come from `apps/site/design`, a submodule of this public repo; nothing secret or personal in any file.
8. **Deploys run from GitHub through Cloudflare Workers Builds** on every push to that repo; the owner links the repo once in the Cloudflare dashboard. The publication build (`LUCA_POLICY_PUBLISH=1`) keeps the responsable's details in `/privacidad`, and `check-publish` stops the deploy while any placeholder or the placeholder D1 id remains.

## Decision

- The site is a static page plus one Worker route (`POST /avisame`), designed in [`docs/site/landing-page.md`](../site/landing-page.md).
- **No cookies, no analytics, no third-party requests, nothing stored in the browser.** Fonts, icons, images and scripts are self-hosted; a strict Content-Security-Policy and security headers go on every response.
- **"Pruébalo" runs Luca's real reader** (`readTell` + `validateDrafts`, [0011](0011-luca-reader-without-ai.md)) in the visitor's browser; nothing is sent.
- **Waitlist:** email + explicit consent (Ley 1581) + honeypot. D1 table `waitlist(email, created_at, consent_version)` only. A per-connection rate limit (5 per 10 minutes) uses an HMAC of the IP with a Worker secret in a separate table that expires after 10 minutes and holds no email. Duplicates get the same thank-you. Works without JS (form post → 303). No live counter. Deletion on request via privacidad@luca.web-projects.app. Retention: until the launch notice is sent or deletion is requested.
- **Claims:** only those listed in [`landing-page.md` §8](../site/landing-page.md#8-claims-the-page-makes-and-where-each-is-verified), each tied to code or a decision. Bancolombia and DaviPlata are shown as *Pronto*, never as working.
- **Bank marks** on a public page: the official files in [`assets/third-party/banks/`](../../assets/third-party/README.md), unmodified. Their README asks for each institution's permission before public use; that check is an open item before deploy.

## Consequences

- Deployed 2026-12-18 by the agent (`wrangler deploy`): D1 `luca-site` created and migrated, `RATE_LIMIT_SECRET` set, privacy policy published (responsable details filled, version `2026-12-18`), owner approved the copy and the founder note. Still from the owner: linking `luca-landing-website` to Cloudflare Workers Builds (build `pnpm install && pnpm build:publish`, deploy `npx wrangler deploy`) and an answer on bank-mark permissions.
- The policy's version id is stored with each email: `1.1` since the corrected policy of 2026-12-17 (Colombia); `2026-12-18` marks the first published text 1.0, whose effective date was the UTC one (one sign-up holds it); before publication, `2026-12-draft`. Policy **1.2** (2026-12-18, decision 0007 addendum: crash reports off until the person says yes) is written in `docs/launch/politica-de-privacidad.md` but not yet on the site: when the site publishes it, its `CONSENT_VERSION` becomes `1.2` (site repo `luca-landing-website`, not edited from here). *Update 2026-12-18:* policy **1.3** (decision 0020: samples, ideas box, what the admin panel sees; *Vigente desde* 18 de diciembre de 2026) is published with both forms; the site's `CONSENT_VERSION` is `1.3` and the app stores `1.3` for new acceptances from its next release.

- **Addendum 2026-12-18 (owner):** the page shows how many people are on the waitlist (*Ya hay {n} personas en la lista de espera.*), from `GET /avisame/cuantos` (a count only, cached 60 s). It replaces the brief's "no live counter".

## Addendum 2026-12-18: shorter page and a demo video

- **Status:** Accepted 2026-12-18 (owner, chat: landing decisions 1–7 yes, "Yes. Push.").
- **Why:** a client (four voice notes) liked the idea, but felt saturated: the page is long, keeps explaining what he already understood and repeats things; the copy should name what Luca does, not general benefits; and he asked twice for *un video de la aplicación* explaining step by step what you can do with it. Measured on the live page: 1,152 words in `<main>`, 20.1 screens at 390 px (13.8 at 1440 px), the first app screen 1.3 screens down on a phone, 13 ideas said two to five times ([landing-page.md §2](../site/landing-page.md), table *What v1 said more than once*). Reference app sites that show their product with a video put it in or right under the hero, click-to-play with a poster (Things, Notion Calendar) or as a short muted loop (Superhuman, Monarch); the shorter ones run 6–12 screens on a phone.
- **Decision:**
  1. **A 50-second video of the real app** in the hero: five steps (an alert arrives and is saved; Inicio; Cuéntale a Luca; Por revisar; Estadísticas), Spanish captions burned in a band above the app (readable without sound, fullscreen and without JS) plus the same text as a WebVTT track (not shown by default, so never twice; its cues also mark the step playing). Self-hosted H.264 MP4 + VP9 WebM ≤ 3 MB each, poster, `preload="none"`, never autoplays, no sound. CSP gains `media-src 'self'` only.
  2. **Real footage only:** a scripted headless capture of luca-app's web export with `?demo=video` — a demo-only seed (Nequi, Davivienda, RappiCard, Efectivo; banks Luca reads today, no names) and a web-only hook `lucaDemo.alert(key)` that feeds real fixture wordings through the normal pipeline (`ingestAlerts` → inbox → `processInbox`), so "an alert arrives" is the app's own behaviour, not a drawing. Tested in `packages/db/test/demo-video.test.ts` (each wording matches a fixture template; outcome per alert). Capture + encode scripts: luca-app `scripts/site-video/`, output in the site's `public/video/`.
  3. **One idea, one place:** sections become hero (with the video) · *Lo que haces con Luca* (the video's steps + *Y también*) · *Bancos* · *Privacidad* · closing CTA with the honest status · FAQ (4). Cut: the alert collage, bank chips, scheme picker, the drawn *Luca lo junta* scene, the 6-screen tour, the sample month, FAQ questions the page already answers, the middle CTA. *Pruébalo* moves to its own page `/pruebalo` (same reader and copy, linked once).
  4. **Copy names actions** (*Te llega una alerta y Luca la anota*, *Le cuentas lo que pagaste en efectivo*, *Respondes lo que Luca no sabe*); H1 **Tus gastos se anotan solos**; *Luca es gratis* moves from the collapsed FAQ to the hero.
- **Owner decisions (open, L-V1…L-V7):** publish v2 in place of v1; video length and steps; founder note reduced to its first sentence; `/pruebalo` as its own page; cutting the scheme picker and the sample month; light-mode video only; the new H1. Each with a recommendation in the site branch report.
- **Implementation status:** built on branch `landing-v2` in luca-app (demo seed + hook + capture scripts) and luca-landing-website (page v2, video with a byte-range Worker route for `/video/*`, `/pruebalo`); verified locally with `wrangler dev`, live since 2026-12-18: 515 visible words in `<main>` (v1 1,152), 6,104 px = 7.2 screens at 390 px (v1 20.1) and 5.2 at 1440 px (v1 13.8), 6 sections (v1 10), the video 0.85 screens down on a phone and in the first view on desktop; video 49.6 s, MP4 1.08 MB, WebM 0.98 MB, nothing loaded before play; landing JS 2.1 KB gzip (v1 4.0 KB + the 16.8 KB reader, which now loads only on `/pruebalo`); axe 0 at 390/1440 light/dark; no console errors, no third-party requests, complete without JS.

## Addendum 2026-12-22: page to delete the account

- **Status:** Accepted 2026-12-22 (owner, chat: "Yes to all"); published 2026-12-22.
- **Why:** Google Play asks for a web page where people can request deletion of their account and data without the app ([source](https://support.google.com/googleplay/android-developer/answer/13327111)).
- **Decision:** a text page `/eliminar-cuenta` ([landing-page.md §11](../site/landing-page.md#11-eliminar-tu-cuenta)), written in [`docs/launch/eliminar-cuenta.md`](../launch/eliminar-cuenta.md), linked from every footer and from policy 1.4. The request is an email to privacidad@ from the account's address, confirmed by reply, done within 15 working days. No form: it would be one more place that stores data, and a web form can't prove who owns the account.
- It was published in the same deploy as policy 1.4 (`CONSENT_VERSION` `1.4`); `check-publish` refuses the policy without the page.

## Addendum 2026-12-22: interactive demo in place of the video

- **Status:** Accepted 2026-12-23 (owner, chat: *"Publish it"*, after watching the full recording; he approved the voice's delivery the same day).
- **Why:** the owner finds the video dead: no animation, no sound, nothing that engages. He asked for an interactive HTML version of Luca as a guide, using this repo's clickable prototype and always kept up to date, with the app's real animations and a voice that explains.
- **Decision:**
  1. **Generated, never copied.** The site's build reads `design/screens` and emits one self-hosted page state per mockup state; the tour, what is left out and the player are the only hand-made parts ([landing-page.md](../site/landing-page.md#demo-interactiva-the-heros-visual-in-place-of-the-video)).
  2. **Kept current by the build.** It fails when `design/` isn't the pinned commit, when a tour step names a screen, state or hotspot that no longer exists, when a `publicar.json` entry matches nothing, or when a published state shows something the site may not claim. A test also fails when what a tour state says changes, until someone re-reads its instruction (`pnpm demo:revisado`). **Not caught:** a change made in luca-app without its design; the demo shows the design, not the app.
  3. **No cost before the tap.** The page requests nothing of the demo until it is opened. The CSP doesn't change.
  4. **Sound only by choice**; a narrator is optional, with its text always on screen, and follows what the visitor does (opening, reaction, hint), never the clock. The owner approved a designed voice made with Qwen3-TTS (Apache 2.0; no real person), labelled *Voz generada con IA*; until its recordings are imported, the review voice is a placeholder that `check-publish` refuses.
  5. **The mockups' demo persona uses only banks Luca reads:** Bancolombia and Daviplata became Davivienda, Nu and AV Villas in the screens the demo shows.
  6. **The video stays** as the fallback.
- **Owner decisions (open):** Davivienda in the repeated-email step; what free exploration leaves out; publishing.

## Implementation status

Built in luca-app `apps/site` (build script, Worker, migration, Vitest tests for the endpoint and the build), verified locally with headless Chrome, Lighthouse and axe; deployed 2026-12-18 and checked live (pages 200, CSP and HSTS headers, no cookies, waitlist: plain post → /gracias, duplicate → /gracias, no consent → /avisame/revisa, GET → 405, a test row written then deleted). Moved the same day to the public repo `luca-landing-website` (CI: typecheck, publish build, tests) and removed from luca-app; the reader bundle is refreshed from luca-app with `scripts/vendor-site-tell.mjs`. Open: smoothness under 4× CPU throttle and Lighthouse performance re-measure on a quiet machine; demo name/initials in the app mockups.
