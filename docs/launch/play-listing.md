# Google Play store listing (first release, without SMS)

**Status:** IN THE CONSOLE since 2026-12-23. The owner left the decisions to the agent (chat, 2026-12-23). Texts, icon, feature graphic, screenshots 1, 3, 4 and 6, email and website were saved through the Play API and read back. Screenshots 2 and 5 are left out because they show bank icons (decision 11 of [play-console-answers.md](play-console-answers.md)). Category, tag (*Finanzas personales*), privacy policy and Colombia as the closed test's country are set too. The build 0.7.12 (12) is a draft in *Prueba interna* since 2026-12-23: nobody can install it, and nothing was sent for review. It describes the Play build of [decision 0023](../decisions/0023-first-google-play-build.md): no SMS. Rules checked 2026-12-22: [metadata policy](https://support.google.com/googleplay/android-developer/answer/9898842), [preview assets](https://support.google.com/googleplay/android-developer/answer/9866151), [category and tags](https://support.google.com/googleplay/android-developer/answer/9859673).

## Texts (es-419)

**App name** (max 30, already in the Console)

```text
Luca: finanzas personales
```

**Short description** (max 80)

```text
Luca anota tus gastos con las alertas de tu banco. Sin claves y en tu celular.
```

**Full description** (max 4000)

```text
Tus gastos se anotan solos. Luca lee las notificaciones y los correos que ya te mandan tus bancos y billeteras, y arma tu registro de gastos e ingresos en tu celular.

LO QUE HACES CON LUCA
• Ves cada compra, pago y transferencia con su monto, comercio y categoría.
• Sabes cuánto tienes hoy: tus cuentas, tu efectivo y, aparte, lo que debes en tus tarjetas.
• Miras en qué se te va la plata, por semana, mes o año.
• Le cuentas lo que pagaste en efectivo: escribe o di «pagué 12 mil de taxi en efectivo» y revisa antes de guardar.
• Pones presupuestos y metas, y Luca te avisa antes de que te pases.
• Llevas la cuenta de lo que prestaste, lo que te prestaron y tus compras a cuotas.

QUÉ BANCOS LEE HOY
• Nequi, Lulo Bank y RappiCard: notificaciones y correos.
• Davivienda y Nu: correos.
• Extractos en PDF, para leer tu saldo: Davivienda, Nequi, Nu, RappiCard, RappiCuenta, AV Villas y Global66.
¿Tu banco no está? Anota a mano lo que falte o mándanos una muestra desde la app.

Esta versión no lee mensajes de texto. Si tu banco solo te avisa por ahí, anota esos movimientos a mano.

TÚ DECIDES QUÉ LEE
Conectas cada fuente por separado y la apagas cuando quieras. De tus notificaciones, Luca solo procesa las de apps financieras que reconoce. De tu correo de Gmail u Outlook, solo los mensajes de bancos y billeteras que conoce, con permiso de solo lectura. Todo eso se lee dentro de tu celular.

TU INFORMACIÓN
• Luca nunca te pide las claves de tu banco.
• Puedes usarla sin cuenta: tus movimientos se guardan cifrados en tu celular.
• Si creas una cuenta, tu copia de seguridad sale cifrada de extremo a extremo: no la podemos leer.
• Descargas o borras tus datos desde la app.
• No tiene anuncios y no vendemos tus datos.

LO QUE LUCA NO ES
Luca no es un banco ni una entidad financiera. No mueve tu plata, no hace pagos, no presta dinero y no da asesoría financiera. La sección Préstamos es solo para anotar lo que tú y otras personas se prestan.

Luca no está afiliada a los bancos y billeteras que nombra, y ellos no la respaldan. Sus nombres y marcas son de sus dueños.

Para mayores de 18 años. ¿Preguntas? Escríbenos a soporte@luca.web-projects.app
```

**Release notes** (max 500; the Console asks for them inside the language tag)

```text
<es-419>
Primera versión de Luca en Google Play, en prueba.
• Lee las notificaciones y los correos de tus bancos y anota tus movimientos.
• Escríbele o dile lo que pagaste en efectivo.
• Mira tu saldo, tus gastos por categoría, presupuestos y metas.
Esta versión no lee mensajes de texto.
¿Algo no cuadra? Escríbenos desde Perfil › Envíanos una idea.
</es-419>
```

## Store settings

| Field | Value |
| --- | --- |
| App or game | Aplicación |
| Category | Finanzas |
| Tags | Up to five, chosen from the Console's own list. Pick the ones about *presupuesto* and *finanzas personales*; skip any about banking, payments, loans or investing |
| Email | soporte@luca.web-projects.app |
| Website | https://luca.web-projects.app |
| Phone | Leave empty |
| Privacy policy | https://luca.web-projects.app/privacidad |
| Account deletion page | https://luca.web-projects.app/eliminar-cuenta (live since 2026-12-22; goes in the Data safety form) |
| Countries | Colombia |

## Images

In [`play-assets/`](play-assets/). App icon: [`logos/app/play-store-512.png`](../../logos/app/play-store-512.png). The screens are the real Play build running the site's demo month: invented data, no names, no SMS. Made by luca-app `scripts/play-listing/make.mjs`.

| Order | File | Alt text (max 140) |
| --- | --- | --- |
| Feature graphic, 1024 × 500 | `grafico-destacado.jpg` | Luca. Tus gastos se anotan solos, junto a la lista de movimientos de la app. |
| 1, 1080 × 1920 | `telefono-1-movimientos.jpg` | Lista de movimientos por día, con comercio, cuenta y monto. |
| 2 | `telefono-2-inicio.jpg` | Inicio con el saldo total, lo que entró y salió en el mes y la deuda de la tarjeta. |
| 3 | `telefono-3-estadisticas.jpg` | Estadísticas del mes: lo que entró, lo que salió y el gasto por categoría. |
| 4 | `telefono-4-cuentale.jpg` | Un pago de taxi en efectivo, escrito en una frase y listo para revisar. |
| 5 | `telefono-5-por-revisar.jpg` | Luca pregunta a quién fue un envío de plata que la alerta no explica. |
| 6 | `telefono-6-privacidad.jpg` | Privacidad y datos: Luca no pide claves del banco y no puede mover dinero. |

## Why each claim is there

| Claim | Proof |
| --- | --- |
| Banks and channels | luca-app `packages/parsers/fixtures` (`nequi`, `lulo`, `rappicard`: `.notification` and `.email`; `davivienda`, `nu`: `.email`) and `statement-fixtures` |
| AV Villas alerts and Transfiya are not named | Luca reads them only by SMS |
| Bancolombia and DaviPlata are not named | No exact reader. Their app notifications are guessed and always go to *Por revisar* |
| *Todo eso se lee dentro de tu celular* | Policy §2; no alert or email goes to Luca's API |
| *No la podemos leer* | The backup is end-to-end encrypted (decision 0004) |

Before any change here, check it against the Play build, then make the images again if a screen changed.
