# Google Play Console answers (first release, without SMS)

**Status:** DECIDED 2026-12-23. The owner left the decisions to the agent (chat), so every recommendation below applies. **In the Console since 2026-12-23:** saved: privacy policy, ads, content rating (all ages), government, financial features, health, advertising ID, category *Finanzas* with the tag *Finanzas personales*. Complete but only a draft: data safety. **Pending: access details (§3) → target audience (§5) → final save of data safety (§6)**, in that order, because each one unlocks the next. Access details can't be saved without ticking that they give *full access to every feature*, which is only true once the reviewer's account exists (decision 3). Closed test (Alpha): Colombia, the list *Probadores de Luca* (12), feedback to soporte@, build 12 as a draft. Nothing is submitted; build 0.7.12 (12), made after the quality audit, is a draft in *Prueba interna* since 2026-12-23 (it replaced 0.7.11). Answers describe the Play build of [decision 0023](../decisions/0023-first-google-play-build.md), checked against luca-app code the same day. Option names come from Google's es-419 help pages; the Console may word one slightly differently. Store texts and images: [play-listing.md](play-listing.md).

Do the screens in this order. Privacy policy, ads and app access come before target audience because Google asks for them first ([source](https://support.google.com/googleplay/android-developer/answer/9867159)).

## 1. Política de privacidad

```text
https://luca.web-projects.app/privacidad
```

The page is live (version 1.4 since 2026-12-22) and names the app, which [the User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311) accepts in place of the developer name.

## 2. Anuncios

**No, mi app no contiene anuncios.** No ad SDK and no `AD_ID` permission in the manifest ([source](https://support.google.com/googleplay/android-developer/answer/9859455)).

## 3. Detalles de acceso

Choose the option that says **part of the app is restricted**: Luca works without an account, but backup and email need a Google or Microsoft sign-in. Google wants the instructions in English, and account details for any part behind "sign in with Google" ([source](https://support.google.com/googleplay/android-developer/answer/15748846)).

Instruction name:

```text
Main features, no sign-in needed
```

Username and password: leave empty. Other instructions:

```text
No account needed. 1) Tap "Empezar", choose "Sin cuenta", tick the box, tap "Continuar sin cuenta". 2) Tap "Hacerlo después". 3) Tap the round microphone button, type: pagué 25 mil de almuerzo en efectivo. Tap "Entender", then save. It appears in Movimientos and Estadísticas. The app is in Spanish. Bank alerts are read only from Colombian bank apps and emails, so a test phone shows none.
```

For the account part, see owner decision 3.

## 4. Clasificación del contenido

Email: `soporte@luca.web-projects.app`. Category: the one for utilities, productivity, communication and **other** apps, not games and not social ([source](https://support.google.com/googleplay/android-developer/answer/9859655)).

| Question about | Answer |
| --- | --- |
| Violence, fear, sex, nudity, strong language, drugs, alcohol, tobacco | No |
| Gambling, simulated gambling, prizes in money | No |
| Users talk to each other or share content with other users | No. Samples and ideas go only to Luca's team |
| Shares the user's location with other users | No |
| Digital purchases | No |
| Web browser or search engine; news | No |

Expect the lowest rating. That is separate from the target audience.

## 5. Público objetivo y contenido

- Age group: only **Mayores de 18 años**.
- *Restricción de acceso a menores*: optional ([source](https://support.google.com/googleplay/android-developer/answer/9867159)). Recommended: leave it off for now. It can't be undone lightly, and the policy already says 18+.
- If asked whether the listing could attract children: **No**.

## 6. Seguridad de los datos

Rules used ([source](https://support.google.com/googleplay/android-developer/answer/10787469)): data that stays on the phone isn't declared; end-to-end encrypted data nobody else can read isn't declared; service providers don't count as sharing.

| First questions | Answer |
| --- | --- |
| ¿La app recopila o comparte datos del usuario? | Sí |
| ¿Se encriptan en tránsito? | Sí |
| How can people create an account? | OAuth (Google, Microsoft). No password of Luca's own |
| Account deletion link | `https://luca.web-projects.app/eliminar-cuenta` (live since 2026-12-22) |
| Can people ask to delete some data without deleting the account? | Sí: samples and ideas, by writing to privacidad@. Same link, section *Borrar solo una muestra o una idea* |

Declare these. For every row: **Recopilado: sí · Compartido: no · Procesado de forma efímera: no · Opcional: sí**.

| Data type | Purpose to tick | What it is in the code |
| --- | --- | --- |
| Dirección de correo electrónico | Administración de la cuenta | `user.email`, the verified sign-in email. Only with an account |
| ID de usuario | Administración de la cuenta | Luca's internal id and the id Google or Microsoft gives (`identity.subject`) |
| Dispositivo u otros ID | Administración de la cuenta; Análisis; Seguridad, cumplimiento y prevención de fraudes | Row per signed-in phone (`device`: brand, model, last use); random installation id in crash reports; coded IP on samples and ideas, 30 days; coded connection, IPv6 network and, if the sample is linked, account of every attempt to send one, also failed ones, 2 days (from the next API deploy) |
| Fotos | Funcionalidades de la app | Screenshots sent in *Ayúdanos a leer tu banco* and *Envíanos una idea* |
| Otro contenido generado por usuarios | Funcionalidades de la app | Text and notes in those forms; a phrase sent with the person's own AI key |
| Otra información financiera | Funcionalidades de la app | The samples are bank alerts, so they can show amounts |
| Registros de fallas | Análisis | Sentry, only after *Sí, enviar reportes* |
| Diagnóstico | Análisis | Alert-reading warnings (fixed codes and counts), phone model, Android and app version, under the same yes |

Don't declare these:

| Data type | Why not |
| --- | --- |
| Nombre | Not stored |
| Correos electrónicos (messages) | The phone reads Gmail/Outlook directly; nothing goes to Luca |
| SMS o MMS | This build has no SMS permission |
| Movements, balances, budgets | On the phone; the backup is end-to-end encrypted |
| Notification text, installed apps | On the phone only |
| Grabaciones de voz | Luca never records or receives audio. Android's recognizer turns it into text; the app warns first when that needs Google's online dictation |
| Ubicación, Contactos, Calendario, Salud, Archivos | Not used. PDF statements are opened on the phone and not kept |

**The own AI key:** the phrase goes from the phone to the provider the person chose, after a consent that names it. Google exempts that from *sharing*; it is declared as collected to be safe.

## 7. Apps gubernamentales

**No.**

## 8. Funciones financieras

Under *Servicios de asistencia*, choose **Otro** ([source](https://support.google.com/googleplay/android-developer/answer/13849271)). Leave every loan, banking, payment, credit and advice option unticked. If a description is asked for:

```text
Registro personal de gastos e ingresos y presupuestos. Luca no mueve dinero, no presta, no hace pagos, no muestra puntajes de crédito y no da asesoría financiera. La sección Préstamos es una nota personal de lo que el usuario y sus conocidos se prestan entre sí.
```

## 9. Apps de salud

**Mi app no ofrece ninguna función de salud** ([source](https://support.google.com/googleplay/android-developer/answer/14738291)).

## 10. ID de publicidad

**No**, the app doesn't use it.

## 11. Noticias

**No**, it isn't a news app.

## 12. Permissions that may be asked about

**SMS and call log:** the form shouldn't appear, because the bundle has neither permission. If it does, stop: the wrong bundle was uploaded.

**Servicios en primer plano:** the form is for services with a type ([source](https://support.google.com/googleplay/android-developer/answer/13392821)). This build has none, so it shouldn't appear. `FOREGROUND_SERVICE` alone is there for Android's WorkManager. If the Console still asks, say so before answering.

**Notification access:** Google has no form for it. The general rules apply: a clear notice in the app and consent before access ([User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311)). The app shows that notice (*Aceptar e ir a Ajustes* / *Ahora no*) right before Android's screen. If a reviewer asks:

```text
Luca is a personal expense tracker. Its core feature is recording the user's own transactions from the alerts their bank and wallet apps already show. Notification access is optional and off by default. Before opening Android's settings, a full-screen notice explains what is read, why, and where it is kept, and the user must accept it.

The listener checks the app that posted the notification first. Only a fixed list of Colombian bank and wallet apps is processed; everything else is discarded without being stored or logged. One-time codes and promotions are not stored. The text is kept encrypted on the phone for 30 days and is never sent to our servers or to third parties. Luca does not reply to, dismiss or change notifications. The user can turn it off at any time in Perfil > Cuentas y fuentes. Without it, the app still works with email, PDF statements and manual entries.
```

## 13. Store listing, then the closed test

1. *Configuración de la tienda*: category, email and website from play-listing.md.
2. *Ficha de Play Store principal*: texts, icon, feature graphic, 6 screenshots.
3. *Prueba cerrada*: country Colombia, list of tester emails, upload the bundle, release notes, send for review.
4. *Firma de apps de Play*: copy the fingerprints of **all three** keys and register them in the Google Cloud project "Luca" as Android clients for `co.luca.app`. New apps get three, and [Google says to register each one](https://support.google.com/googleplay/android-developer/answer/9842756). **Done 2026-12-22 (owner):** Android clients *Luca Play 1*, *Luca Play 2* and *Luca Play 3* in that project (client ids starting with `61284234851`). Google sign-in on a Play install not tested yet.
5. After **12 testers** have stayed in for **14 days in a row**, apply for production ([source](https://support.google.com/googleplay/android-developer/answer/14151465)). Invite 15 to 20, because someone who leaves and returns starts again at day one.

## Owner decisions

**2026-12-23:** all recommendations apply. Still needing the owner: 3 (create the reviewer's Google account and type its password in the Console). 4: the 12 testers are test users in Google Cloud (checked 2026-12-23); the reviewer's account must be added when it exists. 11 is done: screenshots 2 and 5 were not uploaded.

Mismatches with privacy policy 1.3 are marked **policy**; version 1.4 (published 2026-12-22) closes the ones marked *Done*.

1. **Page to delete the account (blocks submitting).** Google requires a web link that works without the app ([source](https://support.google.com/googleplay/android-developer/answer/13327111)); **Done:** `/eliminar-cuenta` is live since 2026-12-22; text in [eliminar-cuenta.md](eliminar-cuenta.md), requirement by requirement in [landing-page.md §11](../site/landing-page.md#11-eliminar-tu-cuenta). Paste its link when submitting.
2. **policy: wallets named for notifications.** It says *hoy, Nequi y Lulo Bank*. The code processes ten apps: Nequi, DaviPlata, Davivienda, Bancolombia (two), Lulo Bank, Nu, Rappi, AV Villas and Global66. *Recommendation:* fix in 1.4, before the closed test. This is the most important mismatch. **Done: published in 1.4.**
3. **Account for Google's reviewer.** *Recommendation:* create a Google account only for this, with invented data, and type its password and Luca's recovery code into the Console yourself. Without it, a reviewer can't see backup or Gmail.
4. **Gmail for testers.** Google sign-in in this build uses the project "Luca". While that project isn't published and verified, *recommendation:* add each tester, and the reviewer account, as a test user there (limit 100).
5. **policy: SMS.** It describes SMS reading, which this build doesn't do. *Recommendation:* add *La versión de Google Play no lee SMS* in 1.4. **Done: published in 1.4.**
6. **policy: amounts on the lock screen.** Already pending for 1.4 (review note 6e). *Recommendation:* include it in the same version. **Done: published in 1.4.**
7. **policy: messages guessed from unknown formats, and crash warnings.** The policy covers crashes, but the app also sends warnings when alert reading fails (codes and counts, same consent). *Recommendation:* add one sentence in 1.4. **Done: published in 1.4**, both points.
8. **policy: developer name.** It names you and Luca, not *Cristack - Web Projects*. Naming the app is enough for Google. *Recommendation:* add the name anyway, so people can match the store with the policy. **Done: published in 1.4.**
9. **Lectura constante.** *Recommendation:* leave it out of this first build (0023 §3). **Accepted by the owner 2026-12-22.**
10. **Otra información financiera.** *Recommendation:* declare it. It looks heavier on the store page, but leaving it out would be hard to defend, since samples are bank alerts.
11. **Bank icons in two screenshots.** Screenshot 2 shows small Nequi and Davivienda icons and screenshot 5 the Nequi icon, as the app does. Google warns against third-party logos without permission in store graphics ([source](https://support.google.com/googleplay/android-developer/answer/9866151)). *Recommendation:* leave out 2 and 5 for the first submission; the other four are enough. Add them later if you accept the risk.
