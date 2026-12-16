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
| AI provider failed | No pudimos usar {proveedor}; revisa lo que entendí |
| AI option not ready | Todavía no disponible |
| AI setup (local) | Usar la IA en mi celular: tus audios nunca salen del teléfono. |
| AI setup (cloud consent) | Para entenderte, enviaremos tu mensaje a {proveedor}. ¿Continuamos? |
| Chart empty state | Cuando tengas unos movimientos, aquí verás cómo se mueve tu plata. |
| Scan, nothing new | No hay movimientos nuevos. Entre el {desde} y el {hasta} no llegó nada que no tuvieras guardado. Lo de antes sigue en Movimientos. |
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
| Voice capture, finish | Terminar |
| Balance with nothing connected | — · Conecta una fuente para ver tu saldo |
| Balance, no balance known yet | — · Agrega tus saldos para ver tu total |
| Balance, some accounts unknown | Sin contar 2 cuentas · Agregar |
| Ask for balances (title) | Tus saldos de hoy. Las alertas dicen qué entra y qué sale, pero casi nunca cuánto tienes. Dinos tu saldo una vez y Luca lo mantiene al día. |
| Ask a balance / a card debt | ¿Cuánto tienes hoy? · ¿Cuánto debes hoy? |
| Card with unknown debt | RappiCard · Agrega lo que debes |
| Review queue row (Inicio) | 3 movimientos por revisar · No cuentan en tus totales hasta que respondas |
| Review: money sent | ¿A quién le enviaste esta plata? A otra persona · A otra cuenta mía · Se la presté |
| Review: all done | Todo al día. No hay movimientos por revisar. |
| Scan range (title) | ¿Qué fechas leemos? Empezamos el 1 del mes porque ahí suelen llegar el sueldo y los pagos. Puedes traer más meses cuando quieras. |
| Scan range options | Este mes · Desde el mes pasado · Últimos 3 meses · Personalizado |
| Scan progress | Leyendo tus alertas · 23 movimientos encontrados · Leyendo 31 de 48 |
| Rate-limit pause | Gmail nos pidió ir más despacio · seguimos en 12 s. Es normal: no tienes que hacer nada. |
| Scan review (title) | Revisa lo que encontramos. Quita los que no quieras guardar. |
| Scan review (save) | Guardar 45 movimientos · Los que quites no se cuentan ni vuelven a aparecer. |
| Inicio, card line | Tarjetas · Debes $1.230.000 · paga antes del 5 de enero |
| Inicio, loans line | Préstamos · Te deben $50.000 · debes $38.000 |
| Loan tags | Te debe · Debes |
| Loan from voice | Le prestaste a tu hermano · Préstamo · Te debe · no cuenta como gasto |
| Repayment suggestion | ¿Es un abono de tu hermano? Recibiste $20.000 en Nequi de JUAN PÉREZ hoy, 9:40 a. m. Si es un abono, lo descontamos de lo que te debe y no cuenta como ingreso. |
| Forgive a loan | ¿Pasar a gasto lo que falta? · Ya no me lo va a pagar |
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
| Offline → account | Respaldar con una cuenta |
| Appearance title | Apariencia |
| Scheme helper | Cambia los colores de Luca. Tus cifras, categorías y alertas se ven igual en todos. |
| Scheme: Bosque | Bosque — Verde profundo, el de siempre |
| Scheme: Café | Café — Cálido, como el Eje Cafetero |
| Scheme: Caribe | Caribe — Fresco, como el mar de la costa |
| Scheme: Orquídea | Orquídea — Morado, por nuestra flor nacional |
| Scheme: Páramo | Páramo — Sobrio y calmado, de frailejones |
| Appearance mode options | Claro · Oscuro · Automático |
| Delete data | Borrar todos mis datos |
| Delete confirmation | Listo. Borramos todos tus datos de Luca. |

## Taglines

- English: *Every peso, accounted for.*
- Spanish: *Cada peso, en su lugar.*
