# Google Play: Permissions Declaration (SMS), Notification access, and Data safety

**Status:** DRAFT for the owner to review. Nothing has been submitted. Sources were checked on 2026-12-15.

> **Not for the first Google Play build.** That build ships without SMS and without *Lectura constante* ([decision 0023](../decisions/0023-first-google-play-build.md)), so §1, §2, §3.1, §4 and §5.3 wait for a later version. For the first build use [play-console-answers.md](play-console-answers.md); its Data safety answers replace §6. The texts in §3 are still the ones the app shows.

---

## 1. Current policy text (quoted)

Source: *Use of SMS or Call Log permission groups* — https://support.google.com/googleplay/android-developer/answer/10208820

> "Google Play may provide a **temporary exception** to apps that aren't Default SMS, Phone, or Assistant handlers when:
> Use of the permission enables the core app functionality listed in the following table and
> there's currently no alternative method to provide the core functionality."

Row of the exceptions table that applies to Luca:

> | Use | Eligible permissions |
> |---|---|
> | **SMS-based money management** — *For example, apps that track and manage budget* | READ_SMS, RECEIVE_MMS, RECEIVE_SMS, RECEIVE_WAP_PUSH |
>
> "1 Subject to Google Play review and approval."

Other conditions on the same page that Luca must meet:

> "Only access Call Log or SMS permissions when your app falls within permitted uses and only to enable your app's critical core functionality. Think of core functionality as the main purpose of your app … Without which, the app is broken or rendered unusable. Make sure that your app's description prominently documents and promotes its core feature(s)."

> "Spyware Policy – … For example, **personal loans or budgeting apps may not exfiltrate or share non-financial or personal SMS history of a user.**"

> "If you change the way your app uses these restricted permissions, you must submit the Permissions Declaration Form again …"

Also on that page:
- An "Upcoming policy" banner announces changes **effective January 27, 2027**. The preview is at https://support.google.com/googleplay/android-developer/answer/17225965.
- In the preview, the *SMS-based money management* row is **unchanged** (same permissions, same example). The announced change concerns READ_CALL_LOG for call-based account verification, which does not affect Luca.
- "SMS translation", "SMS and contacts management" and "SMS or phone notification enhancement and alerts" are listed as **invalid** use cases when the app is not the default handler. Do not describe Luca's SMS feature in those terms.

How to declare: *Declare permissions for your app* — https://support.google.com/googleplay/android-developer/answer/9214102

### Which permissions to request

- Request only **RECEIVE_SMS** (real-time alerts) and **READ_SMS** (back-fill of past bank SMS when the user turns the source on or scans, and, on each app open, recovery of bank SMS from the last 7 days that the phone received but did not deliver to Luca while it was closed — 0019 addendum 2026-12-21).
- Do **not** request SEND_SMS, WRITE_SMS, RECEIVE_MMS or RECEIVE_WAP_PUSH. Bank alerts are plain SMS. Leave out anything Luca does not use.
- Make sure no SDK merges extra SMS permissions into the final manifest (`tools:node="remove"`).

---

## 2. Draft answers for the Permissions Declaration Form

> Play Console → App content → Sensitive app permissions → SMS and Call Log permissions. Field labels may vary slightly in the console.

**Core functionality (select):** *SMS-based money management*

**Describe your app's core functionality (English draft):**

> Luca is a personal-finance and budgeting app for users in Colombia. Its core feature is automatic expense and income tracking. Colombian banks and wallets (Davivienda, Nequi, AV Villas, Lulo Bank, Transfiya transfers and others) notify every card purchase, transfer and deposit by SMS. Luca reads those transaction SMS on the device, extracts amount, merchant, date, account and type, and records the movement in the user's budget automatically. Without SMS access, users of banks that send alerts only by SMS would have to type every movement by hand, and the app's main promise (automatic budget tracking) would not work for them.

**Why do you need READ_SMS / RECEIVE_SMS?**

> - RECEIVE_SMS: to detect a new bank transaction SMS the moment it arrives and add it to the user's budget in real time.
> - READ_SMS: to import past bank transaction SMS when the user enables the "Bank SMS" source, so their budget starts with their recent history, and, when the app is opened, to pick up bank transaction SMS from the last 7 days that the phone received while the app was closed but did not deliver to it (some phones stop background apps).
> - Messages are filtered on the device against a list of known bank/wallet sender IDs and short codes. All other SMS (personal, OTP, promotional) are ignored and never stored.
> - Parsing happens entirely on the device. SMS content is never sent to Luca's servers or to any third party. The text of bank alerts is kept encrypted on the device for 30 days (to show the user where a movement came from), then deleted; it is excluded from backups. The extracted movement is stored in an encrypted local database (SQLCipher). If the user creates an account, movements are included only in an end-to-end encrypted backup that Luca cannot read.
> - Luca never sends SMS, never reads or stores OTP codes, never moves money, and has no ads or analytics on financial data.

**Is there an alternative?**

> The SMS Retriever and SMS User Consent APIs only cover one-time verification codes for the app's own messages. They cannot receive third-party bank transaction alerts. Colombian banks do not offer a public consumer API for transaction history, and Luca never asks for bank credentials. SMS is the only way many users receive these alerts, so there is no alternative method to provide this core feature. Luca also offers email reading and wallet-notification reading as separate, optional sources. However, many banks (for example, for prepaid or debit products) alert only by SMS.

**User-facing feature location:**

> Onboarding → "Conecta tus fuentes" → "SMS de tu banco". Also: Perfil → Cuentas y fuentes → SMS. Users can turn it off at any time, and the app keeps working with the other sources and manual/voice entry.

**Video link:** [UNLISTED YOUTUBE URL] (see §4)

**APK exceptions field:** leave empty. That exception covers only APKs published before 2019-01-01.

**Store listing:** the short and full description must **prominently** say that Luca tracks spending automatically from bank SMS/email/notification alerts. This is required by the "prominently documents and promotes" text above.

---

## 3. In-app prominent disclosure (Spanish)

Requirements: *User Data* policy → "Prominent Disclosure & Consent Requirement" (https://support.google.com/googleplay/android-developer/answer/10144311) and *Best practices for prominent disclosure* (https://support.google.com/googleplay/android-developer/answer/11150561). In summary:

- Show it in-app, during normal use, **immediately before** the runtime permission request.
- Describe what data is accessed and how it is used or shared.
- Require an affirmative action (not back/tap-away), with no auto-dismiss.
- Keep it separate from unrelated disclosures.
- Write at a 13-year-old reading level.
- Offer at least two options (accept / decline). Prefer the label "Aceptar" to "Permitir acceso" or "Entendido".
- Use the app's own colors and styling, not something that looks like a system dialog.

### 3.1 SMS screen (shown just before the Android READ_SMS/RECEIVE_SMS dialog)

Designed and built as [`permiso-sms`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/permiso-sms/) (owner, 2026-12-18): every point below, the example SMS a parser really reads, *Aceptar* / *Ahora no*, back = *Ahora no*. The text below is the screen's copy.

> **Registra tus gastos con los SMS de tu banco**
>
> Luca lee los **SMS que te mandan tus bancos y billeteras** (por ejemplo Davivienda, AV Villas o Nequi) para **anotar automáticamente tus compras, pagos y transferencias**, también cuando no tienes Luca abierta. Cuando buscas movimientos, también revisa los SMS de tus bancos que ya tienes, en las fechas que elijas.
>
> *(Ejemplo: «DAVIVIENDA . Descuento $42,900, Cta de Ahorros \*4821,Hora 13:24,Lugar RAPPI.» — Así se ve una alerta que Luca entiende)*
>
> - Solo leemos mensajes de **remitentes bancarios conocidos**. Tus SMS personales, los códigos de verificación y la publicidad **se ignoran y no se guardan**.
> - De cada alerta tomamos el **monto, el comercio, la fecha, la cuenta y el tipo de movimiento**. El texto del SMS se guarda cifrado en tu celular **30 días**, para mostrarte de dónde salió cada movimiento, y luego se borra.
> - Todo pasa **dentro de tu celular**. Tus SMS **no se envían** a Luca ni a nadie más. Si creas una cuenta, solo tus movimientos van a tu copia cifrada, que nadie más puede leer.
> - Luca **nunca** envía SMS, **nunca** te pide claves del banco y **nunca** mueve tu plata.
> - Puedes apagarlo cuando quieras en *Perfil > Cuentas y fuentes*.
>
> Más detalles en nuestra Política de privacidad.
>
> [ **Aceptar** ]  [ Ahora no ]

### 3.2 Notification-access screen (shown before sending the user to the system "Acceso a notificaciones" settings)

Designed and built as [`permiso-notificaciones`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/permiso-notificaciones/) (owner, 2026-12-18). Changes from the first draft, so the screen only claims what is true: the examples are the apps with notification parsers today (Nequi, Lulo Bank; DaviPlata has none yet), a line says what happens to notifications Luca can't read yet (it asks), and the account's encrypted copy is named.

> **Registra tus pagos con las notificaciones de tus billeteras**
>
> Luca lee las **notificaciones de las apps financieras** que tienes instaladas (por ejemplo Nequi o Lulo Bank) para **anotar automáticamente tus movimientos**, también cuando no tienes Luca abierta. Los pagos que ya sabe leer los guarda al instante; por los demás te pregunta.
>
> *(Ejemplo: Nequi · «Te enviaron plata por Bre-B» — «Te enviaron $45.000. Entra a tu app y revisa tu saldo.» — Así se ve una notificación que Luca entiende)*
>
> - Android le dará a Luca acceso a tus notificaciones. Luca **solo procesa las de apps financieras** que reconoce. Las demás (chats, redes sociales, correos, códigos) **se ignoran de inmediato y no se guardan**.
> - De cada notificación tomamos el **monto, el comercio, la fecha y el tipo de movimiento**. Su texto se guarda cifrado en tu celular **30 días** y luego se borra.
> - Todo pasa **dentro de tu celular**. Tus notificaciones **no se envían** a Luca ni a nadie más. Si creas una cuenta, solo tus movimientos van a tu copia cifrada, que nadie más puede leer.
> - Luca **no responde, no borra y no cambia** tus notificaciones.
>
> En la siguiente pantalla busca **Luca** y activa el permiso. Puedes quitarlo cuando quieras en *Perfil > Cuentas y fuentes*.
>
> Más detalles en nuestra Política de privacidad.
>
> [ **Aceptar e ir a Ajustes** ]  [ Ahora no ]

### 3.3 Email connection screen (before the Google/Microsoft OAuth screen)

> **Conecta tu correo para leer las alertas de tu banco**
>
> Luca se conecta a tu correo **en modo solo lectura** para encontrar las **alertas de tus bancos y billeteras** y anotar tus movimientos automáticamente.
>
> - Solo procesamos correos de **remitentes financieros conocidos**. El resto no se abre ni se guarda.
> - La conexión se hace **desde tu celular**. Tus correos **no pasan por los servidores de Luca** y nunca se envían a una IA en la nube.
> - Luca no envía, no borra y no modifica correos.
>
> Puedes desconectarlo cuando quieras.
>
> [ **Aceptar y continuar con Google** ]  [ Ahora no ]

### 3.4 "Gratis en la nube" AI consent (only shown when the user picks this option)

> **IA gratis en la nube**
>
> Para entender lo que dices o escribes ("gasté 20 mil en almuerzo"), Luca enviará **solo ese texto o audio** a **Groq, Inc. (Estados Unidos)**, a través de un servidor de Luca que **no guarda** la solicitud.
>
> **Nunca** se envían tus correos, tus SMS, tus extractos ni claves.
>
> Si prefieres que nada salga de tu celular, elige "En el celular".
>
> [ **Aceptar** ]  [ Elegir otra opción ]

### Behavior when the user declines

- Declining hides the source, and the app keeps working with the other sources and manual/voice entry.
- The user can re-open the screen from *Perfil > Cuentas y fuentes*.
- If the user declines several times, don't ask again (avoid "consent fatigue").

---

## 4. Video demo checklist (Permissions Declaration Form)

Video requirements come from https://support.google.com/googleplay/android-developer/answer/11150561. Host it as an unlisted YouTube video, or on Google Drive as MP4.

- [ ] Real device, current release build, the same package name as the submission.
- [ ] Open the app from the launcher.
- [ ] Walk through onboarding to "Conecta tus fuentes" → "SMS de tu banco".
- [ ] Show the **full** prominent disclosure. Scroll slowly if needed, and add English captions translating the Spanish text.
- [ ] **Decline path:** tap "Ahora no", show the app still works (manual entry), then re-open the disclosure from *Perfil > Cuentas y fuentes*.
- [ ] **Accept path:** tap "Aceptar", then the Android system permission dialog, then "Allow".
- [ ] Send a test bank SMS from a known bank sender (or show one arriving). The movement appears in the budget within seconds. Narrate or caption: "parsed on device; SMS content never leaves the phone".
- [ ] Show the one-time import of past bank SMS.
- [ ] Show that a personal SMS and an OTP SMS are **ignored**: they do not appear anywhere in Luca.
- [ ] Show *Perfil > Cuentas y fuentes > SMS → Desactivar*.
- [ ] Repeat a short version for notification access: disclosure, system settings toggle, a Nequi notification creating a movement, and a WhatsApp notification being ignored.
- [ ] Keep it to about 2–4 minutes, with English captions or voice-over.

---

## 5. NotificationListenerService — policy notes

- **No dedicated Play declaration form exists** for `BIND_NOTIFICATION_LISTENER_SERVICE`. As of 2026-12-15, the *Permissions and APIs that Access Sensitive Information* policy (https://support.google.com/googleplay/android-developer/answer/9888170) has specific sections for SMS/Call Log, Accessibility, All-files, Exact alarm, Full-screen intent, etc., but not for notification listeners. *Uncertain:* reviewers can still ask about it. Treat it as restricted-in-practice.
- The rules that apply are general:
  - **User Data policy:** prominent disclosure and affirmative consent, because data is accessed in the background (https://support.google.com/googleplay/android-developer/answer/10144311).
  - **Spyware / Stalkerware:** no exfiltration of non-financial notifications.
  - The data must be used only for the disclosed feature.
- Implementation rules that support compliance:
  - Filter by package name against an allowlist of financial apps as the first step in `onNotificationPosted`. Drop everything else without logging it.
  - Never cancel, snooze or reply to notifications.
  - Store bank/wallet notification text only on the device, encrypted, for 30 days (decision 0004), excluded from backups. Never store text from other apps.
- **Android 15+ OTP redaction:** notifications that contain OTPs are redacted for "untrusted" notification listeners (https://developer.android.com/about/versions/15/behavior-changes-all). This is fine for Luca, which doesn't need OTPs. Say so in reviews.
- **Restricted settings:** for sideloaded APKs, Android blocks enabling notification access until the user allows "restricted settings". Play-installed apps are not affected. This only matters for beta testers who get a sideloaded APK.
- Declare in the Data safety form that the app accesses notification content **only on device** (see §6).

### 5.1 Luca's own notifications (POST_NOTIFICATIONS, no exact alarms)

- Luca's notices (budget past its alert or limit, card payment and cut-off, loan reminders; [decision 0013](../decisions/0013-local-notifications.md)) are **local notifications** built and scheduled on the phone. No push server, no Firebase Cloud Messaging, nothing leaves the phone.
- Permissions in the manifest (merged from expo-notifications): `POST_NOTIFICATIONS` (Android 13+ runtime permission; Luca asks only when the user turns on a notice type or a budget alert, or when a scan goes to the background) and `RECEIVE_BOOT_COMPLETED` (keeps scheduled reminders after a restart). Neither has a Play declaration form.
- **No `SCHEDULE_EXACT_ALARM` / `USE_EXACT_ALARM`:** reminders are scheduled best effort (inexact), so the *Exact alarm* policy section doesn't apply. Requesting either later would need the Play declaration (only alarm/calendar apps qualify for `USE_EXACT_ALARM`). Keep them out of the final manifest (`tools:node="remove"` if an SDK adds them).
- Data safety: nothing to declare for notifications (processed on the device only).
- **Lock screen (decision 0013 addendum 2026-12-18, owner: all on by default).** Every movement Luca records by itself now posts a notification with its amount and merchant (*Gastaste $42.900 en Rappi · Davivienda*), and by default Android shows it on the lock screen (channel visibility public). Two controls hide it: *Ocultar montos* (no figures in any notification) and, per type, *Montos en la pantalla bloqueada* off (channel visibility private: a locked phone shows only Luca's neutral line for that type, e.g. *Luca registró un movimiento* · *Desbloquea para verlo.*, through `Notification.publicVersion` added by the `luca-alerts` module; no new permission). Public-by-default was confirmed by the owner 2026-12-18 (N1); the next privacy-policy version must say it (policy review note 6e; in the 1.4 draft, section 2).
- Channels: one Android channel per notice type and style (`luca.<type>.v<gen>-<hash>`); vibration patterns are set on the channel. `VIBRATE` (a normal install-time permission, no prompt, no declaration) is already in the merged manifest from expo-haptics (decision 0017). No new permission.

### 5.2 Background checks with Luca closed (WAKE_LOCK, WorkManager; no foreground service)

- Since 2026-12-16 ([decision 0013](../decisions/0013-local-notifications.md), *Background checks*) a bank SMS or bank-app notification that the readers queue starts a short **Headless JS task** (React Native `HeadlessJsTaskService`, ≤ 60 s) that saves it on the phone and posts any budget notice; a **periodic background check** (`expo-background-task` = Android WorkManager, ≥ 15 min, only with a network) catches what was missed, refreshes reminders and reads new bank emails from the connected mailboxes (the phone calls Gmail/Graph directly, as in a scan; switch *Revisar mi correo en segundo plano*). Nothing goes to Luca's servers.
- Permissions this adds to the merged manifest: `WAKE_LOCK` (declared by Luca's `luca-alerts` module; React Native holds it only while the task runs) and, from WorkManager, `WAKE_LOCK`, `ACCESS_NETWORK_STATE`, `RECEIVE_BOOT_COMPLETED` (re-schedules the check after a restart) and `FOREGROUND_SERVICE` (WorkManager's own system service). All are normal install-time permissions: no runtime prompt. From 0.7.9 Luca itself declares a foreground service (§5.3), so `FOREGROUND_SERVICE` stays and the Play Console *Foreground service permissions* declaration applies.
- No `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, no exact alarms. The only keep-alive service is the opt-in *Lectura constante* (§5.3, off by default). On Xiaomi/Redmi/POCO the app shows a one-time guide (*Que Luca funcione en segundo plano*) that opens Luca's own app-info page so the user can turn on autostart and *Sin restricciones*; it doesn't request the battery-optimization exemption permission. Data safety: unchanged (on-device processing only).


### 5.3 *Lectura constante*: an opt-in foreground service (`specialUse`), 0.7.9

- What it is ([decision 0019 addendum 2026-12-21](../decisions/0019-unknown-alert-formats-and-own-transfers.md), design `detalle-fuente#lectura-constante`): a switch *Mantener la lectura siempre activa* in Detalle de fuente › Notificaciones, **off by default**. When the user turns it on, `co.luca.alerts.LucaKeepAliveService` runs as a foreground service with a silent, minimised notification *Luca está leyendo tus alertas* (channel *Lectura de alertas*, action *Ajustes*), so battery savers (Xiaomi/HyperOS, Huawei, Oppo, Vivo, Samsung) don't kill Luca's process and silently unbind the `NotificationListenerService` that reads the user's bank-app notifications. It does no network and no polling: on start and every ~15 min it only checks that Android still has the listener bound and, if not, asks Android to bind it again. Stopped when the user turns it off, stops reading notifications, signs out or deletes their data. A `BOOT_COMPLETED` / `MY_PACKAGE_REPLACED` receiver starts it again only when the switch is on and notification access is granted.
- Manifest: `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_SPECIAL_USE`, `RECEIVE_BOOT_COMPLETED`; `<service android:foregroundServiceType="specialUse">` with `<property android:name="android.app.PROPERTY_SPECIAL_USE_FGS_SUBTYPE" …>`.
- **Why `specialUse` and not `dataSync`:** Android's types cover media, location, calls, health, connected devices, data transfer… — keeping a notification listener bound is none of them. `dataSync` is for upload/download/backup/import work (and, targeting Android 15, is limited to 6 h per 24 h and may not start from `BOOT_COMPLETED`), so declaring it would misdescribe the service and break it. `specialUse` is the type for valid use cases the others don't cover; Play reviews the subtype text and the Console declaration.
- **Play Console declaration (App content › Foreground service permissions), draft:** *Type:* Special use. *Description:* "Optional, off by default. When the user turns on 'Mantener la lectura siempre activa' in the app's notification-source settings, a foreground service with a persistent, silent notification keeps the app's process alive so that the phone's battery manager does not silently unbind the app's NotificationListenerService, which reads the user's own bank-app notifications to record their transactions on the device. The service performs no network access and no polling; every 15 minutes it only checks that the listener is still bound and requests a rebind if it is not. The user can stop it at any time from the same switch or the notification's 'Ajustes' action." *User impact if deferred/interrupted:* "Bank notifications that arrive while the listener is unbound are missed and the user's transactions are not recorded." *Video:* record the switch on → the notification in the shade → switch off.
- Subtype text in the manifest (English, reviewed by Play): "Keeps the bank-notification listener bound: an opt-in switch keeps Luca's process alive so the phone's battery saver does not silently unbind the NotificationListenerService that reads the user's bank-app notifications. No polling, no network; only re-binds the listener when Android dropped it."
- Data safety / privacy policy: unchanged — nothing new is collected or leaves the phone (the notification has no amounts or bank names). A refusal by Android to start it is reported only as the code `fgs_start_failed`, under the opt-in crash reports (decision 0007 addendum 2026-12-21).

---

## 6. Draft Data safety form answers

Rules come from *Provide information for Google Play's Data safety section* — https://support.google.com/googleplay/android-developer/answer/10787469. Key exemptions, quoted:

> "User data accessed by your app that is only processed locally on the user's device and not sent off device does not need to be disclosed."
> "User data that is sent off device, but that is unreadable by you or anyone other than the sender and recipient as a result of end-to-end encryption does not need to be disclosed. The encrypted data must not be readable by any intermediary entity, including the developer, and only sender and recipient may have necessary keys."
> Ephemeral processing: data "only stored in memory and retained for no longer than necessary to service the specific request in real-time" must be included in the form response, but if it meets that standard it is not shown in the Data safety section on Google Play.
> Transfers to a "service provider" that processes data on the developer's behalf are not "sharing".

### 6.1 Top-level questions

| Question | Draft answer | Reason |
|---|---|---|
| Does your app collect or share any of the required user data types? | **Yes** | Crash reports (off until the user says yes in a one-time question, also without an account; decision 0007 addendum 2026-12-18) leave the device. Account mode collects email/user IDs. *Tu propia clave*, the forwarding inbox and cloud AI send data off device. |
| Is all user data collected by your app encrypted in transit? | **Yes** | HTTPS/TLS everywhere. |
| Do you provide a way for users to request that their data is deleted? | **Yes** — in-app "Borrar todo" + web URL https://luca.web-projects.app/eliminar-cuenta (drafted 2026-12-22, not live yet) | Required because the app allows account creation (https://support.google.com/googleplay/android-developer/answer/13327111). |
| Independent security review (MASA) badge | Optional — **No** for now | |

### 6.2 Data types — what to declare

| Data type (Play category) | Declare? | Collected / Shared | Purpose | Optional? | Notes |
|---|---|---|---|---|---|
| **Personal info → Email address** | Yes | Collected, not shared | Account management | Optional (only account mode) | From Google/Microsoft sign-in, stored in the D1 directory. |
| **Personal info → User IDs** | Yes | Collected, not shared | Account management | Optional | Internal user ID + provider subject. Device public keys can also be listed here. *Uncertain:* is "Device or other IDs" a better fit? Decide with the engineer. |
| **Personal info → Name** | Only if stored | Collected | Account management | Optional | [CONFIRM whether the name is stored] |
| **Financial info → Purchase history / Other financial info** | **Yes** for the **forwarding inbox** | Collected, not shared | App functionality | Optional | The Email Worker reads the forwarded email server-side, then seals the movement to the device key. The server sees plaintext briefly, so the E2EE exemption probably does **not** apply. Ephemeral for the raw email, but the parsed movement is sealed and stored. Declare it. *Uncertain.* |
| Financial info from SMS / email / notifications / statements | **No** (on-device only) | — | — | — | Processed locally. The backup is E2EE (Luca has no keys), so it is exempt. |
| **Messages → Emails** | **Yes** (forwarding inbox only) | Collected (ephemeral) | App functionality | Optional | Raw forwarded emails are processed in memory and deleted immediately. Mark "processed ephemerally = Yes". Gmail/Outlook reading on the phone is not declared because it never leaves the device. |
| Messages → SMS or MMS | **No** | — | — | — | On-device only. |
| Audio from the mic for dictation (decision 0011 addendum) | **No** | — | — | — | Android's `SpeechRecognizer` turns speech into text; on-device when available, otherwise Google's system dictation after an in-app notice. Luca never records or receives audio, only text processed on the phone. `RECORD_AUDIO` declared in the manifest. |
| **Audio → Voice or sound recordings** | **Yes** (only if "Gratis en la nube" is chosen) | Collected (ephemeral); transferred to Groq as a **service provider** → not "shared" | App functionality | Optional | Proxied, not stored. Mark ephemeral. On-device and own-key options are not declared (BYO key goes directly from phone to a provider the user chose: user-initiated). *Uncertain:* the reviewer may treat Groq as a third party. If in doubt, also tick "Shared". |
| **App activity → Other user-generated content** | **Yes** (*Tu propia clave* today; cloud AI later) | Collected; not shared (user-initiated, to the provider the user picked and named in the consent sheet) | App functionality | Optional | Only the sentence Luca's reader couldn't finish, sent from the phone straight to the user's own provider (OpenAI, Anthropic, Google, Groq, OpenRouter or a custom OpenAI-compatible server) with the user's key, after a consent that names it. For cloud AI: proxied, not stored (ephemeral). *Uncertain:* whether a user's own-key request counts as "collected"; declaring it is the safe answer. |
| On-phone AI model download (Hugging Face) | **No** | — | — | — | The phone downloads a public model file; no user data is sent (only the IP address any download exposes). Inference runs on the device. |
| Device or other IDs | Probably yes (device ID/public key in directory) | Collected | Account management | Optional | See User IDs row. |
| App info and performance → Crash logs / Diagnostics | **Yes** ([0007](../decisions/0007-crash-reports-and-backup-scope.md)) | Collected, not shared (the provider is a processor) | App functionality | Optional (off until the user opts in: a one-time question *Sí, enviar reportes* / *Ahora no*, then the switch in Perfil > Privacidad y datos; also without an account) | Stack traces, app/OS version, device model, random install id. Scrubbed on the phone with an allowlist (only error vocabulary and code survive in messages): no amounts, names, merchants, alert text or Gmail data. Native crash/ANR handlers are off, so only scrubbed events leave; switching it off stops sending at once (0007 addendum 2026-12-17). Provider: Sentry (processor). |
| Location, Contacts, Photos, Health, Web history, Installed apps | No | | | | Notification listener filtering by package name is on-device, so "Installed apps" is not collected. |

### 6.3 Security practices section

- Data is encrypted in transit: **Yes**.
- Users can request data deletion: **Yes**.
- Follows the Families Policy: **N/A** (not directed at children; 18+).

### 6.4 Financial features declaration (also on the App content page)

Source: https://support.google.com/googleplay/android-developer/answer/13849271. All apps must complete it.

- Luca offers budgeting/expense tracking only: no loans, payments, transfers, trading or credit reports.
- Options are Banking and loans / Payments and transfers / Purchase agreements / Trading and funds / Support services (Credit monitoring, Financial advice, Insurance, **Other**).
- Draft answer: **Support services → Other**, described as "Personal budgeting / expense tracking; no money movement". *Uncertain:* some budgeting apps declare "My app doesn't provide any financial features". "Other" is the more transparent choice. Owner to decide.

---

## 7. Open points

1. Make sure the forwarding inbox, cloud AI and any crash reporting match the Data safety answers **exactly** before submitting. Mismatches cause rejection.
2. A sender allowlist (bank short codes and sender IDs) must exist and be shown in the video.
3. The store listing copy must lead with automatic tracking from bank alerts.
4. The SMS exception is "temporary" and "subject to Google Play review and approval". Plan for possible rejection: the app must still work using email, notifications, statements and voice.
