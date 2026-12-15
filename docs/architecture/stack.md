# Stack

- **Status:** Accepted on 2026-12-14 (decisions **A1** and **A3** in the [decision log](../decisions/README.md)).
- **Owner's starting point:** React Native + Cloudflare for the database, everything on free plans.
- **Short answer:** agreed, with one adjustment. **The user's money data lives in SQLite on the phone, not in Cloudflare D1.** Cloudflare holds the account directory (D1), the encrypted backups (Durable Objects) and the forwarding inbox (Email Workers). This keeps offline mode real, keeps the backup end-to-end encrypted, and fits comfortably inside the free plans.

Free-plan figures below were checked against Cloudflare's and Expo's pricing pages on 2026-12-14. Re-check them before launch.

## The stack

| Layer | Choice | Why |
| --- | --- | --- |
| Language | **TypeScript** everywhere | One language for the app, the API and the shared alert parsers |
| App | **React Native + Expo** (Expo Router, dev builds, EAS) | One codebase for Android and iPhone. Native modules for SMS and notification reading through the Expo Modules API (Kotlin) |
| UI | **React Native Reusables** + **NativeWind**, **lucide-react-native**, **Victory Native XL** (Skia), **Reanimated**, `@gorhom/bottom-sheet` | Already the design repo's recommendation ([component-library](../design/component-library.md)). Tokens map straight onto NativeWind's theme |
| Design tokens | `tokens/tokens.json` from this repo, pulled in as a versioned package or git submodule | One source of truth: change `DESIGN.md`, rebuild tokens, and the app follows |
| Local database | **expo-sqlite with SQLCipher** + **Drizzle ORM** (migrations, typed queries) | Encrypted at rest, fast, works fully offline |
| Crypto | **react-native-libsodium** (XChaCha20-Poly1305, sealed boxes, Argon2id) | Audited primitives for the backup and the forwarding seal |
| Secure storage | expo-secure-store (Keychain/Keystore) + iCloud Keychain / Android Block Store for the backup key | See architecture §4 |
| Sign-in | `@react-native-google-signin/google-signin`, `expo-apple-authentication`, MSAL or `expo-auth-session` for Microsoft | Native buttons and flows each provider supports |
| Mail reading | Gmail API (`gmail.readonly`) and Microsoft Graph (`Mail.Read`), called **from the phone** | Keeps Gmail data off servers ([alert-access](../product/alert-access.md)) |
| Local AI | **whisper.rn** (speech-to-text) + **llama.rn** (small quantized model) | Runs on the phone; feasibility is a spike (O2) |
| API | **Cloudflare Workers + Hono** | Free tier, no servers, global, TypeScript |
| Cloud data | **D1** (account directory) + **Durable Objects, SQLite-backed** (encrypted log, one per user) | Both on the Workers Free plan, with no card needed. R2 would also work but needs a paid subscription to be enabled |
| Forwarding | **Cloudflare Email Routing + Email Workers** | Inbound email to a Worker, which suits the "forward your bank alerts" fallback |
| Repo layout | One monorepo [`luca-app`](https://github.com/cami98735264/luca-app) (created, milestone 0 done): `apps/mobile`, `apps/api`, `packages/parsers`, `packages/core` (domain, money, categories), `packages/tokens` | Parsers and domain rules shared by the phone and the Worker |
| CI and builds | GitHub Actions + EAS Build (free: 15 Android + 15 iOS builds per month) or local builds | Free to start |
| Tests | Vitest for packages, a **fixtures corpus** of anonymized real alerts per bank, Maestro for end-to-end flows | Parsers are the riskiest code, so they get the most tests |

## Fits in the free plans?

Cloudflare Workers **Free plan** limits, compared with Luca's usage (account users only; offline users cost nothing):

| Resource | Free limit | Luca's use | Rough ceiling |
| --- | --- | --- | --- |
| Worker requests | 100,000 / day | about 10 per active user per day (sync, session) | **~10,000 daily active users** |
| Worker CPU | 10 ms per request | Token checks and sync are small; HTML email parsing may not fit (O3) | Forwarding is the risk |
| D1 | 5 GB total, 500 MB per database, 5 M rows read and 100 k written per day | Directory only, a few rows per user | Not a constraint |
| Durable Objects (SQLite) | 100,000 requests / day, 5 GB stored total | ~1 MB of encrypted data per user per year | **~5,000 users' backups** before 5 GB |
| Workers AI (if used) | 10,000 Neurons / day per account, shared by all users | Not proposed as the main AI | Too small for many users |
| Expo EAS | 15 + 15 builds / month, updates to 1,000 users | Development and early testing | Enough until launch |

Beyond these ceilings, the **Workers Paid plan (USD 5/month)** lifts all of them at once.

## Costs that can't be free

To be honest about "all free": these are needed regardless of the stack.

| Item | Cost | Needed for |
| --- | --- | --- |
| Apple Developer Program | USD 99 / year, **deferred** (Android first) | Publishing on the App Store, and Sign in with Apple |
| Google Play developer account | USD 25 once | Publishing on Google Play |
| A domain (for example `luca.app` or a `.co`) | about USD 10–40 / year | Sign-in redirect URLs, the privacy policy and the forwarding address `@alertas.…` |
| Gmail restricted-scope security assessment (CASA) | lab fees, typically hundreds to a few thousand USD per year. **Budget for it**: Google's pages disagree on whether on-phone reading avoids it ([draft](../launch/gmail-oauth-verification.md)) | Gmail reading ([alert-access](../product/alert-access.md)) |

## Alternatives considered

| Option | Good | Why not first choice |
| --- | --- | --- |
| **Cloudflare D1 as the main database** (the owner's suggestion, taken literally) | One database, simple queries | The server would hold readable money data. Offline mode would have no database, and every screen would need a network connection. It goes against the design's privacy promises |
| **Supabase** (Postgres + Auth) | Familiar SQL, auth included | The free project pauses after a week of inactivity and has 500 MB. Encrypted blobs don't use Postgres's strengths. No inbound email |
| **Firebase** (Firestore + Auth) | Mature mobile SDKs, auth included | Read and write quotas per day, and Firestore pricing grows with reads. No inbound email |
| **Flutter** instead of React Native | Strong UI performance | Can't share TypeScript parsers with the Worker. The design repo's component recommendations are React-based |
| **Native Kotlin + Swift** | Best platform access | Two apps to build and maintain, which is too much for this team size |

## Decisions

Accepted by the owner on 2026-12-14:
1. **A1: data on the phone.** Money data lives in encrypted SQLite on the phone. Cloudflare holds only the account directory (D1), the end-to-end encrypted backup (Durable Objects) and the forwarding inbox (Email Workers).
2. **A2: end-to-end backup keys.** Platform key sync plus a one-time recovery code. Luca never holds keys. See [architecture §4](README.md#4-security-and-privacy).
3. **A3: Android first.** Version 1 is Android only, which needs only the Google Play fee (USD 25 once). The iPhone version comes later, together with:
   - the Apple Developer Program (USD 99/year), which Sign in with Apple also needs, so Android v1 shows Google and Microsoft sign-in only;
   - iCloud Keychain for backup keys;
   - the iPhone alert workarounds in [alert-access](../product/alert-access.md) (statement import, the Shortcuts spike).
