# Alert access: what Luca can read, on which platform, and the fallbacks

> Decision record for the three access risks listed in [`description.md`](description.md#open-considerations). It covers what each platform and provider allows, what that changes in the design, and the fallback screens. Research date: 2026-12-14. Policies change, so re-check every source before building. **Nothing here is legal advice.** The Ley 1581 and open-finance points need a lawyer's review.

> **Android first (decision A3):** version 1 ships on Android. The iPhone column below is the plan for the later iPhone release.

## Summary

| Channel | Android | iPhone | Works offline (no account) | Main risk | Fallback |
| --- | --- | --- | --- | --- | --- |
| Email: Gmail | ✅ Gmail API, read-only | ✅ | ✅ | Google restricted-scope verification | Statement import, forwarding |
| Email: Outlook / Hotmail | ✅ Microsoft Graph `Mail.Read` | ✅ | ✅ | Publisher verification; some work tenants block user consent | Same |
| Email: other (Yahoo, iCloud, work mail) | ✅ IMAP + app password | ✅ | ✅ | User has to create an app password | Forwarding (account only) |
| Bank SMS | ✅ Play "SMS-based money management" exception | ⚠️ Apple Shortcuts automation (needs a spike) | ✅ | Play review can refuse | Notifications, email, import |
| App notifications (Nequi, DaviPlata…) | ✅ Notification access | ❌ Not possible | ✅ | Wallets change notification wording | Email, import |
| Bank statement import (PDF, Excel, CSV) | ✅ | ✅ | ✅ | Each bank's format differs | None needed; this is the fallback |
| Open finance (direct bank connection) | 🔜 | 🔜 | ❌ (needs a server) | Not available yet; receiver requirements unclear | n/a |

**Design consequence:** no single channel is required. Onboarding asks for **at least one** source, and every platform has at least two that are always possible: email (Gmail or Outlook first, other providers through IMAP) and statement import.

## 1. Gmail: keep mail on the phone

- Reading Gmail needs a **restricted scope** such as `gmail.readonly`. That means Google's OAuth verification for every public app: brand verification, a justification for the scope, and a demo video.
- An **annual third-party security assessment (CASA)** is required for "every app that requests access to Google users' restricted data **and has the ability to access data from or through a third-party server**" ([Google: restricted scope verification](https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification), [annual recertification](https://support.google.com/cloud/answer/13463816)).
- **Decision:** Luca reads Gmail **only on the phone**. The OAuth token stays in the device keystore, mail never passes through Luca's servers, and only the resulting movements are backed up (end-to-end encrypted, for users with an account). This matches the privacy promise and is the strongest case for not needing CASA. **But Google's own pages disagree** (checked 2026-12-15): the developer docs tie CASA to third-party servers, while the Cloud Help Center says apps requesting restricted scopes "must undergo an annual security assessment", and Google's data rules also cover data *derived* from Gmail, which in account mode reaches the (encrypted) backup. **Budget for a CASA Tier 2 assessment** and argue the on-phone case. A second risk: a budgeting app may not fit Gmail's allowed uses cleanly (the closest is "reporting or monitoring services"). Full draft and sources: [`docs/launch/gmail-oauth-verification.md`](../launch/gmail-oauth-verification.md).
- **Scope:** request the narrowest scope that works (`gmail.readonly`, searching only known bank senders). Never request `https://mail.google.com/` (full access).
- **Screens:** [`conectar-correo`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/conectar-correo/) already promises read-only access, bank senders only, and no sending or deleting. That promise must stay true to the scope actually requested. Because Google's own consent text ("ver tus mensajes de correo electrónico") sounds broader, a sheet explains it **before** the Google dialog (state `antes-de-google`), added after the [expert review](../research/expert-review-round-1.md).

## 2. Outlook and other mail

- **Outlook / Hotmail:** Microsoft Graph delegated `Mail.Read` works with personal Microsoft accounts. Become a **verified publisher**, because unverified apps can be blocked by user-consent settings in work and school tenants ([Graph permissions overview](https://learn.microsoft.com/en-us/graph/permissions-overview)).
- **Yahoo, iCloud, work mail:** IMAP on the phone with an **app password** the user creates with their mail provider. It is not their mail password and not a bank password, and it is stored encrypted on the device. This works in offline mode. Screen: [`otro-correo`, state `desde-celular`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/conectar-correo/otro-correo/).
- **Forwarding to a personal Luca address** (for example `laura.m7k2@alertas.web-projects.app`) is the "just works" option for any provider. It **requires an account** and mail **does pass through Luca's servers**. The screen says so before the user commits: forwarded alerts are parsed, deleted right away, and only the encrypted movement is kept. Offline users see why it isn't available and are offered the phone option (state `reenvio-sin-cuenta`).

## 3. Android SMS: plan for Play review

- Google Play restricts SMS permissions. "**SMS-based money management**: apps that track and manage budget" is an explicitly listed exception for `READ_SMS` and `RECEIVE_SMS`, "subject to Google Play review and approval" ([Play Console Help: SMS and Call Log permissions](https://support.google.com/googleplay/android-developer/answer/10208820)).
- **Requirements for the design:**
  - Money management must be the app's **core function**. It is.
  - Show a **prominent in-app disclosure before the system dialog**. That is [`permiso-sms`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/permiso-sms/), with an example alert a parser really reads and every point of the Play disclosure draft (`docs/launch/google-play-permissions.md` §3.1; *Aceptar* / *Ahora no*; owner 2026-12-18).
  - The app must keep working when SMS is refused. The `denegado` state already continues without it.
- **If Play refuses:** ship without the SMS permission. Remove the SMS row from Conectar fuentes and rely on notifications, email and import. The screens need no other change.

## 4. Android notifications

- Notification access (`NotificationListenerService`) is a special access the user grants in system settings. It isn't a Play-restricted permission like SMS, but it still needs the same prominent disclosure, and Luca must only process notifications from financial apps. Screen: [`permiso-notificaciones`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/permiso-notificaciones/).
- **Built (2026-12-15, luca-app `apps/mobile/modules/luca-alerts`):** a Kotlin `NotificationListenerService` limited to a package allowlist of bank and wallet apps, and an `SMS_RECEIVED` receiver plus an inbox reader for the scan range. Both drop people's numbers (7+ digits) before storing; the JS side drops one-time codes, sign-in messages and promotions before the inbox (`@luca/app` `isBankSms` / `isBankNotification`). Captured alerts wait in an app-private queue until Luca drains them into the encrypted inbox: since 2026-12-16 a Headless JS task does it as soon as an alert is queued, even with Luca closed, and a periodic background check (every 15–30 min, which also reads new bank email from the connected mailboxes) catches what it missed ([0013](../decisions/0013-local-notifications.md), *Background checks*).
- **On the owner's phone (2026-12-15):** 1 213 non-personal SMS → 221 kept as bank messages, 102 understood by the current parsers; the rest are declined/pending/credit offers that the pipeline ignores. The notifications in the bar were all promotions then; the first money notifications arrived on 2026-12-16 (next point).
- **First real money notifications (owner's phone, 2026-12-16, read over ADB from the bar, bank apps only, anonymized):** Lulo *"¡Envío con Bre-B exitoso! 💸"* / *"$78,500 a NOMBRE APELLIDO. Y lo mejor, ¡tu plata llegó de una!"* and Nequi *"Te enviaron plata por Bre-B"* / *"Te enviaron $78.500. Entra a tu app y revisa tu saldo."* (the same transfer between his own accounts), plus a Rappi *"50% OFF … T&C"* promotion. Parsers `lulo.notification` and `nequi.notification` (luca-app `@luca/parsers`) read the first two, which pair as a transfer between your accounts; the promotion is dropped before the inbox. Bancolombia and Davivienda apps are installed but showed no money notification yet.
- **Sideloaded installs can't get notification access from the phone (Android 13+, found 2026-12-16):** *Aceptar e ir a Ajustes* (was *Permitir*) opens the system list, and tapping Luca shows *"Restricted setting — For your security, this setting is currently unavailable"*, because the app wasn't installed from a store. Play installs aren't affected. Testers unblock it in *Ajustes › Aplicaciones › Luca › ⋮ › Permitir ajustes restringidos*, or over ADB (`cmd notification allow_listener co.luca.app/co.luca.alerts.LucaNotificationListener`, used on the owner's phone). The *permiso-notificaciones* screen now explains it when access is still off after returning from settings (`denegado`, audit PH-3).
- **Risk:** wallets (Nequi, DaviPlata) change their notification text. Parsers need versioned templates per sender and a "Para revisar" path when parsing fails, never silent guesses.
- **Money sent from Nequi was missed (owner, 2026-12-18):** Nequi's *"Envío de plata exitoso"* / *"Te contamos que el envío de plata por $10 fue exitoso…"* passed the filter but the Nequi reader only knew money in, so the alert was settled as "no money moved" and never shown. [Decision 0019](../decisions/0019-unknown-alert-formats-and-own-transfers.md): that format now has an exact reader, any bank SMS/notification no reader understands is inferred from its words (always a draft in Por revisar), and transfers between the user's own accounts are linked and confirmed. **Public research on notification texts** (2026-12-18, sources, dates and trust levels): luca-app `docs/research/bank-notification-formats.md`. Few banks publish exact texts: Bre-Check's bank-by-bank table quotes DaviPlata (*"Recibiste Plata de otra entidad usando Llaves"*, no amount) and Nu (*"Recibiste 1,00 en tu cuenta"*, *"Te llegó dinero de [nombre] con tu llave"*); Lulo's help centre says its app notifies deposits, transfers and card purchases; nothing public quotes Nequi's money-out text. Web wording only shapes the inference and its tests; exact readers still need a real alert.
- **Nequi money in from another person (owner's screenshot, 2026-12-18):** title *"Envío"*, text *"NOMBRE APELLIDO te envió 1, ¡lo mejor!"* ($1 from another Nequi user; the amount has no `$`). It was settled as "no money moved"; `nequi.notification` v3 reads it as income with the sender as the person, and the re-read on app open recovers the kept alert ([0019 addendum 2026-12-19](../decisions/0019-unknown-alert-formats-and-own-transfers.md#addendum-2026-12-19-nequis-money-in-from-another-person), owner review pending).
- **The same Lulo $100.000 counted twice after an update (owner, 2026-12-19):** 0.7.2 saved it from Lulo's email; 0.7.3 re-read the kept Lulo push it couldn't read, only inferred it (titled *Lulo Bank*), and de-duplication missed it because it only matches another channel within 10 minutes. Re-read and inferred readings now match a saved movement of the same amount, bank and kind from any channel (24 h for re-reads), inferred money in is titled with the person, and a repair on app open moves copies already saved to *Movimientos que quitaste* ([0019 addendum 2026-12-19, duplicates](../decisions/0019-unknown-alert-formats-and-own-transfers.md#addendum-2026-12-19-duplicates-from-re-read-and-inferred-alerts)).

## 5. iPhone: email first, then Shortcuts and import

- iOS doesn't let third-party apps read SMS, other apps' notifications or the Mail app. On iPhone, Luca relies on:
  1. **Email** (recommended row).
  2. **Statement import** from PDF, Excel or CSV (the app reads the balance of a PDF for now: `importar-extracto#elegir-saldo`, decision 0008). Screen: [`importar-extracto`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/importar-extracto/), including password-protected PDFs (Colombian banks often use the cédula). The copy says it's the file's password, used once and never stored.
  3. **Bank SMS through Apple Shortcuts** (personal automation, "Message" trigger filtered by the bank's sender, "Run immediately", passing the text to a Luca App Intent). Screen: [`atajo-iphone`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/atajo-iphone/).
- ⚠️ **The Shortcuts route needs a technical spike before it's promised.** Confirm on current iOS that the Message trigger runs without asking each time, that the App Intent receives the message text, and that it holds up in App Review. If it fails, drop the row; email and import still cover the iPhone.

## 6. Open finance (later)

- Colombia made open finance **mandatory** with **Decreto 0368 of 7 April 2026**, replacing the voluntary scheme of Decreto 1297 of 2022. Supervised entities must share customer data with authorised third-party receivers within **12 months** (extendable by 6) after the Superintendencia Financiera publishes the technical standards. Consent is two-layer: the receiver asks the user, and the bank confirms with the user ([Forbes Colombia, 10 Apr 2026](https://forbes.co/2026/04/10/economia-y-finanzas/colombia-obligara-a-todos-los-bancos-a-compartir-datos-de-clientes)).
- **Not designed yet, on purpose.** The standards and the requirements to become a receiver (including whether a non-supervised app can be one) aren't settled. When they are, it becomes a new source row ("Conectar con tu banco") that needs an account, since it goes through a server. Re-check in 2027.

## 7. What real alerts showed (2026-12-15)

From the owner's own phone (SMS) and Gmail, read once with consent and anonymized into the app's parser fixtures (`luca-app/packages/parsers/fixtures`):

- **RappiCard sends purchases only by email** ("RappiCard - Resumen de transacción", `noreply@rappicard.co`); its SMS are promotions. Without the email source Luca can't see RappiCard purchases, which confirms email as the recommended first source.
- **Paying RappiCard from Lulo** arrives as two emails seconds apart: Lulo's "Pago PSE exitoso" to **"Banco Davivienda Sa"** (RappiCard's issuer, not "RappiCard") and RappiCard's "Comprobante de pago". Only the pair (same amount, minutes apart) shows it's a card payment, so Luca must match them, never categorize the PSE line on its own (decision 0003).
- **Lulo, Nequi and Davivienda send most movements by email too**, Davivienda by SMS as well (same fields). AV Villas and Lulo card purchases come by SMS.
- Alerts that move no money are common and must be ignored: declined or rejected purchases, failed PSE and Bre-B, failed automatic debits, zero-amount card holds, and Transfiya transfers still waiting to be accepted.
- A purchase and an unrelated deposit can share the same amount minutes apart, so card purchases are never matched as transfers.

### Declined, rejected and failed transactions (owner report, 2026-12-16)
A real Lulo email, *"Compra rechazada en CONTABO\* HOLD ONLY por $23,116.50"*, showed up as a −$23.117 movement. No money moves in a declined, rejected or failed transaction, so for **every channel** (email, SMS, app notification), and whether or not a parser knows the format, the pipeline now drops these alerts before parsing: they never become a movement or a Por revisar item, and the alert is settled `ignored` / `declined`. Wording matched: *rechazada, declinada, fallida, denegada, no fue aprobada/procesada, no exitosa, no se pudo realizar*. Movements that an older version saved from such alerts move to *Movimientos que quitaste* when the app opens (recoverable).

### One purchase, two channels, an hour apart (owner report, 2026-12-16)
Lulo sent the SMS for a recurring Contabo charge at 1:52 a. m. and the email about it after 3:00 a. m. Luca dated each movement by when its alert arrived, so the 10-minute cross-channel check didn't see one purchase and saved it twice. Rule: a movement's time is **when the bank says it happened** (the alert's *Fecha … Hora …*, Colombia time) whenever the alert states it and the date is plausible (not after arrival, at most 3 days before); otherwise when the alert arrived. Duplicates across channels are matched on that time. Copies saved by older versions are moved to *Movimientos que quitaste* when the app opens (recoverable). Same report: a merchant called *CONTABO\* HOLD ONLY* that the bank approved is a real charge; only declined wording drops an alert (previous section).

## Open items (owner: product)

- [ ] Google OAuth verification for `gmail.readonly` with on-device processing; get a written answer on CASA.
- [ ] Microsoft publisher verification.
- [ ] Play SMS declaration form and disclosure video; test build with SMS removed.
- [ ] iOS Shortcuts spike (half a day).
- [ ] Statement parsers: top 5 banks and wallets first (Bancolombia, Nequi, Davivienda/DaviPlata, AV Villas, Lulo Bank). **Partly done (2026-12-16):** 9 readers built from real statements (Nu account and card, RappiCard, RappiPay, AV Villas account and card, Davivienda, Nequi, Global66; luca-app `packages/parsers/statement-fixtures`); Bancolombia, DaviPlata and Lulo Bank wait for real samples.
- [ ] Lawyer review: Ley 1581 consent for forwarding and cloud AI, and the open-finance receiver path.
