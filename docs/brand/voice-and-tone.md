# Voice, tone and UI copy

> How Luca speaks. Applies to app UI, notifications, store listings, emails and social posts. **All user-facing copy is Spanish (Colombia, `es-CO`)**; repository documentation is English.

## Personality

Luca is a **smart, calm friend who's good with money**.

| Luca is… | Luca is not… |
| --- | --- |
| Clear and direct | Corporate or legalistic |
| Warm and encouraging | Preachy, guilt-tripping or alarmist |
| Colombian and close (tú) | Foreign-sounding, or stiff (usted) |
| Honest about data and privacy | Vague ("we may use your data…") |
| Light, occasionally witty | Jokey about money problems |

## Core rules

1. **Address users as _tú_** ("Conecta tu correo"), never _usted_ or _vos_.
2. **Say what happened, then what to do.** _"No pudimos sincronizar Gmail. Vuelve a conectarlo."_
3. **Never shame spending.** Describe facts and offer options; the user decides.
   - ✅ _"Esta semana gastaste $180.000 en domicilios. ¿Quieres ponerte un límite?"_
   - ❌ _"¡Cuidado! Estás gastando demasiado en comida."_
4. **Be specific about privacy.** _"Solo leemos las alertas de tus bancos. Nunca tus correos personales."_
5. **Short beats complete.** Button labels: 1–3 words, verb first ("Conectar correo", "Guardar", "Ahora no").
6. **Sentence case** everywhere ("Movimientos recientes", not "Movimientos Recientes").
7. **Bank and wallet names** are written as their brands do: Nequi, Daviplata, Lulo Bank, Bancolombia, AV Villas, Davivienda, Nu, RappiPay, Bre-B, PSE.

## Formatting

| Item | Format | Example |
| --- | --- | --- |
| Money | `$` + dot thousands separator, no decimals by default | `$180.000`, `$2.845.300` |
| Money with decimals | comma decimal separator | `$12.500,50` |
| Income / expense | `+` / `−` (true minus sign U+2212) | `+$3.200.000`, `−$42.900` |
| Own-account transfer | ⇄, no sign | `⇄ $500.000` |
| Dates (recent) | relative | `Hoy`, `Ayer` |
| Dates (older) | day + short month, lowercase | `12 dic`, `3 ene 2027` |
| Time | 12-hour with `a. m.` / `p. m.` | `1:24 p. m.` |
| Percentages | number + space + % | `15 %` |

## Microcopy library

| Context | Copy |
| --- | --- |
| Onboarding headline | Todo tu dinero, en un solo lugar. |
| Onboarding privacy | Luca lee solo las alertas de tus bancos. Nunca te pedimos contraseñas. |
| Connect email CTA | Conectar correo |
| SMS permission ask | Activa la lectura de SMS para detectar los movimientos que tu banco te avisa por mensaje. |
| Skip | Ahora no |
| New transaction push | Nuevo movimiento: −$42.900 en Rappi (Nequi). |
| Income push | ¡Te llegó plata! +$3.200.000 de Nómina Acme en Bancolombia. |
| Inicio tip (rule in 02-inicio) | Esta semana gastaste $180.000 en domicilios, el doble que la semana pasada. · Ver movimientos · Ponerme un límite (Cambiar mi límite if it has a budget) · Ocultamos el consejo · No te mostraremos más consejos como este |
| Forgotten subscription | Llevas 3 meses pagando Spotify y Deezer. ¿Necesitas los dos? |
| Budget notice (phone + Notificaciones, decision 0013) | Vas en el 82 % de tu presupuesto de Compras · Te quedan $22.000 para 18 días. / Te pasaste por $15.400 en Transporte · Tu límite del mes es $250.000. |
| Card notices | Paga tu RappiCard antes del 5 de enero · Debes $1.230.000. (unknown debt: Agrega lo que debes para saber cuánto pagar.) / Hoy es el corte de tu RappiCard · Lo que compres desde mañana va en tu próximo extracto. |
| Loan reminder | ¿Ya te pagó tu hermano? · Te debe $50.000. Si ya te pagó, registra el abono. / Recuerda pagarle a {persona} · Le debes {resto}. / Recuerda pagar el fiado en {tienda} · Le debes {resto}. (Ocultar montos: Si ya te pagó, registra el abono. / Toca para ver lo que debes.) |
| Notifications with Ocultar montos | No figures on the lock screen: Te pasaste de tu presupuesto de Transporte · Toca para verlo en Luca. / Toca para ver cuánto te queda. / Toca para ver cuánto debes. |
| Notifications off in Android | Las notificaciones de Luca están apagadas en tu celular. Tus avisos siguen en Notificaciones dentro de Luca, pero no te llegan al celular. · Activar en el celular |
| Budget line (rule in presupuestos-y-metas) | Te pasaste por $15.400 · Vas en el 82 %: te quedan $22.000 para 17 días · Te quedan $168.000 para 17 días · Vas bien: 54 % a mitad de mes |
| Budget alert switch | Avisarme al 80 % · Te avisamos al celular y lo marcamos aquí antes de que te pases. |
| One budget per category | Ya tiene presupuesto |
| Goal states | Bancolombia · agrega su saldo para ver cuánto llevas · Ya llegaste a tu meta · Ya pasó noviembre 2026: te faltan $600.000 · A este ritmo, la cumples en octubre |
| Goal without an account | Lo anoto yo en Luca · Lo que has guardado · ¿Cuánto guardaste hoy? · Anotar · Todavía no has anotado nada. |
| Delete a budget or goal | Borrarlo no toca tus movimientos. · Borraste el presupuesto de Transporte · Deshacer |
| Leave a form with changes | ¿Salir sin guardar? · Salir sin guardar · Seguir editando |
| Agregar movimiento: incomplete, saved | Escribe el monto y elige una categoría para guardar · Guardamos Café · −$8.000 · Deshacer · Este movimiento no se guarda. |
| Editar movimiento: type and date | Lo leímos como gasto. Al guardar cuenta como ingreso y sale de tus gastos. · Lo cambiamos a gasto · Deshacer · Guardamos los cambios · Deshacer |
| Undo an automatic pairing (detalle-movimiento) | No fue entre mis cuentas · ¿A quién le enviaste esta plata? · No es un pago de tarjeta · ¿Qué fue este movimiento? · Un gasto · Una transferencia a otra cuenta mía · Dejar de emparejar pagos a Banco Davivienda · Lo cambiamos a gasto · Deshacer |
| Why two alerts were paired | Luca las juntó: el mismo valor, el mismo minuto y el nombre que llegó a Lulo es el tuyo. · Lo registramos solo porque ya pagaste así: Lulo Bank → Banco Davivienda es el pago de tu RappiCard. |
| Filtros (Movimientos) | Filtros, 3 activos · Limpiar filtros · Ver 48 movimientos · Ningún movimiento con estos filtros · Quita un filtro o cambia el periodo. · Desde · Hasta |
| Drafts not counted | 1 movimiento por revisar no se cuenta aún en los totales. · Revisar · Tampoco incluye 1 movimiento por revisar. · Revisar |
| Discard in Cuéntale | ¿Descartar lo que me contaste? · No se guarda nada de lo que escribiste. · Descartar · Seguir escribiendo · ¿Descartar 2 movimientos? · No se guarda ninguno de estos movimientos. · Seguir revisando · Quitar · Quitamos Almuerzo · Deshacer |
| Gasto diario promedio | Gasto diario promedio · $130.313 · en 15 días de diciembre |
| Detalle de categoría | Promedio $438.333 · Presupuesto de Mercado · ¿Quieres ponerle un límite a Salud? · Te avisamos antes de que te pases. · Ponerle un presupuesto · Este mes no has gastado en salud. · Movimientos de diciembre · Ver los 26 movimientos · Luca tiene tus movimientos desde el 1 de noviembre. |
| Sync error | No pudimos sincronizar Gmail. Vuelve a conectarlo para seguir viendo tus movimientos. |
| Empty state | Aún no hay movimientos. Conecta tu correo o tus apps del banco y Luca hará el resto. |
| Text capture prompt | Escríbeme qué movimientos hiciste. |
| Engine label (no AI) | Lector de Luca · sin IA |
| Text not understood | No te entendí bien. En “{texto}” no encontré un monto ni qué pasó. Escríbelo con el monto, en qué fue y con qué cuenta. |
| Voice capture prompt | Cuéntame qué movimientos hiciste. |
| Voice capture example hint | Ej.: "Pagué 25 mil de almuerzo con Nequi" |
| AI review | Esto fue lo que entendí. Revísalo antes de guardar. |
| AI unclear | ¿Con qué cuenta pagaste los 25.000? |
| Who understood a draft | Entendido por: Lector de Luca · Entendido por: {proveedor} |
| AI provider failed | No pudimos usar {proveedor}; revisa lo que entendí · Intentar de nuevo con {proveedor} (only until the first answer) |
| Cloud voice, no internet | No tienes internet · Tu IA de voz funciona en la nube, así que ahora no puede escucharte. No guardamos el audio. Escríbelo y Luca lo lee en tu celular, sin internet. · Escríbelo ahora · Ahora no |
| AI option not ready | Todavía no disponible |
| AI setup (local) | Usar la IA en mi celular: tus audios nunca salen del teléfono. |
| AI setup (cloud consent) | Para entenderte, enviaremos tu mensaje a {proveedor}. ¿Continuamos? |
| Chart empty state | Cuando tengas unos movimientos, aquí verás cómo se mueve tu plata. · Agregar un movimiento · Conectar fuentes |
| Scan, nothing new | No hay movimientos nuevos. Entre el {desde} y el {hasta} no llegó nada que no tuvieras guardado. Lo de antes sigue en Movimientos. |
| Scan, no bank alerts at all | No encontramos alertas de bancos. Entre el {desde} y el {hasta} no llegó ninguna alerta de un banco que Luca conozca. Tu banco puede avisar por SMS o a otro correo. · Elegir otras fechas · Conectar otra fuente |
| Scan, a source failed | Gmail se desconectó. Lo que ya leímos queda para revisar. · Se cortó el internet. Lo que ya leímos queda para revisar. |
| Scan, every source failed | No pudimos leer tu correo. Gmail se desconectó. Vuelve a conectarlo y lo intentamos otra vez. · Reconectar Gmail · Intentar de nuevo (offline: No pudimos conectarnos. Revisa tu internet e inténtalo de nuevo.) |
| Statements, wrong document number | Ese número no abrió los extractos. Revisa cada dígito e inténtalo de nuevo. |
| Scan time estimate | aprox. 1 min (never "~") |
| Search, no results | No encontramos movimientos con "{búsqueda}". Prueba con otra palabra. |
| Budget over | Te pasaste por {monto} en {categoría}. Aún quedan {días} días del mes. |
| Account choice title | ¿Cómo quieres usar Luca? |
| Account option | Con una cuenta: copia de seguridad cifrada y úsala en otro celular. |
| Offline option | Sin cuenta: todo se queda solo en este celular. |
| Offline warning | Si borras la app o pierdes el celular, pierdes tus datos. |
| Offline acknowledgement | Entiendo que mis datos solo estarán en este celular. |
| Disabled button reason (offline) | Marca la casilla para continuar |
| Returning user, title | Entra a tu cuenta |
| Returning user, offline note | ¿Usabas Luca sin cuenta? Esos datos se quedaron solo en tu otro celular y no se pueden traer aquí. |
| Before Google's permission | Google te va a pedir permiso. Verás un aviso que dice que Luca podrá “ver tus mensajes de correo electrónico”. Es el permiso de solo lectura más pequeño que ofrece Google. |
| Google permission refused | No pudimos conectar Gmail. No diste permiso de lectura. Inténtalo de nuevo y acepta “Ver tus mensajes de correo electrónico”. (quote Google's wording exactly, as above) |
| Before Microsoft's permission | Microsoft te va a pedir permiso. Verás un aviso de Microsoft que pide permiso para que Luca lea tu correo y siga conectado. Es solo lectura: es el permiso más pequeño que ofrece Microsoft para leer correos. · Continuar a Microsoft |
| Microsoft permission refused | No pudimos conectar Outlook. No diste permiso de lectura. Inténtalo de nuevo y acepta que Luca lea tu correo. |
| Permission screens, skip | Ahora no (same in default and denegado; never "Seguir sin esto") |
| Offline mode, what works | Funciona casi igual: correo, SMS, voz y estadísticas. Reenviar correos a Luca necesita una cuenta. (the app leaves out "voz" until voice capture ships) |
| Voice capture, finish | Terminar |
| Balance with nothing connected | — · Conecta una fuente para ver tu saldo |
| Balance, no balance known yet | — · Agrega tus saldos para ver tu total |
| Balance, some accounts unknown | Sin contar 2 cuentas · Agregar |
| Ask for balances (title) | Tus saldos de hoy. Las alertas dicen qué entra y qué sale, pero casi nunca cuánto tienes. Dinos tu saldo una vez y Luca lo mantiene al día. |
| Ask a balance / a card debt | ¿Cuánto tienes hoy? · ¿Cuánto debes hoy? · (empty field) Sin dato — never "$0" · Déjalo vacío si no sabes. |
| Balance read from a statement | Leímos tu extracto de AV Villas. Saldo al 30 nov: $245.000. Con tus movimientos desde el 1 dic (−$13.500) hoy tienes $231.500. · Del extracto del 30 nov · Toca para corregirlo · (card) Además, $305.672 en cuotas por facturar · Además, $305.672 en cuotas que tu banco aún no te cobra |
| Correct or forget one balance | Corrige el saldo de AV Villas · Guardar saldo · ¿Olvidar el saldo de Lulo Bank? Luca dejará de contar esta cuenta en tu Saldo total hasta que escribas su saldo otra vez. Sus movimientos no se borran. · Olvidar saldo · Dejarlo como estaba · ¿Saldo negativo? Es un sobregiro · Sobregiro: le debes al banco · (card) Saldo a favor |
| What was already there before the scan (0015 addendum 2026-12-18) | $200.000 de esto lo vio Luca en tus movimientos; $2.150.000 ya estaban antes del 1 dic. · Luca vio −$300.000 en tus movimientos desde el 1 dic; antes de esa fecha tenías $2.650.000. · Luca vio +$500.000 en tus movimientos desde el 1 dic; contamos desde $0 ese día para que ningún día quede en negativo. · (Cómo llegamos) Ya estaban antes del 1 dic |
| Luca suggests (Inicio, one at a time) | Une lo que Luca leyó con tu saldo de Davivienda · De tu saldo del 3 dic, Luca vio $200.000 en tus movimientos; $2.150.000 ya estaban antes del 1 dic. Así Luca sabe cuánto tenías cada día desde el 1 dic. Tu saldo de hoy no cambia. · Unir · No, gracias · Unimos lo de antes en Davivienda · No te lo volvemos a sugerir · Deshacer |
| Card with unknown debt | RappiCard · Agrega lo que debes |
| Review queue row (Inicio) | 3 movimientos por revisar · No cuentan en tus totales hasta que respondas |
| Review: money sent | ¿A quién le enviaste esta plata? A otra persona · A otra cuenta mía · Se la presté |
| Review: all done | Todo al día. No hay movimientos por revisar. |
| Review: footer | Cuando respondes, Luca aprende y la próxima vez lo registra solo. · (after Otra) Como fue desde una cuenta que Luca no sigue, te volveremos a preguntar la próxima vez. |
| Review: category after a spending answer | Guardado como gasto. ¿En qué categoría? Así cuenta bien en tus estadísticas y presupuestos. · Ahora no |
| Review: untracked own account | Otra cuenta que Luca no sigue · No cuenta como gasto |
| Review: unreadable alert | ¿Fue un movimiento de plata? · Sí, lo agrego · No es un movimiento |
| Inicio, scan in the background | Leyendo tus alertas… 23 movimientos encontrados hasta ahora. Ver · Terminamos de leer tus alertas. 47 movimientos para revisar antes de guardarlos. Revisar · No pudimos sincronizar Gmail. Tus movimientos del correo pueden estar incompletos. Reconectar |
| Notices: scan and review | Terminamos de leer tus alertas · Revisa 47 movimientos antes de guardarlos. · 3 movimientos por revisar · No cuentan en tus totales hasta que respondas. |
| Card values' source | Día 20 · lo escribiste tú · El cupo lo escribiste tú. |
| Card: register a payment | Fecha · Hoy · Fecha del pago · Otra cuenta que Luca no sigue · $1.230.000 bajan lo que debes. No sale de ninguna de tus cuentas en Luca. |
| Scan range (title) | ¿Qué fechas leemos? Empezamos el 1 del mes porque ahí suelen llegar el sueldo y los pagos. Puedes traer más meses cuando quieras. |
| Scan range options | Este mes · Desde el mes pasado · Últimos 3 meses · Personalizado |
| Scan progress | Leyendo tus alertas · 23 movimientos encontrados · Leyendo 31 de 48 |
| Rate-limit pause | Gmail nos pidió ir más despacio · seguimos en 12 s. Es normal: no tienes que hacer nada. |
| Scan review (title) | Revisa lo que encontramos. Quita los que no quieras guardar. |
| Scan review (save) | Guardar 45 movimientos · Los que quites no se cuentan ni vuelven a aparecer. |
| Inicio, card line | Tarjetas · Debes $1.230.000 · paga antes del 5 de enero |
| Inicio, loans line | Préstamos · Te deben $50.000 · debes $38.000 |
| Loan tags | Te debe · Debes |
| Préstamos footer | La plata que prestas o te prestan no cuenta como gasto ni como ingreso, ni en tus presupuestos. Lo que compras fiado sí cuenta como gasto en su categoría, el día que lo compras. Las tarjetas de crédito y los créditos del banco van aparte. (Never "Los préstamos no cuentan como gasto": a fiado's purchase does.) |
| Loan from voice | Le prestaste a tu hermano · Préstamo · Te debe · no cuenta como gasto |
| Repayment suggestion | ¿Es un abono de tu hermano? Recibiste $20.000 en Nequi de JUAN PÉREZ hoy, 9:40 a. m. Si es un abono, lo descontamos de lo que te debe y no cuenta como ingreso. |
| Forgive a loan | ¿Pasar a gasto lo que falta? · Ya no me lo va a pagar |
| Forgive a debt you owe | Ya no tengo que pagarlo · ¿Ya no tienes que pagarle a {who}? · Los {rest} que faltan se registran como ingreso en Otros ingresos, con fecha de hoy, y el préstamo se cierra. No entra plata a ninguna cuenta. · Pasar a ingreso · Ya no le debes a {who}: {rest} en Otros ingresos |
| Register a repayment | Registrar abono · Falta $30.000. Puede ser solo una parte. · Quedarían $20.000. |
| Repayment over what's left | Es más de lo que falta: $30.000. |
| Repayment saved / removed | Registraste un abono de $10.000 · Deshacer · Eliminaste el abono de $10.000 · Deshacer |
| Loan sender in alerts | ¿Cómo aparece tu hermano en tus alertas? · Nombre en tus alertas |
| Loan you owe | Le debes a tu mamá · No cuenta como ingreso. Cuando le pagues, regístralo como abono. |
| Closed loan | Tu hermano ya te pagó todo · Préstamo cerrado. Ya no suma en lo que te deben. · Volver a abrir el préstamo |
| Recordarme (loan) | Recordarme · Poner fecha · Luca te avisa a ti en este celular. Nunca le escribe a tu hermano. · En una semana · En 15 días · En un mes · Repetir: Solo una vez · Cada semana · Cada mes · Te avisamos el martes 22 de diciembre a las 9:00 a. m., y cada semana hasta que te pague todo. · Te avisamos el 22 dic · Deshacer · Quitar recordatorio · Quitaste el recordatorio · Venció el 14 dic |
| Fiado | ¿Qué recibiste? Plata · Algo fiado · ¿Qué te fiaron? · Cuenta como gasto en Mercado hoy. En Préstamos verás que le debes $48.000 a Tienda Don José. Cuando le pagues, ese pago no se cuenta otra vez. · Fiado · 8 dic · Te fiaron · Qué fue · Ya cuenta como gasto en Mercado. Cuando le pagues, regístralo como abono: ese pago no se cuenta otra vez. · ¿Eliminar el fiado de Tienda Don José? La compra fiada de $38.000 en Mercado se borra. Lo que ya le pagaste queda como gasto en Mercado, el día que pagaste. |
| Date picker | Fecha · Fecha del abono · Desde el 13 dic, el día que le prestaste. · Hoy · Ayer · Mes anterior · Mes siguiente · (screen reader) martes 15 de diciembre de 2026, hoy · …, no disponible |
| Abono without an open loan (Cuéntale) | No tienes un préstamo abierto con tu primo. ¿De cuál es este abono? · Tu hermano · te debe $30.000 · Le presté antes de usar Luca / Me prestó antes de usar Luca · No era un abono · (draft) Fiado · Le debes · cuenta como gasto en Mercado · Préstamo · Le debes · de antes de Luca |
| First card payment | ¿Este pago es de una tarjeta de crédito tuya? … lo contamos como pago de tarjeta y no como gasto, para no contar tus compras dos veces. |
| Card payment explained | Es el pago de tu tarjeta. No cuenta como gasto: tus compras ya se contaron el día que las hiciste. |
| Credit limit | Cupo disponible: $2.770.000 de $4.000.000 |
| Card dates unknown | Agregar fechas de corte y pago · Fechas de tu tarjeta: Las encuentras en tu extracto o en la app de tu banco. Deja vacío lo que no sepas. |
| Card purchases without cut-off | Compras de este mes · Agrega tu fecha de corte para verlas por periodo. |
| Compras a cuotas: choosing | ¿A cuántas cuotas? · Una sola · Otra · Tu compra cuenta completa como gasto el 2 de diciembre. Las cuotas solo cambian cómo te la cobra el banco. · 3 cuotas de $150.000, sin intereses. · Escribe un número entre 2 y 48 |
| Compras a cuotas: saved | Compra a 3 cuotas · Deshacer · Compra de una sola cuota · Deshacer |
| Compras a cuotas: card | Incluye $750.000 de compras a cuotas que tu banco aún no te ha cobrado. · Cuota 2 de 3 en este corte · $150.000 por cuota · Te falta $300.000 · ¿Compraste algo a cuotas? Ábrelo y elige a cuántas. · Agrega tu fecha de corte para ver cuántas cuotas te faltan. |
| Next card payment (not the bank's figure) | Tu próximo pago · Compras de una cuota · Cuotas de este corte · Suma sin intereses · Es lo que Luca ve desde el último corte, sin intereses ni lo que haya quedado sin pagar antes. El valor exacto llega en tu extracto. |
| Cuotas only on cards | ¿Con qué tarjeta? · Al guardar en Nequi se quitan las cuotas: solo las compras con tarjeta de crédito tienen cuotas. |
| Card footnote | Tus compras cuentan como gasto el día que las haces, también las de cuotas. El pago de la tarjeta no cuenta otra vez. |
| Inicio, several cards | Tarjetas · Debes $1.640.000 en 2 tarjetas · RappiCard, antes del 5 de enero |
| Statistics, empty period | No hay gastos en junio. Luca tiene tus movimientos desde el 1 de julio. |
| Statistics, refunds | Ya se restaron $35.000 de devoluciones. |
| Statistics, uncategorized | Luca todavía no sabe la categoría de $1.214.700 de tus gastos. Toca Sin categoría para verlos y ponérsela. |
| Notification switches (Perfil → Notificaciones) | Presupuestos · Al % que elegiste en cada uno y si te pasas · Tarjetas · 3 días antes del pago y el día del corte · Préstamos · El día que le pusiste a cada uno |
| Statistics exclusion | No incluye transferencias entre tus cuentas, préstamos ni pagos de tarjeta. |
| Recovery code | Guarda tu código de recuperación · Luca no puede ver ni recuperar este código. · Lo guardé en un lugar seguro. |
| Restore with code | Escribe tu código de recuperación · Abrir mi copia · No tengo el código |
| Start over without the code | Entiendo que mi copia anterior se borra para siempre. · Marca la casilla para empezar de cero · Empezar de cero con esta cuenta |
| Offline → account | Respaldar con una cuenta |
| Appearance title | Apariencia |
| Scheme helper | Cambia los colores de Luca. Tus cifras, categorías y alertas se ven igual en todos. |
| Scheme: Bosque | Bosque — Verde profundo, el de siempre |
| Scheme: Café | Café — Cálido, como el Eje Cafetero |
| Scheme: Caribe | Caribe — Fresco, como el mar de la costa |
| Scheme: Orquídea | Orquídea — Morado, por nuestra flor nacional |
| Scheme: Páramo | Páramo — Sobrio y calmado, de frailejones |
| Appearance mode options | Claro · Oscuro · Automático |
| Appearance preview | Vista previa: así se ve Luca · Así se ven los botones (a picture, never a control) |
| Text size | Tamaño del texto · Igual que en tu celular · Luca usa el tamaño de letra que elegiste en los ajustes del celular. · Cambiar |
| Sign out | ¿Cerrar sesión? · Primero respaldamos lo que falte. Luego borramos tus datos de este celular; tu copia queda en tu cuenta. Al volver a entrar, la abres con tu código de recuperación. También desconectamos tu correo y pausamos la lectura de tus SMS y notificaciones; al volver, Luca la retoma y te pide lo que haga falta. · Última copia: Hoy, 9:12 a. m. |
| Sign out with unanswered alerts (0006 addendum 2026-12-21) | Tienes 2 alertas por responder en Por revisar. Su texto solo está en este celular: si cierras sesión ahora, se pierden. (one: Tienes 1 alerta por responder en Por revisar. Su texto solo está en este celular: si cierras sesión ahora, se pierde.) · Responder ahora · Cerrar sesión de todos modos · Cancelar |
| Backup this phone can't open | No pudimos abrir cambios de tu copia. Cierra sesión y vuelve a entrar con tu código de recuperación. |
| Source status (every source) | Activo · Última lectura: hoy, 9:12 a. m. · Reconectar |
| After a restore, Inicio (0006 addenda 2026-12-20/21; one card) | Vuelve a conectar tu correo para seguir leyendo tus alertas. · Vuelve a activar la lectura de tus alertas. · Reconecta lo que Luca leía. + Luca dejó de leer Gmail, las notificaciones de tus bancos y tus SMS en este celular. · Reconectar Gmail · Activar notificaciones · Activar SMS · Ahora no |
| Notification listener not delivering (0019 addendum 2026-12-21) | Detalle de fuente: Sin llegar · Permiso dado · sin llegar · Permiso dado, pero Android no está entregando avisos a Luca. · Reconectar · Reconectando… · Listo: Android volvió a entregarle avisos a Luca. · Android todavía no reconecta a Luca. Prueba los pasos de abajo. · En Xiaomi, Redmi y POCO también ayuda activar el Inicio automático de Luca y poner su Ahorro de batería en «Sin restricciones». · Abrir ajustes de Luca · Apagar y encender el acceso. Inicio (same one card): Luca no está recibiendo las notificaciones de tus bancos. + Android dejó de entregárselas en este celular, aunque el permiso está dado. · Reconectar notificaciones · Ahora no. Rows: App de banco · Por revisar en tu otro celular |
| Source badge in Cuentas y fuentes (quality audit 2026-12-21) | Activo · Sin permiso · Sin llegar · Reconectar · Conectar |
| SMS: Lo último que Luca vio (0019 addendum 2026-12-21) | Acceso a tus SMS · Último SMS de un banco · Los últimos 20 SMS de bancos y qué hizo Luca con cada uno. Si Android no le entregó uno a Luca, lo recuperamos de tus SMS al abrirla (hasta 7 días). Solo se guarda en este celular, sin el texto. · Guardado · recuperado · Por leer · SMS del {código} · En Xiaomi, Redmi y POCO, con Luca cerrada Android puede no entregarle los SMS: activa el Inicio automático de Luca y pon su Ahorro de batería en «Sin restricciones». · Abrir ajustes de Luca |
| Technical details (0019 addendum 2026-12-21) | Detalles técnicos · Ocultar detalles técnicos · Permiso dado · lectura apagada · (row labels in plain Spanish: Permiso de notificaciones, Android conectado a Luca ahora, Apps de banco en la lista, Lectura de notificaciones (Luca / lector), Avisos en cola…; values sí / no / — ) |
| Mailbox disconnected | Luca ya no lee este correo. Google pide que vuelvas a dar permiso cada cierto tiempo. Los movimientos que ya guardamos se quedan. · Reconectar Gmail |
| Phone sources (SMS / notificaciones) | Solo SMS de bancos y billeteras: los reconocemos por el nombre del banco en el mensaje. Ignoramos los SMS de personas, las promociones y los códigos de verificación, y nunca enviamos nada. · Solo las notificaciones de estas apps. Las de tus demás apps nunca se leen. · Dejar de leer SMS |
| Read new alerts (was Sincronizar ahora) | Buscar movimientos nuevos |
| Unknown balance in a list | Ahorros *1190 · sin saldo · Agregar saldo |
| Cash | Efectivo · Lo que anotas a mano |
| AI key and consent | Tu clave · Permiso para usar {proveedor} · Aceptado el {fecha} · Retirar · Dar permiso · Retiraste el permiso. No enviaremos nada a {proveedor} sin preguntarte. · Dejar de usar tu clave · La borramos de este celular |
| AI key that failed | Primero prueba una clave que funcione · Verás los modelos cuando la conexión funcione. |
| Export | Descargar mis datos · Te preparamos un archivo con tus datos y lo guardas donde quieras. Luca no lo envía a ningún lado. · Hoja de cálculo (.csv) · Copia completa (.json) · Nunca incluye tus claves (número de documento, clave de IA) ni el texto de tus alertas. · Preparar archivo · Preparando tu archivo… · Tu archivo está listo · Guárdalo en una carpeta de tu celular o compártelo con otra app, como tu correo. · Guardar archivo · Compartir · No pudimos guardar el archivo · No pudimos compartir el archivo. Inténtalo de nuevo o guárdalo. |
| Delete data | Borrar todos mis datos |
| Delete confirmation | Listo. Borramos todos tus datos de Luca. |
| Delete, account call failed | No pudimos borrar tu cuenta y tu copia. Revisa tu internet e inténtalo de nuevo. No borramos nada de este celular. · Intentar otra vez |
| Loading (screen readers only, [decision 0016](../decisions/0016-loading-states-and-skeletons.md)) | Cargando tus movimientos… · Cargando tu inicio… · Cargando la cuenta… (one line per screen, "Cargando" + what the screen shows; never a visible "Cargando…" next to a skeleton) |
| Loading slow (after 10 s) | Esto está tardando más de lo normal. Sigue cargando; puedes ir a otra pestaña y volver. |
| Loading failed | No pudimos cargar tus movimientos · Tus datos siguen guardados en tu celular. Intenta otra vez; si sigue pasando, cierra y abre Luca. · Intentar otra vez |

## Taglines

- English: *Every peso, accounted for.*
- Spanish: *Cada peso, en su lugar.*
