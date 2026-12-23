# 0023: The first Google Play build

- **Status:** *No SMS in the first Play build* and *Lectura constante left out of it* (§3; owner, 2026-12-22, "Yes to all") are **Accepted (owner)**. Everything else here is **recorded 2026-12-22, owner review pending**. Built in luca-app branch `play-first-release`; no bundle has been built or uploaded yet.
- **Affects:** screens [`conectar-fuentes`](../../screens/01-bienvenida/elegir-cuenta/conectar-fuentes/) and [`cuentas-y-fuentes`](../../screens/06-perfil/cuentas-y-fuentes/) (state `sin-sms`), [`docs/launch/`](../launch/) (play-listing, play-console-answers, google-play-permissions). luca-app: `apps/mobile/{app.config.js,plugins/play-rules.js,plugins/with-play-release.js,scripts/build-apk.sh,scripts/check-play-manifest.mjs,src/lib/build-variant.ts}`
- **Principles checked:** P4/P7 (calm, honest: Luca never offers a source it can't read), P9 (local-first, unchanged), P12 (honest data: movements that came from SMS keep saying so).

## Context

Google Play allows `READ_SMS`/`RECEIVE_SMS` for a budgeting app only as a reviewed, temporary exception ([google-play-permissions.md](../launch/google-play-permissions.md)). A refusal would hold up the whole app, and a personal account needs 14 days of closed testing before production anyway. Test APKs sent by hand keep every feature.

## Decision

### 1. One flag, two kinds of build
`LUCA_PLAY=1` on `build-apk.sh` makes the Play bundle, for ARM phones (64 and 32 bits) and, since 0.7.13, x86_64 (some Chromebooks and the emulators): 0.7.12, without it, closed on opening on the emulator when installed from Play (2026-12-23). Each device still downloads only its own part. Without it the build is the test APK it always was. The app knows which one it is from the build itself (`extra.lucaPlay`), never from the server.

### 2. What the Play build leaves out
| Left out | Why |
| --- | --- |
| Reading SMS: both permissions, the receiver, the row, its screens, the scan, the reconnect question | Owner: first build without SMS |
| *Mantener la lectura siempre activa* (Lectura constante: the `specialUse` service, its permission, its restart after a boot) | See §3 |
| "Mostrar sobre otras apps" (`SYSTEM_ALERT_WINDOW`) | Came from Expo's template; Luca never used it |
| The *Hay una versión nueva* line | It announces APKs sent by hand; Play updates its own installs |
| The note about Android's *ajustes restringidos* | Android shows that block to apps installed from a file |
| AI on the phone | No 32-bit libraries, and still a trial |

### 3. Lectura constante: not in the first Play build (accepted by the owner on 2026-12-22)
- A `specialUse` service needs its own declaration, with a video, and Google reviews it case by case. It would add a second possible reason for refusal to a build made to have few.
- It is off by default, so no one loses something they had on by default. Notifications are still read by Android's listener, with the background check and the repair from 0019.
- The cost: on phones that close apps aggressively (Xiaomi, Oppo, some Samsung) a notification can be missed. The closed test will show how often. If testers report it, add the service in a later version with its declaration.

### 4. Copy that changes
The screens are the same; these sentences lose the word SMS. Test APKs keep the approved text.

| Where | Google Play build |
| --- | --- |
| Conectar fuentes, notice after *Importa un extracto* | Por ahora Luca lee de un extracto solo el saldo, desde Tus saldos de hoy. Conecta tu correo o tus notificaciones, o agrega movimientos a mano. |
| Usar Luca sin cuenta | Funciona casi igual: correo, notificaciones y estadísticas. Reenviar correos a Luca necesita una cuenta. |
| Primer escaneo, nothing found | Tu banco puede avisar a otro correo, o solo por SMS, que esta versión de Luca no lee. |
| Cerrar sesión | También desconectamos tu correo y pausamos la lectura de tus notificaciones; … |
| Notificaciones | Las notificaciones de tus bancos se revisan apenas llegan; … |
| Ayúdanos a leer tu banco | … mándanos capturas de sus notificaciones o correos. (and no *SMS* option) |
| Borrar todos mis datos, done | Si no vas a volver a usar Luca, quítale el acceso a tus notificaciones en los ajustes del celular, o desinstálalo. |
| Consent for your own AI key | Tus correos ni claves del banco |
| Privacidad y datos › Permisos | Notificaciones, micrófono / Sin acceso a notificaciones ni micrófono |

### 5. The bundle is checked, not trusted
The build fails when the finished bundle has a forbidden permission, an SMS receiver, a foreground service with a type, or a permission nobody has reviewed.

### 6. Moving from a test APK to Google Play
Google signs the Play app with a different key, so Android won't install it over a test APK. The person must uninstall first, and **uninstalling deletes everything Luca has on that phone**.

1. **With an account:** in *Perfil › Tu cuenta*, check that the backup is up to date and that you have your *código de recuperación*. Then uninstall, install from Google Play, choose *Ya tengo cuenta* and enter the code. Movements, accounts, categories, budgets and goals come back.
2. **Without an account:** use *Respaldar con una cuenta* first, then the steps above. *Descargar mis datos* gives a file to keep, but Luca can't load movements back from it.
3. **What doesn't come back** (it never leaves the phone): the text of the last 30 days of alerts, the connection to your email, Android permissions, the key for your statements and your own AI key. Connect them again.
4. **SMS:** movements read from SMS stay. New ones aren't read on that phone.

Never uninstall before step 1 is confirmed. The owner's phone goes last, after a tester has done it once.

## Consequences
- AV Villas and Transfiya reach Luca only by SMS today, so the store listing doesn't name them.
- The published privacy policy (1.3) describes SMS reading. It isn't false (test APKs do it), but it should say the Play version doesn't: see the owner decisions in [play-console-answers.md](../launch/play-console-answers.md).
- When SMS comes to Play: remove the two permissions and the receiver from `play-rules.js`, turn `sms` on in `build-variant.ts`, and send the declaration in google-play-permissions.md.
