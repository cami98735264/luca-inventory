<!--
REVIEW NOTE (English, internal — remove before publishing)
Drafted 2026-12-15 from official sources (checked that day). This is a draft, not legal advice. Have a Colombian data-protection lawyer review it before publishing.

Points for the lawyer to review:
1. Who the controller is in offline mode. Ley 1581/2012 art. 2(a) excludes "bases de datos o archivos mantenidos en un ámbito exclusivamente personal o doméstico". The draft says that in offline mode the database on the user's phone is the user's own personal/household file, so Luca is not the responsable for those movements. Luca is the responsable only for the data it actually receives (account mode, forwarding inbox, cloud AI proxy). The lawyer should confirm this position.
2. Whether end-to-end-encrypted blobs that Luca cannot read are still "datos personales" in Luca's hands. The draft takes the conservative view and treats them as personal data.
3. Third parties' data inside bank alerts (for example, the name of someone who sent the user a Nequi transfer). Luca processes these on the phone only. Check whether the user's household-use exception covers them, or whether an extra notice is needed.
4. International transfer/transmission basis. The US is on the SIC's adequacy list (Circular Externa 005/2017, num. 3.2). The draft also asks for express authorization (Ley 1581 art. 26(a)) and relies on processor contracts (Decreto 1377/2013 arts. 24-25; Decreto 1074/2015 art. 2.2.2.25.5.1 and following). Check (a) whether Circular 005/2017 is still the current list, (b) whether to adopt the RIPD model clauses under SIC Circular Externa 003 de 2025 (reported by Olarte Moure, https://olartemoure.com/transferencias-internacionales-datos/ — the circular itself was NOT verified from the SIC site), and (c) which compiled article of Decreto 1074 now carries art. 25 of Decreto 1377. The DIAN normograma marks art. 25 as "no compilado".
5. Minimum age. The draft limits use to people 18+ (Ley 1581 art. 7; Decreto 1377 art. 12). Confirm this, or design a guardian-authorization flow instead.
6. Retention periods. The values in §10 are proposals; the owner needs to confirm them.
6b. Crash reports (decision 0007, 2026-12-15): scrubbed diagnostics, Sentry (US) as processor. Since 2026-12-18 (0007 addendum, owner) they are OFF until the person says yes in a one-time question in the app (prior, express consent), with a switch to change it later.
6c. The responsable is a natural person (the owner, no company yet). Published 2026-12-17 (Colombia) with name and city only: NIT, street address and personal phone removed the same night after an outside review (NIT isn't required; Decreto 1377 art. 13 asks for an address and phone, which can be business ones: pending owner, see OWNER-TODO). Version ids: `2026-12-18` = text 1.0 as first published (one waitlist sign-up carries it), `1.1` = the corrected text (same night); `1.2` = crash reports off until the person says yes (2026-12-18; not yet on the site: publish it there and set the site's CONSENT_VERSION to `1.2`); the app sends `1.2` from its next release (0014; older accounts keep `2026-12-draft`).
6d. Version 1.3 (approved by the owner in chat 2026-12-18 together with the terms `aportes-1.0`; *Vigente desde* 18 de diciembre de 2026, Colombia's date; decision 0020): adds §3.7 (ideas people send from *Envíanos una idea*: title, description, up to 3 screenshots, optional contact; read and triaged by the owner and developers he names, deleted only by the owner; screenshots 90 days after review, contact 90 days after closing, ideas 24 months after closing) and §3.6 (samples people send to add banks: screenshots, pasted text, optional contact; checked by Cloudflare Workers AI; seen by the owner and, read-only, developers he names; images deleted 90 days after review), and in §3.2 the account email, last sign-in, role and status the operator sees to run the service (support, suspensions for abuse, deletion requests), never movements. Published with the site deploy of 2026-12-18 together with opening both forms it covers (owner: "yes, and open the forms"): the API switch `CONTRIBUTIONS_OPEN = "app,site"`, the site's `CONTRIBUTIONS_LIVE`, the site's CONSENT_VERSION `1.3` and the contribution terms `aportes-1.0` (condiciones-aportes.md) went live in the same deploy (the site's check-publish ties them together); the app records `1.3` for new acceptances from the next APK (`PRIVACY_POLICY_VERSION`).
6e. For the NEXT version (1.4; owner N1, 2026-12-18; don't edit the published 1.3 text): say that Luca's phone notifications show the amount and the merchant on the lock screen by default (*Gastaste $42.900 en Rappi*), and how to hide them (*Ocultar montos*, or per type *Montos en la pantalla bloqueada*, which leaves only a neutral line such as *Luca registró un movimiento*). Nothing leaves the phone for this. Also worth saying in §1 (wording only, same data): several mailboxes can be connected (Gmail plus one or more Outlook/Hotmail accounts), each read the same way (decision 0006 addendum *Several mailboxes*). Optional: the weekly summary notification is built on the phone too.
6f. Also for the NEXT version (1.4; owner answer to decision 0022 question 5, chat 2026-12-18: yes, bundled with the next policy change, not a blocker): §3.1 adds the sentence on the two checks a phone without an account makes — *"Preguntas sin datos tuyos al servidor de Luca: si hay una versión nueva de la app y si los formularios de aportes están abiertos. No enviamos nada tuyo; como en toda conexión, Cloudflare ve la dirección IP mientras responde."* ([decision 0022](../decisions/0022-app-version-and-release-channel.md#8-privacy) §8; `GET /v1/version` + `GET /v1/config`).
6h. Also for the NEXT version (1.4; flagged 2026-12-21, not a blocker; don't edit the published 1.3 text): §6 *Reportes de fallos* can add that, when they are on, Luca also sends a short technical warning when reading bank alerts fails (e.g. "Android no está entregando avisos"), at most once a day per kind, with only yes/no flags and counts — never the alert text, the bank, amounts or names (decision 0007 addendum 2026-12-21). Same data class and consent as today's reports. Also (same note): *Lo último que Luca vio* now covers bank SMS too (short code and time, no text, on the phone only).
6g. Also for the NEXT version (1.4; flagged 2026-12-20, not a blocker; don't edit the published 1.3 text): (a) *Lo último que Luca vio* keeps on the phone, for bank-app notifications only, the app, the time and what Luca did (no text, never sent; erased with *Borrar todos mis datos*) — 1.3 already says notification data stays on the phone, so one clarifying sentence in the notifications row is enough; (b) the sign-in email in the account directory is now also refreshed quietly once a day from the phone's Google account (0020 addendum 2026-12-20) — same data and purpose as 1.3's *tu correo de inicio de sesión*, no new field; mention that it can be refreshed without signing in again.
6i. **Version 1.4: DRAFT 2026-12-22, owner review pending, not published** (branch `policy-1.4`). It carries notes 6e, 6f, 6g and 6h, the policy mismatches of play-console-answers.md and quality-audit findings SEC-06 and SEC-14, and links the new page [`/eliminar-cuenta`](eliminar-cuenta.md). Every statement was checked against luca-app `617d4aa` and the site. `[FECHA DE VIGENCIA]` (Colombia's date) is the only placeholder; the site's `check-publish` refuses to publish while it is there. The site's CONSENT_VERSION becomes `1.4` in the same deploy; the app's `PRIVACY_POLICY_VERSION` must move to `1.4` together with its `design/` pin (`packages/app/test/policy-version.test.ts` compares the two). **Order: publish this policy first, then deploy the API** (D1 0004 and 0005 + Worker): the 2-day codes for every attempt start with that deploy.
   Text that depends on code still open (change one or the other before publishing):
   - SEC-05: Android's own backup includes the app's shared preferences (scheduled reminders, the reading diary). The text says so. If the app turns it off, remove the three mentions (summary, §3.1, §8 Google).
   - §3.6/§10 promise that pasted text, note and contact of a sample go with its images after 90 days; `purgeContributions` deletes only the images. Fix the API before the first deadline (90 days after the first review: not before 18 March 2027). Same promise in 1.3.
   - The API stores the sign-in email only when the ID token says `email_verified`; Microsoft's doesn't carry that claim, so those accounts have none and the panel can't find them by email. The text and the deletion page say what to send instead.
   - SEC-07 (data after the end of a JPEG) and SEC-08 (names that look like code) weaken the image and crash-report cleaning; fix them, the text describes the intended result.
   For the lawyer: the legal base for the connection codes is written as *interés en la seguridad del servicio*, and the attempt code is stored before the form is read, so before the consent box is known.
7. Cookies/website analytics: the website (luca.web-projects.app) uses none (decision 0018); section 3.5 says so and covers the waitlist.
8. Consumer-law issues (Ley 1480/2011) and terms of service are out of scope.

RNBD (SIC National Database Registry) — does it apply?
- Since Decreto 090 de 2018, only these must register: (i) sociedades and (ii) non-profit entities with total assets above 100.000 UVT, and (iii) public-law legal entities.
  Source: SIC concept https://sedeelectronica.sic.gov.co/publicaciones/boletin-juridico/concepto/cuales-personas-estan-obligadas-realizar-el-registro-de-bases-de-datos-personales-en-el-rnbd ; Decreto 090/2018 https://sedeelectronica.sic.gov.co/sites/default/files/normatividad/112018/DECRETO_90_DEL_18_ENERO_DE_2018.pdf
- 2026 threshold: UVT 2026 = COP 52.374 (DIAN Res. 238 of 2025-12-15, per https://actualidadjuridicaempresarial.com/noticia/su-empresa-debe-registrar-sus-bases-de-datos-ante-la-sic-conozca-el-umbral-aplic), so 100.000 UVT = COP 5.237.400.000 in total assets.
- 2027: the DIAN has published only a DRAFT resolution setting UVT 2027 at COP 55.673, which would put the threshold at about COP 5.567.300.000 (https://www.dian.gov.co/Prensa/Paginas/NN-Proyecto-de-Resolucion-25-11-2026.aspx). Not final — confirm once it is issued.
- Conclusion: an early-stage SAS below that asset level is NOT required to register in the RNBD. A natural person is not required either. All other Ley 1581 duties still apply: this policy, autorización, consultas/reclamos channel, security, and accountability (SIC concept above). Re-check every year against the company's total assets.
-->

# Política de Tratamiento de Datos Personales y Privacidad de Luca

**Versión:** 1.4 · **Vigente desde:** [FECHA DE VIGENCIA] · **Última actualización:** [FECHA DE VIGENCIA]

Hola. Esta política explica, en palabras sencillas, qué datos tuyos toca Luca, para qué, dónde quedan y qué derechos tienes. Cumple la Ley Estatutaria 1581 de 2012 y su reglamentación (Decreto 1377 de 2013, compilado en el Decreto Único 1074 de 2015).

**Lo más importante, en corto:**

- Tus movimientos de plata viven **en tu celular**, en una base de datos cifrada. Si usas Luca sin cuenta, **tus movimientos, saldos, alertas y correos no salen de tu celular**. Solo puede salir esto:
  - **Reportes de fallos** a Sentry cuando la app falla o no logra leer tus alertas, limpios en tu celular antes de salir (sin montos, nombres, comercios ni el texto de tus alertas). Empiezan apagados: la app te pregunta una vez y solo se envían si dices que sí. Lo cambias cuando quieras en *Perfil > Privacidad y datos* (sección 6).
  - **Tu voz, al dictado de Google**, solo si le hablas a Luca y tu celular no tiene el español sin internet; antes te avisamos (sección 6).
  - **Lo que escribes, al proveedor de IA de tu propia llave**, solo si pones tu llave y aceptas, y solo lo que el lector de Luca no entendió (sección 6).
  - **La descarga de la IA para tu celular** desde Hugging Face, si la eliges: tu celular baja un archivo y no envía nada tuyo (sección 6).
  - **Las muestras o ideas que nos mandes**, solo si decides enviarlas (secciones 3.6 y 3.7).
  - **La copia de seguridad de Android**, si la tienes activada en tu celular: puede llevar a tu cuenta de Google los recordatorios que Luca dejó programados, que a veces nombran a una persona o un monto (sección 3.1).
  - **Dos preguntas sin datos tuyos** al servidor de Luca: si hay una versión nueva y si los formularios de aportes están abiertos (sección 3.1).
  - Con **cuenta**, tu copia de seguridad cifrada de extremo a extremo, que nadie más puede leer (sección 3.2).
- Luca **nunca** te pide la clave de tu banco, **nunca** mueve tu plata, **no** tiene publicidad, **no** vende datos y **no** hace analítica sobre tu información financiera.
- Si creas una cuenta, tu copia de seguridad va **cifrada de extremo a extremo**: nosotros no la podemos leer y no tenemos tus llaves.
- Si nos mandas **capturas de las alertas de tu banco** para que Luca aprenda a leerlo, solo las ve quien hace Luca, las revisa un filtro automático y se borran a más tardar 90 días después de revisarlas (sección 3.6).
- Los avisos de Luca muestran el monto y el comercio, **también con el celular bloqueado**, hasta que lo cambies (sección 2).
- Puedes exportar tus datos y borrarlo todo cuando quieras. Cómo eliminar tu cuenta, con la app o sin ella: https://luca.web-projects.app/eliminar-cuenta.

---

## 1. Quién es el responsable de tus datos

| | |
|---|---|
| Nombre (persona natural responsable de Luca) | Cristián Camilo Rodríguez Montealegre |
| Nombre de desarrollador en Google Play | Cristack - Web Projects |
| Domicilio | Espinal, Tolima, Colombia |
| Correo para privacidad y habeas data | privacidad@luca.web-projects.app |
| Sitio web | https://luca.web-projects.app |
| Cómo te atendemos | Por escrito, en privacidad@luca.web-projects.app. Solo te escribimos desde direcciones @luca.web-projects.app; nunca te llamamos ni te pedimos claves o códigos. Si alguien dice ser de Luca y te pide algo así, no es Luca. |

En esta política, "Luca", "nosotros" o "nos" se refiere a Cristián Camilo Rodríguez Montealegre, persona natural que desarrolla y opera Luca. "Tú" eres la persona que usa la app, es decir, el **titular** de los datos.

## 2. Cómo funciona Luca (y por qué importa para tu privacidad)

Luca arma tu registro de gastos e ingresos leyendo las alertas que ya te mandan tus bancos y billeteras (hoy conoce los mensajes de Nequi, Lulo Bank, Davivienda, AV Villas, Nu, RappiCard y Transfiya; si le llega uno que no conoce, por ejemplo de Bancolombia o DaviPlata, intenta entenderlo y te pregunta). Para eso puedes activar, **una por una y solo si quieres**, estas fuentes:

1. **Tu correo (Gmail u Outlook/Hotmail).** La app, **desde tu celular**, se conecta a tu correo con permiso de solo lectura (Gmail: `gmail.readonly`; Microsoft: `Mail.Read`). Puedes conectar varios: un Gmail y una o más cuentas de Outlook/Hotmail, y todos se leen igual. Solo procesa los mensajes que vienen de remitentes financieros conocidos, incluidos los **extractos en PDF** que tus bancos te envían: la app los abre en tu celular para leer tu saldo y no guarda ni el PDF ni su texto. Como los bancos les ponen de clave tu **número de documento**, la app te lo pide una vez y lo guarda **cifrado solo en tu celular** (puedes borrarlo en *Privacidad y datos*); nunca sale de ahí. Tus correos **no pasan por los servidores de Luca**. El acceso a Gmail lo guardan los servicios de Google de tu celular; el de Outlook/Hotmail, el almacén seguro de tu celular (Android Keystore). La app lee tu correo cuando buscas movimientos (el primer escaneo o *Buscar movimientos nuevos*) y, si lo dejas activado, también en segundo plano cada 15–30 minutos, solo los correos nuevos de esos remitentes y sin abrir extractos; puedes apagarlo en *Perfil > Notificaciones > Revisar mi correo en segundo plano*.
2. **Tus SMS bancarios.** Con tu permiso, la app lee los SMS que llegan de tus bancos para registrar cada movimiento, también cuando no la tienes abierta (así te avisa a tiempo si te pasas de un presupuesto). También revisa los que ya tienes: los de las fechas que elijas cuando buscas movimientos y, al abrir la app, los de los últimos 7 días que Android no le entregó. Esto pasa **solo en tu celular**. **La versión de Google Play no lee SMS** ni pide ese permiso; esto aplica solo a la versión de prueba que entregamos directamente.
3. **Notificaciones de tus apps de billetera.** Con tu permiso de "acceso a notificaciones", la app procesa las notificaciones de estas apps, también cuando no la tienes abierta: **Nequi, DaviPlata, Davivienda, Bancolombia (sus dos apps), Lulo Bank, Nu, Rappi (por RappiCard y RappiPay), AV Villas y Global66**. De ellas descarta la publicidad y los códigos. Android le entrega a Luca los avisos de todas tus apps: Luca mira primero de qué app viene cada uno, y los demás los ignora sin guardarlos (solo anota la hora del último, para saber si Android le sigue entregando avisos). Todo pasa **solo en tu celular**.
4. **Extractos y certificados bancarios** que tú importas (por ahora en PDF, para leer tu saldo). Se leen **en tu celular** y el archivo no se guarda.
5. **Lo que tú le digas o escribas** ("gasté 20 mil en el almuerzo"). El lector de Luca lo convierte en un movimiento **dentro de tu celular**, sin IA. Si eliges una IA, solo la usa para lo que el lector no entienda, y tú eliges dónde corre (sección 6).

Para que veas si la lectura funciona (*Lo último que Luca vio*), la app guarda **solo en tu celular** la app o el remitente, la hora y qué hizo con los últimos mensajes, sin el texto.

### Los avisos de Luca en tu pantalla

Cuando Luca registra un movimiento te avisa con una notificación que muestra el monto y el comercio, por ejemplo *Gastaste $42.900 en Rappi*. Otros avisos pueden mostrar el nombre de una persona, lo que debes o tu resumen de la semana. Al principio, **todo eso también se ve con el celular bloqueado**, así que lo puede leer quien lo tenga cerca. Para evitarlo:

- En *Perfil > Notificaciones*, toca cada tipo de aviso y apaga *Montos en la pantalla bloqueada*: con el celular bloqueado sale solo una línea como *Luca registró un movimiento*.
- Toca el ojo junto a tu saldo en Inicio (*Ocultar montos*): los avisos nuevos salen sin cifras, aunque siguen mostrando el comercio.

Estos avisos se arman en tu celular y no pasan por ningún servidor.

## 3. Los dos modos de uso y qué datos se tratan en cada uno

### 3.1 Modo sin cuenta (offline)

- No necesitas registrarte.
- Todo queda en tu celular, en una base de datos SQLite cifrada (SQLCipher): tus movimientos, categorías, presupuestos, cuentas y la configuración.
- **Luca no recibe ninguno de esos datos.** Para nosotros esa información es tuya y está en tu ámbito personal. No la tenemos, no la vemos y no la podemos entregar a nadie.
- **Lo único que puede salir del celular sin cuenta:**
  - **Reportes de fallos** a Sentry cuando la app falla o no logra leer tus alertas, limpios antes de salir (sin montos, saldos, comercios, nombres, el texto de tus alertas ni tu correo). Empiezan apagados: solo se envían si dices que sí cuando la app te pregunta (una vez) o si los enciendes en *Perfil > Privacidad y datos > Reportes de fallos*; si los apagas, desde ese momento no sale ninguno.
  - **Tu voz**, al dictado de Google, si le hablas a Luca y tu celular no tiene el español sin internet. Antes del primer uso te lo avisamos.
  - **Lo que escribes**, al proveedor de IA que elegiste con **tu propia llave**, solo lo que el lector de Luca no entendió y después de que lo aceptes. Más adelante, lo mismo con la IA "Gratis en la nube" si la eliges.
  - **La descarga de la IA para tu celular** desde Hugging Face, si la eliges: es bajar un archivo; no se envía nada tuyo (Hugging Face ve, como cualquier sitio, la dirección IP de la descarga).
  - **Las muestras o ideas que nos envíes**, solo si llenas esos formularios (secciones 3.6 y 3.7).
  - **La copia de seguridad de Android**, si la tienes activada en los ajustes de tu celular. Es de Google, va a tu propia cuenta y nosotros no la vemos. Puede incluir los recordatorios que Luca dejó programados (a veces con un nombre o un monto), algunos ajustes, y la hora y el remitente de los últimos mensajes que Luca revisó. **No** incluye tus movimientos ni el texto de tus alertas. La puedes apagar en los ajustes de Android.
  - **Preguntas sin datos tuyos al servidor de Luca:** si hay una versión nueva de la app (la versión de Google Play no lo pregunta) y si los formularios de aportes están abiertos. No enviamos nada tuyo; como en toda conexión, Cloudflare ve la dirección IP mientras responde.

### 3.2 Modo con cuenta

Te registras con Google o Microsoft (más adelante, Apple). Además de lo anterior, tratamos:

| Dato | Para qué | Dónde queda |
|---|---|---|
| Un identificador interno y el identificador que te da Google o Microsoft ("subject"); no guardamos tu nombre | Saber que eres tú cuando entras, también desde otro celular | Directorio de cuentas en Cloudflare (D1) |
| Tu correo de inicio de sesión, si entras con Google (si entras con Microsoft, hoy no lo guardamos), la fecha en que creaste la cuenta y la de tu último ingreso, tu rol (persona usuaria, desarrollo o responsable) y si la cuenta está activa o suspendida | Administrar el servicio: responder tus solicitudes de soporte y de borrado, saber cuántos dispositivos tienen sesión, y suspender una cuenta que abuse del servicio. Quien opera Luca ve estos datos en un panel interno; **nunca** ve tus movimientos, saldos ni tu copia de seguridad (no la puede leer), y no puede entrar como si fuera tú. Cada acción en ese panel queda registrada | Directorio de cuentas |
| Lista de tus dispositivos: el nombre y modelo que le pone tu celular (por ejemplo "Galaxy Tab"), el sistema, cuándo entró y cuándo se conectó por última vez, y la **llave pública** de cada uno cuando el buzón de reenvío la necesite | Mostrarte tus dispositivos en *Tu cuenta* para que puedas quitar uno, sincronizar y sellar información para ellos | Directorio de cuentas |
| **Copia de seguridad cifrada de extremo a extremo** (registro de cambios de tus movimientos, cuentas, saldos, categorías, préstamos, compras a cuotas, presupuestos, metas, recordatorios, lo que Luca aprendió de tus respuestas (por ejemplo, la forma de un mensaje con sus montos y nombres tapados) y algunas preferencias; y, por cada alerta ya procesada, una marca sin texto, remitente ni asunto: un código que la identifica, cuándo y por dónde llegó y qué pasó con ella, para que otro celular no la vuelva a leer) | Que no pierdas tus datos si cambias o pierdes el celular | Cloudflare (Durable Objects). **Luca no la puede leer** |
| Registro de tu autorización (versión de esta política, fecha y hora) | Probar que nos diste autorización, como exige la ley | Directorio de cuentas |
| La dirección IP de cada conexión, solo mientras se atiende (Luca no guarda registros de conexiones; en la lista de espera y en los formularios de muestras e ideas quedan códigos derivados de la IP: secciones 3.5, 3.6 y 3.7) | Proteger el servicio contra abuso y ataques | Cloudflare |

**Llaves:** la llave que abre tu copia de seguridad se guarda en tu celular, en su almacén seguro. Además te damos un **código de recuperación**, que se muestra una sola vez: con él abres tu copia en otro celular. Guárdalo bien: **Luca no tiene tus llaves ni tu código**. Si pierdes el código y tus dispositivos, no podemos recuperar tu copia. Hoy, todo celular nuevo te pide el código.

**Tu correo:** al entrar con Google, guardamos en el directorio de cuentas el correo que Google confirma, para las finalidades de la tabla de arriba. Lo podemos actualizar cuando abres la app, con la cuenta de Google de tu celular y sin que vuelvas a entrar. Luca no tiene contraseñas: entras solo con Google o Microsoft.

**Si suspendemos tu cuenta** (solo por abuso del servicio, por ejemplo envíos masivos o contenido ilegal): no podrás entrar ni sincronizar mientras dure, tus datos en el celular siguen ahí y tu copia cifrada no se toca. Te diremos por qué si nos escribes a soporte@luca.web-projects.app.

### 3.3 Buzón de reenvío (opcional, solo con cuenta; todavía no disponible)

Esta función todavía no existe. Si la activamos, funcionará así y te lo contaremos antes:

Si lo activas, te damos una dirección de correo personal para que **reenvíes** alertas bancarias, por ejemplo desde un correo que la app no lee directamente. Así funciona:

1. El correo reenviado llega a un servicio de Luca en Cloudflare (Email Worker).
2. Ese servicio extrae el movimiento (monto, comercio, fecha, banco), lo **sella con la llave pública de tu dispositivo** y guarda solo ese movimiento cifrado.
3. **El correo original se borra de inmediato.** No lo guardamos.

Mientras se procesa, el servicio ve el contenido del correo reenviado durante el tiempo mínimo necesario. Solo reenvía alertas bancarias, no correos personales.

### 3.4 Datos que **no** tratamos

- Claves, PIN, tokens o usuarios de tu banco. **Nunca los pedimos.** Si alguien te los pide a nombre de Luca, es un fraude.
- Datos para publicidad, perfiles comerciales o venta a terceros.
- Analítica o métricas de uso construidas con tu información financiera.
- Datos sensibles en el sentido del artículo 5 de la Ley 1581 (salud, orientación política, biométricos, etc.). Luca no los pide. Si tú escribes algo así en una nota, queda en tu celular (o cifrado en tu copia de seguridad) y no lo usamos para nada distinto de mostrártelo.

### 3.5 Lista de espera del sitio web (opcional)

Si dejas tu correo en https://luca.web-projects.app para que te avisemos cuando Luca salga:

| Dato | Para qué | Base | Cuánto tiempo | Dónde queda |
|---|---|---|---|---|
| Tu correo, la fecha y hora en que te inscribiste y la versión de esta política que aceptaste (versión `1.4`) | Avisarte cuando Luca salga. Nada más | Tu autorización: marcas una casilla antes de enviar | Hasta que te enviemos el aviso de lanzamiento o hasta que pidas borrarlo, lo que pase primero | Base de datos del sitio en Cloudflare (D1), separada del directorio de cuentas de la app |

- Para frenar abusos, el sitio cuenta los envíos de cada conexión durante 10 minutos con un código derivado de la dirección IP (no la IP), guardado aparte de tu correo y sin nada que los una. El código deja de servir a los 10 minutos y se borra cuando alguien vuelve a usar ese formulario.
- La página muestra cuántas personas hay en la lista: solo el número.
- Para borrar tu correo, escribe a privacidad@luca.web-projects.app.
- El sitio web **no usa cookies, analítica ni servicios de terceros**: fuentes, imágenes y código se sirven desde el propio sitio. Lo que escribes en *Pruébalo* pasa en tu navegador y no se envía ni se guarda.

### 3.6 Muestras que nos envías para leer más bancos (opcional)

En *Perfil > Ayúdanos a leer tu banco* en la app, o en https://luca.web-projects.app/aportar, puedes mandarnos capturas de las notificaciones, SMS o correos que te envía tu banco o billetera, para que Luca aprenda a leerlos. Antes de enviarlas te pedimos **tapar tu nombre, números de cuenta, tarjeta o celular, tu número de documento y cualquier código**.

| Dato | Para qué | Base | Cuánto tiempo | Dónde queda |
|---|---|---|---|---|
| De 1 a 5 capturas (sin los datos ocultos que traen los archivos, como ubicación o fecha de la foto: los quitamos), el banco o app, cómo te llegó (notificación, SMS o correo), el tipo de movimiento y el país | Escribir y probar el lector de ese banco. Nada más: no las usamos para conocer tu plata | Tu autorización: marcas la casilla de las [condiciones para aportar muestras](https://luca.web-projects.app/aportar/condiciones) antes de enviar | Las imágenes, hasta 90 días después de revisarlas (180 si nadie las revisó). Si las usamos, a partir de ellas escribimos un ejemplo de texto **sin tus datos** que se queda en el código de Luca | Cloudflare (Durable Objects y D1), Estados Unidos |
| El texto del mensaje que pegues y tu nota (opcionales) | Lo mismo | Tu autorización | Igual que las imágenes | Cloudflare (D1) |
| Tu correo, si lo dejas en el sitio (opcional), o tu cuenta, si en la app marcas *Asociar a mi cuenta* (opcional) | Avisarte cuando Luca lea ese banco o preguntarte algo de tu muestra | Tu autorización | Igual que las imágenes; con tu cuenta, hasta que elimines la cuenta | Cloudflare (D1) |
| Un código derivado de la dirección IP (no la IP), junto a la muestra | Frenar envíos masivos | Interés en la seguridad del servicio | 30 días | Cloudflare (D1) |
| Por **cada intento de envío, también los que fallan o no aceptamos**: un código de tu conexión, otro de la red a la que pertenece si usas IPv6 y, si asocias la muestra a tu cuenta, uno de tu cuenta; con la hora, el formulario usado y el tamaño de lo enviado | Contar intentos y frenar envíos masivos | Interés en la seguridad del servicio | 2 días | Cloudflare (D1) |

- **Los códigos de conexión** se calculan con una clave secreta de Luca; no guardamos la dirección IP. Los de cada intento se guardan desde el [FECHA DE VIGENCIA]. Una tarea diaria borra lo vencido, así que puede tardar hasta un día más.
- **Quién las ve:** solo quien hace Luca (el responsable) y, en modo de solo lectura, las personas de desarrollo que él autorice. Nadie más.
- **Filtro automático:** al llegar, cada imagen y el texto pasan por un modelo de **Cloudflare Workers AI** (Cloudflare, Estados Unidos, como encargado; sin retención de datos según Cloudflare) que revisa si tienen contenido sexual, violento u ofensivo y si parecen un mensaje de banco. Si el contenido es claramente inadecuado, **no guardamos la muestra**: solo una huella del archivo (un código que no permite reconstruirlo), el banco y tipo de mensaje que elegiste y el motivo, durante 180 días, para no recibir el mismo archivo otra vez.
- **Para borrar tu muestra** antes de tiempo, escribe a privacidad@luca.web-projects.app con la fecha y el banco (o desde la cuenta asociada). Si eliminas tu cuenta, se borran las muestras asociadas a ella.

### 3.7 Ideas que nos envías (opcional)

En *Perfil > Envíanos una idea* en la app, o en https://luca.web-projects.app/ideas, puedes proponernos una idea o contarnos algo que no funciona. **No incluyas datos de tu plata** (saldos, números de cuenta o tarjeta, claves) y tápalos si mandas capturas.

| Dato | Para qué | Base | Cuánto tiempo | Dónde queda |
|---|---|---|---|---|
| El tipo (idea, algo no funciona, mejora, banco que falta, otro), el título y la descripción | Decidir qué mejorar en Luca | Tu autorización: marcas la casilla de las [condiciones para aportar](https://luca.web-projects.app/aportar/condiciones) antes de enviar | Mientras siga abierta y hasta 24 meses después de que la cerremos (hecha o descartada) | Cloudflare (D1), Estados Unidos |
| Hasta 3 capturas (opcionales; sin la ubicación ni la fecha que traen las fotos) | Entender mejor la idea o el problema | Tu autorización | Hasta 90 días después de leerla (180 si nadie la leyó) | Cloudflare (Durable Objects) |
| Tu correo, si lo dejas en el sitio, o tu cuenta, si en la app marcas *Asociar a mi cuenta* (opcionales) | Preguntarte algo de tu idea | Tu autorización | Hasta 90 días después de cerrarla; con tu cuenta, hasta que la elimines | Cloudflare (D1) |
| Los mismos códigos de conexión de la sección 3.6 (no la IP) | Frenar envíos masivos | Interés en la seguridad del servicio | 30 días el que va junto a la idea; 2 días los de cada intento, también los que fallan | Cloudflare (D1) |

- **Quién las lee:** quien hace Luca (el responsable) y las personas de desarrollo que él autorice; pueden cambiar su estado y dejar notas internas, pero solo el responsable las borra. No podemos responder a cada persona.
- **Filtro automático:** el texto y las capturas pasan por el mismo filtro de Cloudflare Workers AI que las muestras (§3.6). Si el contenido es claramente inadecuado, no la guardamos: solo una huella de las capturas, el tipo de idea y el motivo, durante 180 días.
- **No reemplaza los reportes de fallos** (sección 6): esos solo se envían si los activaste.
- **Para borrarla** antes de tiempo, escribe a privacidad@luca.web-projects.app con la fecha y el título. Si eliminas tu cuenta, se borran las ideas asociadas a ella.

## 4. Para qué usamos tus datos (finalidades)

1. Registrar y clasificar tus movimientos de dinero y mostrarte resúmenes, presupuestos y alertas **dentro de la app**.
2. Crear y administrar tu cuenta e identificarte en tus dispositivos (solo con cuenta).
3. Guardar y restaurar tu copia de seguridad cifrada (solo con cuenta).
4. Procesar las alertas que reenvías al buzón de reenvío (solo si lo activas).
5. Convertir lo que dictas o escribes en movimientos, con la opción de IA que elijas.
6. Atender tus consultas, reclamos y solicitudes de soporte.
7. Mantener la seguridad del servicio, prevenir fraude y abuso, y cumplir obligaciones legales u órdenes de autoridad competente.
8. Enviarte avisos importantes sobre tu cuenta o sobre cambios en esta política. **No enviamos publicidad.**
9. Avisarte cuando Luca salga, si dejaste tu correo en la lista de espera del sitio web (sección 3.5).
10. Agregar bancos y billeteras a Luca a partir de las muestras que nos envíes, si decides enviarlas (sección 3.6).
11. Administrar las cuentas: soporte, solicitudes de borrado y suspensión por abuso, sin acceso a tus movimientos (sección 3.2).
12. Decidir qué mejorar en Luca a partir de las ideas que nos envíes, si decides enviarlas (sección 3.7).
13. Encontrar y arreglar fallos de la app, si aceptas enviar los reportes (sección 6).

No usamos tus datos para ninguna otra finalidad sin pedirte antes una nueva autorización.

## 5. Tu autorización

Antes de tratar tus datos te pedimos tu **autorización previa, expresa e informada** (Ley 1581, arts. 3 y 9; Decreto 1377, art. 7). En la app la das así:

- **Al crear tu cuenta:** marcas una casilla aceptando esta política. Guardamos la versión aceptada, la fecha y la hora como prueba.
- **Al activar cada fuente** (correo, SMS, notificaciones, buzón de reenvío, IA en la nube): te mostramos una pantalla que explica qué datos se leen, para qué y dónde quedan. Tú tocas "Aceptar" o "Ahora no". Además, Android o tu proveedor de correo te piden su propio permiso.
- **Para los reportes de fallos:** la app te pregunta una vez si quieres enviarlos (*Sí, enviar reportes* o *Ahora no*). Guardamos tu respuesta y su fecha en tu celular.
- **Tu silencio nunca cuenta como autorización.** Si sales de la pantalla sin aceptar, la fuente queda apagada; si cierras la pregunta de los reportes de fallos sin responder, quedan apagados.

Puedes **revocar** tu autorización cuando quieras: apaga la fuente en *Perfil > Cuentas y fuentes* (o los reportes de fallos en *Perfil > Privacidad y datos*), quita el permiso en Android o en tu cuenta de Google/Microsoft, o elimina tu cuenta.

## 6. Inteligencia artificial: tú eliges

| Opción | Qué pasa con lo que dices |
|---|---|
| **Lector de Luca · sin IA** (siempre activo) | Lo que escribes se interpreta **dentro de tu celular** con reglas, sin inteligencia artificial y sin internet. No sale nada. Con una IA elegida por ti, solo se le envía lo que el lector no pudo entender, y antes te pedimos permiso. |
| **Voz (dictado del celular)** | Para hablarle a Luca usamos el reconocimiento de voz de Android. Si tu celular tiene el español sin internet, el audio se vuelve texto **dentro del celular** y no sale nada. Si no lo tiene, antes del primer uso te avisamos que el **dictado de Google** envía tu voz a Google para volverla texto (servicio del sistema Android, bajo los términos de Google); puedes descargar la voz sin internet o escribir en su lugar. **Luca no graba ni guarda el audio**: solo recibe el texto, que se interpreta en tu celular. |
| **En tu celular** (descarga opcional; todavía en pruebas, no está en todas las versiones) | Descargas una vez un modelo de IA pequeño desde **Hugging Face** (huggingface.co); la descarga no envía nada tuyo. Después, lo que el lector no entendió se interpreta con ese modelo **dentro de tu celular** (llama.rn), sin internet. No sale nada. Puedes borrarlo cuando quieras. Si también pones tu propia llave, Luca usa la de tu llave mientras la tengas. |
| **"Gratis en la nube"** (todavía no disponible) | Antes de activarla te mostramos una pantalla que nombra al proveedor (**Groq, Inc., Estados Unidos**) y explica qué se envía: **solo el texto o audio de lo que dices** para crear el movimiento. **Nunca** se envían tus correos, tus SMS, tus extractos ni claves. La solicitud pasa por un servidor de Luca en Cloudflare que **no la guarda** y la reenvía a Groq. Según la documentación pública de Groq, por defecto no retiene los datos de las solicitudes de inferencia, salvo casos limitados (ver https://console.groq.com/docs/your-data). |
| **Tu propia llave de API** (OpenAI, Anthropic, Google, Groq, OpenRouter u otro servidor compatible con OpenAI) | La llave se guarda **cifrada solo en tu celular**. Antes del primer envío te pedimos permiso nombrando al proveedor, y puedes retirarlo. La app le envía **directamente desde tu celular** solo el texto que el lector de Luca no entendió, con tu llave. Luca no ve esa comunicación. Aplican los términos y la política de privacidad de ese proveedor, con quien tú tienes la relación. |

**Importante:** el contenido de tus correos de Gmail u Outlook **nunca** se envía a ningún servicio de IA en la nube. Se procesa solo en tu celular.

### Reportes de fallos

Cuando la app falla, envía un **reporte técnico** a Sentry para que podamos arreglarlo: qué parte del código falló, la versión de Luca y de Android, el modelo del celular y un identificador aleatorio de la instalación. **Antes de salir de tu celular**, el reporte se limpia: del mensaje del error solo quedan palabras técnicas y nombres del código, y todo lo demás se reemplaza, para que no lleve montos, saldos, comercios, números de cuenta o tarjeta, nombres, el texto de tus alertas o correos, tu correo electrónico ni tus tokens de acceso. Solo se envían reportes que pasaron por esa limpieza. Empiezan **apagados**: la app te pregunta una vez (*Sí, enviar reportes* o *Ahora no*) y solo se envían si dijiste que sí. Puedes cambiar tu respuesta cuando quieras en *Perfil > Privacidad y datos > Reportes de fallos*; si los apagas, desde ese momento no se envía ninguno. Los que ya se enviaron los borra Sentry, a más tardar a los 90 días.

Con ese mismo permiso, la app envía un **aviso técnico** cuando algo falla al leer las alertas de tu banco (por ejemplo, si Android dejó de entregarle notificaciones) o al borrar tus datos. Lleva un código fijo del problema, respuestas de sí o no y cantidades (por ejemplo, cuántos mensajes recuperó), más la versión y el modelo del celular. Nunca lleva el texto de la alerta, el banco, montos ni nombres. Es máximo uno al día por cada tipo de problema.

## 7. Datos de Google (Gmail) — uso limitado

El uso y la transferencia que hace Luca de la información recibida de las API de Google cumplen la [Política de Datos de Usuario de los Servicios de API de Google](https://developers.google.com/terms/api-services-user-data-policy), incluidos los requisitos de **Uso Limitado** (*Limited Use*).

> *The use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.* (Texto de referencia de Google: https://developers.google.com/workspace/workspace-api-user-data-developer-policy)

En concreto:

- **Qué leemos:** con el permiso `gmail.readonly`, la app lee en tu celular solo los mensajes de remitentes financieros conocidos, para extraer monto, comercio, fecha, banco y tipo de movimiento. No modifica, envía ni borra correos.
- **Para qué:** únicamente para mostrarte y organizar tus movimientos dentro de Luca, que es la función principal y visible de la app.
- **Dónde:** el procesamiento ocurre **solo en tu celular**. Los correos no se envían a servidores de Luca ni de terceros. Si tienes cuenta, los movimientos que salen de esos correos se incluyen en tu copia de seguridad **cifrada de extremo a extremo**, que Luca no puede leer.
- **No transferimos** datos de Gmail ni datos derivados de ellos a terceros. Las únicas excepciones son las que permite esa política: con tu consentimiento para una función visible de la app, por seguridad, para cumplir la ley, o en una fusión o adquisición con tu consentimiento previo y explícito.
- **No usamos** esos datos para publicidad, para venderlos, para evaluar tu capacidad de crédito ni para préstamos. Tampoco para entrenar modelos de IA generales.
- **Ninguna persona lee tus correos**, salvo que nos des tu acuerdo expreso para ver mensajes específicos (por ejemplo, para resolver un error que nos reportas), o cuando sea necesario por seguridad o para cumplir la ley.
- Puedes quitar el acceso en cualquier momento desde Luca (*Perfil > Cuentas y fuentes > Gmail > Desconectar*) o desde https://myaccount.google.com/permissions.

Para **Microsoft (Outlook/Hotmail)** aplicamos las mismas reglas con el permiso `Mail.Read`. Puedes quitar el acceso en https://account.live.com/consent/Manage (cuentas personales).

## 8. Con quién compartimos datos y transferencias internacionales

**No vendemos ni alquilamos tus datos.** Solo intervienen estos terceros:

| Tercero | País | Papel | Qué recibe |
|---|---|---|---|
| **Cloudflare, Inc.** | Estados Unidos (red global) | **Encargado** (procesa por cuenta de Luca) | Directorio de cuentas, copia de seguridad cifrada que no puede leer, alertas reenviadas mientras se procesan, solicitudes de IA en tránsito (sin guardarlas), los correos que nos escribes a soporte@, privacidad@ o desarrollo@luca.web-projects.app, que reenvía a nuestro buzón sin guardarlos, el correo que dejas en la lista de espera del sitio web, y las muestras e ideas que nos envías (secciones 3.6 y 3.7), que su servicio **Workers AI** revisa al llegar, con sus códigos de conexión |
| **Groq, Inc.** | Estados Unidos | **Encargado**, solo si eliges "Gratis en la nube" (todavía no disponible) | El texto o audio que dictas |
| **El proveedor de IA de tu propia llave** (OpenAI, Anthropic, Google, Groq, OpenRouter o el servidor que indiques) | Según el proveedor | Proveedor independiente que **tú** eliges y contratas, solo si pones tu llave | El texto que el lector de Luca no entendió, enviado directamente desde tu celular con tu llave |
| **Hugging Face, Inc.** | Estados Unidos | Sitio de descarga, solo si descargas la IA para tu celular | Nada tuyo: tu celular descarga un archivo público (Hugging Face ve la dirección IP de la descarga) |
| **Google LLC** | Estados Unidos | Proveedor independiente: inicio de sesión con Google, Gmail (tu propio correo) y el dictado de voz de Android | Inicio de sesión y acceso a tu correo, que la app hace directamente desde tu celular; tu voz, solo si le hablas a Luca y tu celular no tiene el español sin internet (servicio del sistema Android, bajo los términos de Google); la copia de seguridad de Android, si la tienes activada (sección 3.1). Además, nuestro buzón está en Gmail: ahí llegan los correos que nos escribes. |
| **Microsoft Corporation** | Estados Unidos | Proveedor independiente: inicio de sesión con Microsoft y Outlook (tu propio correo) | Igual que Google, directamente desde tu celular |
| **Sinch Mailgun (Mailgun Technologies, Inc.)** | Estados Unidos | **Encargado**, solo para responderte si nos escribes y para enviarte el aviso de lanzamiento si estás en la lista de espera | Envía nuestras respuestas desde soporte@ o privacidad@luca.web-projects.app (tu dirección de correo y lo que nos escribiste) y el aviso de lanzamiento a la lista de espera (tu correo) |
| **Functional Software, Inc. (Sentry)** | Estados Unidos | **Encargado** | Reportes técnicos de fallos, sin datos financieros (ver *Reportes de fallos*) |
| Autoridades competentes | Colombia | Solo por obligación legal u orden judicial | Solo lo que podamos entregar; la copia cifrada no la podemos descifrar |

**Cómo aplica la ley colombiana a estos envíos a Estados Unidos:**

- La Ley 1581 (art. 26) prohíbe transferir datos a países sin un nivel adecuado de protección. La Superintendencia de Industria y Comercio (SIC) incluyó a **Estados Unidos de América** en la lista de países con nivel adecuado (Circular Externa 005 de 2017, num. 3.2).
- Cuando un proveedor procesa datos **por cuenta de Luca** (Cloudflare, Groq, Mailgun, Sentry), se trata de una **transmisión** a un encargado. Por eso firmamos o aceptamos contratos de tratamiento de datos que los obligan a tratar tus datos solo según nuestras instrucciones y esta política, a protegerlos y a guardar confidencialidad (Decreto 1377 de 2013, arts. 24 y 25).
- Además, al aceptar esta política **nos das tu autorización expresa** para estos envíos internacionales, con las finalidades descritas aquí (Ley 1581, art. 26, literal a).
- Google y Microsoft actúan bajo sus propias políticas de privacidad, en la relación que tú ya tienes con ellos.

## 9. Seguridad

- Base de datos local cifrada (SQLCipher). Las llaves, tu documento y el acceso a Outlook, en Android Keystore; el acceso a Gmail, en los servicios de Google de tu celular.
- Copia de seguridad **cifrada de extremo a extremo**: Luca no tiene las llaves.
- Conexiones cifradas (HTTPS/TLS).
- Buzón de reenvío: el correo original se borra apenas se procesa. Solo se guarda el movimiento, sellado para tu dispositivo.
- Proxy de IA: no guarda el contenido de las solicitudes.
- Acceso interno mínimo y registrado a los sistemas de Luca: el panel de administración muestra solo datos de la cuenta (nunca movimientos) y cada acción queda en un registro que no se puede modificar.
- Si ocurre un incidente de seguridad que afecte tus datos, lo informaremos a la SIC y a ti según lo exige la ley (Ley 1581, art. 17, lit. n).

Ningún sistema es 100 % seguro. Protege tu celular con bloqueo de pantalla y guarda tu código de recuperación en un lugar seguro.

## 10. Cuánto tiempo guardamos los datos

- **En tu celular:** hasta que los borres o desinstales la app.
- **Texto original de las alertas de tu banco** (SMS, notificaciones, correos): se guarda cifrado **solo en tu celular durante 30 días**, para mostrarte de dónde salió cada movimiento, y luego se borra cuando abres la app. Si Luca todavía no ha podido leer una alerta, su texto espera hasta que la lea. Nunca se envía a Luca, no entra en la copia de seguridad y no se comparte con proveedores de IA. Los mensajes que no son de bancos o billeteras no se guardan.
- **Muestras que nos envías** (sección 3.6): las imágenes, el texto, la nota y tu correo, hasta 90 días después de revisarlas (180 si nadie las revisó); de las muestras rechazadas por el filtro, solo la huella del archivo, el banco, el tipo de mensaje y el motivo, 180 días.
- **Ideas que nos envías** (sección 3.7): el texto, mientras siga abierta y hasta 24 meses después de cerrarla; las capturas, hasta 90 días después de leerla (180 si nadie la leyó); tu correo, hasta 90 días después de cerrarla.
- **Muestras e ideas que borramos** porque nos lo pides: queda una ficha sin tu contenido (fecha, banco o tipo, y la huella de las imágenes) hasta 180 días después de que la enviaste.
- **Códigos de conexión de esos formularios:** 30 días el que va junto a la muestra o idea; 2 días los de cada intento, también los que fallan. Una tarea diaria los borra.
- **Lista de espera del sitio web:** tu correo, hasta que te enviemos el aviso de lanzamiento o hasta que pidas borrarlo (sección 3.5). El código derivado de la IP deja de servir a los 10 minutos y se borra cuando alguien vuelve a usar el formulario.
- **Directorio de cuentas y copia cifrada:** mientras tengas la cuenta. Al eliminarla, los borramos de inmediato, salvo que una ley nos obligue a conservar algo. Cloudflare conserva copias técnicas para recuperarse de fallas, que se borran solas a más tardar a los 30 días. Si la eliminamos nosotros porque nos lo pediste, el registro del panel conserva que se borró una cuenta: su identificador interno, el correo casi todo tapado (por ejemplo `t•••@example.com`), su rol y estado, y cuántas muestras e ideas tenía. Ese registro no se borra.
- **Alertas reenviadas** (cuando exista el buzón de reenvío): el correo original se borra de inmediato; el movimiento cifrado se guarda hasta que tu dispositivo lo descargue y luego se borra del servidor.
- **Reportes de fallos y avisos técnicos** (sección 6): los borra Sentry, a más tardar a los 90 días.
- **Registros técnicos de seguridad:** Luca no guarda registros de conexiones, solo los códigos de arriba. Cloudflare, como proveedor de red, puede tratar datos técnicos de la conexión según su propia política.
- **Prueba de tu autorización:** mientras tengas la cuenta; se borra con ella.
- **Tus solicitudes de habeas data y de borrado** (los correos que nos escribes y nuestra respuesta): el tiempo que la ley exija para demostrar que las atendimos.

## 11. Tus derechos como titular

Según el artículo 8 de la Ley 1581 de 2012, tienes derecho a:

1. **Conocer, actualizar y rectificar** tus datos.
2. **Pedir prueba** de la autorización que nos diste.
3. **Saber cómo hemos usado** tus datos, si lo pides.
4. **Presentar quejas ante la SIC** por infracciones, después de agotar el trámite de consulta o reclamo ante nosotros (art. 16).
5. **Revocar la autorización y/o pedir que borremos** tus datos cuando no se respeten los principios, derechos y garantías legales. También puedes hacerlo en cualquier momento siempre que no tengas un deber legal o contractual de permanecer en la base de datos (Decreto 1377, art. 9).
6. **Acceder gratis** a tus datos.

**En la app puedes hacerlo tú mismo:** *Perfil > Privacidad y datos > Descargar mis datos* (tus movimientos en una hoja de cálculo CSV, o una copia completa en JSON con tus cuentas, categorías, lo que Luca aprendió, los movimientos que quitaste, préstamos, presupuestos y metas; la copia temporal que la app hace para compartirlo se borra apenas cierras la ventana de compartir; el archivo se guarda donde tú elijas, o lo compartes con la app que tú elijas) y *Perfil > Privacidad y datos > Borrar todos mis datos* (borra los datos de tu celular; si tienes cuenta, también tu copia de seguridad y tu cuenta, aunque se haya cerrado tu sesión en ese celular: te pedimos entrar otra vez para borrarla, o puedes borrar solo el celular. Después, hasta que vuelvas a configurar Luca, la app no guarda ninguna alerta nueva). Para eliminar solo tu cuenta y su copia, y seguir usando Luca en tu celular: *Perfil > Tu cuenta > Eliminar mi cuenta*.

**Sin la app** (o si tu cuenta está suspendida), escribe a privacidad@luca.web-projects.app desde el correo de tu cuenta. En https://luca.web-projects.app/eliminar-cuenta están los pasos, qué se borra y qué queda.

Ten en cuenta que no podemos ver ni corregir datos que solo existen en tu celular o que están cifrados en tu copia de seguridad. Esos los controlas tú directamente desde la app.

## 12. Cómo presentar consultas y reclamos

**Canales:**
- Correo: privacidad@luca.web-projects.app
- En la app: *Perfil > Privacidad y datos > Política de privacidad*
- Domicilio: Espinal, Tolima, Colombia

Pueden presentarlos tú, tus causahabientes o tu representante o apoderado debidamente acreditado.

### 12.1 Consultas (para saber qué datos tenemos y cómo los usamos)

- Escríbenos indicando tu nombre, el correo de tu cuenta y qué quieres saber.
- Te respondemos en un **máximo de 10 días hábiles** desde que recibimos la consulta.
- Si no alcanzamos, antes de que se cumpla ese plazo te contamos por qué y en qué fecha te responderemos. Esa nueva fecha **no puede superar 5 días hábiles más** (Ley 1581, art. 14).

### 12.2 Reclamos (para corregir, actualizar o borrar datos, o si crees que incumplimos la ley)

Tu reclamo debe incluir:
- tu identificación (nombre y correo de la cuenta),
- la descripción de los hechos,
- tu dirección o correo de respuesta,
- los documentos que quieras aportar.

Así lo tramitamos (Ley 1581, art. 15):
1. Si el reclamo está incompleto, te pedimos que lo completes **dentro de los 5 días** siguientes a recibirlo. Si pasan **2 meses** desde ese requerimiento sin que nos envíes lo que falta, entendemos que desististe.
2. Si el reclamo no nos corresponde, lo trasladamos a quien corresponda en un máximo de **2 días hábiles** y te avisamos.
3. Cuando el reclamo está completo, marcamos tus datos con la leyenda **"reclamo en trámite"** y el motivo, en un máximo de **2 días hábiles**. La leyenda se mantiene hasta que lo decidamos.
4. Lo resolvemos en un **máximo de 15 días hábiles** contados desde el día siguiente a la fecha de recibo.
5. Si no alcanzamos, antes del vencimiento te informamos el motivo y la nueva fecha, que **no puede superar 8 días hábiles más**.

Si no estás conforme con la respuesta, puedes acudir a la **Superintendencia de Industria y Comercio** (www.sic.gov.co).

## 13. Niñas, niños y adolescentes

Luca es para **personas mayores de 18 años**. No recolectamos a sabiendas datos de menores de edad. Si eres padre, madre o representante y crees que un menor nos dio datos, escríbenos a privacidad@luca.web-projects.app y los borraremos.

## 14. Cambios a esta política

Si hacemos cambios sustanciales (por ejemplo, nuevas finalidades, nuevos proveedores o nuevas transferencias), te avisaremos **en la app y/o por correo antes de aplicarlos**. Cuando la ley lo exija, te pediremos una nueva autorización. Las versiones anteriores estarán disponibles en https://github.com/cami98735264/luca-inventory/commits/master/docs/launch/politica-de-privacidad.md.

## 15. Vigencia

Esta política rige desde el [FECHA DE VIGENCIA] (la versión 1.3 rigió desde el 18 de diciembre de 2026). Las bases de datos estarán vigentes mientras Luca preste el servicio o mientras sea necesario para las finalidades descritas, sin perjuicio de tu derecho a pedir su supresión.

---

### Fuentes oficiales consultadas (15 de diciembre de 2026)

- Ley 1581 de 2012 (texto vigente, Secretaría del Senado): http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html — arts. 2, 3, 5, 7, 8, 9, 12, 14, 15, 16, 17, 25, 26.
- Decreto 1377 de 2013 con notas de compilación en el Decreto 1074 de 2015 (Normograma DIAN): https://normograma.dian.gov.co/dian/compilacion/docs/decreto_1377_2013.htm — arts. 3, 7, 9, 12, 13, 15, 24, 25.
- Decreto 1377 de 2013 (Función Pública): https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=53646
- SIC, Circular Externa 005 de 2017 (países con nivel adecuado): https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=70498 (copia consultada en https://normograma.com/keralty/compilacion/docs/circular_superindustria_0005_2017.htm)
- SIC, concepto sobre obligados al RNBD: https://sedeelectronica.sic.gov.co/publicaciones/boletin-juridico/concepto/cuales-personas-estan-obligadas-realizar-el-registro-de-bases-de-datos-personales-en-el-rnbd
- Google API Services User Data Policy: https://developers.google.com/terms/api-services-user-data-policy
- Google Workspace User Data and Developer Policy: https://developers.google.com/workspace/workspace-api-user-data-developer-policy
- Microsoft Graph, permiso Mail.Read: https://learn.microsoft.com/en-us/graph/permissions-reference
- Android Block Store (cifrado de extremo a extremo): https://developer.android.com/identity/block-store
- Groq, "Your Data in GroqCloud": https://console.groq.com/docs/your-data
- Google Play, requisitos para eliminar cuentas (consultado el 22 de diciembre de 2026): https://support.google.com/googleplay/android-developer/answer/13327111
- Cloudflare, copias de recuperación de D1 y Durable Objects (consultado el 22 de diciembre de 2026): https://developers.cloudflare.com/d1/reference/time-travel/ y https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/
- Sentry, plazos de retención (consultado el 22 de diciembre de 2026): https://docs.sentry.io/security-legal-pii/security/data-retention-periods/
