/**
 * Everything the settings module says, in Catalan.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** Second person singular with imperative actions, as everywhere
 * else in the Catalan catalogue.
 *
 * **Plural.** `Intl.PluralRules('ca')` reports `one`, `many` and `other`;
 * `many` is CLDR's branch for the millions and inflects like `other`.
 *
 * **Length is load-bearing here.** Two controls on these screens truncate: the
 * hint under each section link, and the trigger of every regional select. Each
 * `nav.*.hint` therefore stays inside the English one's width, and
 * `regional.workspaceDefault` leads with «Predeterminat» rather than a full
 * translation of «workspace default».
 *
 * **Dates.** Nothing here restates a date format: the Catalan month, weekday
 * and short-date forms are frozen in `src/lib/format-tables.ts`, and the date
 * shown in `language.sample.date` is rendered from that table.
 *
 * **Currency names are lower case**, as Catalan writes them.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Historial de versions',
  'nav.releases.hint': 'Descobreix les millores',
  'releases.title': 'Historial de versions',
  'releases.description': 'Millores i correccions publicades a planned.travel.',
  'releases.version': 'Versió {version}',
  'releases.shipped': 'Publicada el {date}',
  'releases.updated': 'Notes actualitzades el {date}',
  'releases.features': 'Millores',
  'releases.fixes': 'Correccions',
  'releases.empty.title': 'Encara no hi ha notes de versió',
  'releases.empty.body':
    'Aquí apareixeran les millores i correccions publicades.',
  'releases.error':
    'No s’ha pogut carregar l’historial de versions. Torna-ho a provar.',
  'releases.olderError':
    'No s’han pogut carregar les versions anteriors. La llista actual continua aquí.',
  'releases.retry': 'Torna-ho a provar',
  'releases.loading': 'S’està carregant l’historial de versions…',
  'releases.older': 'Mostra versions anteriors',
  'releases.fallback': 'Aquestes notes estan disponibles en anglès.',
  'releases.loaded': {
    one: 'Versions anteriors carregades: {value}.',
    many: 'Versions anteriors carregades: {value}.',
    other: 'Versions anteriors carregades: {value}.',
  },

  'workspace.invite.invite': 'Convida',
  'workspace.invite.resend': 'Torna a enviar',
  'workspace.invite.revoke': 'Revoca',
  'workspace.invite.confirm': 'Revoca la invitació',
  'workspace.invite.expired': 'Caducada',
  'workspace.invite.by': 'Invitació de {name}',
  'workspace.invite.sent': 'Invitació enviada',
  'workspace.invite.revoked': 'Invitació revocada',
  'workspace.invite.delivery':
    'Invitació desada, però l’enviament ha fallat. Torna a enviar-la.',
  'workspace.invite.duplicate':
    'Ja hi ha una invitació pendent. Torna a enviar-la.',
  'workspace.invite.existing':
    'Aquesta persona ja pertany a l’espai de treball.',
  'workspace.invite.failed':
    'Invitació no disponible. Actualitza la llista i torna-ho a provar.',
  'workspace.invite.reload': 'Actualitza les invitacions',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Compte',
  'page.title': 'Configuració',
  'page.description':
    'Tot sobre tu, sobre el teu espai de treball i sobre com es comporta planned.travel',
  'page.error': 'La configuració no s’ha carregat',

  'nav.label': 'Seccions de la configuració',
  'nav.profile': 'Perfil',
  'nav.profile.hint': 'Tu, les dates i els diners',
  'nav.language': 'Idioma',
  'nav.language.hint': 'L’idioma de cada pantalla',
  'nav.appearance': 'Aparença',
  'nav.appearance.hint': 'Tema, moviment i el mapa',
  'nav.security': 'Seguretat',
  'nav.security.hint': 'Contrasenya, dos passos, claus',
  'nav.notifications': 'Notificacions',
  'nav.notifications.hint': 'Safata, correu i mòbil',
  'nav.workspace': 'Espai de treball',
  'nav.workspace.hint': 'Membres i valors comuns',
  'nav.admin': 'Consola de l’espai de treball',
  'nav.admin.hint': 'Membres, invitacions i activitat recent',
  'nav.billing': 'Facturació',
  'nav.billing.hint': 'Pla, places i factures',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Desa els canvis',
  'error.retryBody':
    'No s’ha perdut res. Comprova la connexió i torna-ho a provar.',
  'role.owner': 'Propietari',
  'role.admin': 'Administrador',
  'role.member': 'Membre',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Predeterminat — {value}',
  'regional.currency.AUD': 'dòlar australià',
  'regional.currency.CAD': 'dòlar canadenc',
  'regional.currency.CHF': 'franc suís',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'lliura esterlina',
  'regional.currency.JPY': 'ien japonès',
  'regional.currency.PLN': 'zloty polonès',
  'regional.currency.SEK': 'corona sueca',
  'regional.currency.USD': 'dòlar nord-americà',
  'regional.distance.metric': 'Quilòmetres',
  'regional.distance.imperial': 'Milles',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'El teu perfil no s’ha carregat',
  'profile.account.title': 'El teu compte',
  'profile.account.description':
    'El nom i el correu surten del compte amb què entres.',
  'profile.email.verified': 'Correu verificat',
  'profile.email.unverified': 'Correu sense verificar',
  'profile.twoFactor.on': 'Dos passos actius',
  'profile.figure.workspace': 'Espai de treball',
  'profile.figure.role': 'Rol',
  'profile.figure.joined': 'Membre des de',
  'profile.figure.joinedUnknown': 'Sense registrar',
  'profile.regional.title': 'Dates, diners i unitats',
  'profile.regional.description':
    'Això substitueix els valors de l’espai de treball només per a tu. Si en deixes un tal com està, segueix l’espai.',
  'profile.regional.saving': 'S’estan desant les teves preferències',
  'profile.regional.saved': 'Les teves preferències estan desades',
  'profile.regional.saveFailed': 'Les teves preferències no s’han desat',
  'profile.language.label': 'Idioma',
  'profile.language.hint':
    'Es tria en una pantalla pròpia, on cada idioma està escrit en la seva grafia.',
  'profile.language.action': 'Canvia',
  'profile.timezone.label': 'Fus horari',
  'profile.timezone.hint':
    'Les hores de sortida i d’arribada es mostren amb aquest fus.',
  'profile.currency.label': 'Moneda',
  'profile.currency.hint':
    'Els viatges nous comencen amb aquesta moneda; cada viatge la pot canviar.',
  'profile.dateFormat.label': 'Format de data',
  'profile.weekStart.label': 'La setmana comença en',
  'profile.weekStart.hint':
    'Val per a tots els calendaris, inclosa la graella anual de vacances.',
  'profile.distance.label': 'Distància',

  /* --------------------------------------------------------------- language */
  'language.error': 'La teva configuració d’idioma no s’ha carregat',
  'language.section.title': 'Idioma',
  'language.section.description':
    'Cada pantalla, cada botó i cada data es llegeixen en l’idioma que triïs aquí: vint-i-tres, i cadascun escrit en la seva grafia.',
  'language.label': 'Tria un idioma',
  'language.followWorkspace': 'Segueix l’espai de treball',
  'language.state.yours': 'El teu idioma',
  'language.state.workspace': 'El posa l’espai de treball',
  'language.state.hint.override':
    'És la teva tria. Val només per a tu, en tots els dispositius des dels quals entres.',
  'language.state.hint.workspace':
    'No tens un idioma propi, així que llegeixes el que tingui posat l’espai de treball. Un propietari o un administrador el pot canviar a Espai de treball.',
  'language.saved': 'planned.travel ja parla {language}',
  'language.saveFailed': 'El teu idioma no ha canviat',
  'language.saveFailedBody':
    'No s’ha perdut res i encara llegeixes {language}. Comprova la connexió i torna a triar.',
  'language.reload.title': 'El teu idioma està desat',
  'language.reload.body':
    'Aquesta pàgina no ha pogut acabar de canviar a {language}. Torna-la a carregar per llegir el producte en el teu idioma nou.',
  'language.sample.title': 'Com es llegiran les dates i els números',
  'language.sample.description':
    'Els mateixos tres valors, escrits com els escriu aquest idioma.',
  'language.sample.date': 'Una data',
  'language.sample.number': 'Un número',
  'language.sample.money': 'Un import',
  'language.legal':
    'Les condicions i l’avís de privadesa es publiquen només en anglès. Tota la resta del producte està traduïda.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Disposició',
  'appearance.layout.label': 'Disposició ampla',
  'appearance.layout.hint':
    'Utilitza tota l’amplada de l’aplicació i alinea els ginys del tauler amb el proper viatge. Es desa només en aquest navegador.',
  'appearance.error': 'L’aparença no s’ha carregat',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'Els dos temes estan dissenyats, no invertits. Tria el que llegeixis més còmode.',
  'appearance.theme.light': 'Clar',
  'appearance.theme.lightHint': 'Paper càlid, tot el dia',
  'appearance.theme.dark': 'Fosc',
  'appearance.theme.darkHint': 'Carbó càlid, mai negre',
  'appearance.theme.system': 'Sistema',
  'appearance.theme.systemHint': 'Segueix el dispositiu',
  'appearance.theme.showing': 'Ara es veu la paleta {palette}.',
  'appearance.theme.showingSystem':
    'Ara es veu la paleta {palette}, seguint el teu dispositiu.',
  'appearance.palette.light': 'clara',
  'appearance.palette.dark': 'fosca',
  'appearance.motion.title': 'Moviment i mapes',
  'appearance.motion.label': 'Redueix el moviment',
  'appearance.motion.hint':
    'Converteix les animacions d’entrada en un simple esvaïment. La configuració de reducció de moviment del teu sistema operatiu sempre es respecta.',
  'appearance.map.label': 'Estil del mapa',
  'appearance.map.hint':
    'El mapa base que fan servir el planificador i el mapa del món.',
  'appearance.map.workspace': 'Segueix l’espai de treball',
  'appearance.map.workspaceHint':
    'El que hagi triat el propietari de l’espai de treball.',
  'appearance.map.auto': 'Automàtic',
  'appearance.map.autoHint': 'Segueix el teu tema clar o fosc.',
  'appearance.map.paper': 'Paper',
  'appearance.map.paperHint': 'Càlid i clar, siguis al tema que siguis.',
  'appearance.map.charcoal': 'Carbó',
  'appearance.map.charcoalHint': 'Càlid i fosc, siguis al tema que siguis.',
  'appearance.map.quiet': 'Discret',
  'appearance.map.quietHint':
    'Sense noms de carrers, perquè els teus marcadors es llegeixin primer.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'En una pantalla compartida',
  'appearance.privacy.codesLabel':
    'Amaga els codis de confirmació fins que els demani',
  'appearance.privacy.codesHint':
    'Les referències de reserva i els números de confirmació es mantenen ocults a l’escriptori de reserves i als transports fins que hi facis clic o els toquis, i s’amaguen de nou quan passes a una altra cosa. Els preus no s’amaguen mai.',
  'appearance.saveFailed': 'Aquest canvi no s’ha desat',
  'appearance.saveFailedBody':
    'Aquí es veu, però el pròxim dispositiu des del qual entris no el tindrà.',

  /* --------------------------------------------------------------- security */
  'security.error': 'La seguretat no s’ha carregat',
  'security.unverified.title':
    'La teva adreça electrònica encara no està verificada',
  'security.unverified.body':
    'Els canvis de contrasenya i les invitacions a viatges s’envien a {email}. Verificar-la és el que demostra que l’adreça és teva.',
  'security.unverified.action': 'Torna a enviar l’enllaç',
  'security.signin.title': 'Accés',
  'security.signin.description':
    'Com demostres que ets tu. Els dos passos i les claus d’accés són tots dos més forts que una contrasenya sola.',
  'security.email.label': 'Adreça electrònica',
  'security.email.verified': 'Verificada',
  'security.email.unverified': 'Sense verificar',
  'security.password.label': 'Contrasenya',
  'security.password.hint':
    'Canvia-la quan vulguis: t’enviarem un enllaç d’un sol ús en lloc de demanar-te l’antiga.',
  'security.password.action': 'Canvia la contrasenya',
  'security.twoFactor.label': 'Verificació en dos passos',
  'security.twoFactor.onHint':
    'Es demana un codi de l’aplicació quan entres amb correu i contrasenya, tret que aquest navegador sigui de confiança.',
  'security.twoFactor.offHint':
    'Afegeix un codi de sis xifres d’una aplicació d’autenticació per sobre de la contrasenya.',
  'security.twoFactor.on': 'Activada',
  'security.twoFactor.off': 'Desactivada',
  'security.twoFactor.manage': 'Gestiona',
  'security.twoFactor.enable': 'Activa',
  'security.passkeys.label': 'Claus d’accés',
  'security.passkeys.hint':
    'Entra amb l’empremta, el rostre o una clau de seguretat, sense escriure res.',
  'security.passkeys.action': 'Gestiona les claus d’accés',
  'security.session.title': 'Aquesta sessió',
  'security.session.description': 'El navegador on estàs llegint això.',
  'security.session.label': 'Has entrat com a',
  'security.session.expires': 'Caduca {date}',
  'security.session.expiresSoon': 'aviat',
  'security.session.noExpiry': 'Sense caducitat registrada',
  'security.signOut.label': 'Tanca la sessió',
  'security.signOut.hint':
    'Acaba aquesta sessió i et torna a la pantalla d’accés. Els altres dispositius continuen dins.',
  'security.signOut.pending': 'S’està tancant la sessió',
  'security.signOut.failed': 'No s’ha tancat la teva sessió',
  'security.signOut.failedBody': 'Comprova la connexió i torna-ho a provar.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error':
    'La configuració de les notificacions no s’ha carregat',
  'notifications.title': 'Notificacions',
  'notifications.description':
    'Cada interruptor val només per a tu. Apagar-ne un mai no impedeix que la cosa passi: només impedeix que te l’expliquem.',
  'notifications.caption': 'Quines notificacions arriben a cada canal',
  'notifications.event': 'Esdeveniment',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Aquesta preferència no s’ha desat',
  'notifications.saveFailedBody':
    'Hem tornat l’interruptor on era. Comprova la connexió i torna-ho a provar.',
  'notifications.channel.in_app': 'A l’aplicació',
  'notifications.channel.in_app.hint': 'La campana de la barra de dalt',
  'notifications.channel.email': 'Correu',
  'notifications.channel.email.hint': 'A l’adreça amb què entres',
  'notifications.channel.push': 'Al mòbil',
  'notifications.channel.push.hint': 'Als dispositius on ho has permès',
  'notifications.event.trip.invited': 'Invitacions a viatges',
  'notifications.event.trip.invited.hint':
    'Algú t’afegeix a un viatge que està preparant.',
  'notifications.event.trip.updated': 'Canvis de pla',
  'notifications.event.trip.updated.hint':
    'Es mou un dia, una parada o una data d’un viatge on ets.',
  'notifications.event.trip.starting_soon': 'Recordatoris de sortida',
  'notifications.event.trip.starting_soon.hint':
    'Un avís els dies abans que comenci un viatge.',
  'notifications.event.reservation.reminder': 'Recordatoris de reserva',
  'notifications.event.reservation.reminder.hint':
    'S’acosta un allotjament, una taula o una entrada.',
  'notifications.event.expense.added': 'Despeses noves',
  'notifications.event.expense.added.hint':
    'Algú apunta diners gastats en un viatge compartit.',
  'notifications.event.expense.settled': 'Comptes saldats',
  'notifications.event.expense.settled.hint':
    'S’ha pagat un saldo del qual formaves part.',
  'notifications.event.list.assigned': 'Tasques assignades',
  'notifications.event.list.assigned.hint':
    'Alguna cosa d’una llista d’equipatge o de tasques passa a ser teva.',
  'notifications.event.collab.message': 'Conversa del viatge',
  'notifications.event.collab.message.hint':
    'Missatges nous en un viatge que estàs fent.',
  'notifications.event.organization.invited': 'Invitacions a espais',
  'notifications.event.organization.invited.hint':
    'Et conviden a un espai de treball.',

  'notifications.event.billing.plan_changed': 'Canvis de subscripció',
  'notifications.event.billing.plan_changed.hint':
    'El teu espai de treball canvia de pla.',
  'notifications.event.billing.invoice_paid': 'Rebuts de pagament',
  'notifications.event.billing.invoice_paid.hint':
    'S’ha pagat una factura del teu espai de treball.',
  'notifications.event.billing.payment_failed': 'Problemes de pagament',
  'notifications.event.billing.payment_failed.hint':
    'Un càrrec del teu espai de treball no s’ha pogut fer.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'L’espai de treball no s’ha carregat',
  'workspace.summary.description': 'Pla {plan} · creat {date}',
  'workspace.summary.createdRecently': 'fa poc',
  'workspace.summary.billingAction': 'Pla i facturació',
  'workspace.seats.label': 'Places ocupades',
  'workspace.seats.value': '{used} de {limit}',
  'workspace.seats.note':
    'Les invitacions pendents ocupen plaça, així que un espai mai no pot passar del pla que paga.',
  'workspace.seatsFull.title': 'Totes les places d’aquest pla estan ocupades',
  'workspace.seatsFull.body':
    '{members} i {invitations} omplen les {limit} places.',
  'workspace.seatsFull.action': 'Afegeix places',
  'workspace.members.count': {
    one: '{value} membre',
    many: '{value} membres',
    other: '{value} membres',
  },
  'workspace.invitations.count': {
    one: '{value} invitació pendent',
    many: '{value} invitacions pendents',
    other: '{value} invitacions pendents',
  },
  'workspace.members.title': 'Membres',
  'workspace.members.description':
    'Tothom que veu els viatges, els diners i els fitxers d’aquest espai.',
  'workspace.members.tableLabel': 'Membres d’aquest espai de treball',
  'workspace.members.person': 'Persona',
  'workspace.members.role': 'Rol',
  'workspace.members.joined': 'S’hi va unir',
  'workspace.invitations.title': 'Invitacions',
  'workspace.invitations.description':
    'Persones convidades que encara no han entrat.',
  'workspace.invitations.emptyTitle': 'No hi ha invitacions pendents',
  'workspace.invitations.emptyBody':
    'Tothom qui ha estat convidat a aquest espai ja hi ha entrat.',
  'workspace.invitations.expires': 'Caduca {date}',
  'workspace.invitations.expiresSoon': 'aviat',
  'workspace.defaults.title': 'Valors comuns',
  'workspace.defaults.description':
    'Amb què comencen un viatge nou i un membre nou. Qualsevol els pot canviar per a si mateix al seu perfil.',
  'workspace.defaults.readOnly': 'Només lectura',
  'workspace.defaults.saving': 'S’estan desant els valors comuns',
  'workspace.defaults.saved': 'Els valors comuns estan desats',
  'workspace.defaults.saveFailed': 'Els valors comuns no s’han desat',
  'workspace.defaults.saveFailedBody':
    'Només un propietari o un administrador els pot canviar. Comprova la connexió i torna-ho a provar.',
  'workspace.currency.label': 'Moneda per defecte',
  'workspace.currency.hint': 'Els viatges nous es pressuposten en aquesta.',
  'workspace.language.label': 'Idioma',
  'workspace.language.hint': 'El que llegeix qui no ha triat un idioma propi.',
  'workspace.timezone.label': 'Fus horari',
  'workspace.dateFormat.label': 'Format de data',
  'workspace.weekStart.label': 'La setmana comença en',
  'workspace.distance.label': 'Distància',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'La facturació no s’ha carregat',
  'billing.loading': 'S’estan carregant el pla i els rebuts',
  'billing.status.none': 'Sense subscripció',
  'billing.status.trialing': 'Prova',
  'billing.status.active': 'Activa',
  'billing.status.past_due': 'Pagament fallit',
  'billing.status.unpaid': 'Sense pagar',
  'billing.status.paused': 'En pausa',
  'billing.status.canceled': 'Cancel·lada',
  'billing.status.incomplete': 'Incompleta',
  'billing.status.incomplete_expired': 'Caducada',

  'billing.return.pending': 'Comprovant el canvi de pla',
  'billing.return.checking': 'Comprovant la facturació',
  'billing.return.confirmed': 'Pla confirmat',
  'billing.return.scheduled': 'Canvi de pla programat',
  'billing.return.delayed': 'La confirmació triga més',
  'billing.return.body':
    'Actualitza per tornar-ho a comprovar. Si el canvi continua sense confirmar, contacta amb el suport.',
  'billing.return.scheduledBody':
    'El canvi entrarà en vigor el {date}. El pla actual continuarà vigent fins aleshores. Això no confirma els canvis en el nombre de places.',

  'billing.checkout.cancelledTitle': 'Pagament cancel·lat',
  'billing.checkout.cancelledBody':
    'No s’ha cobrat res i el teu pla no ha canviat.',
  'billing.portal.backTitle': 'De tornada des de Polar',
  'billing.portal.backBody':
    'El que hi hagis canviat arriba aquí així que Polar ho confirma.',
  'billing.refresh': 'Actualitza',
  'billing.readOnly.title': 'Ets membre d’aquest espai de treball',
  'billing.readOnly.body':
    'Només un propietari o un administrador pot canviar la subscripció. Per a tu, tot això de sota és només de lectura.',

  'billing.hero.label': 'Pla actual',
  'billing.hero.endsAtPeriod': 'S’acaba en tancar el període',
  'billing.hero.perYear': '/ any',
  'billing.hero.perMonth': '/ mes',
  'billing.hero.freeAllowance': '{trips} viatges, un viatger',
  'billing.hero.perSeatLine': '{seats} membres × {price}',
  'billing.hero.singleTraveller': 'Un viatger',
  'billing.price.free': 'Gratuït',
  'billing.provider.opening': 'S’està obrint Polar',
  'billing.renewal.trialEndsToday':
    'El teu període de prova acaba avui. El primer càrrec arriba tot seguit, tret que el cancel·lis abans.',
  'billing.renewal.trialEndsIn': {
    one: 'El teu període de prova acaba en {value} dia, i després arriba el primer càrrec tret que el cancel·lis abans.',
    many: 'El teu període de prova acaba en {value} dies, i després arriba el primer càrrec tret que el cancel·lis abans.',
    other:
      'El teu període de prova acaba en {value} dies, i després arriba el primer càrrec tret que el cancel·lis abans.',
  },
  'billing.renewal.trialEnded': 'La teva prova s’ha acabat.',
  'billing.renewal.endsNoDate':
    'Aquest pla està previst que s’acabi i no es renovarà.',
  'billing.renewal.endsOn':
    'Data de fi del pla: {date}. No s’esborra res: els mòduls de pagament simplement es tanquen.',
  'billing.renewal.pastDue':
    'L’últim pagament no ha anat bé. Actualitza la targeta per no perdre els mòduls de pagament.',
  'billing.renewal.unpaid':
    'Aquesta subscripció està sense pagar i els mòduls de pagament estan tancats.',
  'billing.renewal.paused':
    'Aquesta subscripció està en pausa. Reprèn-la quan tornis a tenir ganes de viatjar.',
  'billing.renewal.lapsed':
    'Tria un pla de sota per tornar a obrir les reserves i el diari.',
  'billing.renewal.incomplete':
    'Polar encara espera la confirmació d’aquest pagament.',
  'billing.renewal.free':
    'Dos viatges alhora, de franc. Millora el pla quan se’t quedi petit.',
  'billing.renewal.auto': 'Es renova sol.',
  'billing.renewal.renewsOn': 'Pròxima renovació: {date}.',

  'billing.usage.title': 'Ús',
  'billing.usage.description':
    'Es compta en directe, així que cap indicador no queda vell. Els límits segueixen el pla que hi ha ara mateix.',
  'billing.quota.seats': 'Membres',
  'billing.quota.trips': 'Viatges',
  'billing.quota.storageBytes': 'Emmagatzematge',
  'billing.quota.unlimited': 'Sense límit',
  'billing.quota.places': 'Llocs',
  'billing.quota.placesHint': 'A tots els viatges d’aquest espai de treball',
  'billing.quota.exhausted.places': 'S’ha esgotat el límit de llocs',
  'billing.quota.over.places': 'El límit de llocs s’ha superat en {value}',
  'billing.quota.noLimit': 'Aquest pla no posa límit',
  'billing.quota.used': '{quota} en ús',
  'billing.quota.value': '{used} de {limit}',
  'billing.quota.over.seats': {
    one: '{value} plaça per sobre del límit d’aquest pla',
    many: '{value} places per sobre del límit d’aquest pla',
    other: '{value} places per sobre del límit d’aquest pla',
  },
  'billing.quota.over.trips': {
    one: '{value} lloc de viatge per sobre del límit d’aquest pla',
    many: '{value} llocs de viatge per sobre del límit d’aquest pla',
    other: '{value} llocs de viatge per sobre del límit d’aquest pla',
  },
  'billing.quota.over.storage': '{value} per sobre del límit d’aquest pla',
  'billing.quota.exhausted.seats':
    'Totes les places d’aquest pla estan ocupades',
  'billing.quota.exhausted.trips':
    'Tots els llocs de viatge d’aquest pla estan en ús',
  'billing.quota.exhausted.storage': 'L’emmagatzematge d’aquest pla és ple',
  'billing.quota.left': 'En queda {value}',

  'billing.plans.title': 'Plans i preus',
  'billing.plans.description':
    'Canvia de pla quan vulguis. Les millores es prorategen al dia; una baixada espera que s’acabi el període que ja has pagat.',
  'billing.interval.label': 'Període de facturació',
  'billing.interval.monthly': 'Mensual',
  'billing.interval.yearly': 'Anual',
  'billing.plan.free.name': 'Gratuït',
  'billing.plan.free.tagline': 'Prepara els teus dos pròxims viatges',
  'billing.plan.free.feature.trips': 'Dos viatges alhora i fins a 150 llocs',
  'billing.plan.free.feature.itinerary': 'Itinerari dia a dia i mapa',
  'billing.plan.free.feature.lists':
    'Llistes d’equipatge i pressupostos senzills',
  'billing.plan.free.feature.atlas': 'El mapa del món que marca on has estat',
  'billing.plan.solo.name': 'En solitari',
  'billing.plan.solo.tagline': 'Per a qui s’ho prepara tot',
  'billing.plan.solo.feature.trips': 'Viatges i llocs sense límit',
  'billing.plan.solo.feature.modules':
    'Tots els mòduls: reserves, diari, pressupostos i equipatge',
  'billing.plan.solo.feature.storage': '5 GB per a fotos i documents',
  'billing.plan.solo.feature.export': 'Exportació a PDF i al calendari',
  'billing.plan.crew.name': 'En grup',
  'billing.plan.crew.tagline': 'Per a famílies, amics i equips petits',
  'billing.plan.crew.feature.members':
    'Fins a deu membres, amb pagament per persona',
  'billing.plan.crew.feature.realtime':
    'Col·laboració en directe, amb els cursors de tothom',
  'billing.plan.crew.feature.everything':
    'Viatges i llocs sense límit i tots els mòduls',
  'billing.plan.crew.feature.storage':
    'Lloc compartit per a les fotos i els documents de tothom',

  'billing.plan.current': 'Pla actual',
  'billing.plan.currentBadge': 'Actual',
  'billing.plan.popular': 'El més triat',
  'billing.plan.switchYearly': 'Passa a anual',
  'billing.plan.switchMonthly': 'Passa a mensual',
  'billing.plan.upgradeTo': 'Millora a {plan}',
  'billing.plan.changeTo': 'Canvia a {plan}',
  'billing.plan.perMemberMonth': '/ membre / mes',
  'billing.plan.perMonth': '/ mes',
  'billing.plan.alwaysFree': 'Sempre gratuït, sense targeta',
  'billing.plan.billedYearly': '{amount} l’any',
  'billing.plan.billedMonthly': '{amount} al mes',
  'billing.plan.members': 'Membres',
  'billing.plan.membersHint': 'Canvia-ho quan vulguis: la factura ho segueix.',
  'billing.plan.seatOption': {
    one: '{value} membre',
    many: '{value} membres',
    other: '{value} membres',
  },

  'billing.invoices.number': 'Factura',
  'billing.invoices.date': 'Data',
  'billing.invoices.amount': 'Import',
  'billing.invoices.status': 'Estat',
  'billing.invoice.paid': 'Pagada',
  'billing.invoice.draft': 'Esborrany',
  'billing.invoice.void': 'Anul·lada',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'El proveïdor de pagament ha rebutjat la sol·licitud. Torna-ho a provar en un moment.',
  'billing.failure.reference': 'Referència per al suport: {reference}',
  'billing.failure.forbidden':
    'El teu rol no permet això a la facturació d’aquest espai de treball. Demana-ho a un propietari o a un administrador.',
  'billing.failure.providerRefused':
    'Polar no ha acceptat aquest canvi. Compara el nombre de places amb els teus membres i torna-ho a provar, o fes servir el portal de facturació.',
  'billing.failure.rateLimited':
    'Polar està saturat ara mateix. No s’ha canviat res. Torna-ho a provar d’aquí a un minut.',
  'billing.failure.notConnected':
    'La facturació encara no està connectada en aquest desplegament, així que no s’ha canviat res. Contacta amb el suport.',
  'billing.failure.orderNotInvoiceable':
    'Polar no pot emetre una factura per a aquesta comanda. Si no té nom o adreça de facturació, afegeix-los al portal de facturació i torna-ho a provar; si no, contacta amb el suport.',
  'billing.discount.toggle': 'Tens un codi promocional?',
  'billing.discount.label': 'Codi promocional',
  'billing.discount.hint': 'S’aplicarà al pla que triïs a continuació.',
  'billing.discount.hintCurrent':
    'Aplica’l al teu pla actual o tria un pla a continuació.',
  'billing.discount.applyCurrent': 'Aplica al pla actual',
  'billing.discount.applying': 'S’està aplicant el codi…',
  'billing.discount.invalidFormat':
    'Els codis tenen de 3 a 64 lletres i xifres.',
  'billing.discount.rejected.invalid':
    'Aquest codi no és vàlid. Revisa’l i torna-ho a provar.',
  'billing.discount.rejected.rateLimited':
    'S’han provat massa codis. Torna-ho a provar d’aquí a una hora.',
  'billing.discount.rejected.notApplicable':
    'Aquest codi no s’aplica a aquest pla.',
  'billing.discount.rejected.busy':
    'Ara no es poden comprovar els codis. Torna-ho a provar d’aquí a un minut.',
  'billing.discount.nextRenewal':
    'El teu codi promocional s’aplica a partir de la propera renovació.',
  'billing.discount.appliedTitle': 'Codi promocional aplicat',
  'billing.hero.manage': 'Gestiona la facturació',
  'billing.hero.manageHint':
    'Les targetes, l’adreça de facturació, el NIF, els rebuts i la cancel·lació són a Polar, que emet la factura.',
  'billing.hero.manageHintNone':
    'Encara no hi ha perfil de facturació. Si tries un pla de pagament a sota se’n crea un, i des d’aleshores s’obre el portal.',
  'billing.portal.opening': 'S’obre el portal de facturació',
  'billing.plan.notApplied': 'Aquest canvi no s’ha aplicat',
  'billing.plan.cancelInPortal': 'Cancel·la al portal',
  'billing.plan.seatsOverMax': {
    one: 'Aquest espai té {members} membres i {plan} en factura {max} com a màxim. Elimina {value} membre abans de canviar.',
    many: 'Aquest espai té {members} membres i {plan} en factura {max} com a màxim. Elimina {value} membres abans de canviar.',
    other:
      'Aquest espai té {members} membres i {plan} en factura {max} com a màxim. Elimina {value} membres abans de canviar.',
  },
  'billing.plan.seatsBelowMembers':
    'Tens {members} membres. Tria com a mínim aquestes places: Polar rebutja una subscripció amb menys places que assignacions.',
  'billing.orders.title': 'Comandes',
  'billing.orders.description':
    'Cada comanda d’aquest espai, de la més recent a la més antiga.',
  'billing.orders.receipts': 'Tots els rebuts',
  'billing.orders.unavailableTitle': 'Les comandes no es carreguen',
  'billing.orders.unavailableBody':
    'Polar no ha respost a temps per a l’historial. Tot el de sobre és al dia: torna-ho a provar en un moment o llegeix el registre complet al portal de facturació.',
  'billing.orders.emptyTitle': 'Encara no hi ha comandes',
  'billing.orders.emptyCustomer':
    'La primera factura apareix aquí tan bon punt es tanca un període de facturació.',
  'billing.orders.emptyNoCustomer':
    'A aquest espai no se li ha cobrat mai res. Tria un pla de pagament i les factures s’aniran reunint aquí.',
  'billing.orders.tableLabel': 'Historial de comandes',
  'billing.orders.document': 'Document',
  'billing.orders.dateUnknown': 'Data desconeguda',
  'billing.order.pending': 'Pendent',
  'billing.order.refunded': 'Retornada',
  'billing.order.partiallyRefunded': 'Retornada en part',
  'billing.order.noInvoiceDraft':
    'Sense factura mentre la comanda sigui un esborrany',
  'billing.order.preparing': 'S’està preparant',
  'billing.order.renderingHint':
    'Polar encara està generant la factura {number}. La descàrrega torna en uns segons.',
  'billing.order.fetching': 'S’està obtenint la factura',
  'billing.order.generating': 'Polar està preparant la factura',
  'billing.order.pdfLabel': 'Factura {number} en PDF',
  'billing.order.stillWritingTitle':
    'Polar encara està redactant aquesta factura',
  'billing.order.stillWritingBody':
    'La factura {number} s’està generant. La descàrrega torna sola en uns segons.',
  'billing.order.openFailed': 'Aquesta factura no s’ha obert',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Compte',
  'passkeys.page.title': 'Claus d’accés',
  'passkeys.page.description':
    'Una clau d’accés et permet d’entrar amb l’empremta, el rostre o una clau de seguretat, sense escriure res.',
  'passkeys.page.back': 'Torna a seguretat',
  'passkeys.list.label': 'Les teves claus d’accés',
  'passkeys.add.action': 'Afegeix una clau d’accés',
  'passkeys.add.loading': 'Esperant el teu dispositiu',
  'passkeys.add.added': 'Clau d’accés afegida',
  'passkeys.add.dismissed': 'No s’ha afegit cap clau d’accés',
  'passkeys.add.exists':
    'Aquest dispositiu ja té una clau d’accés per al teu compte',
  'passkeys.add.failed': 'No s’ha afegit la clau d’accés. Torna-ho a provar.',
  'passkeys.add.stale':
    'Per la teva seguretat, gestionar les claus d’accés requereix haver iniciat la sessió fa poc. Si tries «Inicia la sessió de nou», primer es tancarà la teva sessió i després aniràs a la pàgina d’inici de sessió.',
  'passkeys.error.sessionEnded':
    'La teva sessió ha acabat. Inicia la sessió de nou per continuar gestionant les claus d’accés.',
  'passkeys.signInAgain': 'Inicia la sessió de nou',
  'passkeys.add.limit':
    'Has arribat al límit de {value} claus d’accés. Elimina’n una per afegir-ne una altra.',
  'passkeys.add.unsupported':
    'Aquest navegador no pot crear claus d’accés. Prova amb un altre navegador o dispositiu.',
  'passkeys.empty.title': 'Encara no hi ha claus d’accés',
  'passkeys.empty.body':
    'Afegeix-ne una i podràs entrar amb l’empremta, el rostre o una clau de seguretat, sense escriure res.',
  'passkeys.row.fallbackName': 'Clau d’accés · afegida el {date}',
  'passkeys.row.added': 'Afegida el {date}',
  'passkeys.row.lastUsed': 'Darrer ús: {date}',
  'passkeys.row.neverUsed': 'Encara no s’ha usat per entrar',
  'passkeys.badge.synced': 'Sincronitzada',
  'passkeys.badge.singleDevice': 'Només en un dispositiu',
  'passkeys.error.title': 'No s’han carregat les teves claus d’accés',
  'passkeys.error.retry': 'Torna-ho a provar',
  'passkeys.error.rateLimited':
    'Massa intents. Torna-ho a provar d’aquí a uns minuts.',
  'passkeys.error.generic': 'Comprova la connexió i torna-ho a provar.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Canvia el nom de {name}',
  'passkeys.rename.fieldLabel': 'Posa un nom a aquesta clau d’accés',
  'passkeys.rename.placeholder': 'Posa-li nom, per exemple Mòbil de la feina',
  'passkeys.rename.saving': 'Desant el nom',
  'passkeys.rename.saved': 'Nom desat',
  'passkeys.rename.cancel': 'Cancel·la',
  'passkeys.rename.save': 'Desa',
  'passkeys.rename.failed': 'No s’ha desat el nom. Torna-ho a provar.',
  'passkeys.rename.missing':
    'No s’ha desat el nom. Torna a carregar la pàgina i comprova la llista de claus d’accés.',
  'passkeys.rename.unknown':
    'No s’ha pogut confirmar que s’hagi desat. Torna a carregar la pàgina i comprova la llista de claus d’accés.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Elimina {name}',
  'passkeys.delete.title': 'Vols eliminar aquesta clau d’accés?',
  'passkeys.delete.body':
    'Ja no podràs iniciar sessió en aquest compte amb {name}.',
  'passkeys.delete.password': 'Contrasenya',
  'passkeys.delete.passwordHint': 'Introdueix la contrasenya per confirmar-ho.',
  'passkeys.delete.unnamed': 'aquesta clau d’accés sense nom',
  'passkeys.delete.savedEntry':
    'És possible que en quedi una còpia al dispositiu o al gestor de contrasenyes.',
  'passkeys.delete.confirmOnly':
    'Pots continuar fent servir els altres mètodes d’inici de sessió que hagis configurat. Per eliminar una clau d’accés, cal haver iniciat sessió fa poc. Si la sessió és antiga, hauràs de tornar a iniciar-la.',
  'passkeys.delete.impersonated':
    'No pots eliminar una clau d’accés mentre actues en nom d’un altre compte.',
  'passkeys.delete.refreshed':
    'Aquesta clau d’accés no estava disponible. S’ha actualitzat la llista.',
  'passkeys.delete.unknown':
    'No s’ha pogut confirmar l’eliminació. S’ha actualitzat la llista de claus d’accés.',
  'passkeys.delete.confirm': 'Elimina la clau d’accés',
  'passkeys.delete.cancel': 'Cancel·la',
  'passkeys.delete.wrongPassword': 'Aquesta contrasenya no és correcta.',
  'passkeys.delete.stale':
    'Per la teva seguretat, eliminar una clau d’accés requereix haver iniciat la sessió fa poc. Si tries «Inicia la sessió de nou», primer es tancarà la teva sessió i després aniràs a la pàgina d’inici de sessió.',
  'passkeys.delete.removed': 'Clau d’accés eliminada',
  'passkeys.delete.failed':
    'No s’ha eliminat la clau d’accés. Torna-ho a provar.',
  'passkeys.delete.removing': 'Eliminant la clau d’accés',
  'passkeys.delete.passwordRequired':
    'Introdueix la contrasenya per eliminar aquesta clau d’accés.',
  'workspace.departure.leave': 'Surt de l’espai de treball',
  'workspace.departure.remove': 'Elimina el membre',
  'workspace.departure.title': 'Vols finalitzar la pertinença a {workspace}?',
  'workspace.departure.body':
    '{name} perdrà l’accés a {workspace}. El seu compte i els viatges i registres de despeses conservats es mantindran.',
  'workspace.departure.cancel': 'Cancel·la',
  'workspace.departure.pending': 'S’està finalitzant la pertinença…',
  'workspace.departure.lastOwner':
    'Fes propietari un altre membre abans de sortir o d’eliminar aquest propietari.',
  'workspace.departure.notPermitted':
    'El teu rol actual no permet eliminar aquest membre. Actualitza la llista de membres abans de tornar-ho a provar.',
  'workspace.departure.notFound':
    'Aquesta persona ja no és membre d’aquest espai de treball.',
  'workspace.departure.impersonated':
    'Deixa de suplantar la identitat abans de canviar la pertinença a l’espai de treball.',
  'workspace.departure.failed':
    'No s’ha pogut confirmar el resultat. Torna a carregar l’espai de treball abans de tornar-ho a provar.',
  'workspace.departure.removed': 'S’ha eliminat el membre',
  'workspace.departure.reload': 'Torna a carregar l’espai de treball',
  'workspace.departure.activationFailed':
    'Has deixat aquest espai de treball. Obre el següent per continuar.',
  'workspace.departure.recover': 'Obre el següent espai',
  'twoFactor.back': 'Torna a seguretat',
  'twoFactor.title': 'Autenticació de dos factors',
  'twoFactor.description':
    'Afegeix un segon pas quan entris amb correu i contrasenya.',
  'twoFactor.error': 'No hem pogut carregar els ajustos de dos factors.',
  'twoFactor.steps.label': 'Configura els dos factors',
  'twoFactor.steps.password': 'Confirma la teva identitat',
  'twoFactor.steps.key': 'Afegeix-la a l’aplicació d’autenticació',
  'twoFactor.steps.confirm': 'Introdueix un codi',
  'twoFactor.steps.state.done': 'Completat',
  'twoFactor.steps.state.current': 'Pas actual',
  'twoFactor.steps.state.todo': 'No iniciat',
  'twoFactor.password.label': 'La teva contrasenya',
  'twoFactor.password.hint':
    'La tornem a demanar abans de canviar com inicies sessió.',
  'twoFactor.password.submit': 'Continua',
  'twoFactor.password.pending': 'S’està configurant',
  'twoFactor.password.invalid': 'Aquesta contrasenya no és correcta.',
  'twoFactor.key.intro':
    "Afegeix aquesta clau nova a l'autenticador i confirma un codi. El mètode d'inici de sessió actual no canviarà fins que ho confirmis.",
  'twoFactor.key.matrixLabel':
    'Codi de configuració. La mateixa clau està disponible com a text',
  'twoFactor.key.matrixFailed':
    'No hem pogut generar un codi per a aquesta clau. Introdueix la clau de configuració a la teva aplicació.',
  'twoFactor.key.label': 'Clau de configuració',
  'twoFactor.key.copy': 'Copia la clau',
  'twoFactor.key.copied': 'Clau copiada',
  'twoFactor.key.copyFailed':
    'El navegador no ha copiat la clau. Selecciona-la i copia-la manualment.',
  'twoFactor.key.open': 'Obre a l’aplicació d’autenticació',
  'twoFactor.key.startOver': 'Torna a començar',
  'twoFactor.key.startOverHint':
    "Descartar aquesta configuració no canvia el mètode d'inici de sessió actual.",
  'twoFactor.key.next': 'Ja l’he afegida',
  'twoFactor.code.label': 'Codi de l’aplicació',
  'twoFactor.code.submit': 'Activa els dos factors',
  'twoFactor.code.pending': 'S’està comprovant',
  'twoFactor.code.invalid':
    'El codi no coincideix. Comprova l’hora del mòbil i introdueix el codi més recent de l’aplicació.',
  'twoFactor.rateLimited.title': 'Massa intents seguits',
  'twoFactor.rateLimited.password':
    "Espera que aquesta acció torni a estar disponible i torna-ho a provar. No s'ha perdut res del que has escrit.",
  'twoFactor.rateLimited.code':
    "Espera que aquesta acció torni a estar disponible i torna-ho a provar. No s'ha perdut res del que has escrit.",
  'twoFactor.codes.title': 'Els teus codis de reserva',
  'twoFactor.codes.body':
    'Cada codi funciona una vegada si perds el mòbil. Només es mostren ara: desa’ls en un lloc segur.',
  'twoFactor.codes.copyAll': 'Copia’ls tots',
  'twoFactor.codes.copied': 'Codis de reserva copiats',
  'twoFactor.codes.download': 'Baixa com a fitxer de text',
  'twoFactor.codes.copyFailed':
    'El navegador no ha copiat els codis. Selecciona’ls i copia’ls manualment.',
  'twoFactor.codes.stored': 'He desat aquests codis de reserva',
  'twoFactor.codes.done': 'Fet',
  'twoFactor.codes.gate': 'Marca la casella per continuar.',
  'twoFactor.codes.lost':
    'Si surts abans d’aquesta pàgina, pots crear un conjunt nou aquí. L’antic deixarà de funcionar.',
  'twoFactor.codes.leave.title': 'Vols sortir sense desar els codis?',
  'twoFactor.codes.leave.body':
    'Els codis de reserva només es mostren una vegada. Si surts ara, pots crear un conjunt nou aquí. L’antic deixarà de funcionar.',
  'twoFactor.codes.leave.stay': 'Queda’m aquí',
  'twoFactor.codes.leave.go': 'Surt',
  'twoFactor.on.title': 'Els dos factors estan activats',
  'twoFactor.codes.remaining': {
    one: '{value} codi de reserva restant',
    many: '{value} codis de reserva restants',
    other: '{value} codis de reserva restants',
  },
  'twoFactor.codes.none':
    "Ja no et queden codis de reserva. Genera'n un conjunt nou mentre encara puguis fer servir l'aplicació d'autenticació.",
  'twoFactor.codes.failed':
    'No hem pogut comprovar els teus codis de reserva. Torna-ho a provar.',
  'twoFactor.codes.checking': 'Comprovant els teus codis de reserva',
  'twoFactor.codes.generate': 'Genera nous codis de reserva',
  'twoFactor.codes.stale':
    'Torna a iniciar la sessió per veure quants codis de reserva et queden.',
  'twoFactor.on.badge': 'Activats',
  'twoFactor.on.body':
    'Demanem un codi de l’aplicació quan entres amb correu i contrasenya, tret que aquest navegador sigui de confiança. Entrar amb Google, Apple o una clau d’accés no demana cap codi.',
  'twoFactor.replace.action': 'Substitueix els codis de reserva',
  'twoFactor.replace.title': 'Vols substituir els codis de reserva?',
  'twoFactor.replace.body':
    'Rebràs un conjunt nou. L’actual deixarà de funcionar tan bon punt continuïs.',
  'twoFactor.replace.confirm': 'Substitueix',
  'twoFactor.replace.pending': 'S’està substituint',
  'twoFactor.nopassword.title': 'Primer estableix una contrasenya',
  'twoFactor.nopassword.body':
    'Els dos factors requereixen una contrasenya en aquest compte. La pàgina següent demana el correu i envia un enllaç per establir-la. Això tanca totes les sessions. Torna a entrar i torna aquí.',
  'twoFactor.nopassword.action': 'Estableix una contrasenya',
  'twoFactor.setup.pending': 'S’està comprovant',
  'twoFactor.off.action': 'Desactiva l’autenticació de dos factors',
  'twoFactor.off.title': 'Vols desactivar l’autenticació de dos factors?',
  'twoFactor.off.body':
    'Qualsevol persona que conegui la teva contrasenya podrà iniciar sessió sense codi.',
  'twoFactor.off.confirm': 'Desactiva',
  'twoFactor.off.pending': 'S’està desactivant',
  'twoFactor.off.cancel': 'Mantén-la activada',
  'security.other.label': 'Tancar la sessió als altres dispositius',
  'security.other.description':
    'Els altres dispositius hauran de tornar a iniciar sessió. Les connexions es tanquen de manera asíncrona; els navegadors de confiança, Google, Apple i les claus d’accés continuen disponibles.',
  'security.other.committed':
    'Els altres dispositius estan desconnectats. Aquest dispositiu continua connectat.',
  'security.other.refused':
    'Aquesta operació no ha fet canvis. Torna a iniciar sessió i confirma en cinc minuts.',
  'security.other.unknown':
    'El resultat és desconegut. Comprova l’estat abans d’iniciar una altra operació.',
  'security.other.pending':
    'Les altres sessions estan revocades. Les connexions poden trigar més a tancar-se.',
  'security.other.check': 'Comprovar l’estat',
  'twoFactor.security.effect':
    'Aquest canvi tanca les sessions dels altres dispositius i retira la confiança anterior dels navegadors. Aquest dispositiu rep una sessió nova.',
  'twoFactor.security.currentStep':
    'Fes servir el codi actual de l’autenticador. Espera un codi nou si ja l’has fet servir per canviar la seguretat.',
  'twoFactor.security.invalidProof':
    'El codi no és vàlid o ja s’ha utilitzat. Introdueix un codi nou de l’autenticador o un codi de reserva sense utilitzar.',
  'twoFactor.security.replace': 'Substitueix l’autenticador',
  'twoFactor.security.codesLost':
    'El canvi s’ha completat, però els codis de reserva nous no es poden tornar a mostrar. Torna a iniciar sessió per comprovar la configuració.',
  'twoFactor.security.changed': 'La configuració de seguretat ha canviat.',
  'twoFactor.security.fresh':
    'Torna a iniciar sessió i confirma aquest canvi de seguretat en cinc minuts.',
  'twoFactor.security.expired':
    'Aquesta configuració ha caducat. Torna a començar; l’autenticador actiu no ha canviat.',
  'twoFactor.security.stale':
    'L’estat de seguretat ha canviat. Torna’l a carregar abans de fer un altre canvi.',
  'twoFactor.security.upgrade':
    'Actualitza aquesta pàgina per utilitzar les comprovacions de seguretat noves.',
  'twoFactor.security.unavailable':
    'Els canvis de seguretat no estan disponibles. Torna a carregar per comprovar-ho.',
  'workspace.delete.email.deleted': 'Espai de treball suprimit',
  'workspace.delete.email.receipt':
    '{name} s’ha suprimit permanentment. El teu compte continua actiu.',
  'workspace.delete.email.refused': 'Supressió de l’espai rebutjada',
  'workspace.delete.email.refusal': 'No s’ha pogut suprimir {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'No s’ha pogut verificar la facturació. Torna-ho a provar.',
  'workspace.delete.email.live-subscription':
    'Una subscripció vigent impedeix la supressió.',
  'workspace.delete.email.has-other-members':
    'Encara hi ha altres membres en aquest espai.',
  'workspace.delete.email.footer':
    'Has sol·licitat suprimir aquest espai de treball.',

  'taxonomy.title': 'Categories de llocs',
  'taxonomy.description': 'Organitza els llocs d’aquest espai de treball.',
  'taxonomy.addCategory': 'Afegeix una categoria',
  'taxonomy.readOnly':
    'Els propietaris i administradors de l’espai poden gestionar les categories.',
  'taxonomy.empty':
    'Encara no hi ha categories. Els llocs poden quedar sense categoria.',
  'taxonomy.placeCount': 'Llocs: {count}',
  'taxonomy.moveUp': 'Mou {name} amunt',
  'taxonomy.moveDown': 'Mou {name} avall',
  'taxonomy.rename': 'Canvia el nom de {name}',
  'taxonomy.delete': 'Suprimeix {name}',
  'taxonomy.deleteTitle': 'Vols suprimir la categoria {name}?',
  'taxonomy.deleteImpact': 'Llocs que quedaran sense categoria: {count}.',
  'taxonomy.deletePreserves':
    'Els llocs es conservaran. La quantitat pot canviar mentre altres persones editen. Els llocs desats amb aquesta categoria també quedaran sense categoria.',
  'taxonomy.loadFailed':
    'No s’han pogut carregar les categories. Torna-ho a provar.',
  'taxonomy.unknownOutcome': 'S’està comprovant si s’ha desat el canvi.',
  'taxonomy.reconcileFailed':
    'No s’ha pogut confirmar l’estat desat. Recarrega abans de tornar-ho a provar.',
  'taxonomy.stale':
    'Les categories han canviat mentre editaves. Revisa la llista actual.',
  'taxonomy.permissionChanged':
    'Els teus permisos a l’espai han canviat. Encara pots veure les categories.',
  'taxonomy.usage':
    '{used} de {limit} espais de categories i etiquetes utilitzats',
  'taxonomy.unlimited':
    'Espais de categories i etiquetes utilitzats: {used}. Sense límit.',
  'taxonomy.limitReached':
    'S’ha assolit el límit de categories i etiquetes. Suprimeix una entrada sense ús abans d’afegir-ne una altra.',
  'taxonomy.moved': 'S’ha mogut {name}.',
  'taxonomy.saved': 'Categoria desada.',
  'taxonomy.deleted': 'Categoria suprimida. Els llocs s’han conservat.',
  'taxonomy.reload': 'Recarrega',
  'taxonomy.review':
    'Revisa la llista actual abans de tornar-ho a provar. Es conserva l’esborrany.',
  'taxonomy.colourInvalid': 'Introdueix un color hexadecimal, com ara #3b82f6.',
  'taxonomy.categoryRemoved':
    'Aquesta categoria s’ha suprimit. Tria’n una altra o deixa el lloc sense categoria.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Guia',
  'help.eyebrow': 'Guia',
  'help.title': 'Com fer servir planned.travel',
  'help.description':
    'Com encaixen les pantalles, explicat amb paraules senzilles.',
  'help.search.label': 'Cerca un article pel títol',
  'help.search.placeholder': 'Cerca per títol',
  'help.search.count': {
    one: '{count} article trobat',
    many: '{count} d’articles trobats',
    other: '{count} articles trobats',
  },
  'help.search.clear': 'Esborra la cerca',
  'help.empty.title': 'No hi ha res que hi coincideixi',
  'help.empty.body':
    'Prova una paraula més curta o esborra la cerca per veure tots els articles.',
  'help.contents': 'Contingut',
  'help.contents.label': 'Contingut de la guia',
  'help.next': 'Següent: {title}',
  'help.anchor.copy': 'Copia l’enllaç a {section}',
  'help.anchor.copied': 'Enllaç copiat',
  'help.anchor.failed':
    'No s’ha pogut copiar l’enllaç. La barra d’adreces ara apunta a aquesta secció.',
  'help.notFound.title': 'Aquest article no existeix',
  'help.notFound.body':
    'Pot ser que l’enllaç sigui antic o estigui mal escrit. A la guia hi ha la llista actual.',
  'help.notFound.back': 'Torna a la guia',
  'help.error': 'No s’ha pogut carregar la guia',
  'help.article.getting-started.title': 'Primers passos',
  'help.article.getting-started.summary':
    'El teu espai, el teu primer viatge i on és cada cosa.',
  'help.article.getting-started.intro':
    'planned.travel reuneix un viatge en un sol lloc: els dies, les reserves, l’equipatge i els diners.',
  'help.article.getting-started.workspace.heading':
    'El teu espai i els teus viatges',
  'help.article.getting-started.workspace.body':
    'Tot el que planifiques viu en un espai, i cada viatge pertany exactament a un. Un viatge nou és privat per als seus membres fins que se’n canvia la visibilitat.',
  'help.article.getting-started.workspace.switch':
    'Treballes en un espai cada vegada. El menú del compte mostra els espais on ets, perquè puguis canviar d’un a l’altre o crear-ne un altre.',
  'help.article.getting-started.trip.heading': 'Començar un viatge',
  'help.article.getting-started.trip.open.title': 'Obre els teus viatges',
  'help.article.getting-started.trip.open.detail':
    'Tria Els meus viatges a la navegació i després Tots els viatges. Si encara no tens cap viatge, la primera pantalla t’ofereix començar-ne un.',
  'help.article.getting-started.trip.new.title': 'Tria Viatge nou',
  'help.article.getting-started.trip.new.detail':
    'Posa un nom al viatge. No cal res més: la destinació, les dates i la moneda del pressupost poden esperar.',
  'help.article.getting-started.trip.create.title': 'Crea el viatge',
  'help.article.getting-started.trip.create.detail':
    'Tria Crea el viatge. Si has introduït dates, serveixen per crear l’itinerari dia a dia.',
  'help.article.getting-started.trip.undated.title': 'Encara no tens dates?',
  'help.article.getting-started.trip.undated.body':
    'Un viatge sense dates també té dies numerats, així que pots començar a planificar abans de reservar res.',
  'help.article.getting-started.around.heading': 'Com orientar-te',
  'help.article.getting-started.around.body':
    'A la navegació sempre hi ha quatre seccions, a dalt en una pantalla ampla i a baix en un telèfon:',
  'help.article.getting-started.around.trips':
    'Els meus viatges: el que s’acosta i tots els viatges que estàs planificant.',
  'help.article.getting-started.around.vacay':
    'Vacances: els dies que ets fora, al costat dels de tothom.',
  'help.article.getting-started.around.atlas':
    'Mapa del món: un mapa dels països on has estat.',
  'help.article.getting-started.around.journey':
    'Diari: un diari de viatge fet a partir dels teus viatges.',
  'help.article.getting-started.around.tabs':
    'Dins d’un viatge, les pestanyes són Itinerari, Trajectes, Reserves, Llistes, Despeses, Fitxers i Grup.',
  'help.article.getting-started.around.menu':
    'El menú del compte, darrere la teva foto, conté Configuració, Pla i facturació i aquesta guia.',
  'help.article.getting-started.next.heading': 'On pots anar ara',
  'help.article.getting-started.next.trips.label': 'Els teus viatges',
  'help.article.getting-started.next.trips.description':
    'Consulta tots els viatges o comença’n un de nou.',
  'help.article.getting-started.next.settings.label': 'Configuració',
  'help.article.getting-started.next.settings.description':
    'El teu perfil, l’idioma, l’aparença i les notificacions.',
  'help.article.planning-a-trip-day-by-day.title':
    'Planificar un viatge dia a dia',
  'help.article.planning-a-trip-day-by-day.summary':
    'Afegeix llocs, assigna’ls un dia i tingues al costat les notes i els trajectes.',
  'help.article.planning-a-trip-day-by-day.intro':
    'La pestanya Itinerari d’un viatge el presenta dia per dia, al costat d’un mapa i d’un tauler amb els llocs que has recollit.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Dies i parades',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Cada dia té una sola llista en l’ordre que seguiràs: parades, notes i trajectes. Una parada és un lloc que has posat en un dia.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Un lloc sense dia espera al tauler Llocs fins que n’hi assignis un.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Qui pot canviar el pla',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'El propietari del viatge i qui pot editar el poden canviar. Tothom més el pot llegir, i un viatge arxivat és només de lectura.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Afegir un lloc',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Tria Afegeix un lloc',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'S’obre un formulari per al lloc nou.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Posa-hi un nom',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Amb un nom n’hi ha prou per començar. Pots indicar-ne la ubicació més endavant.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Tria un dia o deixa’l sense planificar',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Amb un dia, hi passa a ser una parada. Sense dia, es queda al tauler Llocs.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Si prefereixes començar des del mapa, obre el menú del costat d’Afegeix un lloc, tria Col·loca’l al mapa i marca el punt.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Moure coses entre dies',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Arrossega una parada o una nota per la nansa per reordenar-la o moure-la a un altre dia. El menú d’una parada també ofereix Mou a un altre dia i Torna a sense planificar.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Un lloc només pot aparèixer una vegada en un dia, i una nota sempre pertany a un dia.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Amb el focus en una nansa de reordenació: agafa l’element, mou-lo amb les tecles de fletxa i torna a prémer per deixar-lo anar. Escape el torna al seu lloc.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Parades amb hora',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Si una posició nova contradiu l’hora d’un element, primer se’t pregunta. En moure’l, s’esborra l’hora.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notes',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Tria Afegeix una nota en un dia per a tot allò que no sigui un lloc, com ara un recordatori per recollir les entrades.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'El dia mostra la línia única de la nota. Hi pots afegir detalls més llargs, una hora i una icona.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reserves i transport dins del dia',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Selecciona un dia per veure’n junts els allotjaments, les notes i les reserves. Des d’allà pots afegir un allotjament.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Els trajectes que afegeixes a la pestanya Trajectes apareixen als dies en què tenen lloc. El dia d’un trajecte ve de les seves dates, així que canvia-les en aquella pestanya.',
  'help.article.getting-started.next.planning.label':
    'Planificar un viatge dia a dia',
  'help.article.getting-started.next.planning.description':
    'Afegeix llocs, ordena els dies i guarda notes.',
  'help.article.money-and-who-owes-what.title': 'Els diners i qui deu què',
  'help.article.money-and-who-owes-what.summary':
    'Apunta què costa un viatge, reparteix-ho i mira qui deu diners a qui.',
  'help.article.money-and-who-owes-what.intro':
    'Obre un viatge i tria Despeses. Allà hi ha les despeses del viatge, amb el que deu i el que li deuen a cadascú.',
  'help.article.money-and-who-owes-what.expense.heading': 'Apuntar una despesa',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Tria Afegeix la despesa',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'El botó és a dalt de la pestanya Despeses.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Digues per a què era',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Posa-hi un nom i un import. També pots indicar la categoria i la data, i afegir una nota.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Tria qui ha pagat',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Pagat per comença a Encara ningú. Tria qui ha pagat, perquè els altres li ho deguin, i després tria Afegeix la despesa.',
  'help.article.money-and-who-owes-what.expense.change':
    'Pots editar o eliminar una despesa des de la seva fila. L’eliminació no es pot desfer.',
  'help.article.money-and-who-owes-what.split.heading': 'Repartir-la',
  'help.article.money-and-who-owes-what.split.body':
    'Una despesa nova es reparteix a parts iguals entre tothom qui va al viatge. Desmarca qui no hi tingui res a veure o tria una altra manera de repartir-la.',
  'help.article.money-and-who-owes-what.split.equal':
    'A parts iguals: tothom qui hi és inclòs paga el mateix.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exacte: escrius què deu cadascú, i els imports han de sumar el total.',
  'help.article.money-and-who-owes-what.split.shares':
    'Parts: dones pes al repartiment, per exemple 2 parts per a una parella i 1 per a cadascú dels altres.',
  'help.article.money-and-who-owes-what.split.percent':
    'Percentatge: dones un percentatge a cadascú, i els percentatges han de sumar 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Monedes',
  'help.article.money-and-who-owes-what.currency.budget':
    'Cada viatge té una moneda del pressupost, triada quan es crea. Els totals i els saldos són en aquesta moneda.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Si has pagat en una altra moneda, tria-la a la despesa i escriu què ha sumat en la moneda del pressupost segons l’extracte. Es desen tots dos imports, i el canvi entre ells no es mou quan canvien les cotitzacions. Si el viatge ja té un canvi per a aquesta moneda, el formulari suggereix un import que pots modificar.',
  'help.article.money-and-who-owes-what.currency.display':
    'La Moneda de visualització afegeix una segona xifra aproximada en la moneda que triïs, només per a tu. Una xifra sense cap canvi registrat queda marcada com a Sense convertir.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Canviar la moneda del pressupost',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Només ho pot fer el propietari del viatge, des de la pestanya Despeses. El propietari confirma un únic canvi, i els totals i els saldos es converteixen amb aquest canvi.',
  'help.article.money-and-who-owes-what.settle.heading': 'Passar comptes',
  'help.article.money-and-who-owes-what.settle.body':
    'Liquidació suggereix qui ha de pagar a qui perquè tothom quedi en paus. Saldos mostra com està cadascú.',
  'help.article.money-and-who-owes-what.settle.record':
    'Quan algú hagi pagat, tria Liquida al costat del suggeriment, revisa les dades i apunta el pagament. Per a qualsevol altre pagament, tria Afegeix un pagament.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Un pagament no es pot editar. Si n’hi ha un d’erroni, elimina’l i torna’l a apuntar.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'No es mou cap diner',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Apuntar un pagament només actualitza els saldos. Els diners els envies tu, per exemple per transferència o en efectiu.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Qui pot canviar les despeses',
  'help.article.money-and-who-owes-what.roles.write':
    'Els propietaris del viatge i qui pot editar-lo poden afegir, editar i eliminar despeses i apuntar pagaments.',
  'help.article.money-and-who-owes-what.roles.read':
    'Els lectors, i els membres de l’espai de treball que veuen el viatge sense ser-ne part, poden llegir les despeses però no canviar-les. En un viatge arxivat ningú no les pot canviar fins que es restauri.',
  'help.article.getting-started.next.money.label': 'Els diners i qui deu què',
  'help.article.getting-started.next.money.description':
    'Apunta despeses, reparteix-les i passa comptes.',
  'help.article.packing-lists.title': 'Llistes d’equipatge',
  'help.article.packing-lists.summary':
    'Fes llistes d’equipatge i de coses per fer, marca-les i copia un viatge.',
  'help.article.packing-lists.intro':
    'Obre un viatge i tria Llistes. Hi ha les llistes d’equipatge i de coses per fer del viatge.',
  'help.article.packing-lists.packs.heading': 'Equipatge i coses per fer',
  'help.article.packing-lists.packs.add.title': 'Tria Llista nova',
  'help.article.packing-lists.packs.add.detail':
    'El botó és a dalt de la pestanya Llistes.',
  'help.article.packing-lists.packs.shape.title':
    'Digues per a què és la llista',
  'help.article.packing-lists.packs.shape.detail':
    'Posa-li nom i tria’n el tipus: Equipatge, Per fer, Compres o Documentació. A Pertany a, deixa Tothom del viatge o tria una persona.',
  'help.article.packing-lists.packs.items.title': 'Afegeix-hi les coses',
  'help.article.packing-lists.packs.items.detail':
    'Escriu un element al camp de sota la llista i prem Enter. El botó del costat obre el formulari complet, on pots indicar un pes, un grup o un responsable.',
  'help.article.packing-lists.packs.groups':
    'Tria Afegeix un grup per posar els elements sota títols com ara Roba. Una llista d’equipatge buida també ofereix Afegeix el kit inicial, amb coses habituals per començar.',
  'help.article.packing-lists.packs.templates':
    'Per tornar a fer servir una llista, tria Desa com a plantilla al seu menú. Tothom del teu espai de treball pot veure la plantilla, i Des d’una plantilla n’afegeix una llista nova a un viatge.',
  'help.article.packing-lists.packs.roles.title': 'Qui pot canviar les llistes',
  'help.article.packing-lists.packs.roles.body':
    'El propietari i els editors del viatge poden canviar les llistes. La resta de persones que veuen el viatge les poden llegir. En un viatge arxivat ningú no les pot canviar fins que es restauri.',
  'help.article.packing-lists.ticking.heading': 'Marcar les coses fetes',
  'help.article.packing-lists.ticking.body':
    'Marca la casella d’un element quan l’hagis desat a la maleta o fet. Tothom que obre la llista veu la mateixa marca, i la barra de progrés avança.',
  'help.article.packing-lists.ticking.filters':
    'Encara per fer i Fet filtren els elements segons si estan marcats. Compartides mostra les llistes de tothom del viatge, i Meves les que et pertanyen.',
  'help.article.packing-lists.ticking.all':
    'El menú d’una llista té Marca-ho tot, Desmarca-ho tot i Reinicia per al viatge següent, que conserva els elements i en treu les marques.',
  'help.article.packing-lists.copy.heading': 'Copiar un viatge',
  'help.article.packing-lists.copy.body':
    'A Els meus viatges, obre el menú d’un viatge i tria Copia. Posa nom a la còpia, indica’n les dates o tria Copia sense dates, i després tria Copia el viatge. Qualsevol que vegi un viatge el pot copiar, i la còpia és seva.',
  'help.article.packing-lists.copy.carries':
    'Es copien els dies, els llocs, les notes i les llistes, excepte les de coses per fer. Una llista copiada arriba sense res marcat ni ningú assignat.',
  'help.article.packing-lists.copy.stays.title': 'El que no es copia',
  'help.article.packing-lists.copy.stays.body':
    'No es copien les reserves, els transports, les estades, les despeses, els fitxers ni les persones del viatge.',
  'help.article.getting-started.next.packing.label': 'Llistes d’equipatge',
  'help.article.getting-started.next.packing.description':
    'Fes la maleta, marca el que tens i copia un viatge.',
  'help.article.sharing-a-trip.title': 'Compartir un viatge',
  'help.article.sharing-a-trip.summary':
    'Afegeix persones a un viatge, tria què poden fer i decideix qui el pot veure.',
  'help.article.sharing-a-trip.intro':
    'Comparteix, a la part superior d’un viatge, obre la pantalla Persones. Mostra qui hi va i qui pot trobar el viatge.',
  'help.article.sharing-a-trip.members.heading':
    'Els membres del viatge i els seus rols',
  'help.article.sharing-a-trip.members.body':
    'Un membre del viatge és una persona amb compte que en forma part. Cada membre té un sol rol.',
  'help.article.sharing-a-trip.members.owner':
    'Propietari: fa tot el que fa qui pot editar i, a més, canvia les dades del viatge, l’arxiva o l’elimina i en gestiona les persones.',
  'help.article.sharing-a-trip.members.editor':
    'Pot editar: canvia el pla i les despeses, i participa en la conversa, les notes i les enquestes del viatge.',
  'help.article.sharing-a-trip.members.viewer':
    'Pot veure: consulta el viatge, incloses les despeses i la conversa, però no canvia res.',
  'help.article.sharing-a-trip.members.add':
    'Per afegir algú, un propietari va a Afegeix algú, busca una persona de l’espai de treball, tria un rol a S’hi uneix com a i després Afegeix al viatge.',
  'help.article.sharing-a-trip.members.change':
    'Un propietari pot canviar el rol d’un membre o treure’l de la llista. Un viatge pot tenir diversos propietaris.',
  'help.article.sharing-a-trip.members.link':
    'Un propietari també pot crear un enllaç d’invitació. Les persones de l’espai que l’obrin s’hi poden unir per veure o editar, mai com a propietaris. Si se substitueix o es desactiva l’enllaç, les còpies ja enviades deixen de funcionar.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Algú de fora de l’espai de treball',
  'help.article.sharing-a-trip.members.workspace.body':
    'Només les persones del teu espai de treball poden ser membres d’un viatge. Abans, un propietari o administrador de l’espai convida la persona nova des de la configuració.',
  'help.article.sharing-a-trip.guests.heading': 'Convidats',
  'help.article.sharing-a-trip.guests.body':
    'Un convidat és algú que viatja amb tu i no té compte. És només un nom: no pot iniciar la sessió ni rep notificacions.',
  'help.article.sharing-a-trip.guests.add':
    'Per afegir-ne un, un propietari escriu un nom a Viatgen amb tu i tria Afegeix un convidat. Dos convidats d’un viatge no poden tenir el mateix nom, i un viatge admet fins a 50 convidats.',
  'help.article.sharing-a-trip.guests.manage':
    'Un propietari pot canviar el nom d’un convidat o treure’l. Si després aquesta persona s’hi uneix com a membre, un propietari pot fusionar el convidat amb aquest membre. Això no es pot desfer.',
  'help.article.sharing-a-trip.visibility.heading': 'Qui pot veure un viatge',
  'help.article.sharing-a-trip.visibility.private':
    'Un viatge nou és privat: només el veuen els seus membres.',
  'help.article.sharing-a-trip.visibility.workspace':
    'A Qui pot trobar aquest viatge, un propietari pot activar Visible per a tothom de l’espai. Llavors tothom de l’espai el pot obrir i llegir, però només els propietaris i qui pot editar canvien el pla.',
  'help.article.sharing-a-trip.leaving.heading': 'Sortir d’un viatge',
  'help.article.sharing-a-trip.leaving.body':
    'Qualsevol membre en pot sortir: a la pantalla Persones, tria Surt d’aquest viatge al costat del teu nom i confirma-ho.',
  'help.article.sharing-a-trip.leaving.private':
    'El que has afegit es queda al viatge. No podràs obrir un viatge privat si no t’hi tornen a afegir. Si el viatge és visible per a l’espai de treball, encara el podràs llegir.',
  'help.article.sharing-a-trip.leaving.costs':
    'Sortir no esborra la teva part de les despeses: les teves parts es conserven i els diners pendents continuen als saldos.',
  'help.article.sharing-a-trip.leaving.owner.title': 'L’últim propietari',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Un viatge sempre conserva almenys un propietari. Si ets l’únic, fes propietari algú altre abans.',
  'help.article.getting-started.next.sharing.label': 'Compartir un viatge',
  'help.article.getting-started.next.sharing.description':
    'Afegeix persones, dona rols i tria qui veu el viatge.',
  'help.article.your-account-and-security.title':
    'El teu compte i la seguretat',
  'help.article.your-account-and-security.summary':
    'El teu perfil, l’aparença i les notificacions, l’inici de sessió i el teu espai de treball.',
  'help.article.your-account-and-security.intro':
    '«Configuració», al menú del compte, reuneix les opcions del teu compte i del teu espai de treball.',
  'help.article.your-account-and-security.profile.heading': 'El teu perfil',
  'help.article.your-account-and-security.profile.body':
    '«Perfil» mostra el teu nom, la teva adreça electrònica i el teu rol a l’espai de treball. El nom i l’adreça venen del compte amb què inicies la sessió.',
  'help.article.your-account-and-security.profile.regional':
    'A «Dates, diners i unitats» pots triar el fus horari, la moneda, el format de data, el primer dia de la setmana i la unitat de distància. El que deixis amb el valor predeterminat segueix l’espai de treball. Tria «Desa els canvis» per conservar les teves eleccions.',
  'help.article.your-account-and-security.preferences.heading':
    'Idioma, aparença i notificacions',
  'help.article.your-account-and-security.preferences.language':
    'A «Idioma», tria l’idioma en què llegeixes el producte. L’elecció només t’afecta a tu, a tots els dispositius on iniciïs la sessió. «Segueix l’espai de treball» et torna a l’idioma de l’espai de treball.',
  'help.article.your-account-and-security.preferences.appearance':
    'A «Aparença» pots:',
  'help.article.your-account-and-security.preferences.theme':
    'Triar el tema «Clar», «Fosc» o «Sistema». «Sistema» segueix el teu dispositiu.',
  'help.article.your-account-and-security.preferences.layout':
    'Activar «Disposició ampla» per fer servir tota l’amplada de l’aplicació. Només es desa en aquest navegador.',
  'help.article.your-account-and-security.preferences.motion':
    'Activar «Redueix el moviment» per suavitzar les animacions.',
  'help.article.your-account-and-security.preferences.map':
    'Triar a «Estil del mapa» el mapa del planificador i de l’atles.',
  'help.article.your-account-and-security.preferences.codes':
    'Activar «Amaga els codis de confirmació fins que els demani» per mantenir amagats els codis de confirmació de reserves i transports fins que en cliquis o en toquis un.',
  'help.article.your-account-and-security.preferences.notifications':
    'A «Notificacions», cada tipus d’esdeveniment té els seus interruptors, entre ells «A l’aplicació» i «Correu». Només t’afecten a tu: desactivar-ne un canvia el que se’t comunica, no el que passa.',
  'help.article.your-account-and-security.security.heading':
    'Inici de sessió i seguretat',
  'help.article.your-account-and-security.security.body':
    '«Seguretat» mostra si la teva adreça està verificada i com inicies la sessió.',
  'help.article.your-account-and-security.security.password':
    'Per posar una contrasenya nova, tria «Canvia la contrasenya» i després «Demana un enllaç nou». Rebràs per correu un enllaç que funciona una sola vegada i caduca al cap d’una hora.',
  'help.article.your-account-and-security.security.two-factor':
    '«Verificació en dos passos» demana un codi d’una aplicació d’autenticació quan entres amb el correu i la contrasenya. Tria «Activa», confirma la contrasenya, afegeix la clau de configuració a l’aplicació i introdueix el codi que mostri.',
  'help.article.your-account-and-security.security.passkeys':
    'A «Gestiona les claus d’accés» afegeixes, canvies el nom i elimines claus d’accés, que et permeten entrar amb l’empremta, la cara o una clau de seguretat.',
  'help.article.your-account-and-security.security.backup.title':
    'Desa els codis de recuperació',
  'help.article.your-account-and-security.security.backup.body':
    'Quan actives la verificació en dos passos reps codis de recuperació que només es mostren en aquell moment. Cadascun funciona una vegada si no pots fer servir l’aplicació d’autenticació.',
  'help.article.your-account-and-security.security.sessions':
    '«Tanca la sessió» tanca la sessió en aquest navegador i els altres dispositius continuen connectats. Per tancar-los, tria «Tancar la sessió als altres dispositius» quan s’ofereixi.',
  'help.article.your-account-and-security.workspace.heading':
    'El teu espai de treball',
  'help.article.your-account-and-security.workspace.body':
    'Un espai de treball té els seus viatges, llocs i persones. Si pertanys a més d’un, canvia d’un a l’altre al menú del compte.',
  'help.article.your-account-and-security.workspace.settings':
    '«Espai de treball», a «Configuració», mostra els membres i els seus rols, les places ocupades i les invitacions pendents. A «Valors comuns», un propietari o administrador de l’espai fixa la moneda, l’idioma, el fus horari, el format de data, el primer dia de la setmana i la unitat de distància amb què comencen els membres.',
  'help.article.your-account-and-security.workspace.invite':
    'Per convidar algú, un propietari o administrador obre «Administració» al menú del compte i després «Membres».',
  'help.article.your-account-and-security.workspace.leave':
    'Per marxar, tria «Surt de l’espai de treball» al costat del teu nom a la llista de membres i confirma-ho. Perds l’accés a l’espai de treball. El teu compte es conserva, igual que els viatges i els registres de despeses de l’espai.',
  'help.article.your-account-and-security.workspace.owner.title':
    'L’últim propietari',
  'help.article.your-account-and-security.workspace.owner.body':
    'Un espai de treball sempre conserva almenys un propietari. Si ets l’únic, no en pots marxar.',
  'help.article.getting-started.next.account.label':
    'El teu compte i la seguretat',
  'help.article.getting-started.next.account.description':
    'Ajusta l’idioma i el tema, gestiona com entres i consulta el teu espai de treball.',
  'help.article.keyboard-shortcuts.title': 'Dreceres de teclat',
  'help.article.keyboard-shortcuts.summary':
    'Les tecles que funcionen quan escrius en una conversa, mous coses al planificador i fas servir el mapa i les seves llistes.',
  'help.article.keyboard-shortcuts.intro':
    'Aquestes són totes les dreceres de teclat del producte. Cap no funciona a tot arreu: cadascuna només s’aplica allà on es descriu.',
  'help.article.keyboard-shortcuts.conv.heading': 'Escriure en una conversa',
  'help.article.keyboard-shortcuts.conv.body':
    'Al quadre de missatge d’una conversa, en un dispositiu amb ratolí o trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Envia el missatge.',
  'help.article.keyboard-shortcuts.conv.line': 'Afegeix una línia nova.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Cancel·la mentre edites un missatge o en respons un.',
  'help.article.keyboard-shortcuts.conv.touch':
    'En una pantalla tàctil, Retorn afegeix una línia. Fes servir el botó d’enviar per enviar.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Moure coses al planificador',
  'help.article.keyboard-shortcuts.planner.body':
    'Cada parada, nota i transport d’un dia té una nansa per reordenar. Amb una nansa enfocada:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Recull l’element i, mentre el tens agafat, el deixa al dia sobre el qual és. Retorn fa el mateix.',
  'help.article.keyboard-shortcuts.planner.move':
    'Mou l’element agafat amunt i avall de l’itinerari i entre dies.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Torna l’element agafat on era.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Quan no hi ha res agafat, primer deixa de col·locar una xinxeta al mapa i després neteja la selecció.',
  'help.article.keyboard-shortcuts.map.heading': 'El mapa i les seves llistes',
  'help.article.keyboard-shortcuts.map.list':
    'A l’atles, la llista de països és una sola parada per a la tecla Tab. Amb un país de la llista enfocat:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Puja i baixa per la llista, un país cada cop.',
  'help.article.keyboard-shortcuts.map.page':
    'Puja cinc països. Page Down en baixa cinc.',
  'help.article.keyboard-shortcuts.map.home':
    'Va al primer país. End va a l’últim.',
  'help.article.keyboard-shortcuts.map.type':
    'Escriure el començament del nom d’un país hi salta.',
  'help.article.keyboard-shortcuts.map.bars':
    'El filtre de categories sobre un mapa i els controls del mapa són barres d’eines. Amb un botó d’una d’elles enfocat:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Es mou entre els botons: al llarg del filtre, o amunt i avall pels controls.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Va al primer botó. End va a l’últim.',
  'help.article.getting-started.next.shortcuts.label': 'Dreceres de teclat',
  'help.article.getting-started.next.shortcuts.description':
    'Mira quines tecles escriuen, mouen i recorren per tu.',
  'help.article.plans-and-billing.title': 'Plans i facturació',
  'help.article.plans-and-billing.summary':
    'Consulta el pla i els límits de l’espai de treball, canvia de pla i gestiona el pagament.',
  'help.article.plans-and-billing.intro':
    'Un pla pertany a un espai de treball, no a una persona. Tot això és a la pantalla «Facturació» de la configuració.',
  'help.article.plans-and-billing.read.heading':
    'Consultar el pla i els límits',
  'help.article.plans-and-billing.read.body':
    'La part superior de la pantalla indica el pla actual i si es renova o acaba. Sota, l’ús mostra quant de cada límit ha gastat l’espai: membres, viatges, emmagatzematge i llocs.',
  'help.article.plans-and-billing.read.live':
    'L’ús es compta en directe i segueix el pla vigent. Un indicador avisa quan s’esgota el límit i quan el pla no en té.',
  'help.article.plans-and-billing.read.role.title':
    'Només propietaris i administradors poden canviar res',
  'help.article.plans-and-billing.read.role.body':
    'Si ets membre de l’espai de treball, pots llegir la pantalla «Facturació», però no canviar-la.',
  'help.article.plans-and-billing.change.heading': 'Canviar de pla',
  'help.article.plans-and-billing.change.interval.title':
    'Triar mensual o anual',
  'help.article.plans-and-billing.change.interval.detail':
    'Fes servir el selector «Període de facturació» sobre els plans.',
  'help.article.plans-and-billing.change.members.title': 'Fixar els membres',
  'help.article.plans-and-billing.change.members.detail':
    'En un pla que es factura per membre, tria primer el nombre de membres. No pot ser inferior a les persones que ja hi són.',
  'help.article.plans-and-billing.change.choose.title': 'Triar el pla',
  'help.article.plans-and-billing.change.choose.detail':
    'Prem el botó del pla que vulguis. Segons el canvi, passes per Polar per pagar o el canvi s’aplica i tornes aquí.',
  'help.article.plans-and-billing.change.confirm':
    'La pantalla confirma el pla nou o diu que el canvi està programat i la data en què entra en vigor. Si encara espera, fes servir «Actualitza».',
  'help.article.plans-and-billing.change.code':
    'Tens un codi promocional? Obre «Tens un codi promocional?» sobre els plans i introdueix-lo. S’aplica des de la propera renovació.',
  'help.article.plans-and-billing.pay.heading': 'Gestionar el pagament',
  'help.article.plans-and-billing.pay.body':
    '«Gestiona la facturació» obre el portal de facturació de Polar, el nostre proveïdor de pagaments. Allà es gestionen la targeta, l’adreça de facturació i els rebuts, i també la cancel·lació.',
  'help.article.plans-and-billing.pay.none':
    'Mentre un espai no tria un pla de pagament no té perfil de facturació i «Gestiona la facturació» és desactivat. Triar un pla de pagament en crea un.',
  'help.article.plans-and-billing.pay.orders':
    '«Comandes», més avall a la pantalla, llista les comandes de l’espai, de la més recent a la més antiga.',
  'help.article.plans-and-billing.pay.failed':
    'Si l’últim pagament no s’ha completat, el bloc del pla a dalt ho diu. Actualitza la targeta al portal.',
  'help.article.getting-started.next.billing.label': 'Plans i facturació',
  'help.article.getting-started.next.billing.description':
    'Consulta el pla i els límits, canvia de pla i gestiona el pagament.',
} satisfies TranslationOf<typeof En>

export default messages
