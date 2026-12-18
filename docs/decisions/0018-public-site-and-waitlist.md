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
4. **Founder note signed with the first name only:** *"Cristián, quien hace Luca"*. The 4-line note in [`landing-page.md`](../site/landing-page.md#8-hoy-con-honestidad) is a draft for owner review.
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

## Implementation status

Built in luca-app `apps/site` (build script, Worker, migration, Vitest tests for the endpoint and the build), verified locally with headless Chrome, Lighthouse and axe; deployed 2026-12-18 and checked live (pages 200, CSP and HSTS headers, no cookies, waitlist: plain post → /gracias, duplicate → /gracias, no consent → /avisame/revisa, GET → 405, a test row written then deleted). Moved the same day to the public repo `luca-landing-website` (CI: typecheck, publish build, tests) and removed from luca-app; the reader bundle is refreshed from luca-app with `scripts/vendor-site-tell.mjs`. Open: smoothness under 4× CPU throttle and Lighthouse performance re-measure on a quiet machine; demo name/initials in the app mockups.
