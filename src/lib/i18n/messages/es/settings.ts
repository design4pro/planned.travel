/**
 * Everything the settings module says, in Spanish.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** «Tú», as everywhere else in the Spanish catalogue.
 *
 * **Plural.** `Intl.PluralRules('es')` reports `one`, `many` and `other`;
 * `many` is CLDR's branch for the millions and inflects like `other`.
 *
 * **Length is load-bearing here.** Two controls on these screens truncate: the
 * hint under each section link, and the trigger of every regional select. Each
 * `nav.*.hint` therefore stays inside the English one's width, and
 * `regional.workspaceDefault` leads with a short word rather than a full
 * translation of «workspace default», which would push the currency name out of
 * the trigger.
 *
 * **Currency names are lower case**, which is how Spanish writes them, and the
 * ISO code beside them is derived in the route rather than translated.
 *
 * **Plan names are words, not proper nouns.** `Solo` and `Crew` name a way of
 * travelling, so Spanish says «En solitario» and «Grupo»; the stable identifier
 * is the plan id in `src/lib/plans.ts`, which no reader ever sees.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Historial de versiones',
  'nav.releases.hint': 'Descubre las mejoras',
  'releases.title': 'Historial de versiones',
  'releases.description':
    'Mejoras y correcciones publicadas en planned.travel.',
  'releases.version': 'Versión {version}',
  'releases.shipped': 'Publicada el {date}',
  'releases.updated': 'Notas actualizadas el {date}',
  'releases.features': 'Mejoras',
  'releases.fixes': 'Correcciones',
  'releases.empty.title': 'Aún no hay notas de versión',
  'releases.empty.body':
    'Aquí aparecerán las mejoras y correcciones publicadas.',
  'releases.error':
    'No se pudo cargar el historial de versiones. Inténtalo de nuevo.',
  'releases.olderError':
    'No se pudieron cargar las versiones anteriores. Tu lista actual sigue disponible.',
  'releases.retry': 'Reintentar',
  'releases.loading': 'Cargando el historial de versiones…',
  'releases.older': 'Mostrar versiones anteriores',
  'releases.fallback': 'Estas notas están disponibles en inglés.',
  'releases.loaded': {
    one: 'Versiones anteriores cargadas: {value}.',
    many: 'Versiones anteriores cargadas: {value}.',
    other: 'Versiones anteriores cargadas: {value}.',
  },

  'workspace.invite.invite': 'Invitar',
  'workspace.invite.resend': 'Reenviar',
  'workspace.invite.revoke': 'Revocar',
  'workspace.invite.confirm': 'Revocar invitación',
  'workspace.invite.expired': 'Caducada',
  'workspace.invite.by': 'Invitación de {name}',
  'workspace.invite.sent': 'Invitación enviada',
  'workspace.invite.revoked': 'Invitación revocada',
  'workspace.invite.delivery':
    'Invitación guardada, pero el envío falló. Vuelve a enviarla.',
  'workspace.invite.duplicate':
    'Ya hay una invitación pendiente. Vuelve a enviarla.',
  'workspace.invite.existing':
    'Esta persona ya pertenece al espacio de trabajo.',
  'workspace.invite.failed':
    'Invitación no disponible. Actualiza la lista e inténtalo de nuevo.',
  'workspace.invite.reload': 'Actualizar invitaciones',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Cuenta',
  'page.title': 'Ajustes',
  'page.description':
    'Todo sobre ti, sobre tu espacio de trabajo y sobre cómo se comporta planned.travel',
  'page.error': 'Los ajustes no se han cargado',

  'nav.label': 'Secciones de los ajustes',
  'nav.profile': 'Perfil',
  'nav.profile.hint': 'Tú, las fechas y el dinero',
  'nav.language': 'Idioma',
  'nav.language.hint': 'El idioma de cada pantalla',
  'nav.appearance': 'Apariencia',
  'nav.appearance.hint': 'Tema, movimiento y el mapa',
  'nav.security': 'Seguridad',
  'nav.security.hint': 'Contraseña, dos pasos, claves',
  'nav.notifications': 'Notificaciones',
  'nav.notifications.hint': 'Bandeja, correo y móvil',
  'nav.workspace': 'Espacio de trabajo',
  'nav.workspace.hint': 'Miembros y valores comunes',
  'nav.admin': 'Consola del espacio de trabajo',
  'nav.admin.hint': 'Miembros, invitaciones y actividad reciente',
  'nav.billing': 'Facturación',
  'nav.billing.hint': 'Plan, plazas y facturas',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Guardar los cambios',
  'error.retryBody':
    'No se ha perdido nada. Revisa tu conexión e inténtalo otra vez.',
  'role.owner': 'Propietario',
  'role.admin': 'Administrador',
  'role.member': 'Miembro',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Predeterminado — {value}',
  'regional.currency.AUD': 'dólar australiano',
  'regional.currency.CAD': 'dólar canadiense',
  'regional.currency.CHF': 'franco suizo',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'libra esterlina',
  'regional.currency.JPY': 'yen japonés',
  'regional.currency.PLN': 'zloty polaco',
  'regional.currency.SEK': 'corona sueca',
  'regional.currency.USD': 'dólar estadounidense',
  'regional.distance.metric': 'Kilómetros',
  'regional.distance.imperial': 'Millas',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Tu perfil no se ha cargado',
  'profile.account.title': 'Tu cuenta',
  'profile.account.description':
    'Tu nombre y tu correo vienen de la cuenta con la que entras.',
  'profile.email.verified': 'Correo verificado',
  'profile.email.unverified': 'Correo sin verificar',
  'profile.twoFactor.on': 'Dos pasos activados',
  'profile.figure.workspace': 'Espacio de trabajo',
  'profile.figure.role': 'Rol',
  'profile.figure.joined': 'Miembro desde',
  'profile.figure.joinedUnknown': 'Sin registrar',
  'profile.regional.title': 'Fechas, dinero y unidades',
  'profile.regional.description':
    'Esto sustituye los valores del espacio de trabajo solo para ti. Si dejas uno como está, sigue al espacio.',
  'profile.regional.saving': 'Guardando tus preferencias',
  'profile.regional.saved': 'Tus preferencias están guardadas',
  'profile.regional.saveFailed': 'Tus preferencias no se han guardado',
  'profile.language.label': 'Idioma',
  'profile.language.hint':
    'Se elige en su propia pantalla, donde cada idioma está escrito en su propia grafía.',
  'profile.language.action': 'Cambiar',
  'profile.timezone.label': 'Zona horaria',
  'profile.timezone.hint':
    'Las horas de salida y de llegada se muestran con esta zona.',
  'profile.currency.label': 'Moneda',
  'profile.currency.hint':
    'Los viajes nuevos empiezan con esta moneda; cada viaje puede cambiarla.',
  'profile.dateFormat.label': 'Formato de fecha',
  'profile.weekStart.label': 'La semana empieza en',
  'profile.weekStart.hint':
    'Vale para todos los calendarios, incluida la rejilla anual de vacaciones.',
  'profile.distance.label': 'Distancia',

  /* --------------------------------------------------------------- language */
  'language.error': 'Tus ajustes de idioma no se han cargado',
  'language.section.title': 'Idioma',
  'language.section.description':
    'Cada pantalla, cada botón y cada fecha se leen en el idioma que elijas aquí: veintitrés, y cada uno escrito en su propia grafía.',
  'language.label': 'Elige un idioma',
  'language.followWorkspace': 'Seguir al espacio de trabajo',
  'language.state.yours': 'Tu idioma',
  'language.state.workspace': 'Lo pone el espacio de trabajo',
  'language.state.hint.override':
    'Es tu elección. Vale solo para ti, en todos los dispositivos desde los que entres.',
  'language.state.hint.workspace':
    'No tienes un idioma propio, así que lees el que tenga puesto el espacio de trabajo. Un propietario o un administrador puede cambiarlo en Espacio de trabajo.',
  'language.saved': 'planned.travel ya habla {language}',
  'language.saveFailed': 'Tu idioma no ha cambiado',
  'language.saveFailedBody':
    'No se ha perdido nada y sigues leyendo {language}. Revisa tu conexión y vuelve a elegir.',
  'language.reload.title': 'Tu idioma está guardado',
  'language.reload.body':
    'Esta página no ha podido terminar de cambiar a {language}. Recárgala para leer el producto en tu idioma nuevo.',
  'language.sample.title': 'Cómo se leerán las fechas y los números',
  'language.sample.description':
    'Los mismos tres valores, escritos como los escribe este idioma.',
  'language.sample.date': 'Una fecha',
  'language.sample.number': 'Un número',
  'language.sample.money': 'Un importe',
  'language.legal':
    'Las condiciones y el aviso de privacidad se publican solo en inglés. Todo lo demás del producto está traducido.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Distribución',
  'appearance.layout.label': 'Distribución amplia',
  'appearance.layout.hint':
    'Usa todo el ancho de la aplicación y alinea los widgets del panel con el próximo viaje. Se guarda solo en este navegador.',
  'appearance.error': 'La apariencia no se ha cargado',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'Los dos temas están diseñados, no invertidos. Elige el que leas más a gusto.',
  'appearance.theme.light': 'Claro',
  'appearance.theme.lightHint': 'Papel cálido, todo el día',
  'appearance.theme.dark': 'Oscuro',
  'appearance.theme.darkHint': 'Carbón cálido, nunca negro',
  'appearance.theme.system': 'Sistema',
  'appearance.theme.systemHint': 'Seguir al dispositivo',
  'appearance.theme.showing': 'Ahora se ve la paleta {palette}.',
  'appearance.theme.showingSystem':
    'Ahora se ve la paleta {palette}, siguiendo a tu dispositivo.',
  'appearance.palette.light': 'clara',
  'appearance.palette.dark': 'oscura',
  'appearance.motion.title': 'Movimiento y mapas',
  'appearance.motion.label': 'Reducir el movimiento',
  'appearance.motion.hint':
    'Convierte las animaciones de entrada en un simple fundido. El ajuste de reducción de movimiento de tu sistema operativo se respeta siempre.',
  'appearance.map.label': 'Estilo del mapa',
  'appearance.map.hint': 'El mapa base del planificador y del mapa del mundo.',
  'appearance.map.workspace': 'Seguir al espacio de trabajo',
  'appearance.map.workspaceHint':
    'Lo que haya elegido el propietario del espacio de trabajo.',
  'appearance.map.auto': 'Automático',
  'appearance.map.autoHint': 'Sigue tu tema claro u oscuro.',
  'appearance.map.paper': 'Papel',
  'appearance.map.paperHint': 'Cálido y claro, sea cual sea tu tema.',
  'appearance.map.charcoal': 'Carbón',
  'appearance.map.charcoalHint': 'Cálido y oscuro, sea cual sea tu tema.',
  'appearance.map.quiet': 'Discreto',
  'appearance.map.quietHint':
    'Sin nombres de calles, para que tus chinchetas se lean primero.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'En una pantalla compartida',
  'appearance.privacy.codesLabel':
    'Ocultar los códigos de confirmación hasta que los pida',
  'appearance.privacy.codesHint':
    'Las referencias de reserva y los números de confirmación quedan enmascarados en el escritorio de reservas y en los transportes hasta que hagas clic en ellos o los toques, y vuelven a enmascararse cuando pasas a otra cosa. Los precios no se ocultan nunca.',
  'appearance.saveFailed': 'Ese cambio no se ha guardado',
  'appearance.saveFailedBody':
    'Aquí se ve, pero el próximo dispositivo desde el que entres no lo tendrá.',

  /* --------------------------------------------------------------- security */
  'security.error': 'La seguridad no se ha cargado',
  'security.unverified.title':
    'Tu correo electrónico todavía no está verificado',
  'security.unverified.body':
    'Los cambios de contraseña y las invitaciones a viajes se envían a {email}. Verificarlo es lo que demuestra que la dirección es tuya.',
  'security.unverified.action': 'Enviar el enlace otra vez',
  'security.signin.title': 'Acceso',
  'security.signin.description':
    'Cómo demuestras que eres tú. Los dos pasos y las claves de acceso son más fuertes que una contraseña sola.',
  'security.email.label': 'Correo electrónico',
  'security.email.verified': 'Verificado',
  'security.email.unverified': 'Sin verificar',
  'security.password.label': 'Contraseña',
  'security.password.hint':
    'Cámbiala cuando quieras: te enviaremos un enlace de un solo uso en vez de pedirte la anterior.',
  'security.password.action': 'Cambiar la contraseña',
  'security.twoFactor.label': 'Verificación en dos pasos',
  'security.twoFactor.onHint':
    'Se pide un código de tu aplicación al iniciar sesión con correo y contraseña, salvo que confíes en este navegador.',
  'security.twoFactor.offHint':
    'Añade un código de seis dígitos de una aplicación de autenticación por encima de la contraseña.',
  'security.twoFactor.on': 'Activada',
  'security.twoFactor.off': 'Desactivada',
  'security.twoFactor.manage': 'Gestionar',
  'security.twoFactor.enable': 'Activar',
  'security.passkeys.label': 'Claves de acceso',
  'security.passkeys.hint':
    'Entra con tu huella, tu rostro o una llave de seguridad, sin escribir nada.',
  'security.passkeys.action': 'Gestionar las claves',
  'security.session.title': 'Esta sesión',
  'security.session.description': 'El navegador en el que lees esto.',
  'security.session.label': 'Sesión iniciada como',
  'security.session.expires': 'Caduca {date}',
  'security.session.expiresSoon': 'pronto',
  'security.session.noExpiry': 'Sin caducidad registrada',
  'security.signOut.label': 'Cerrar sesión',
  'security.signOut.hint':
    'Termina esta sesión y te devuelve a la pantalla de acceso. Los demás dispositivos siguen dentro.',
  'security.signOut.pending': 'Cerrando la sesión',
  'security.signOut.failed': 'No se ha cerrado tu sesión',
  'security.signOut.failedBody': 'Revisa tu conexión e inténtalo otra vez.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Los ajustes de notificaciones no se han cargado',
  'notifications.title': 'Notificaciones',
  'notifications.description':
    'Cada interruptor vale solo para ti. Apagar uno nunca impide que la cosa pase: solo impide que te la contemos.',
  'notifications.caption': 'Qué notificaciones llegan a cada canal',
  'notifications.event': 'Evento',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Esa preferencia no se ha guardado',
  'notifications.saveFailedBody':
    'Hemos devuelto el interruptor a su sitio. Revisa tu conexión e inténtalo otra vez.',
  'notifications.channel.in_app': 'En la aplicación',
  'notifications.channel.in_app.hint': 'La campana de la barra superior',
  'notifications.channel.email': 'Correo',
  'notifications.channel.email.hint': 'A la dirección con la que entras',
  'notifications.channel.push': 'Aviso al móvil',
  'notifications.channel.push.hint':
    'En los dispositivos donde lo has permitido',
  'notifications.event.trip.invited': 'Invitaciones a viajes',
  'notifications.event.trip.invited.hint':
    'Alguien te añade a un viaje que está preparando.',
  'notifications.event.trip.updated': 'Cambios en el plan',
  'notifications.event.trip.updated.hint':
    'Se mueve un día, una parada o una fecha de un viaje en el que estás.',
  'notifications.event.trip.starting_soon': 'Recordatorios de salida',
  'notifications.event.trip.starting_soon.hint':
    'Un aviso en los días previos a un viaje.',
  'notifications.event.reservation.reminder': 'Recordatorios de reservas',
  'notifications.event.reservation.reminder.hint':
    'Se acerca un alojamiento, una mesa o una entrada.',
  'notifications.event.expense.added': 'Gastos nuevos',
  'notifications.event.expense.added.hint':
    'Alguien apunta dinero gastado en un viaje compartido.',
  'notifications.event.expense.settled': 'Cuentas saldadas',
  'notifications.event.expense.settled.hint':
    'Se ha pagado un saldo del que formabas parte.',
  'notifications.event.list.assigned': 'Tareas asignadas',
  'notifications.event.list.assigned.hint':
    'Algo de una lista de equipaje o de tareas pasa a ser tuyo.',
  'notifications.event.collab.message': 'Conversación del viaje',
  'notifications.event.collab.message.hint':
    'Mensajes nuevos en un viaje en el que participas.',
  'notifications.event.organization.invited': 'Invitaciones a espacios',
  'notifications.event.organization.invited.hint':
    'Te invitan a un espacio de trabajo.',

  'notifications.event.billing.plan_changed': 'Cambios de suscripción',
  'notifications.event.billing.plan_changed.hint':
    'Tu espacio de trabajo cambia de plan.',
  'notifications.event.billing.invoice_paid': 'Recibos de pago',
  'notifications.event.billing.invoice_paid.hint':
    'Se ha pagado una factura de tu espacio de trabajo.',
  'notifications.event.billing.payment_failed': 'Problemas de pago',
  'notifications.event.billing.payment_failed.hint':
    'Un cobro de tu espacio de trabajo no se ha completado.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'El espacio de trabajo no se ha cargado',
  'workspace.summary.description': 'Plan {plan} · creado el {date}',
  'workspace.summary.createdRecently': 'hace poco',
  'workspace.summary.billingAction': 'Plan y facturación',
  'workspace.seats.label': 'Plazas usadas',
  'workspace.seats.value': '{used} de {limit}',
  'workspace.seats.note':
    'Las invitaciones pendientes ocupan plaza, así que un espacio nunca puede pasarse del plan que paga.',
  'workspace.seatsFull.title': 'Todas las plazas de este plan están ocupadas',
  'workspace.seatsFull.body':
    '{members} y {invitations} llenan las {limit} plazas.',
  'workspace.seatsFull.action': 'Añadir plazas',
  'workspace.members.count': {
    one: '{value} miembro',
    many: '{value} miembros',
    other: '{value} miembros',
  },
  'workspace.invitations.count': {
    one: '{value} invitación pendiente',
    many: '{value} invitaciones pendientes',
    other: '{value} invitaciones pendientes',
  },
  'workspace.members.title': 'Miembros',
  'workspace.members.description':
    'Todo el mundo que ve los viajes, el dinero y los archivos de este espacio.',
  'workspace.members.tableLabel': 'Miembros de este espacio de trabajo',
  'workspace.members.person': 'Persona',
  'workspace.members.role': 'Rol',
  'workspace.members.joined': 'Se unió',
  'workspace.invitations.title': 'Invitaciones',
  'workspace.invitations.description':
    'Personas invitadas que todavía no han entrado.',
  'workspace.invitations.emptyTitle': 'No hay invitaciones pendientes',
  'workspace.invitations.emptyBody':
    'Todo el mundo a quien se invitó a este espacio ya ha entrado.',
  'workspace.invitations.expires': 'Caduca {date}',
  'workspace.invitations.expiresSoon': 'pronto',
  'workspace.defaults.title': 'Valores comunes',
  'workspace.defaults.description':
    'Con qué empiezan un viaje nuevo y un miembro nuevo. Cualquiera puede cambiarlos para sí mismo en su perfil.',
  'workspace.defaults.readOnly': 'Solo lectura',
  'workspace.defaults.saving': 'Guardando los valores del espacio',
  'workspace.defaults.saved': 'Los valores del espacio están guardados',
  'workspace.defaults.saveFailed': 'Los valores del espacio no se han guardado',
  'workspace.defaults.saveFailedBody':
    'Solo un propietario o un administrador puede cambiarlos. Revisa tu conexión y vuelve a intentarlo.',
  'workspace.currency.label': 'Moneda por defecto',
  'workspace.currency.hint': 'Los viajes nuevos se presupuestan en esta.',
  'workspace.language.label': 'Idioma',
  'workspace.language.hint': 'Lo que lee quien no ha elegido un idioma propio.',
  'workspace.timezone.label': 'Zona horaria',
  'workspace.dateFormat.label': 'Formato de fecha',
  'workspace.weekStart.label': 'La semana empieza en',
  'workspace.distance.label': 'Distancia',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'La facturación no se ha cargado',
  'billing.loading': 'Cargando el plan y sus recibos',
  'billing.status.none': 'Sin suscripción',
  'billing.status.trialing': 'Prueba',
  'billing.status.active': 'Activa',
  'billing.status.past_due': 'Pago fallido',
  'billing.status.unpaid': 'Sin pagar',
  'billing.status.paused': 'En pausa',
  'billing.status.canceled': 'Cancelada',
  'billing.status.incomplete': 'Incompleta',
  'billing.status.incomplete_expired': 'Caducada',

  'billing.return.pending': 'Comprobando el cambio de plan',
  'billing.return.checking': 'Comprobando la facturación',
  'billing.return.confirmed': 'Plan confirmado',
  'billing.return.scheduled': 'Cambio de plan programado',
  'billing.return.delayed': 'La confirmación tarda más',
  'billing.return.body':
    'Actualiza para comprobar de nuevo. Si el cambio sigue sin confirmarse, contacta con soporte.',
  'billing.return.scheduledBody':
    'El cambio entrará en vigor el {date}. Tu plan actual seguirá vigente hasta entonces. Esto no confirma los cambios en el número de plazas.',

  'billing.checkout.cancelledTitle': 'Pago cancelado',
  'billing.checkout.cancelledBody':
    'No se ha cobrado nada y tu plan no ha cambiado.',
  'billing.portal.backTitle': 'De vuelta desde Polar',
  'billing.portal.backBody':
    'Lo que hayas cambiado allí llega aquí en cuanto Polar lo confirma.',
  'billing.refresh': 'Actualizar',
  'billing.readOnly.title': 'Eres miembro de este espacio de trabajo',
  'billing.readOnly.body':
    'Solo un propietario o un administrador puede cambiar la suscripción. Para ti, todo lo de abajo es de solo lectura.',

  'billing.hero.label': 'Plan actual',
  'billing.hero.endsAtPeriod': 'Termina al cerrar el periodo',
  'billing.hero.perYear': '/ año',
  'billing.hero.perMonth': '/ mes',
  'billing.hero.freeAllowance': '{trips} viajes, un viajero',
  'billing.hero.perSeatLine': '{seats} miembros × {price}',
  'billing.hero.singleTraveller': 'Un viajero',
  'billing.price.free': 'Gratis',
  'billing.provider.opening': 'Abriendo Polar',
  'billing.renewal.trialEndsToday':
    'Tu prueba termina hoy. El primer cargo llega después, salvo que canceles antes.',
  'billing.renewal.trialEndsIn': {
    one: 'Tu prueba termina en {value} día y después llega el primer cargo, salvo que canceles antes.',
    many: 'Tu prueba termina en {value} días y después llega el primer cargo, salvo que canceles antes.',
    other:
      'Tu prueba termina en {value} días y después llega el primer cargo, salvo que canceles antes.',
  },
  'billing.renewal.trialEnded': 'Tu prueba ha terminado.',
  'billing.renewal.endsNoDate':
    'Este plan está previsto que termine y no se renovará.',
  'billing.renewal.endsOn':
    'Este plan termina el {date}. No se borra nada: los módulos de pago simplemente se cierran.',
  'billing.renewal.pastDue':
    'El último pago no ha salido bien. Actualiza la tarjeta para no perder los módulos de pago.',
  'billing.renewal.unpaid':
    'Esta suscripción está sin pagar y los módulos de pago están cerrados.',
  'billing.renewal.paused':
    'Esta suscripción está en pausa. Reanúdala cuando quieras volver a viajar.',
  'billing.renewal.lapsed':
    'Elige un plan de abajo para volver a abrir las reservas y el diario.',
  'billing.renewal.incomplete':
    'Polar todavía espera la confirmación de este pago.',
  'billing.renewal.free':
    'Dos viajes a la vez, por la cara. Mejora el plan cuando se te quede pequeño.',
  'billing.renewal.auto': 'Se renueva solo.',
  'billing.renewal.renewsOn': 'Se renueva el {date}.',

  'billing.usage.title': 'Uso',
  'billing.usage.description':
    'Se cuenta en vivo, así que ningún medidor está desfasado. Los límites siguen al plan que esté en vigor ahora mismo.',
  'billing.quota.seats': 'Miembros',
  'billing.quota.trips': 'Viajes',
  'billing.quota.storageBytes': 'Almacenamiento',
  'billing.quota.unlimited': 'Sin límite',
  'billing.quota.places': 'Lugares',
  'billing.quota.placesHint': 'En todos los viajes de este espacio de trabajo',
  'billing.quota.exhausted.places': 'Se ha agotado el cupo de lugares',
  'billing.quota.over.places': 'El límite de lugares se ha superado en {value}',
  'billing.quota.noLimit': 'Este plan no pone límite',
  'billing.quota.used': '{quota} en uso',
  'billing.quota.value': '{used} de {limit}',
  'billing.quota.over.seats': {
    one: '{value} plaza por encima del límite de este plan',
    many: '{value} plazas por encima del límite de este plan',
    other: '{value} plazas por encima del límite de este plan',
  },
  'billing.quota.over.trips': {
    one: '{value} hueco de viaje por encima del límite de este plan',
    many: '{value} huecos de viaje por encima del límite de este plan',
    other: '{value} huecos de viaje por encima del límite de este plan',
  },
  'billing.quota.over.storage': '{value} por encima del límite de este plan',
  'billing.quota.exhausted.seats':
    'Todas las plazas de este plan están ocupadas',
  'billing.quota.exhausted.trips':
    'Todos los huecos de viaje de este plan están en uso',
  'billing.quota.exhausted.storage':
    'El almacenamiento de este plan está lleno',
  'billing.quota.left': 'Queda {value}',

  'billing.plans.title': 'Planes',
  'billing.plans.description':
    'Cambia de plan cuando quieras. Las mejoras se prorratean al día; una bajada espera a que acabe el periodo que ya has pagado.',
  'billing.interval.label': 'Periodo de facturación',
  'billing.interval.monthly': 'Mensual',
  'billing.interval.yearly': 'Anual',
  'billing.plan.free.name': 'Gratis',
  'billing.plan.free.tagline': 'Prepara tus dos próximos viajes',
  'billing.plan.free.feature.trips': 'Dos viajes a la vez y hasta 150 lugares',
  'billing.plan.free.feature.itinerary': 'Itinerario día a día y mapa',
  'billing.plan.free.feature.lists':
    'Listas de equipaje y presupuestos sencillos',
  'billing.plan.free.feature.atlas':
    'El mapa del mundo que marca dónde has estado',
  'billing.plan.solo.name': 'En solitario',
  'billing.plan.solo.tagline': 'Para quien lo planea todo',
  'billing.plan.solo.feature.trips': 'Viajes y lugares sin límite',
  'billing.plan.solo.feature.modules':
    'Todos los módulos: reservas, diario, presupuestos y equipaje',
  'billing.plan.solo.feature.storage': '5 GB para fotos y documentos',
  'billing.plan.solo.feature.export': 'Exportación a PDF y al calendario',
  'billing.plan.crew.name': 'Grupo',
  'billing.plan.crew.tagline': 'Para familias, amigos y equipos pequeños',
  'billing.plan.crew.feature.members':
    'Hasta diez miembros, con pago por persona',
  'billing.plan.crew.feature.realtime':
    'Colaboración en vivo, con los cursores de todos',
  'billing.plan.crew.feature.everything':
    'Viajes y lugares sin límite y todos los módulos',
  'billing.plan.crew.feature.storage':
    'Sitio compartido para las fotos y los documentos de todos',

  'billing.plan.current': 'Plan actual',
  'billing.plan.currentBadge': 'Actual',
  'billing.plan.popular': 'El más elegido',
  'billing.plan.switchYearly': 'Cambiar a anual',
  'billing.plan.switchMonthly': 'Cambiar a mensual',
  'billing.plan.upgradeTo': 'Mejorar a {plan}',
  'billing.plan.changeTo': 'Cambiar a {plan}',
  'billing.plan.perMemberMonth': '/ miembro / mes',
  'billing.plan.perMonth': '/ mes',
  'billing.plan.alwaysFree': 'Siempre gratis, sin tarjeta',
  'billing.plan.billedYearly': '{amount} al año',
  'billing.plan.billedMonthly': '{amount} al mes',
  'billing.plan.members': 'Miembros',
  'billing.plan.membersHint': 'Cámbialo cuando quieras: la factura lo sigue.',
  'billing.plan.seatOption': {
    one: '{value} miembro',
    many: '{value} miembros',
    other: '{value} miembros',
  },

  'billing.invoices.number': 'Factura',
  'billing.invoices.date': 'Fecha',
  'billing.invoices.amount': 'Importe',
  'billing.invoices.status': 'Estado',
  'billing.invoice.paid': 'Pagada',
  'billing.invoice.draft': 'Borrador',
  'billing.invoice.void': 'Anulada',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'El proveedor de pagos rechazó esa solicitud. Inténtalo de nuevo en un momento.',
  'billing.failure.reference': 'Referencia para el soporte: {reference}',
  'billing.failure.forbidden':
    'Tu rol no permite eso en la facturación de este espacio de trabajo. Pídeselo a un propietario o a un administrador.',
  'billing.failure.providerRefused':
    'Polar no aceptó ese cambio. Compara el número de plazas con tus miembros y vuelve a intentarlo, o usa el portal de facturación.',
  'billing.failure.rateLimited':
    'Polar está saturado ahora mismo. No se cambió nada. Vuelve a intentarlo en un minuto.',
  'billing.failure.notConnected':
    'La facturación aún no está conectada en este despliegue, así que no se cambió nada. Contacta con el soporte.',
  'billing.failure.orderNotInvoiceable':
    'Polar no puede emitir una factura para este pedido. Si no tiene nombre o dirección de facturación, añádelos en el portal de facturación y vuelve a intentarlo; si no, contacta con el soporte.',
  'billing.discount.toggle': '¿Tienes un código promocional?',
  'billing.discount.label': 'Código promocional',
  'billing.discount.hint': 'Se aplicará al plan que elijas a continuación.',
  'billing.discount.hintCurrent':
    'Aplícalo a tu plan actual o elige un plan a continuación.',
  'billing.discount.applyCurrent': 'Aplicar al plan actual',
  'billing.discount.applying': 'Aplicando el código…',
  'billing.discount.invalidFormat':
    'Los códigos tienen de 3 a 64 letras y cifras.',
  'billing.discount.rejected.invalid':
    'Ese código no es válido. Revísalo e inténtalo de nuevo.',
  'billing.discount.rejected.rateLimited':
    'Demasiados códigos probados. Inténtalo de nuevo dentro de una hora.',
  'billing.discount.rejected.notApplicable':
    'Ese código no se aplica a este plan.',
  'billing.discount.rejected.busy':
    'Ahora no se pueden comprobar los códigos. Inténtalo de nuevo dentro de un minuto.',
  'billing.discount.nextRenewal':
    'Tu código promocional se aplica a partir de tu próxima renovación.',
  'billing.discount.appliedTitle': 'Código promocional aplicado',
  'billing.hero.manage': 'Gestionar la facturación',
  'billing.hero.manageHint':
    'Las tarjetas, la dirección de facturación, el NIF, los recibos y la cancelación están en Polar, que emite la factura.',
  'billing.hero.manageHintNone':
    'Todavía no hay perfil de facturación. Al elegir un plan de pago abajo se crea uno, y a partir de entonces el portal se abre.',
  'billing.portal.opening': 'Abriendo el portal de facturación',
  'billing.plan.notApplied': 'Ese cambio no se aplicó',
  'billing.plan.cancelInPortal': 'Cancelar en el portal',
  'billing.plan.seatsOverMax': {
    one: 'Este espacio tiene {members} miembros y {plan} factura {max} como máximo. Quita {value} miembro antes de cambiar.',
    many: 'Este espacio tiene {members} miembros y {plan} factura {max} como máximo. Quita {value} miembros antes de cambiar.',
    other:
      'Este espacio tiene {members} miembros y {plan} factura {max} como máximo. Quita {value} miembros antes de cambiar.',
  },
  'billing.plan.seatsBelowMembers':
    'Tienes {members} miembros. Elige al menos esas plazas: Polar rechaza una suscripción con menos plazas que asignaciones.',
  'billing.orders.title': 'Pedidos',
  'billing.orders.description':
    'Todos los pedidos de este espacio, del más reciente al más antiguo.',
  'billing.orders.receipts': 'Todos los recibos',
  'billing.orders.unavailableTitle': 'Los pedidos no se cargan',
  'billing.orders.unavailableBody':
    'Polar no respondió a tiempo para el historial. Todo lo de arriba está al día: inténtalo en un momento o consulta el registro completo en el portal de facturación.',
  'billing.orders.emptyTitle': 'Todavía no hay pedidos',
  'billing.orders.emptyCustomer':
    'La primera factura aparece aquí en cuanto se cierra un periodo de facturación.',
  'billing.orders.emptyNoCustomer':
    'A este espacio nunca se le ha cobrado. Elige un plan de pago y las facturas se irán reuniendo aquí.',
  'billing.orders.tableLabel': 'Historial de pedidos',
  'billing.orders.document': 'Documento',
  'billing.orders.dateUnknown': 'Fecha desconocida',
  'billing.order.pending': 'Pendiente',
  'billing.order.refunded': 'Reembolsado',
  'billing.order.partiallyRefunded': 'Reembolsado en parte',
  'billing.order.noInvoiceDraft':
    'Sin factura mientras el pedido sea un borrador',
  'billing.order.preparing': 'Preparando',
  'billing.order.renderingHint':
    'Polar sigue generando la factura {number}. La descarga vuelve en unos segundos.',
  'billing.order.fetching': 'Obteniendo la factura',
  'billing.order.generating': 'Polar está preparando la factura',
  'billing.order.pdfLabel': 'Factura {number} en PDF',
  'billing.order.stillWritingTitle': 'Polar sigue redactando esa factura',
  'billing.order.stillWritingBody':
    'La factura {number} se está generando. La descarga vuelve por sí sola en unos segundos.',
  'billing.order.openFailed': 'Esa factura no se abrió',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Cuenta',
  'passkeys.page.title': 'Claves de acceso',
  'passkeys.page.description':
    'Una clave de acceso te permite entrar con tu huella, tu rostro o una llave de seguridad, sin escribir nada.',
  'passkeys.page.back': 'Volver a seguridad',
  'passkeys.list.label': 'Tus claves de acceso',
  'passkeys.add.action': 'Añadir una clave de acceso',
  'passkeys.add.loading': 'Esperando a tu dispositivo',
  'passkeys.add.added': 'Clave de acceso añadida',
  'passkeys.add.dismissed': 'No se añadió ninguna clave de acceso',
  'passkeys.add.exists':
    'Este dispositivo ya tiene una clave de acceso para tu cuenta',
  'passkeys.add.failed': 'No se añadió la clave de acceso. Inténtalo de nuevo.',
  'passkeys.add.stale':
    'Por tu seguridad, gestionar las claves de acceso requiere un inicio de sesión reciente. Si eliges «Iniciar sesión de nuevo», primero se cerrará tu sesión y después irás a la página de inicio de sesión.',
  'passkeys.error.sessionEnded':
    'Tu sesión ha terminado. Vuelve a iniciar sesión para seguir gestionando tus claves de acceso.',
  'passkeys.signInAgain': 'Iniciar sesión de nuevo',
  'passkeys.add.limit':
    'Has alcanzado el límite de {value} claves de acceso. Elimina una para añadir otra.',
  'passkeys.add.unsupported':
    'Este navegador no puede crear claves de acceso. Prueba con otro navegador u otro dispositivo.',
  'passkeys.empty.title': 'Aún no hay claves de acceso',
  'passkeys.empty.body':
    'Añade una y podrás entrar con tu huella, tu rostro o una llave de seguridad, sin escribir nada.',
  'passkeys.row.fallbackName': 'Clave de acceso · añadida el {date}',
  'passkeys.row.added': 'Añadida el {date}',
  'passkeys.row.lastUsed': 'Último uso: {date}',
  'passkeys.row.neverUsed': 'Aún no se ha usado para entrar',
  'passkeys.badge.synced': 'Sincronizada',
  'passkeys.badge.singleDevice': 'Solo en un dispositivo',
  'passkeys.error.title': 'No se cargaron tus claves de acceso',
  'passkeys.error.retry': 'Reintentar',
  'passkeys.error.rateLimited':
    'Demasiados intentos. Inténtalo de nuevo en unos minutos.',
  'passkeys.error.generic': 'Comprueba tu conexión e inténtalo de nuevo.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Cambiar el nombre de {name}',
  'passkeys.rename.fieldLabel': 'Ponle nombre a esta clave de acceso',
  'passkeys.rename.placeholder': 'Ponle un nombre, como Móvil del trabajo',
  'passkeys.rename.saving': 'Guardando el nombre',
  'passkeys.rename.saved': 'Nombre guardado',
  'passkeys.rename.cancel': 'Cancelar',
  'passkeys.rename.save': 'Guardar',
  'passkeys.rename.failed': 'No se ha guardado el nombre. Inténtalo de nuevo.',
  'passkeys.rename.missing':
    'No se ha guardado el nombre. Vuelve a cargar la página y comprueba la lista de llaves de acceso.',
  'passkeys.rename.unknown':
    'No se pudo confirmar el guardado. Vuelve a cargar la página y revisa tu lista de llaves de acceso.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Eliminar {name}',
  'passkeys.delete.title': '¿Eliminar esta clave de acceso?',
  'passkeys.delete.body':
    'Ya no podrás iniciar sesión en esta cuenta con {name}.',
  'passkeys.delete.password': 'Contraseña',
  'passkeys.delete.passwordHint': 'Introduce tu contraseña para confirmar.',
  'passkeys.delete.unnamed': 'esta llave de acceso sin nombre',
  'passkeys.delete.savedEntry':
    'Puede quedar una entrada guardada en tu dispositivo o en tu gestor de contraseñas.',
  'passkeys.delete.confirmOnly':
    'Puedes seguir usando los otros métodos de inicio de sesión que hayas configurado. Para quitar una llave de acceso, debes haber iniciado sesión recientemente. Si tu sesión es antigua, tendrás que volver a iniciarla.',
  'passkeys.delete.impersonated':
    'No puedes quitar una llave de acceso mientras actúas en nombre de otra cuenta.',
  'passkeys.delete.refreshed':
    'Esa llave de acceso no estaba disponible. Se ha actualizado la lista.',
  'passkeys.delete.unknown':
    'No se pudo confirmar la eliminación. Se actualizó la lista de llaves de acceso.',
  'passkeys.delete.confirm': 'Eliminar clave de acceso',
  'passkeys.delete.cancel': 'Cancelar',
  'passkeys.delete.wrongPassword': 'Esa contraseña no es correcta.',
  'passkeys.delete.stale':
    'Por tu seguridad, eliminar una clave de acceso requiere un inicio de sesión reciente. Si eliges «Iniciar sesión de nuevo», primero se cerrará tu sesión y después irás a la página de inicio de sesión.',
  'passkeys.delete.removed': 'Clave de acceso eliminada',
  'passkeys.delete.failed':
    'No se eliminó la clave de acceso. Inténtalo de nuevo.',
  'passkeys.delete.removing': 'Eliminando la clave de acceso',
  'passkeys.delete.passwordRequired':
    'Introduce tu contraseña para eliminar esta clave de acceso.',
  'workspace.departure.leave': 'Salir del espacio de trabajo',
  'workspace.departure.remove': 'Eliminar miembro',
  'workspace.departure.title': '¿Finalizar la pertenencia a {workspace}?',
  'workspace.departure.body':
    '{name} perderá el acceso a {workspace}. Su cuenta y los viajes y registros de gastos conservados permanecerán.',
  'workspace.departure.cancel': 'Cancelar',
  'workspace.departure.pending': 'Finalizando pertenencia…',
  'workspace.departure.lastOwner':
    'Asigna la propiedad a otro miembro antes de salir o de eliminar a este propietario.',
  'workspace.departure.notPermitted':
    'Tu rol actual no permite eliminar a este miembro. Actualiza la lista de miembros antes de volver a intentarlo.',
  'workspace.departure.notFound':
    'Esta persona ya no es miembro de este espacio de trabajo.',
  'workspace.departure.impersonated':
    'Deja de suplantar la identidad antes de cambiar la pertenencia al espacio de trabajo.',
  'workspace.departure.failed':
    'No se pudo confirmar el resultado. Recarga el espacio de trabajo antes de volver a intentarlo.',
  'workspace.departure.removed': 'Miembro eliminado',
  'workspace.departure.reload': 'Recargar espacio de trabajo',
  'workspace.departure.activationFailed':
    'Has salido de este espacio de trabajo. Abre el siguiente para continuar.',
  'workspace.departure.recover': 'Abrir el siguiente espacio',
  'twoFactor.back': 'Volver a seguridad',
  'twoFactor.title': 'Autenticación de dos factores',
  'twoFactor.description':
    'Añade un segundo paso al iniciar sesión con correo y contraseña.',
  'twoFactor.error': 'No pudimos cargar tus ajustes de dos factores.',
  'twoFactor.steps.label': 'Configurar dos factores',
  'twoFactor.steps.password': 'Confirma tu identidad',
  'twoFactor.steps.key': 'Añádela a tu aplicación de autenticación',
  'twoFactor.steps.confirm': 'Introduce un código',
  'twoFactor.steps.state.done': 'Completado',
  'twoFactor.steps.state.current': 'Paso actual',
  'twoFactor.steps.state.todo': 'Sin empezar',
  'twoFactor.password.label': 'Tu contraseña',
  'twoFactor.password.hint':
    'La pedimos de nuevo antes de cambiar cómo inicias sesión.',
  'twoFactor.password.submit': 'Continuar',
  'twoFactor.password.pending': 'Configurando',
  'twoFactor.password.invalid': 'Esa contraseña no es correcta.',
  'twoFactor.key.intro':
    'Añade esta nueva clave a tu autenticador y confirma un código. Tu método de inicio de sesión actual no cambiará hasta que confirmes.',
  'twoFactor.key.matrixLabel':
    'Código de configuración. La misma clave está disponible como texto',
  'twoFactor.key.matrixFailed':
    'No pudimos generar un código para esta clave. Introduce la clave de configuración en tu aplicación.',
  'twoFactor.key.label': 'Clave de configuración',
  'twoFactor.key.copy': 'Copiar clave',
  'twoFactor.key.copied': 'Clave copiada',
  'twoFactor.key.copyFailed':
    'El navegador no pudo copiar la clave. Selecciónala y cópiala manualmente.',
  'twoFactor.key.open': 'Abrir en tu aplicación de autenticación',
  'twoFactor.key.startOver': 'Empezar de nuevo',
  'twoFactor.key.startOverHint':
    'Descartar esta configuración no cambia tu método de inicio de sesión actual.',
  'twoFactor.key.next': 'Ya la he añadido',
  'twoFactor.code.label': 'Código de la aplicación',
  'twoFactor.code.submit': 'Activar dos factores',
  'twoFactor.code.pending': 'Comprobando',
  'twoFactor.code.invalid':
    'El código no coincide. Revisa la hora del móvil e introduce el código más reciente de la aplicación.',
  'twoFactor.rateLimited.title': 'Demasiados intentos seguidos',
  'twoFactor.rateLimited.password':
    'Espera a que esta acción vuelva a estar disponible e inténtalo de nuevo. No se ha perdido lo que escribiste.',
  'twoFactor.rateLimited.code':
    'Espera a que esta acción vuelva a estar disponible e inténtalo de nuevo. No se ha perdido lo que escribiste.',
  'twoFactor.codes.title': 'Tus códigos de respaldo',
  'twoFactor.codes.body':
    'Cada código funciona una vez si pierdes el móvil. Solo se muestran ahora; guárdalos en un lugar seguro.',
  'twoFactor.codes.copyAll': 'Copiar todos',
  'twoFactor.codes.copied': 'Códigos de respaldo copiados',
  'twoFactor.codes.download': 'Descargar como archivo de texto',
  'twoFactor.codes.copyFailed':
    'El navegador no pudo copiar los códigos. Selecciónalos y cópialos manualmente.',
  'twoFactor.codes.stored': 'He guardado estos códigos de respaldo',
  'twoFactor.codes.done': 'Listo',
  'twoFactor.codes.gate': 'Marca la casilla para continuar.',
  'twoFactor.codes.lost':
    'Si sales antes de esta página, podrás crear otro juego aquí y el anterior dejará de funcionar.',
  'twoFactor.codes.leave.title': '¿Salir sin guardar los códigos?',
  'twoFactor.codes.leave.body':
    'Tus códigos de respaldo solo se muestran una vez. Si sales ahora, podrás crear otro juego aquí y el anterior dejará de funcionar.',
  'twoFactor.codes.leave.stay': 'Quedarme aquí',
  'twoFactor.codes.leave.go': 'Salir',
  'twoFactor.on.title': 'Los dos factores están activados',
  'twoFactor.codes.remaining': {
    one: 'Queda {value} código de respaldo',
    many: 'Quedan {value} códigos de respaldo',
    other: 'Quedan {value} códigos de respaldo',
  },
  'twoFactor.codes.none':
    'Ya no te quedan códigos de respaldo. Genera un conjunto nuevo mientras puedas usar tu aplicación de autenticación.',
  'twoFactor.codes.failed':
    'No pudimos comprobar tus códigos de respaldo. Inténtalo de nuevo.',
  'twoFactor.codes.checking': 'Comprobando tus códigos de respaldo',
  'twoFactor.codes.generate': 'Generar nuevos códigos de respaldo',
  'twoFactor.codes.stale':
    'Vuelve a iniciar sesión para ver cuántos códigos de respaldo te quedan.',
  'twoFactor.on.badge': 'Activados',
  'twoFactor.on.body':
    'Pedimos un código de tu aplicación al iniciar sesión con correo y contraseña, salvo que confíes en este navegador. No se pide al entrar con Google, Apple o una clave de acceso.',
  'twoFactor.replace.action': 'Reemplazar códigos de respaldo',
  'twoFactor.replace.title': '¿Reemplazar tus códigos de respaldo?',
  'twoFactor.replace.body':
    'Recibirás un juego nuevo. El actual dejará de funcionar en cuanto continúes.',
  'twoFactor.replace.confirm': 'Reemplazar',
  'twoFactor.replace.pending': 'Reemplazando',
  'twoFactor.nopassword.title': 'Primero establece una contraseña',
  'twoFactor.nopassword.body':
    'Los dos factores necesitan una contraseña en esta cuenta. La página siguiente pide tu correo y envía un enlace para establecerla. Esto cierra tus sesiones en todos los dispositivos. Inicia sesión de nuevo y vuelve aquí.',
  'twoFactor.nopassword.action': 'Establecer contraseña',
  'twoFactor.setup.pending': 'Comprobando',
  'twoFactor.off.action': 'Desactivar la autenticación de dos factores',
  'twoFactor.off.title': '¿Desactivar la autenticación de dos factores?',
  'twoFactor.off.body':
    'Cualquier persona con tu contraseña podrá iniciar sesión sin un código.',
  'twoFactor.off.confirm': 'Desactivar',
  'twoFactor.off.pending': 'Desactivando',
  'twoFactor.off.cancel': 'Mantener activada',
  'security.other.label': 'Cerrar sesión en otros dispositivos',
  'security.other.description':
    'Los otros dispositivos deberán iniciar sesión de nuevo. Las conexiones se cierran de forma asíncrona; los navegadores de confianza, Google, Apple y las claves de acceso siguen disponibles.',
  'security.other.committed':
    'Los otros dispositivos están desconectados. Este dispositivo sigue conectado.',
  'security.other.refused':
    'Esta operación no hizo cambios. Inicia sesión de nuevo y confirma en cinco minutos.',
  'security.other.unknown':
    'El resultado es desconocido. Comprueba el estado antes de iniciar otra operación.',
  'security.other.pending':
    'Las otras sesiones están revocadas. Las conexiones pueden tardar más en cerrarse.',
  'security.other.check': 'Comprobar estado',
  'twoFactor.security.effect':
    'Este cambio cierra las sesiones de otros dispositivos y retira la confianza anterior en los navegadores. Este dispositivo recibe una sesión nueva.',
  'twoFactor.security.currentStep':
    'Usa el código actual del autenticador. Espera uno nuevo si ya lo usaste para cambiar la seguridad.',
  'twoFactor.security.invalidProof':
    'El código no es válido o ya se ha usado. Introduce un código nuevo del autenticador o un código de respaldo sin usar.',
  'twoFactor.security.replace': 'Sustituir autenticador',
  'twoFactor.security.codesLost':
    'El cambio se completó, pero los nuevos códigos de respaldo no pueden mostrarse otra vez. Vuelve a iniciar sesión para revisar la configuración.',
  'twoFactor.security.changed': 'La configuración de seguridad ha cambiado.',
  'twoFactor.security.fresh':
    'Vuelve a iniciar sesión y confirma el cambio de seguridad en cinco minutos.',
  'twoFactor.security.expired':
    'Esta configuración ha caducado. Empieza de nuevo; tu autenticador activo no ha cambiado.',
  'twoFactor.security.stale':
    'El estado de seguridad ha cambiado. Vuelve a cargarlo antes de otro cambio.',
  'twoFactor.security.upgrade':
    'Actualiza la página para usar las nuevas comprobaciones de seguridad.',
  'twoFactor.security.unavailable':
    'Los cambios de seguridad no están disponibles. Vuelve a cargar para comprobarlo.',
  'workspace.delete.email.deleted': 'Espacio de trabajo eliminado',
  'workspace.delete.email.receipt':
    '{name} se ha eliminado permanentemente. Tu cuenta sigue activa.',
  'workspace.delete.email.refused': 'Eliminación del espacio rechazada',
  'workspace.delete.email.refusal': 'No se pudo eliminar {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'No se pudo verificar la facturación. Inténtalo de nuevo.',
  'workspace.delete.email.live-subscription':
    'Una suscripción vigente impide la eliminación.',
  'workspace.delete.email.has-other-members':
    'Todavía hay otros miembros en este espacio.',
  'workspace.delete.email.footer':
    'Solicitaste la eliminación de este espacio de trabajo.',

  'taxonomy.title': 'Categorías de lugares',
  'taxonomy.description': 'Organiza los lugares de este espacio de trabajo.',
  'taxonomy.addCategory': 'Añadir categoría',
  'taxonomy.readOnly':
    'Los propietarios y administradores del espacio pueden gestionar las categorías.',
  'taxonomy.empty':
    'Aún no hay categorías. Los lugares pueden quedarse sin categoría.',
  'taxonomy.placeCount': 'Lugares: {count}',
  'taxonomy.moveUp': 'Subir {name}',
  'taxonomy.moveDown': 'Bajar {name}',
  'taxonomy.rename': 'Renombrar {name}',
  'taxonomy.delete': 'Eliminar {name}',
  'taxonomy.deleteTitle': '¿Eliminar la categoría {name}?',
  'taxonomy.deleteImpact': 'Lugares que quedarán sin categoría: {count}.',
  'taxonomy.deletePreserves':
    'Los lugares se conservarán. La cantidad puede cambiar mientras otros editan. Los lugares guardados con esta categoría también quedarán sin categoría.',
  'taxonomy.loadFailed':
    'No se pudieron cargar las categorías. Inténtalo de nuevo.',
  'taxonomy.unknownOutcome': 'Comprobando si se guardó el cambio.',
  'taxonomy.reconcileFailed':
    'No se pudo confirmar el estado guardado. Recarga antes de volver a intentarlo.',
  'taxonomy.stale':
    'Las categorías cambiaron mientras editabas. Revisa la lista actual.',
  'taxonomy.permissionChanged':
    'Tus permisos en el espacio cambiaron. Puedes seguir viendo las categorías.',
  'taxonomy.usage':
    '{used} de {limit} espacios de categorías y etiquetas usados',
  'taxonomy.unlimited':
    'Espacios de categorías y etiquetas usados: {used}. Sin límite.',
  'taxonomy.limitReached':
    'Se alcanzó el límite de categorías y etiquetas. Elimina una entrada sin usar antes de añadir otra.',
  'taxonomy.moved': 'Se ha movido {name}.',
  'taxonomy.saved': 'Categoría guardada.',
  'taxonomy.deleted': 'Categoría eliminada. Los lugares se conservaron.',
  'taxonomy.reload': 'Recargar',
  'taxonomy.review':
    'Revisa la lista actual antes de volver a intentarlo. Se conserva tu borrador.',
  'taxonomy.colourInvalid': 'Introduce un color hexadecimal, como #3b82f6.',
  'taxonomy.categoryRemoved':
    'Esta categoría se eliminó. Elige otra o deja el lugar sin categoría.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Guía',
  'help.eyebrow': 'Guía',
  'help.title': 'Cómo usar planned.travel',
  'help.description':
    'Cómo encajan las pantallas, explicado con palabras sencillas.',
  'help.search.label': 'Busca un artículo por su título',
  'help.search.placeholder': 'Buscar por título',
  'help.search.count': {
    one: '{count} artículo',
    many: '{count} de artículos',
    other: '{count} artículos',
  },
  'help.search.clear': 'Borrar la búsqueda',
  'help.empty.title': 'No hay nada que coincida',
  'help.empty.body':
    'Prueba con una palabra más corta o borra la búsqueda para ver todos los artículos.',
  'help.contents': 'Contenido',
  'help.contents.label': 'Contenido de la guía',
  'help.next': 'Siguiente: {title}',
  'help.anchor.copy': 'Copiar el enlace a {section}',
  'help.anchor.copied': 'Enlace copiado',
  'help.anchor.failed':
    'No se pudo copiar el enlace. La barra de direcciones ahora apunta a esta sección.',
  'help.notFound.title': 'Ese artículo no existe',
  'help.notFound.body':
    'Puede que el enlace sea antiguo o esté mal escrito. En la guía está la lista actual.',
  'help.notFound.back': 'Volver a la guía',
  'help.error': 'No se ha cargado la guía',
  'help.article.getting-started.title': 'Primeros pasos',
  'help.article.getting-started.summary':
    'Tu espacio, tu primer viaje y dónde está cada cosa.',
  'help.article.getting-started.intro':
    'planned.travel reúne un viaje en un solo lugar: los días, las reservas, el equipaje y el dinero.',
  'help.article.getting-started.workspace.heading': 'Tu espacio y tus viajes',
  'help.article.getting-started.workspace.body':
    'Todo lo que planificas está en un espacio, y cada viaje pertenece exactamente a uno. Un viaje nuevo es privado para sus miembros hasta que se cambia su visibilidad.',
  'help.article.getting-started.workspace.switch':
    'Trabajas en un espacio cada vez. El menú de la cuenta muestra los espacios a los que perteneces, para que puedas cambiar entre ellos o crear otro.',
  'help.article.getting-started.trip.heading': 'Empezar un viaje',
  'help.article.getting-started.trip.open.title': 'Abre tus viajes',
  'help.article.getting-started.trip.open.detail':
    'Elige Mis viajes en la navegación y después Todos los viajes. Si aún no tienes viajes, la primera pantalla te propone empezar uno.',
  'help.article.getting-started.trip.new.title': 'Elige Viaje nuevo',
  'help.article.getting-started.trip.new.detail':
    'Ponle nombre al viaje. No hace falta más: el destino, las fechas y la moneda del presupuesto pueden esperar.',
  'help.article.getting-started.trip.create.title': 'Crea el viaje',
  'help.article.getting-started.trip.create.detail':
    'Elige Crear viaje. Si has puesto fechas, con ellas se crea el itinerario día a día.',
  'help.article.getting-started.trip.undated.title': '¿Aún no tienes fechas?',
  'help.article.getting-started.trip.undated.body':
    'Un viaje sin fechas también tiene días numerados, así que puedes empezar a planificar antes de reservar nada.',
  'help.article.getting-started.around.heading': 'Cómo orientarte',
  'help.article.getting-started.around.body':
    'En la navegación siempre hay cuatro secciones, arriba en una pantalla ancha y abajo en el teléfono:',
  'help.article.getting-started.around.trips':
    'Mis viajes: lo que se acerca y todos los viajes que estás planificando.',
  'help.article.getting-started.around.vacay':
    'Vacaciones: los días que estás fuera, junto a los de todos los demás.',
  'help.article.getting-started.around.atlas':
    'Mapa del mundo: un mapa de los países en los que has estado.',
  'help.article.getting-started.around.journey':
    'Diario: un diario de viaje hecho a partir de tus viajes.',
  'help.article.getting-started.around.tabs':
    'Dentro de un viaje, las pestañas son Itinerario, Transportes, Reservas, Listas, Gastos, Archivos y Grupo.',
  'help.article.getting-started.around.menu':
    'El menú de la cuenta, detrás de tu foto, contiene Ajustes, Plan y facturación y esta guía.',
  'help.article.getting-started.next.heading': 'Por dónde seguir',
  'help.article.getting-started.next.trips.label': 'Tus viajes',
  'help.article.getting-started.next.trips.description':
    'Mira todos los viajes o empieza uno nuevo.',
  'help.article.getting-started.next.settings.label': 'Ajustes',
  'help.article.getting-started.next.settings.description':
    'Tu perfil, el idioma, la apariencia y las notificaciones.',
  'help.article.planning-a-trip-day-by-day.title':
    'Planificar un viaje día a día',
  'help.article.planning-a-trip-day-by-day.summary':
    'Añade lugares, asígnales un día y ten a su lado las notas y los trayectos.',
  'help.article.planning-a-trip-day-by-day.intro':
    'La pestaña Itinerario de un viaje lo presenta día por día, junto a un mapa y un panel con los lugares que has reunido.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Días y paradas',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Cada día tiene una sola lista en el orden que vas a seguir: paradas, notas y trayectos. Una parada es un lugar que has puesto en un día.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Un lugar sin día espera en el panel Lugares hasta que le asignes uno.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Quién puede cambiar el plan',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'El propietario del viaje y quienes pueden editar pueden cambiarlo. Los demás pueden leerlo, y un viaje archivado es de solo lectura.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Añadir un lugar',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Elige Añadir un lugar',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Se abre un formulario para el lugar nuevo.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Ponle nombre',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Con un nombre basta para empezar. Puedes indicar su ubicación más tarde.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Elige un día o déjalo sin planificar',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Con un día, pasa a ser una parada de ese día. Sin día, se queda en el panel Lugares.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Si prefieres empezar desde el mapa, abre el menú que hay junto a Añadir un lugar, elige Colocarlo en el mapa y marca el punto.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Mover cosas entre días',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Arrastra una parada o una nota por su asa para reordenarla o llevarla a otro día. El menú de una parada también ofrece Mover a otro día y Devolver a sin planificar.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Un lugar solo puede aparecer una vez en un día, y una nota siempre pertenece a un día.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Con el foco en un asa para reordenar: coge el elemento, muévelo con las teclas de flecha y vuelve a pulsar para soltarlo. Escape lo devuelve a su sitio.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Paradas con hora',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Si una posición nueva contradice la hora de un elemento, antes se te pregunta. Al moverlo se borra la hora.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notas',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Elige Añadir una nota en un día para todo lo que no sea un lugar, como un recordatorio para recoger las entradas.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'El día muestra la línea única de la nota. Puedes añadir detalles más largos, una hora y un icono.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reservas y transporte en el día',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Selecciona un día para ver juntos sus alojamientos, notas y reservas. Desde ahí puedes añadir un alojamiento.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Los trayectos que añades en la pestaña Transportes aparecen en los días en que tienen lugar. El día de un trayecto sale de sus fechas, así que cámbialas en esa pestaña.',
  'help.article.getting-started.next.planning.label':
    'Planificar un viaje día a día',
  'help.article.getting-started.next.planning.description':
    'Añade lugares, ordena tus días y guarda notas.',
  'help.article.money-and-who-owes-what.title': 'El dinero y quién debe qué',
  'help.article.money-and-who-owes-what.summary':
    'Anota lo que cuesta un viaje, repártelo y mira quién debe a quién.',
  'help.article.money-and-who-owes-what.intro':
    'Abre un viaje y elige Gastos. Ahí están los gastos del viaje, con lo que debe y lo que le deben a cada persona.',
  'help.article.money-and-who-owes-what.expense.heading': 'Anotar un gasto',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Elige Añadir gasto',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'El botón está en la parte superior de la pestaña Gastos.',
  'help.article.money-and-who-owes-what.expense.what.title': 'Di para qué fue',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Ponle un nombre y un importe. También puedes indicar la categoría y la fecha, y añadir una nota.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Elige quién pagó',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Pagado por empieza en Todavía nadie. Elige a quien pagó, para que los demás le deban, y después elige Añadir gasto.',
  'help.article.money-and-who-owes-what.expense.change':
    'Puedes editar o eliminar un gasto desde su fila. La eliminación no se puede deshacer.',
  'help.article.money-and-who-owes-what.split.heading': 'Repartirlo',
  'help.article.money-and-who-owes-what.split.body':
    'Un gasto nuevo se reparte a partes iguales entre todas las personas del viaje. Desmarca a quien no le afecte o elige otra forma de repartirlo.',
  'help.article.money-and-who-owes-what.split.equal':
    'A partes iguales: todas las personas incluidas pagan lo mismo.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exacto: escribes lo que debe cada persona, y los importes deben sumar el total.',
  'help.article.money-and-who-owes-what.split.shares':
    'Partes: ponderas el reparto, por ejemplo 2 partes para una pareja y 1 para cada una de las demás.',
  'help.article.money-and-who-owes-what.split.percent':
    'Porcentaje: das un porcentaje a cada persona, y los porcentajes deben sumar 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Monedas',
  'help.article.money-and-who-owes-what.currency.budget':
    'Cada viaje tiene una moneda del presupuesto, elegida al crearlo. Los totales y los saldos están en esa moneda.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Si pagaste en otra moneda, elígela en el gasto y escribe lo que supuso en la moneda del presupuesto según tu extracto. Se guardan los dos importes, y el cambio entre ellos no se mueve cuando cambian las cotizaciones. Si el viaje ya tiene un cambio para esa moneda, el formulario sugiere un importe que puedes modificar.',
  'help.article.money-and-who-owes-what.currency.display':
    'La Moneda de visualización añade una segunda cifra aproximada en la moneda que elijas, solo para ti. Una cifra sin cambio registrado aparece como Sin convertir.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Cambiar la moneda del presupuesto',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Solo puede hacerlo el propietario del viaje, desde la pestaña Gastos. El propietario confirma un único cambio, y los totales y saldos se convierten con él.',
  'help.article.money-and-who-owes-what.settle.heading': 'Saldar cuentas',
  'help.article.money-and-who-owes-what.settle.body':
    'Liquidación sugiere quién debe pagar a quién para que todos queden en paz. Saldos muestra cómo está cada persona.',
  'help.article.money-and-who-owes-what.settle.record':
    'Cuando alguien haya pagado, elige Liquidar junto a la sugerencia, revisa los datos y anota el pago. Para cualquier otro pago, elige Añadir pago.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Un pago no se puede editar. Si está mal, elimínalo y anótalo de nuevo.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'No se mueve dinero',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Anotar un pago solo actualiza los saldos. El dinero lo envías tú, por ejemplo por transferencia o en efectivo.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Quién puede cambiar los gastos',
  'help.article.money-and-who-owes-what.roles.write':
    'Los propietarios y editores del viaje pueden añadir, editar y eliminar gastos y anotar pagos.',
  'help.article.money-and-who-owes-what.roles.read':
    'Los lectores, y los miembros del espacio de trabajo que ven el viaje sin formar parte de él, pueden leer los gastos pero no cambiarlos. En un viaje archivado nadie puede cambiarlos hasta que se restaure.',
  'help.article.getting-started.next.money.label': 'El dinero y quién debe qué',
  'help.article.getting-started.next.money.description':
    'Anota gastos, repártelos y salda las cuentas.',
  'help.article.packing-lists.title': 'Listas de equipaje',
  'help.article.packing-lists.summary':
    'Crea listas de equipaje y de pendientes, márcalas y copia un viaje.',
  'help.article.packing-lists.intro':
    'Abre un viaje y elige Listas. Ahí están las listas de equipaje y los pendientes del viaje.',
  'help.article.packing-lists.packs.heading': 'Equipaje y pendientes',
  'help.article.packing-lists.packs.add.title': 'Elige Nueva lista',
  'help.article.packing-lists.packs.add.detail':
    'El botón está arriba, en la pestaña Listas.',
  'help.article.packing-lists.packs.shape.title': 'Di para qué es la lista',
  'help.article.packing-lists.packs.shape.detail':
    'Ponle nombre y elige su tipo: Equipaje, Pendientes, Compras o Documentos. En Pertenece a, deja Todos los del viaje o elige a una persona.',
  'help.article.packing-lists.packs.items.title': 'Añade lo que va en ella',
  'help.article.packing-lists.packs.items.detail':
    'Escribe un elemento en el campo bajo la lista y pulsa Enter. El botón junto al campo abre el formulario completo, donde puedes indicar un peso, un grupo o un responsable.',
  'help.article.packing-lists.packs.groups':
    'Elige Añadir un grupo para poner los elementos bajo títulos como Ropa. Una lista de equipaje vacía también ofrece Añadir el kit inicial, con cosas habituales para empezar.',
  'help.article.packing-lists.packs.templates':
    'Para volver a usar una lista, elige Guardar como plantilla en su menú. Todos en tu espacio de trabajo pueden ver la plantilla, y Desde una plantilla añade a un viaje una lista nueva a partir de ella.',
  'help.article.packing-lists.packs.roles.title':
    'Quién puede cambiar las listas',
  'help.article.packing-lists.packs.roles.body':
    'El propietario y los editores del viaje pueden cambiar las listas. Las demás personas que ven el viaje pueden leerlas. En un viaje archivado nadie puede cambiarlas hasta que se restaure.',
  'help.article.packing-lists.ticking.heading': 'Marcar cosas',
  'help.article.packing-lists.ticking.body':
    'Marca la casilla de un elemento cuando lo hayas metido en la maleta o hecho. Todos los que abren la lista ven la misma marca, y la barra de progreso avanza.',
  'help.article.packing-lists.ticking.filters':
    'Aún por hacer y Hecho filtran los elementos según estén marcados. Compartidas muestra las listas de todos los del viaje, y Mías las que te pertenecen.',
  'help.article.packing-lists.ticking.all':
    'El menú de una lista tiene Marcar todo, Desmarcar todo y Reiniciar para el próximo viaje, que conserva los elementos y quita sus marcas.',
  'help.article.packing-lists.copy.heading': 'Copiar un viaje',
  'help.article.packing-lists.copy.body':
    'En Mis viajes, abre el menú de un viaje y elige Copiar. Pon nombre a la copia, fija sus fechas o elige Copiar sin fechas, y después elige Copiar viaje. Cualquiera que vea un viaje puede copiarlo, y la copia es suya.',
  'help.article.packing-lists.copy.carries':
    'Se copian los días, los lugares, las notas y las listas, excepto las de pendientes. Una lista copiada llega sin nada marcado y sin nadie asignado.',
  'help.article.packing-lists.copy.stays.title': 'Lo que no se copia',
  'help.article.packing-lists.copy.stays.body':
    'No se copian las reservas, los transportes, las estancias, los gastos, los archivos ni las personas del viaje.',
  'help.article.getting-started.next.packing.label': 'Listas de equipaje',
  'help.article.getting-started.next.packing.description':
    'Haz la maleta, marca lo que tienes y copia un viaje.',
  'help.article.sharing-a-trip.title': 'Compartir un viaje',
  'help.article.sharing-a-trip.summary':
    'Añade personas a un viaje, elige qué pueden hacer y decide quién puede verlo.',
  'help.article.sharing-a-trip.intro':
    'Compartir, en la parte superior de un viaje, abre la pantalla Personas. Muestra quién va y quién puede encontrar el viaje.',
  'help.article.sharing-a-trip.members.heading':
    'Los miembros del viaje y sus funciones',
  'help.article.sharing-a-trip.members.body':
    'Un miembro del viaje es una persona con cuenta que forma parte de él. Cada miembro tiene una sola función.',
  'help.article.sharing-a-trip.members.owner':
    'Propietario: hace todo lo que hace quien puede editar y, además, cambia los datos del viaje, lo archiva o elimina y gestiona sus personas.',
  'help.article.sharing-a-trip.members.editor':
    'Puede editar: cambia el plan y los gastos, y participa en la conversación, las notas y las encuestas del viaje.',
  'help.article.sharing-a-trip.members.viewer':
    'Puede ver: consulta el viaje, incluidos los gastos y la conversación, pero no cambia nada.',
  'help.article.sharing-a-trip.members.add':
    'Para añadir a alguien, un propietario va a Añadir a alguien, busca a una persona del espacio de trabajo, elige una función en Se une como y pulsa Añadir al viaje.',
  'help.article.sharing-a-trip.members.change':
    'Un propietario puede cambiar la función de un miembro o quitarlo de la lista. Un viaje puede tener varios propietarios.',
  'help.article.sharing-a-trip.members.link':
    'Un propietario también puede crear un enlace de invitación. Las personas del espacio de trabajo que lo abran pueden unirse con permiso para ver o para editar, nunca como propietarios. Al reemplazar o desactivar el enlace, las copias ya enviadas dejan de funcionar.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Alguien de fuera del espacio de trabajo',
  'help.article.sharing-a-trip.members.workspace.body':
    'Solo las personas de tu espacio de trabajo pueden ser miembros de un viaje. Antes, un propietario o administrador del espacio invita a la persona nueva desde Ajustes.',
  'help.article.sharing-a-trip.guests.heading': 'Invitados',
  'help.article.sharing-a-trip.guests.body':
    'Un invitado es alguien que viaja contigo y no tiene cuenta. Es solo un nombre: no puede iniciar sesión ni recibe notificaciones.',
  'help.article.sharing-a-trip.guests.add':
    'Para añadirlo, un propietario escribe un nombre en Viajan contigo y pulsa Añadir un invitado. Dos invitados de un viaje no pueden llamarse igual, y un viaje admite hasta 50 invitados.',
  'help.article.sharing-a-trip.guests.manage':
    'Un propietario puede cambiar el nombre de un invitado o quitarlo. Si esa persona se une después como miembro, un propietario puede fusionar al invitado con ese miembro. Esto no se puede deshacer.',
  'help.article.sharing-a-trip.visibility.heading': 'Quién puede ver un viaje',
  'help.article.sharing-a-trip.visibility.private':
    'Un viaje nuevo es privado: solo lo ven sus miembros.',
  'help.article.sharing-a-trip.visibility.workspace':
    'En Quién puede encontrar este viaje, un propietario puede activar Visible para todo el espacio de trabajo. Entonces cualquiera del espacio puede abrirlo y leerlo, pero solo los propietarios y quienes pueden editar cambian el plan.',
  'help.article.sharing-a-trip.leaving.heading': 'Salir de un viaje',
  'help.article.sharing-a-trip.leaving.body':
    'Cualquier miembro puede salir: en la pantalla Personas, pulsa Salir de este viaje junto a tu nombre y confirma.',
  'help.article.sharing-a-trip.leaving.private':
    'Lo que añadiste se queda en el viaje. No podrás abrir un viaje privado a menos que te vuelvan a añadir. Si el viaje es visible para el espacio de trabajo, podrás seguir leyéndolo.',
  'help.article.sharing-a-trip.leaving.costs':
    'Salir no borra tu parte en los gastos: tus partes se conservan y el dinero pendiente sigue en los saldos.',
  'help.article.sharing-a-trip.leaving.owner.title': 'El último propietario',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Un viaje siempre conserva al menos un propietario. Si eres el único, nombra antes a otro.',
  'help.article.getting-started.next.sharing.label': 'Compartir un viaje',
  'help.article.getting-started.next.sharing.description':
    'Añade personas, asigna funciones y elige quién ve el viaje.',
  'help.article.your-account-and-security.title': 'Tu cuenta y la seguridad',
  'help.article.your-account-and-security.summary':
    'Tu perfil, la apariencia y las notificaciones, el inicio de sesión y tu espacio de trabajo.',
  'help.article.your-account-and-security.intro':
    '«Ajustes», en el menú de la cuenta, reúne las opciones de tu cuenta y de tu espacio de trabajo.',
  'help.article.your-account-and-security.profile.heading': 'Tu perfil',
  'help.article.your-account-and-security.profile.body':
    '«Perfil» muestra tu nombre, tu correo y tu función en el espacio de trabajo. El nombre y el correo vienen de la cuenta con la que inicias sesión.',
  'help.article.your-account-and-security.profile.regional':
    'En «Fechas, dinero y unidades» puedes elegir tu zona horaria, moneda, formato de fecha, primer día de la semana y unidad de distancia. Lo que dejes en el valor predeterminado sigue al espacio de trabajo. Pulsa «Guardar los cambios» para conservar tus elecciones.',
  'help.article.your-account-and-security.preferences.heading':
    'Idioma, apariencia y notificaciones',
  'help.article.your-account-and-security.preferences.language':
    'En «Idioma», elige el idioma en el que lees el producto. La elección solo te afecta a ti, en todos los dispositivos donde inicies sesión. «Seguir al espacio de trabajo» te devuelve al idioma del espacio de trabajo.',
  'help.article.your-account-and-security.preferences.appearance':
    'En «Apariencia» puedes:',
  'help.article.your-account-and-security.preferences.theme':
    'Elegir el tema «Claro», «Oscuro» o «Sistema». «Sistema» sigue a tu dispositivo.',
  'help.article.your-account-and-security.preferences.layout':
    'Activar «Distribución amplia» para usar todo el ancho de la aplicación. Solo se guarda en este navegador.',
  'help.article.your-account-and-security.preferences.motion':
    'Activar «Reducir el movimiento» para suavizar las animaciones.',
  'help.article.your-account-and-security.preferences.map':
    'Elegir en «Estilo del mapa» el mapa del planificador y del atlas.',
  'help.article.your-account-and-security.preferences.codes':
    'Activar «Ocultar los códigos de confirmación hasta que los pida» para mantener ocultos los códigos de confirmación de reservas y transportes hasta que hagas clic o toques uno.',
  'help.article.your-account-and-security.preferences.notifications':
    'En «Notificaciones», cada tipo de aviso tiene sus propios interruptores, entre ellos «En la aplicación» y «Correo». Solo te afectan a ti: desactivar uno cambia lo que se te comunica, no lo que ocurre.',
  'help.article.your-account-and-security.security.heading':
    'Inicio de sesión y seguridad',
  'help.article.your-account-and-security.security.body':
    '«Seguridad» muestra si tu correo está verificado y cómo inicias sesión.',
  'help.article.your-account-and-security.security.password':
    'Para poner una contraseña nueva, pulsa «Cambiar la contraseña» y luego «Pedir un enlace nuevo». Recibirás por correo un enlace que funciona una sola vez y caduca en una hora.',
  'help.article.your-account-and-security.security.two-factor':
    '«Verificación en dos pasos» pide un código de una aplicación de autenticación cuando entras con tu correo y contraseña. Pulsa «Activar», confirma tu contraseña, añade la clave de configuración a la aplicación e introduce el código que muestre.',
  'help.article.your-account-and-security.security.passkeys':
    'En «Gestionar las claves» añades, renombras y eliminas llaves de acceso, que te permiten entrar con tu huella, tu cara o una llave de seguridad.',
  'help.article.your-account-and-security.security.backup.title':
    'Guarda tus códigos de respaldo',
  'help.article.your-account-and-security.security.backup.body':
    'Al activar la verificación en dos pasos recibes códigos de respaldo que solo se muestran en ese momento. Cada uno sirve una vez si no puedes usar tu aplicación de autenticación.',
  'help.article.your-account-and-security.security.sessions':
    '«Cerrar sesión» cierra la sesión en este navegador y los demás dispositivos siguen conectados. Para cerrarlos, pulsa «Cerrar sesión en otros dispositivos» cuando se ofrezca.',
  'help.article.your-account-and-security.workspace.heading':
    'Tu espacio de trabajo',
  'help.article.your-account-and-security.workspace.body':
    'Un espacio de trabajo tiene sus propios viajes, lugares y personas. Si perteneces a varios, cambia de uno a otro en el menú de la cuenta.',
  'help.article.your-account-and-security.workspace.settings':
    '«Espacio de trabajo», en «Ajustes», muestra los miembros y sus funciones, las plazas usadas y las invitaciones pendientes. En «Valores comunes», un propietario o administrador del espacio fija la moneda, el idioma, la zona horaria, el formato de fecha, el primer día de la semana y la unidad de distancia con que empiezan los miembros.',
  'help.article.your-account-and-security.workspace.invite':
    'Para invitar a alguien, un propietario o administrador abre «Administración» en el menú de la cuenta y luego «Miembros».',
  'help.article.your-account-and-security.workspace.leave':
    'Para salir, pulsa «Salir del espacio de trabajo» junto a tu nombre en la lista de miembros y confirma. Pierdes el acceso al espacio de trabajo. Tu cuenta se conserva, igual que los viajes y los registros de gastos del espacio.',
  'help.article.your-account-and-security.workspace.owner.title':
    'El último propietario',
  'help.article.your-account-and-security.workspace.owner.body':
    'Un espacio de trabajo siempre conserva al menos un propietario. Si eres el único, no puedes salir.',
  'help.article.getting-started.next.account.label': 'Tu cuenta y la seguridad',
  'help.article.getting-started.next.account.description':
    'Ajusta idioma y tema, gestiona cómo entras y consulta tu espacio de trabajo.',
  'help.article.keyboard-shortcuts.title': 'Atajos de teclado',
  'help.article.keyboard-shortcuts.summary':
    'Las teclas que funcionan al escribir en una conversación, al mover cosas en el planificador y al usar el mapa y sus listas.',
  'help.article.keyboard-shortcuts.intro':
    'Estos son todos los atajos de teclado del producto. Ninguno funciona en todas partes: cada uno solo se aplica donde se describe.',
  'help.article.keyboard-shortcuts.conv.heading':
    'Escribir en una conversación',
  'help.article.keyboard-shortcuts.conv.body':
    'En el cuadro de mensaje de una conversación, en un dispositivo con ratón o trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Envía el mensaje.',
  'help.article.keyboard-shortcuts.conv.line': 'Añade una línea nueva.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Cancela mientras editas un mensaje o respondes a uno.',
  'help.article.keyboard-shortcuts.conv.touch':
    'En una pantalla táctil, Intro añade una línea. Usa el botón de enviar para enviar.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Mover cosas en el planificador',
  'help.article.keyboard-shortcuts.planner.body':
    'Cada parada, nota y transporte de un día tiene un asa para reordenar. Con un asa enfocada:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Recoge el elemento y, mientras lo sostienes, lo suelta en el día sobre el que está. Intro hace lo mismo.',
  'help.article.keyboard-shortcuts.planner.move':
    'Mueve el elemento sostenido arriba y abajo del itinerario y entre días.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Devuelve el elemento sostenido a donde estaba.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Cuando no se sostiene nada, primero deja de colocar un marcador en el mapa y luego borra la selección.',
  'help.article.keyboard-shortcuts.map.heading': 'El mapa y sus listas',
  'help.article.keyboard-shortcuts.map.list':
    'En el atlas, la lista de países es una sola parada para la tecla Tab. Con un país de la lista enfocado:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Sube y baja por la lista, un país cada vez.',
  'help.article.keyboard-shortcuts.map.page':
    'Sube cinco países. Page Down baja cinco.',
  'help.article.keyboard-shortcuts.map.home':
    'Va al primer país. End va al último.',
  'help.article.keyboard-shortcuts.map.type':
    'Escribir el comienzo del nombre de un país salta a él.',
  'help.article.keyboard-shortcuts.map.bars':
    'El filtro de categorías sobre un mapa y los controles del mapa son barras de herramientas. Con un botón de una de ellas enfocado:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Se mueve entre los botones: a lo largo del filtro, o arriba y abajo por los controles.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Va al primer botón. End va al último.',
  'help.article.getting-started.next.shortcuts.label': 'Atajos de teclado',
  'help.article.getting-started.next.shortcuts.description':
    'Mira qué teclas escriben, mueven y recorren por ti.',
  'help.article.plans-and-billing.title': 'Planes y facturación',
  'help.article.plans-and-billing.summary':
    'Consulta el plan y los límites de tu espacio de trabajo, cambia de plan y gestiona el pago.',
  'help.article.plans-and-billing.intro':
    'Un plan pertenece a un espacio de trabajo, no a una persona. Todo esto está en la pantalla «Facturación» de Ajustes.',
  'help.article.plans-and-billing.read.heading':
    'Consultar tu plan y sus límites',
  'help.article.plans-and-billing.read.body':
    'La parte superior de la pantalla indica el plan actual y si se renueva o termina. Debajo, el uso muestra cuánto ha gastado el espacio de cada límite: miembros, viajes, almacenamiento y lugares.',
  'help.article.plans-and-billing.read.live':
    'El uso se cuenta en directo y sigue el plan vigente. Un medidor avisa cuando su límite se agota y cuando el plan no tiene límite.',
  'help.article.plans-and-billing.read.role.title':
    'Solo propietarios y administradores pueden cambiar algo',
  'help.article.plans-and-billing.read.role.body':
    'Si eres miembro del espacio de trabajo, puedes leer la pantalla «Facturación», pero no cambiarla.',
  'help.article.plans-and-billing.change.heading': 'Cambiar de plan',
  'help.article.plans-and-billing.change.interval.title':
    'Elegir mensual o anual',
  'help.article.plans-and-billing.change.interval.detail':
    'Usa el selector «Periodo de facturación» sobre los planes.',
  'help.article.plans-and-billing.change.members.title': 'Fijar los miembros',
  'help.article.plans-and-billing.change.members.detail':
    'En un plan que se factura por miembro, elige primero el número de miembros. No puede ser menor que las personas que ya están en el espacio.',
  'help.article.plans-and-billing.change.choose.title': 'Elegir el plan',
  'help.article.plans-and-billing.change.choose.detail':
    'Pulsa el botón del plan que quieras. Según el cambio, pasas por Polar para pagar o el cambio se aplica y vuelves aquí.',
  'help.article.plans-and-billing.change.confirm':
    'La pantalla confirma entonces el nuevo plan o indica que el cambio está programado y la fecha en que entra en vigor. Si aún espera, usa «Actualizar».',
  'help.article.plans-and-billing.change.code':
    '¿Tienes un código promocional? Abre «¿Tienes un código promocional?» sobre los planes e introdúcelo. Se aplica desde tu próxima renovación.',
  'help.article.plans-and-billing.pay.heading': 'Gestionar el pago',
  'help.article.plans-and-billing.pay.body':
    '«Gestionar la facturación» abre el portal de facturación de Polar, nuestro proveedor de pagos. Allí se gestionan tu tarjeta, tu dirección de facturación y tus recibos, y también la cancelación.',
  'help.article.plans-and-billing.pay.none':
    'Hasta que un espacio elige un plan de pago no tiene perfil de facturación y «Gestionar la facturación» está desactivado. Elegir un plan de pago crea uno.',
  'help.article.plans-and-billing.pay.orders':
    '«Pedidos», más abajo en la pantalla, lista los pedidos del espacio, los más recientes primero.',
  'help.article.plans-and-billing.pay.failed':
    'Si el último pago no se completó, el bloque del plan en la parte superior lo indica. Actualiza tu tarjeta en el portal.',
  'help.article.getting-started.next.billing.label': 'Planes y facturación',
  'help.article.getting-started.next.billing.description':
    'Consulta tu plan y sus límites, cambia de plan y gestiona el pago.',
} satisfies TranslationOf<typeof En>

export default messages
