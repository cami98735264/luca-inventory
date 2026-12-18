# 0020: Sample contributions, roles and the admin panel

- **Status:** Recorded 2026-12-18; owner review pending. Built on branch `contrib-samples` (luca-app, luca-landing-website, this repo); not deployed, not merged. The upload stays closed (`CONTRIBUTIONS_OPEN` unset) and the site page unpublished until the owner approves privacy policy 1.3 and the contribution terms.
- **Affects:** [`docs/site/landing-page.md`](../site/landing-page.md#9-aportar-muestras) (`/aportar`), [`docs/launch/politica-de-privacidad.md`](../launch/politica-de-privacidad.md) (1.3 draft), [`docs/launch/condiciones-aportes.md`](../launch/condiciones-aportes.md) (new), [`docs/architecture/README.md`](../architecture/README.md) (D1 tables), screens `06-perfil` (new rows), `06-perfil/aportar`, `06-perfil/muestras-recibidas` (+ `detalle`), `06-perfil/administracion` (+ `usuario`, `registro`), `06-perfil/cuenta#suspendida`; luca-app `apps/api` (migration 0002, `/v1/contributions`, `/v1/me`, `/v1/admin/*`), `apps/mobile` (screens above), `packages/core` `contributions.ts`.
- **Principles checked:** P1 (the owner can correct every review action: Deshacer on status changes; deleting is confirmed and says it can't be undone), P2 (every state designed: default, filled, sending, sent, error, refused, empty, quarantine), P4/P7 (calm, honest messages; no promise that a bank will be supported), P9 (labels on every field, errors tied to their field, dark mode, keyboard), P11 (privacy: minimum data, metadata stripped, the reviewer sees only what the person sent, no money data in the admin panel).

## Context

Luca reads a bank only after a parser is written from **real** alerts (skill rule: never invent formats). Today the samples come only from the owner's phone. The owner asked (2026-12-18) for a place on the site and in the app where people upload screenshots of the push notifications, SMS and emails their banking apps send, so more banks can be added; a backend that checks, cleans and stores them with an inadequate-content filter; roles (user / developer / owner) with an owner-only review section; and, the same day, an owner-only admin panel to manage accounts with an append-only audit log.

## Decision

### 1. Where people send samples
- **Site:** its own page `/aportar` *"Ayúdanos a leer tu banco"*, linked from the nav and the footer once published ([landing-page.md §9](../site/landing-page.md#9-aportar-muestras)). Works without JavaScript (plain multipart form → 303 to `/aportar/gracias` or `/aportar/revisa`).
- **App:** Perfil › Luca › *Ayúdanos a leer tu banco* → `06-perfil/aportar`. Works with or without an account; with an account the person may tick *Asociar a mi cuenta* (default off).

### 2. What the form asks (same fields on site and app)
| Field | Rule |
| --- | --- |
| ¿De qué banco o app es? | Required. Searchable list of known Colombian banks and wallets (`@luca/core` `CONTRIBUTION_APPS`, the site keeps an identical copy) + *Otra* → *¿Cuál?* (≤ 60 characters, required). |
| ¿Cómo te llegó? | Required: Notificación · SMS · Correo. |
| ¿Qué movimiento es? | Optional: Enviaste plata · Te llegó plata · Compra · Pago de tarjeta · Retiro · Rechazada o declinada · Otro. The intro asks for one sample per movement type when possible. |
| País | Colombia by default (México, Perú, Ecuador, Chile, Otro país). |
| Capturas | 1 to 5 images, PNG/JPG/WebP, ≤ 5 MB each **after** the app/browser shrinks them (longest side 2,000 px, re-encoded, which also drops EXIF). |
| Texto del mensaje | Optional, ≤ 4,000 characters. *"Si puedes, copia y pega el texto exacto: nos ayuda mucho."* (parsers are written from text). |
| Nota | Optional, ≤ 1,000 characters. |
| Contacto | Site: optional email *"solo si quieres que te avisemos cuando Luca lea tu banco"*. App: *Asociar a mi cuenta* instead. |
| Consentimiento | Required checkbox to the contribution terms (`aportes-1.0`, [condiciones-aportes.md](../launch/condiciones-aportes.md)). |

**Before uploading (shown above the fields, with a drawn example):** tapa tu nombre y el de otras personas; números de cuenta, tarjeta o celular (deja visibles solo los últimos 4); tu número de documento; cualquier código o clave — *Luca nunca te pide códigos*. Deja visibles el banco, el monto, el comercio y las palabras del mensaje.

**States:** default, filled, *Enviando…* (button busy, fields locked), *¡Gracias!* (Enviar otra · Volver), error per cause (sin conexión, imagen muy pesada, tipo no permitido, imagen muy pequeña, demasiadas solicitudes con cuánto esperar, servidor), *rechazado* (calm: *"No pudimos aceptar estas imágenes. Parece que no son capturas de un mensaje de tu banco o tienen contenido que no podemos guardar. Revisa que sean las capturas correctas e inténtalo otra vez."*), *todavía no disponible* (build without the API, or uploads closed). Leaving with something filled asks *Salir sin enviar*.

### 3. Backend (luca-app `apps/api`)
- `POST /v1/contributions` (multipart). Anonymous from the site (CORS only for `SITE_ORIGINS`), optional Bearer from the app. Validation: real type from the **magic bytes**, size, count, dimensions (shortest side ≥ 120 px), field lists, consent version. **Metadata stripped on the server too** (JPEG APP1–APP15 except ICC and COM; PNG text/time/eXIf chunks; WebP EXIF/XMP chunks and flags) without decoding pixels (Workers Free CPU budget).
- **Anti-abuse:** honeypot `sitio_web`; rate limit per connection (HMAC of the IP with the session secret, cleared after 30 days): 5 per hour, 15 per day; 20 per day per account; 300 per day for the whole service (then *"Estamos recibiendo muchas muestras"*); optional Cloudflare Turnstile behind the `TURNSTILE_SECRET` secret (off by default: its script is a third-party request, which the site promises not to make — owner decision 4).
- **Storage:** images in a SQLite-backed Durable Object `ContributionStore` behind a `BlobStore` port; metadata in D1 `luca-directory` (`contribution`, `contribution_image`). Why: R2 needs a payment card on the account (not added); KV allows 1,000 writes/day on Free and deletes propagate in up to 60 s; D1 rows cap at 2 MB and images would crowd the account directory's 500 MB. The Durable Object is free (5 GB SQLite on Free), strongly consistent (a delete is immediate), needs no resource to create, and matches the existing `UserVault`. Blobs are split in 1 MB parts (2 MB row cap). Binding `CONTRIB_BUCKET` (R2) is preferred automatically when added: moving to R2 is a config change.
- **Retention (daily cron):** images deleted 90 days after review (approved, rejected, used) or after 180 days unreviewed; IP hashes after 30 days; refused submissions (hashes + reason only) and *Eliminar* tombstones after 180 days.

### 4. Inadequate-content filter
- Workers AI **`@cf/cloudflare/clef-flash`** (a decision model: probabilities for yes/no questions about an image or text; ~1,000 input tokens per image ≈ US$0.00004; the free 10,000 neurons/day cover ~600 submissions/day). Questions per image: is it a bank/wallet message, sexual content, graphic violence, hate. The pasted text and note get *abusive* and *spam* questions plus a local screen (≥ 3 links, a short list of Colombian insults/slurs).
- **Rules:** any image or text ≥ 0.85 inadequate → the whole submission is **refused and nothing is stored** except each image's SHA-256 and the reason (the same file is refused again at once); ≥ 0.35, the checker down/slow (15 s), over its 4 MiB image limit or the local screen hit → **stored quarantined** (blurred in the review until tapped); *bank message* < 0.25 → stored with the flag *No parece un mensaje de banco*. The upload never fails because the checker is down.
- Thresholds are a first guess (no labelled set yet): see owner decision 5.

### 5. Roles
- D1 `user.role` = `user` (default) | `developer` | `owner`. Permissions in one map (`apps/api/src/roles.ts`): `contributions.read` (owner, developer), `contributions.review` (owner), `users.manage` (owner), `audit.read` (owner). `requirePermission()`/`requireRole()` on every admin route; the role is read from D1 on every request (a change applies at once).
- **Owner:** the Worker secret `OWNER_EMAILS` (comma-separated, never in a file) lists the owner's Google email. At sign-in a **verified** Google email (`email_verified = true`) in the list, compared case-insensitively, grants `owner` and binds the entry to that Google subject (`owner_binding`, keyed by an HMAC of the email): a later account with the same email and another subject is not granted. `scripts/api/set-role.mjs` changes roles by hand (developer, demotion, recovery) and refuses to demote the last owner.
- **Developer:** read-only access to *Muestras recibidas* (list, detail, images); no status changes, no deletes, no user management. The app shows developers the review in read-only mode.
- `GET /v1/me` → `{ userId, role, permissions }`; the app shows admin rows only when allowed; the server checks anyway.

### 6. Owner review (*Muestras recibidas*)
Perfil › *Administración* group (only for owner/developer) › *Muestras recibidas* (`06-perfil/muestras-recibidas`): filters by status (Por revisar · Aprobadas · Usadas · Rechazadas · Todas), source (Sitio · App), kind, and bank; 20 per page with *Cargar más*; empty state. Detail (`…/detalle`): images (quarantined ones blurred behind *Puede tener contenido inadecuado · Toca para ver*), flags, pasted text (Copiar), note, contact, metadata (fecha, origen, país, consentimiento, revisión automática). Actions: **Aprobar**, **Marcar como usada** (parser added), **Rechazar** (each with *Deshacer*, 8 s toast), **Eliminar** (confirm sheet: images deleted for good, text/note/contact cleared, can't be undone), *Nota de revisión*.

### 7. Admin panel (*Administración*, owner only)
- **Usuarios** (`06-perfil/administracion`): search by email, filters by role and status, 25 per page; each row: email (or *Sin correo todavía* for accounts created before this change, until their next sign-in), role, status, created, last sign-in, devices/sessions, samples sent.
- **Usuario** (`…/usuario`): the same metadata + devices (name, last seen). Actions: *Cambiar rol* (sheet; granting owner needs a confirmation), *Suspender* / *Reactivar* (suspended = sign-in, refresh, sync and uploads refused with `account_suspended`; the app shows *Tu cuenta está suspendida*), *Cerrar sesión en todos sus dispositivos* (devices and refresh tokens revoked; the backup stays), *Eliminar cuenta* (directory + end-to-end encrypted backup + linked samples; confirm sheet where the email is typed; says it can't be undone). The last active owner can't demote, suspend or delete himself; nobody suspends or deletes himself from the panel (Tu cuenta does that).
- **Registro** (`…/registro`): read-only, newest first, every admin action (who, action, target, before → after, time). Table `admin_audit` is append-only (UPDATE/DELETE refused by triggers); emails in it are masked (`t•••@example.com`).
- **Never shown or possible:** movements, balances or anything from the backup (end-to-end encrypted, keys only on phones), "ver como este usuario", passwords (Luca has none: Google/Microsoft sign-in only).
- **New stored data:** the verified sign-in email and last sign-in time in `user` (decision A1/0014 stored only the provider subject). Accounts created before show no email until their next sign-in. Covered by policy 1.3.

### 8. Privacy and publication
- Privacy policy **1.3 draft** (Recorded 2026-12-18; owner review pending): §3.6 *Muestras que nos envías* (what, why, retention, who sees it = the owner and, read-only, developers he names; Cloudflare Workers AI checks the images; deletion via privacidad@luca.web-projects.app), §3.2 adds the account email/status the operator sees, §4/§8/§10 updated. Contribution terms `aportes-1.0` in [condiciones-aportes.md](../launch/condiciones-aportes.md).
- **Not published yet:** the site's `/aportar` is built but excluded from the publish build and the nav until `CONTRIBUTIONS_LIVE` is turned on with policy 1.3; the API answers `503 closed` until `CONTRIBUTIONS_OPEN` is set. The app row shows *Todavía no disponible* while closed.

## Owner decisions (numbered, each with a recommendation)
1. Approve policy 1.3 + terms `aportes-1.0`, then open uploads (`CONTRIBUTIONS_OPEN="app,site"`, site `CONTRIBUTIONS_LIVE`). *Recommend:* yes, after reading §3.6 and the terms.
2. Retention: images 90 days after review / 180 unreviewed. *Recommend:* keep.
3. Developer role = read-only review. *Recommend:* keep; widen per permission later.
4. Turnstile on the site. *Recommend:* off until abuse appears (rate limit + honeypot + filter first); it adds a Cloudflare script to a page that promises no third-party requests.
5. Moderation thresholds 0.85 refuse / 0.35 quarantine / 0.25 not-bank. *Recommend:* keep and revisit after ~50 real samples.
6. Storing the sign-in email for the admin panel. *Recommend:* yes (needed for support and deletion requests), with policy 1.3.
7. Workers AI on the account. *Recommend:* use the free allocation; no card needed.

## Implementation status
Built on branch `contrib-samples` (2026-12-18), local tests only: API (migration 0002, endpoints, filter port with fake/real adapters, roles, admin users, audit, cron purge) with vitest; app screens checked on the web export against a local Worker; site page checked locally. Not deployed; the Clef-flash adapter was not run against the real model (the VPS's Cloudflare login lacks the `ai` scope); emulator not walked.
