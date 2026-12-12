/**
 * Everything the settings module says, in Dutch.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** Informal `je`/`jij`, even on the billing screen. A settings
 * page that switched to `u` for money would read as a different product.
 *
 * **Two senses of one English word.** `plan` is "abonnement" when it is
 * something a workspace pays for and "dagplan" when it is the itinerary; the
 * settings module only ever means the first. `Workspace` is "werkruimte",
 * `seat` is "plaats", `quota` is "limiet".
 *
 * **The three plan names are words, not proper nouns.** English calls them
 * Free, Solo and Crew; Dutch reads "Gratis", "Alleen" and "Samen" — the way the
 * traveller is actually travelling. What is stable across languages is the plan
 * *id* in `src/lib/plans.ts`, which the invoice and Polar carry and no reader
 * ever sees.
 *
 * **Currency names are lower case.** Dutch does not capitalise a currency, only
 * the country adjective in front of it: "Britse pond", but plain "euro".
 *
 * **Plural.** `Intl.PluralRules('nl')` reports `one` and `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Versiegeschiedenis',
  'nav.releases.hint': 'Bekijk de verbeteringen',
  'releases.title': 'Versiegeschiedenis',
  'releases.description':
    'Verbeteringen en oplossingen die in planned.travel zijn uitgebracht.',
  'releases.version': 'Versie {version}',
  'releases.shipped': 'Uitgebracht op {date}',
  'releases.updated': 'Notities bijgewerkt op {date}',
  'releases.features': 'Verbeteringen',
  'releases.fixes': 'Oplossingen',
  'releases.empty.title': 'Nog geen versienotities',
  'releases.empty.body':
    'Gepubliceerde verbeteringen en oplossingen verschijnen hier.',
  'releases.error':
    'De versiegeschiedenis kon niet worden geladen. Probeer het opnieuw.',
  'releases.olderError':
    'Oudere versies konden niet worden geladen. Je huidige lijst blijft beschikbaar.',
  'releases.retry': 'Opnieuw proberen',
  'releases.loading': 'Versiegeschiedenis laden…',
  'releases.older': 'Oudere versies tonen',
  'releases.fallback': 'Deze notities zijn beschikbaar in het Engels.',
  'releases.loaded': {
    one: 'Geladen oudere versies: {value}.',
    other: 'Geladen oudere versies: {value}.',
  },

  'workspace.invite.invite': 'Uitnodigen',
  'workspace.invite.resend': 'Opnieuw versturen',
  'workspace.invite.revoke': 'Intrekken',
  'workspace.invite.confirm': 'Uitnodiging intrekken',
  'workspace.invite.expired': 'Verlopen',
  'workspace.invite.by': 'Uitgenodigd door {name}',
  'workspace.invite.sent': 'Uitnodiging verstuurd',
  'workspace.invite.revoked': 'Uitnodiging ingetrokken',
  'workspace.invite.delivery':
    'Uitnodiging opgeslagen, maar de e-mail is niet verstuurd. Verstuur opnieuw.',
  'workspace.invite.duplicate':
    'Er staat al een uitnodiging open. Verstuur opnieuw.',
  'workspace.invite.existing': 'Deze persoon is al lid van de werkruimte.',
  'workspace.invite.failed':
    'Uitnodiging niet beschikbaar. Vernieuw de lijst en probeer opnieuw.',
  'workspace.invite.reload': 'Uitnodigingen vernieuwen',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Mijn account',
  'page.title': 'Instellingen',
  'page.description':
    'Alles over jou, je werkruimte en hoe planned.travel zich gedraagt',
  'page.error': 'De instellingen zijn niet geladen',

  'nav.label': 'Onderdelen van de instellingen',
  'nav.profile': 'Profiel',
  'nav.profile.hint': 'Jij, data, bedragen en eenheden',
  'nav.language': 'Taal',
  'nav.language.hint': 'De taal die elk scherm spreekt',
  'nav.appearance': 'Weergave',
  'nav.appearance.hint': 'Thema, beweging en de kaart',
  'nav.security': 'Beveiliging',
  'nav.security.hint': 'Wachtwoord, verificatie, sleutels',
  'nav.notifications': 'Meldingen',
  'nav.notifications.hint': 'Postvak, mail en telefoon',
  'nav.workspace': 'Werkruimte',
  'nav.workspace.hint': 'Leden en gedeelde standaarden',
  'nav.admin': 'Werkruimteconsole',
  'nav.admin.hint': 'Leden, uitnodigingen en recente activiteit',
  'nav.billing': 'Facturering',
  'nav.billing.hint': 'Abonnement, leden en facturen',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Wijzigingen opslaan',
  'error.retryBody':
    'Er is niets verloren gegaan. Controleer je verbinding en probeer het opnieuw.',
  'role.owner': 'Eigenaar',
  'role.admin': 'Beheerder',
  'role.member': 'Lid',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Van de werkruimte — {value}',
  'regional.currency.AUD': 'Australische dollar',
  'regional.currency.CAD': 'Canadese dollar',
  'regional.currency.CHF': 'Zwitserse frank',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'Brits pond',
  'regional.currency.JPY': 'Japanse yen',
  'regional.currency.PLN': 'Poolse zloty',
  'regional.currency.SEK': 'Zweedse kroon',
  'regional.currency.USD': 'Amerikaanse dollar',
  'regional.distance.metric': 'Kilometers',
  'regional.distance.imperial': 'Mijlen',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Je profiel is niet geladen',
  'profile.account.title': 'Je account',
  'profile.account.description':
    'Je naam en e-mailadres komen uit het account waarmee je inlogt.',
  'profile.email.verified': 'E-mail bevestigd',
  'profile.email.unverified': 'E-mail niet bevestigd',
  'profile.twoFactor.on': 'Tweestapsverificatie aan',
  'profile.figure.workspace': 'Werkruimte',
  'profile.figure.role': 'Rol',
  'profile.figure.joined': 'Lid sinds',
  'profile.figure.joinedUnknown': 'Niet vastgelegd',
  'profile.regional.title': 'Data, bedragen en eenheden',
  'profile.regional.description':
    'Deze gaan voor jou boven de standaarden van de werkruimte. Wat op de standaard blijft staan, volgt gewoon de werkruimte.',
  'profile.regional.saving': 'Je voorkeuren worden opgeslagen',
  'profile.regional.saved': 'Je voorkeuren zijn opgeslagen',
  'profile.regional.saveFailed': 'Je voorkeuren zijn niet opgeslagen',
  'profile.language.label': 'Taal',
  'profile.language.hint':
    'Kies je op een eigen scherm, waar elke taal in haar eigen schrift staat.',
  'profile.language.action': 'Wijzigen',
  'profile.timezone.label': 'Tijdzone',
  'profile.timezone.hint':
    'Vertrek- en aankomsttijden worden hieraan afgemeten.',
  'profile.currency.label': 'Valuta',
  'profile.currency.hint':
    'Nieuwe reizen beginnen in deze valuta; elke reis mag daarvan afwijken.',
  'profile.dateFormat.label': 'Datumnotatie',
  'profile.weekStart.label': 'Week begint op',
  'profile.weekStart.hint':
    'Geldt voor elke kalender, ook voor het vakantiejaar.',
  'profile.distance.label': 'Afstand',

  /* --------------------------------------------------------------- language */
  'language.error': 'Je taalinstellingen zijn niet geladen',
  'language.section.title': 'Taal',
  'language.section.description':
    'Elk scherm, elke knop en elke datum leest in de taal die je hier kiest — drieëntwintig stuks, elk in haar eigen schrift.',
  'language.label': 'Kies een taal',
  'language.followWorkspace': 'De werkruimte volgen',
  'language.state.yours': 'Jouw taal',
  'language.state.workspace': 'Bepaald door de werkruimte',
  'language.state.hint.override':
    'Je eigen keuze. Die geldt alleen voor jou, op elk apparaat waarop je inlogt.',
  'language.state.hint.workspace':
    'Je hebt geen eigen taal gekozen, dus je leest waar de werkruimte op staat. Een eigenaar of beheerder past dat aan onder Werkruimte.',
  'language.saved': 'planned.travel spreekt nu {language}',
  'language.saveFailed': 'Je taal is niet gewijzigd',
  'language.saveFailedBody':
    'Er is niets verloren gegaan en je leest nog steeds {language}. Controleer je verbinding en kies daarna opnieuw.',
  'language.reload.title': 'Je taal is opgeslagen',
  'language.reload.body':
    'Deze pagina kon de overgang naar {language} niet afmaken. Herlaad hem om het product in je nieuwe taal te lezen.',
  'language.sample.title': 'Zo lezen data en getallen straks',
  'language.sample.description':
    'Dezelfde drie waarden, geschreven zoals deze taal ze schrijft.',
  'language.sample.date': 'Een datum',
  'language.sample.number': 'Een getal',
  'language.sample.money': 'Een bedrag',
  'language.legal':
    'De voorwaarden en de privacyverklaring verschijnen alleen in het Engels. Al het andere in het product is vertaald.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Indeling',
  'appearance.layout.label': 'Brede indeling',
  'appearance.layout.hint':
    'Gebruik de volledige appbreedte en lijn dashboardwidgets uit met de komende reis. Wordt alleen in deze browser opgeslagen.',
  'appearance.error': 'De weergave is niet geladen',
  'appearance.theme.title': 'Thema',
  'appearance.theme.description':
    "Beide thema's zijn ontworpen, niet omgekeerd. Neem het thema waarmee je het prettigst leest.",
  'appearance.theme.light': 'Licht',
  'appearance.theme.lightHint': 'Warm papier, de hele dag',
  'appearance.theme.dark': 'Donker',
  'appearance.theme.darkHint': 'Warme houtskool, nooit zwart',
  'appearance.theme.system': 'Systeem',
  'appearance.theme.systemHint': 'Het apparaat volgen',
  'appearance.theme.showing': 'Nu te zien: het {palette} palet.',
  'appearance.theme.showingSystem':
    'Nu te zien: het {palette} palet, in navolging van je apparaat.',
  'appearance.palette.light': 'lichte',
  'appearance.palette.dark': 'donkere',
  'appearance.motion.title': 'Beweging en kaarten',
  'appearance.motion.label': 'Beweging beperken',
  'appearance.motion.hint':
    'Brengt binnenkomende animaties terug tot een eenvoudige vervaging. De instelling van je besturingssysteem wordt sowieso altijd gevolgd.',
  'appearance.map.label': 'Kaartstijl',
  'appearance.map.hint': 'De basiskaart op de planner en de wereldkaart.',
  'appearance.map.workspace': 'De werkruimte volgen',
  'appearance.map.workspaceHint':
    'Wat de eigenaar van de werkruimte heeft gekozen.',
  'appearance.map.auto': 'Automatisch',
  'appearance.map.autoHint': 'Volgt je lichte of donkere thema.',
  'appearance.map.paper': 'Papier',
  'appearance.map.paperHint': 'Warm en licht, in welk thema je ook zit.',
  'appearance.map.charcoal': 'Houtskool',
  'appearance.map.charcoalHint': 'Warm en donker, in welk thema je ook zit.',
  'appearance.map.quiet': 'Rustig',
  'appearance.map.quietHint':
    'Zonder straatnamen, zodat je pins eerst opvallen.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Op een gedeeld scherm',
  'appearance.privacy.codesLabel':
    'Bevestigingscodes verbergen tot ik erom vraag',
  'appearance.privacy.codesHint':
    'Boekingsreferenties en bevestigingsnummers blijven verborgen op het boekingsoverzicht en bij het vervoer totdat je erop klikt of tikt, en worden weer verborgen zodra je verdergaat. Prijzen worden nooit verborgen.',
  'appearance.saveFailed': 'Die wijziging is niet bewaard',
  'appearance.saveFailedBody':
    'Hier zie je hem wel, maar op het volgende apparaat waarop je inlogt niet.',

  /* --------------------------------------------------------------- security */
  'security.error': 'De beveiliging is niet geladen',
  'security.unverified.title': 'Je e-mailadres is nog niet bevestigd',
  'security.unverified.body':
    'Nieuwe wachtwoorden en reisuitnodigingen gaan naar {email}. De bevestiging is het bewijs dat het adres van jou is.',
  'security.unverified.action': 'Stuur de link nog eens',
  'security.signin.title': 'Inloggen',
  'security.signin.description':
    'Hoe je aantoont dat jij het bent. Tweestapsverificatie en toegangssleutels zijn allebei sterker dan een wachtwoord alleen.',
  'security.email.label': 'E-mailadres',
  'security.email.verified': 'Bevestigd',
  'security.email.unverified': 'Niet bevestigd',
  'security.password.label': 'Wachtwoord',
  'security.password.hint':
    'Wijzig het wanneer je wilt — je krijgt een eenmalige link in plaats van een vraag naar het oude.',
  'security.password.action': 'Wachtwoord wijzigen',
  'security.twoFactor.label': 'Tweestapsverificatie',
  'security.twoFactor.onHint':
    'Bij aanmelden met e-mail en wachtwoord vragen we een code uit je app, tenzij je deze browser vertrouwt.',
  'security.twoFactor.offHint':
    'Zet naast je wachtwoord een code van zes cijfers uit een verificatie-app.',
  'security.twoFactor.on': 'Aan',
  'security.twoFactor.off': 'Uit',
  'security.twoFactor.manage': 'Beheren',
  'security.twoFactor.enable': 'Aanzetten',
  'security.passkeys.label': 'Toegangssleutels',
  'security.passkeys.hint':
    'Log in met je vingerafdruk, gezichtsherkenning of een beveiligingssleutel in plaats van iets te typen.',
  'security.passkeys.action': 'Toegangssleutels beheren',
  'security.session.title': 'Deze sessie',
  'security.session.description': 'De browser waarin je dit nu leest.',
  'security.session.label': 'Ingelogd als',
  'security.session.expires': 'Verloopt {date}',
  'security.session.expiresSoon': 'binnenkort',
  'security.session.noExpiry': 'Geen vervaldatum vastgelegd',
  'security.signOut.label': 'Uitloggen',
  'security.signOut.hint':
    'Beëindigt deze sessie en brengt je terug naar de inlogpagina. Andere apparaten blijven ingelogd.',
  'security.signOut.pending': 'Je wordt uitgelogd',
  'security.signOut.failed': 'Je bent niet uitgelogd',
  'security.signOut.failedBody':
    'Controleer je verbinding en probeer het opnieuw.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'De instellingen voor meldingen zijn niet geladen',
  'notifications.title': 'Meldingen',
  'notifications.description':
    'Elke schakelaar geldt alleen voor jou. Er een uitzetten voorkomt nooit de gebeurtenis zelf — alleen dat wij het je vertellen.',
  'notifications.caption': 'Welke meldingen welk kanaal bereiken',
  'notifications.event': 'Gebeurtenis',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Die voorkeur is niet opgeslagen',
  'notifications.saveFailedBody':
    'De schakelaar staat weer zoals hij stond. Controleer je verbinding en probeer het opnieuw.',
  'notifications.channel.in_app': 'In de app',
  'notifications.channel.in_app.hint': 'De bel in de bovenbalk',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'Naar het adres waarmee je inlogt',
  'notifications.channel.push': 'Mobiel',
  'notifications.channel.push.hint': 'Op apparaten waar je het hebt toegestaan',
  'notifications.event.trip.invited': 'Reisuitnodigingen',
  'notifications.event.trip.invited.hint':
    'Iemand zet je op een reis die hij aan het plannen is.',
  'notifications.event.trip.updated': 'Wijzigingen in het plan',
  'notifications.event.trip.updated.hint':
    'Een dag, een stop of een datum verschuift op een reis waar jij op staat.',
  'notifications.event.trip.starting_soon': 'Herinneringen voor vertrek',
  'notifications.event.trip.starting_soon.hint':
    'Een seintje in de dagen voordat een reis begint.',
  'notifications.event.reservation.reminder': 'Herinneringen voor boekingen',
  'notifications.event.reservation.reminder.hint':
    'Een overnachting, een tafel of een ticket komt eraan.',
  'notifications.event.expense.added': 'Nieuwe uitgaven',
  'notifications.event.expense.added.hint':
    'Iemand noteert geld dat op een gedeelde reis is uitgegeven.',
  'notifications.event.expense.settled': 'Vereffende bedragen',
  'notifications.event.expense.settled.hint':
    'Een bedrag waar jij deel van uitmaakte is betaald.',
  'notifications.event.list.assigned': 'Toegewezen taken',
  'notifications.event.list.assigned.hint':
    'Iets op een paklijst of takenlijst wordt van jou.',
  'notifications.event.collab.message': 'Gesprek over de reis',
  'notifications.event.collab.message.hint':
    'Nieuwe berichten op een reis waar jij op meegaat.',
  'notifications.event.organization.invited': 'Uitnodigingen voor werkruimtes',
  'notifications.event.organization.invited.hint':
    'Je wordt uitgenodigd voor een werkruimte.',

  'notifications.event.billing.plan_changed': 'Abonnementswijzigingen',
  'notifications.event.billing.plan_changed.hint':
    'Je werkruimte stapt over naar een ander abonnement.',
  'notifications.event.billing.invoice_paid': 'Betaalbewijzen',
  'notifications.event.billing.invoice_paid.hint':
    'Een factuur van je werkruimte is betaald.',
  'notifications.event.billing.payment_failed': 'Betaalproblemen',
  'notifications.event.billing.payment_failed.hint':
    'Een afschrijving voor je werkruimte is mislukt.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'De werkruimte is niet geladen',
  'workspace.summary.description': 'Abonnement {plan} · aangemaakt {date}',
  'workspace.summary.createdRecently': 'kortgeleden',
  'workspace.summary.billingAction': 'Abonnement en facturen',
  'workspace.seats.label': 'Bezette plaatsen',
  'workspace.seats.value': '{used} van {limit}',
  'workspace.seats.note':
    'Openstaande uitnodigingen tellen mee voor jullie plaatsen, zodat een werkruimte nooit meer bezet dan het abonnement betaalt.',
  'workspace.seatsFull.title': 'Elke plaats in dit abonnement is bezet',
  'workspace.seatsFull.body':
    '{members} en {invitations} vullen alle {limit} plaatsen.',
  'workspace.seatsFull.action': 'Plaatsen bijkopen',
  'workspace.members.count': {
    one: '{value} lid',
    other: '{value} leden',
  },
  'workspace.invitations.count': {
    one: '{value} openstaande uitnodiging',
    other: '{value} openstaande uitnodigingen',
  },
  'workspace.members.title': 'Leden',
  'workspace.members.description':
    'Iedereen die de reizen, het geld en de bestanden in deze werkruimte ziet.',
  'workspace.members.tableLabel': 'Leden van deze werkruimte',
  'workspace.members.person': 'Persoon',
  'workspace.members.role': 'Rol',
  'workspace.members.joined': 'Lid sinds',
  'workspace.invitations.title': 'Uitnodigingen',
  'workspace.invitations.description':
    'Mensen die zijn uitgenodigd maar er nog niet bij zijn.',
  'workspace.invitations.emptyTitle': 'Geen openstaande uitnodigingen',
  'workspace.invitations.emptyBody':
    'Iedereen die voor deze werkruimte is uitgenodigd, doet al mee.',
  'workspace.invitations.expires': 'Verloopt {date}',
  'workspace.invitations.expiresSoon': 'binnenkort',
  'workspace.defaults.title': 'Gedeelde standaarden',
  'workspace.defaults.description':
    'Waarmee een nieuwe reis en een nieuw lid beginnen. Iedereen mag dit voor zichzelf aanpassen in het profiel.',
  'workspace.defaults.readOnly': 'Alleen lezen',
  'workspace.defaults.saving': 'De standaarden worden opgeslagen',
  'workspace.defaults.saved':
    'De standaarden van de werkruimte zijn opgeslagen',
  'workspace.defaults.saveFailed': 'De standaarden zijn niet opgeslagen',
  'workspace.defaults.saveFailedBody':
    'Alleen een eigenaar of beheerder mag ze wijzigen. Controleer je verbinding en probeer het daarna opnieuw.',
  'workspace.currency.label': 'Standaardvaluta',
  'workspace.currency.hint': 'Hierin worden nieuwe reizen begroot.',
  'workspace.language.label': 'Taal',
  'workspace.language.hint':
    'Wat een lid leest dat zelf geen taal heeft gekozen.',
  'workspace.timezone.label': 'Tijdzone',
  'workspace.dateFormat.label': 'Datumnotatie',
  'workspace.weekStart.label': 'Week begint op',
  'workspace.distance.label': 'Afstand',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'De facturering is niet geladen',
  'billing.loading': 'Het abonnement en de bonnen worden geladen',
  'billing.status.none': 'Geen abonnement',
  'billing.status.trialing': 'Proefperiode',
  'billing.status.active': 'Actief',
  'billing.status.past_due': 'Betaling mislukt',
  'billing.status.unpaid': 'Onbetaald',
  'billing.status.paused': 'Gepauzeerd',
  'billing.status.canceled': 'Opgezegd',
  'billing.status.incomplete': 'Onvolledig',
  'billing.status.incomplete_expired': 'Verlopen',

  'billing.return.pending': 'Planwijziging controleren',
  'billing.return.checking': 'Factureringsstatus controleren',
  'billing.return.confirmed': 'Plan bevestigd',
  'billing.return.scheduled': 'Planwijziging ingepland',
  'billing.return.delayed': 'De bevestiging duurt langer',
  'billing.return.body':
    'Vernieuw om opnieuw te controleren. Neem contact op met ondersteuning als de wijziging onbevestigd blijft.',
  'billing.return.scheduledBody':
    'De wijziging gaat in op {date}. Tot die tijd blijft je huidige plan gelden. Dit bevestigt geen wijzigingen in het aantal plaatsen.',

  'billing.checkout.cancelledTitle': 'Afrekenen afgebroken',
  'billing.checkout.cancelledBody':
    'Er is niets afgeschreven en je abonnement is niet veranderd.',
  'billing.portal.backTitle': 'Terug van Polar',
  'billing.portal.backBody':
    'Wat je daar hebt gewijzigd komt hier binnen zodra Polar het bevestigt.',
  'billing.refresh': 'Vernieuwen',
  'billing.readOnly.title': 'Je bent lid van deze werkruimte',
  'billing.readOnly.body':
    'Alleen een eigenaar of beheerder kan het abonnement wijzigen. Alles hieronder kun je alleen lezen.',

  'billing.hero.label': 'Huidig abonnement',
  'billing.hero.endsAtPeriod': 'Stopt aan het einde van de periode',
  'billing.hero.perYear': '/ jaar',
  'billing.hero.perMonth': '/ maand',
  'billing.hero.freeAllowance': '{trips} reizen, één reiziger',
  'billing.hero.perSeatLine': '{seats} leden × {price}',
  'billing.hero.singleTraveller': 'Eén reiziger',
  'billing.price.free': 'Gratis',
  'billing.provider.opening': 'Polar wordt geopend',
  'billing.renewal.trialEndsToday':
    'Je proefperiode eindigt vandaag. De eerste afschrijving volgt, tenzij je eerder opzegt.',
  'billing.renewal.trialEndsIn': {
    one: 'Je proefperiode eindigt over {value} dag, daarna volgt de eerste afschrijving, tenzij je eerder opzegt.',
    other:
      'Je proefperiode eindigt over {value} dagen, daarna volgt de eerste afschrijving, tenzij je eerder opzegt.',
  },
  'billing.renewal.trialEnded': 'Je proefperiode is voorbij.',
  'billing.renewal.endsNoDate':
    'Dit abonnement staat op stoppen en wordt niet verlengd.',
  'billing.renewal.endsOn':
    'Dit abonnement stopt op {date}. Er wordt niets verwijderd — de betaalde modules gaan simpelweg op slot.',
  'billing.renewal.pastDue':
    'De laatste betaling ging niet door. Werk je kaart bij om de betaalde modules te houden.',
  'billing.renewal.unpaid':
    'Dit abonnement is onbetaald en de betaalde modules zitten op slot.',
  'billing.renewal.paused':
    'Dit abonnement is gepauzeerd. Hervat het wanneer je weer op pad gaat.',
  'billing.renewal.lapsed':
    'Kies hieronder een abonnement om boekingen en het dagboek weer te openen.',
  'billing.renewal.incomplete':
    'Polar wacht nog op de bevestiging van deze betaling.',
  'billing.renewal.free':
    'Twee reizen tegelijk, van het huis. Stap over zodra je het te krap vindt.',
  'billing.renewal.auto': 'Wordt automatisch verlengd.',
  'billing.renewal.renewsOn': 'Wordt verlengd op {date}.',

  'billing.usage.title': 'Gebruik',
  'billing.usage.description':
    'Live geteld, zodat geen meter veroudert. De grenzen volgen het abonnement dat nu geldt.',
  'billing.quota.seats': 'Leden',
  'billing.quota.trips': 'Reizen',
  'billing.quota.storageBytes': 'Opslag',
  'billing.quota.unlimited': 'Onbeperkt',
  'billing.quota.places': 'Plaatsen',
  'billing.quota.placesHint': 'In alle reizen in deze werkruimte',
  'billing.quota.exhausted.places': 'Het quotum voor plaatsen is opgebruikt',
  'billing.quota.over.places': 'Limiet voor plaatsen met {value} overschreden',
  'billing.quota.noLimit': 'Geen grens in dit abonnement',
  'billing.quota.used': '{quota} gebruikt',
  'billing.quota.value': '{used} van {limit}',
  'billing.quota.over.seats': {
    one: '{value} plaats boven de grens van dit abonnement',
    other: '{value} plaatsen boven de grens van dit abonnement',
  },
  'billing.quota.over.trips': {
    one: '{value} reisplek boven de grens van dit abonnement',
    other: '{value} reisplekken boven de grens van dit abonnement',
  },
  'billing.quota.over.storage': '{value} boven de grens van dit abonnement',
  'billing.quota.exhausted.seats': 'Elke plaats in dit abonnement is bezet',
  'billing.quota.exhausted.trips':
    'Elke reisplek in dit abonnement is in gebruik',
  'billing.quota.exhausted.storage': 'De opslag in dit abonnement is vol',
  'billing.quota.left': 'nog {value}',

  'billing.plans.title': 'Abonnementen',
  'billing.plans.description':
    'Stap over wanneer je wilt. Omhoog rekenen we per dag af; omlaag wacht tot de periode die je betaald hebt voorbij is.',
  'billing.interval.label': 'Facturatieritme',
  'billing.interval.monthly': 'Maandelijks',
  'billing.interval.yearly': 'Jaarlijks',
  'billing.plan.free.name': 'Gratis',
  'billing.plan.free.tagline': 'Plan je volgende twee reizen',
  'billing.plan.free.feature.trips':
    'Twee reizen tegelijk en maximaal 150 plaatsen',
  'billing.plan.free.feature.itinerary': 'Dagplan en kaart, dag voor dag',
  'billing.plan.free.feature.lists': 'Paklijsten en eenvoudige budgetten',
  'billing.plan.free.feature.atlas':
    'De wereldkaart die bijhoudt waar je bent geweest',
  'billing.plan.solo.name': 'Alleen',
  'billing.plan.solo.tagline': 'Voor de reiziger die alles zelf uitzoekt',
  'billing.plan.solo.feature.trips': 'Onbeperkt reizen en plaatsen',
  'billing.plan.solo.feature.modules':
    'Alle planningsmodules — boekingen, dagboek, budgetten, paklijsten',
  'billing.plan.solo.feature.storage': '5 GB voor foto’s en documenten',
  'billing.plan.solo.feature.export': 'Export naar pdf en agenda',
  'billing.plan.crew.name': 'Samen',
  'billing.plan.crew.tagline': 'Voor gezinnen, vriendengroepen en kleine teams',
  'billing.plan.crew.feature.members': 'Tot tien leden, per persoon afgerekend',
  'billing.plan.crew.feature.realtime':
    'Samenwerken in realtime, iedere hand zichtbaar op de kaart',
  'billing.plan.crew.feature.everything':
    'Onbeperkt reizen en plaatsen en alle modules',
  'billing.plan.crew.feature.storage':
    "Gedeelde ruimte voor ieders foto's en documenten",

  'billing.plan.current': 'Huidig abonnement',
  'billing.plan.currentBadge': 'Huidig',
  'billing.plan.popular': 'Populair',
  'billing.plan.switchYearly': 'Overstappen op jaarlijks',
  'billing.plan.switchMonthly': 'Overstappen op maandelijks',
  'billing.plan.upgradeTo': 'Opwaarderen naar {plan}',
  'billing.plan.changeTo': 'Wisselen naar {plan}',
  'billing.plan.perMemberMonth': '/ lid / maand',
  'billing.plan.perMonth': '/ maand',
  'billing.plan.alwaysFree': 'Altijd gratis, zonder kaart',
  'billing.plan.billedYearly': '{amount} per jaar gefactureerd',
  'billing.plan.billedMonthly': '{amount} per maand gefactureerd',
  'billing.plan.members': 'Leden',
  'billing.plan.membersHint':
    'Op elk moment aan te passen — de facturering volgt.',
  'billing.plan.seatOption': {
    one: '{value} lid',
    other: '{value} leden',
  },

  'billing.invoices.number': 'Factuur',
  'billing.invoices.date': 'Datum',
  'billing.invoices.amount': 'Bedrag',
  'billing.invoices.status': 'Betaalstatus',
  'billing.invoice.paid': 'Betaald',
  'billing.invoice.draft': 'Concept',
  'billing.invoice.void': 'Vervallen',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'De betaalprovider heeft dat verzoek geweigerd. Probeer het straks opnieuw.',
  'billing.failure.reference': 'Referentie voor de ondersteuning: {reference}',
  'billing.failure.forbidden':
    'Je rol staat dit niet toe voor de facturering van deze werkruimte. Vraag het een eigenaar of beheerder.',
  'billing.failure.providerRefused':
    'Polar heeft die wijziging niet geaccepteerd. Vergelijk het aantal plekken met je leden en probeer het opnieuw, of gebruik het factureringsportaal.',
  'billing.failure.rateLimited':
    'Polar is op dit moment druk. Er is niets gewijzigd. Probeer het over een minuut opnieuw.',
  'billing.failure.notConnected':
    'Facturering is op deze implementatie nog niet gekoppeld, dus er is niets gewijzigd. Neem contact op met de ondersteuning.',
  'billing.failure.orderNotInvoiceable':
    'Polar kan voor deze bestelling geen factuur uitgeven. Ontbreken de factuurnaam of het factuuradres, voeg ze dan toe in het factureringsportaal en probeer het opnieuw; neem anders contact op met de ondersteuning.',
  'billing.discount.toggle': 'Heb je een promotiecode?',
  'billing.discount.label': 'Promotiecode',
  'billing.discount.hint': 'Geldt voor het abonnement dat je hierna kiest.',
  'billing.discount.hintCurrent':
    'Pas hem toe op je huidige abonnement of kies hieronder een abonnement.',
  'billing.discount.applyCurrent': 'Toepassen op huidig abonnement',
  'billing.discount.applying': 'Code toepassen…',
  'billing.discount.invalidFormat':
    'Codes bestaan uit 3 tot 64 letters en cijfers.',
  'billing.discount.rejected.invalid':
    'Die code is ongeldig. Controleer hem en probeer het opnieuw.',
  'billing.discount.rejected.rateLimited':
    'Te veel codes geprobeerd. Probeer het over een uur opnieuw.',
  'billing.discount.rejected.notApplicable':
    'Die code geldt niet voor dit abonnement.',
  'billing.discount.rejected.busy':
    'Codes kunnen nu niet worden gecontroleerd. Probeer het over een minuut opnieuw.',
  'billing.discount.nextRenewal':
    'Je promotiecode geldt vanaf je volgende verlenging.',
  'billing.discount.appliedTitle': 'Promotiecode toegepast',
  'billing.hero.manage': 'Facturatie beheren',
  'billing.hero.manageHint':
    'Kaarten, factuuradres, btw-nummer, bonnen en opzegging staan bij Polar, dat de factuur uitgeeft.',
  'billing.hero.manageHintNone':
    'Er is nog geen facturatieprofiel. Een betaald abonnement hieronder maakt er een, en daarna opent het portaal.',
  'billing.portal.opening': 'Facturatieportaal wordt geopend',
  'billing.plan.notApplied': 'Die wijziging is niet doorgevoerd',
  'billing.plan.cancelInPortal': 'Opzeggen in het portaal',
  'billing.plan.seatsOverMax': {
    one: 'Deze werkruimte heeft {members} leden en {plan} rekent maximaal {max} af. Verwijder {value} lid voordat je wisselt.',
    other:
      'Deze werkruimte heeft {members} leden en {plan} rekent maximaal {max} af. Verwijder {value} leden voordat je wisselt.',
  },
  'billing.plan.seatsBelowMembers':
    'Je hebt {members} leden. Kies minstens zoveel plaatsen — Polar weigert een abonnement met minder plaatsen dan toewijzingen.',
  'billing.orders.title': 'Bestellingen',
  'billing.orders.description':
    'Elke bestelling van deze werkruimte, nieuwste eerst.',
  'billing.orders.receipts': 'Alle bonnen',
  'billing.orders.unavailableTitle': 'Bestellingen laden niet',
  'billing.orders.unavailableBody':
    'Polar antwoordde niet op tijd voor de historie. Alles hierboven is actueel — probeer het straks opnieuw of lees het volledige overzicht in het facturatieportaal.',
  'billing.orders.emptyTitle': 'Nog geen bestellingen',
  'billing.orders.emptyCustomer':
    'De eerste factuur verschijnt hier zodra een factuurperiode sluit.',
  'billing.orders.emptyNoCustomer':
    'Deze werkruimte is nooit belast. Kies een betaald abonnement en de facturen verzamelen zich hier.',
  'billing.orders.tableLabel': 'Bestelgeschiedenis',
  'billing.orders.document': 'Document',
  'billing.orders.dateUnknown': 'Datum onbekend',
  'billing.order.pending': 'In afwachting',
  'billing.order.refunded': 'Terugbetaald',
  'billing.order.partiallyRefunded': 'Deels terugbetaald',
  'billing.order.noInvoiceDraft':
    'Geen factuur zolang de bestelling een concept is',
  'billing.order.preparing': 'Wordt voorbereid',
  'billing.order.renderingHint':
    'Polar maakt factuur {number} nog. De download komt over een paar seconden terug.',
  'billing.order.fetching': 'Factuur ophalen',
  'billing.order.generating': 'Polar bereidt de factuur voor',
  'billing.order.pdfLabel': 'Factuur {number} als PDF',
  'billing.order.stillWritingTitle': 'Polar schrijft die factuur nog',
  'billing.order.stillWritingBody':
    'Factuur {number} wordt gemaakt. De download komt over een paar seconden van zelf terug.',
  'billing.order.openFailed': 'Die factuur ging niet open',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Mijn account',
  'passkeys.page.title': 'Toegangssleutels',
  'passkeys.page.description':
    'Met een toegangssleutel log je in met je vingerafdruk, gezichtsherkenning of een beveiligingssleutel in plaats van iets te typen.',
  'passkeys.page.back': 'Terug naar beveiliging',
  'passkeys.list.label': 'Je toegangssleutels',
  'passkeys.add.action': 'Toegangssleutel toevoegen',
  'passkeys.add.loading': 'Wachten op je apparaat',
  'passkeys.add.added': 'Toegangssleutel toegevoegd',
  'passkeys.add.dismissed': 'Er is geen toegangssleutel toegevoegd',
  'passkeys.add.exists':
    'Dit apparaat heeft al een toegangssleutel voor je account',
  'passkeys.add.failed':
    'De toegangssleutel is niet toegevoegd. Probeer het opnieuw.',
  'passkeys.add.stale':
    'Voor je veiligheid moet je recent zijn ingelogd om toegangssleutels te beheren. Kies je ‘Opnieuw inloggen’, dan word je eerst uitgelogd en daarna naar de inlogpagina gebracht.',
  'passkeys.error.sessionEnded':
    'Je sessie is beëindigd. Log opnieuw in om je toegangssleutels te blijven beheren.',
  'passkeys.signInAgain': 'Opnieuw inloggen',
  'passkeys.add.limit':
    'Je hebt de limiet van {value} toegangssleutels bereikt. Verwijder er een om een andere toe te voegen.',
  'passkeys.add.unsupported':
    'Deze browser kan geen toegangssleutels maken. Probeer een andere browser of een ander apparaat.',
  'passkeys.empty.title': 'Nog geen toegangssleutels',
  'passkeys.empty.body':
    'Voeg er een toe en log in met je vingerafdruk, gezichtsherkenning of een beveiligingssleutel in plaats van iets te typen.',
  'passkeys.row.fallbackName': 'Toegangssleutel · toegevoegd op {date}',
  'passkeys.row.added': 'Toegevoegd op {date}',
  'passkeys.row.lastUsed': 'Laatst gebruikt op {date}',
  'passkeys.row.neverUsed': 'Nog niet gebruikt om in te loggen',
  'passkeys.badge.synced': 'Gesynchroniseerd',
  'passkeys.badge.singleDevice': 'Alleen op één apparaat',
  'passkeys.error.title': 'Je toegangssleutels zijn niet geladen',
  'passkeys.error.retry': 'Opnieuw proberen',
  'passkeys.error.rateLimited':
    'Te veel pogingen. Probeer het over een paar minuten opnieuw.',
  'passkeys.error.generic': 'Controleer je verbinding en probeer het opnieuw.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '{name} hernoemen',
  'passkeys.rename.fieldLabel': 'Geef deze toegangssleutel een naam',
  'passkeys.rename.placeholder': 'Geef hem een naam, zoals Werktelefoon',
  'passkeys.rename.saving': 'Naam wordt opgeslagen',
  'passkeys.rename.saved': 'Naam opgeslagen',
  'passkeys.rename.cancel': 'Annuleren',
  'passkeys.rename.save': 'Opslaan',
  'passkeys.rename.failed': 'De naam is niet opgeslagen. Probeer het opnieuw.',
  'passkeys.rename.missing':
    'De naam is niet opgeslagen. Laad de pagina opnieuw en controleer je lijst met passkeys.',
  'passkeys.rename.unknown':
    'Het opslaan kon niet worden bevestigd. Laad de pagina opnieuw en controleer je lijst met toegangssleutels.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': '{name} verwijderen',
  'passkeys.delete.title': 'Deze toegangssleutel verwijderen?',
  'passkeys.delete.body':
    'Je kunt dan niet meer op dit account inloggen met {name}.',
  'passkeys.delete.password': 'Wachtwoord',
  'passkeys.delete.passwordHint': 'Voer ter bevestiging je wachtwoord in.',
  'passkeys.delete.unnamed': 'deze naamloze passkey',
  'passkeys.delete.savedEntry':
    'Op je apparaat of in je wachtwoordbeheerder kan een opgeslagen vermelding achterblijven.',
  'passkeys.delete.confirmOnly':
    'Je kunt je andere ingestelde inlogmethoden blijven gebruiken. Om een passkey te verwijderen moet je onlangs zijn ingelogd. Bij een oudere sessie moet je opnieuw inloggen.',
  'passkeys.delete.impersonated':
    'Je kunt geen passkey verwijderen terwijl je namens een ander account werkt.',
  'passkeys.delete.refreshed':
    'Die passkey was niet beschikbaar. De lijst is vernieuwd.',
  'passkeys.delete.unknown':
    'De verwijdering kon niet worden bevestigd. De lijst met toegangssleutels is vernieuwd.',
  'passkeys.delete.confirm': 'Toegangssleutel verwijderen',
  'passkeys.delete.cancel': 'Annuleren',
  'passkeys.delete.wrongPassword': 'Dat wachtwoord klopt niet.',
  'passkeys.delete.stale':
    'Voor je veiligheid moet je recent zijn ingelogd om een toegangssleutel te verwijderen. Kies je ‘Opnieuw inloggen’, dan word je eerst uitgelogd en daarna naar de inlogpagina gebracht.',
  'passkeys.delete.removed': 'Toegangssleutel verwijderd',
  'passkeys.delete.failed':
    'De toegangssleutel is niet verwijderd. Probeer het opnieuw.',
  'passkeys.delete.removing': 'Toegangssleutel wordt verwijderd',
  'passkeys.delete.passwordRequired':
    'Voer je wachtwoord in om deze toegangssleutel te verwijderen.',
  'workspace.departure.leave': 'Werkruimte verlaten',
  'workspace.departure.remove': 'Lid verwijderen',
  'workspace.departure.title': 'Lidmaatschap van {workspace} beëindigen?',
  'workspace.departure.body':
    '{name} verliest toegang tot {workspace}. Het account en de bewaarde reizen en kostenregistraties blijven bestaan.',
  'workspace.departure.cancel': 'Annuleren',
  'workspace.departure.pending': 'Lidmaatschap beëindigen…',
  'workspace.departure.lastOwner':
    'Maak een ander lid eigenaar voordat je vertrekt of deze eigenaar verwijdert.',
  'workspace.departure.notPermitted':
    'Je huidige rol staat niet toe dit lid te verwijderen. Vernieuw de ledenlijst voordat je het opnieuw probeert.',
  'workspace.departure.notFound':
    'Deze persoon is geen lid meer van deze werkruimte.',
  'workspace.departure.impersonated':
    'Stop met het overnemen van een identiteit voordat je het werkruimtelidmaatschap wijzigt.',
  'workspace.departure.failed':
    'Het resultaat kon niet worden bevestigd. Laad de werkruimte opnieuw voordat je het opnieuw probeert.',
  'workspace.departure.removed': 'Lid verwijderd',
  'workspace.departure.reload': 'Werkruimte opnieuw laden',
  'workspace.departure.activationFailed':
    'Je hebt deze werkruimte verlaten. Open de volgende om verder te gaan.',
  'workspace.departure.recover': 'Volgende werkruimte openen',
  'twoFactor.back': 'Terug naar beveiliging',
  'twoFactor.title': 'Tweestapsverificatie',
  'twoFactor.description':
    'Voeg een tweede stap toe bij aanmelden met e-mail en wachtwoord.',
  'twoFactor.error':
    'Je instellingen voor tweestapsverificatie konden niet worden geladen.',
  'twoFactor.steps.label': 'Tweestapsverificatie instellen',
  'twoFactor.steps.password': 'Bevestig je identiteit',
  'twoFactor.steps.key': 'Voeg toe aan je authenticator-app',
  'twoFactor.steps.confirm': 'Voer een code in',
  'twoFactor.steps.state.done': 'Voltooid',
  'twoFactor.steps.state.current': 'Huidige stap',
  'twoFactor.steps.state.todo': 'Niet gestart',
  'twoFactor.password.label': 'Je wachtwoord',
  'twoFactor.password.hint':
    'We vragen dit opnieuw voordat je manier van aanmelden verandert.',
  'twoFactor.password.submit': 'Doorgaan',
  'twoFactor.password.pending': 'Wordt ingesteld',
  'twoFactor.password.invalid': 'Dit wachtwoord klopt niet.',
  'twoFactor.key.intro':
    'Voeg deze nieuwe sleutel toe aan je authenticator en bevestig een code. Je huidige aanmeldmethode blijft ongewijzigd tot de bevestiging.',
  'twoFactor.key.matrixLabel':
    'Instelcode. Dezelfde sleutel is beschikbaar als tekst',
  'twoFactor.key.matrixFailed':
    'We konden geen code voor deze sleutel maken. Voer de instelsleutel in je app in.',
  'twoFactor.key.label': 'Instelsleutel',
  'twoFactor.key.copy': 'Sleutel kopiëren',
  'twoFactor.key.copied': 'Sleutel gekopieerd',
  'twoFactor.key.copyFailed':
    'Je browser kon de sleutel niet kopiëren. Selecteer en kopieer hem handmatig.',
  'twoFactor.key.open': 'Openen in je authenticator-app',
  'twoFactor.key.startOver': 'Opnieuw beginnen',
  'twoFactor.key.startOverHint':
    'Als je deze instelling verwerpt, blijft je huidige aanmeldmethode ongewijzigd.',
  'twoFactor.key.next': 'Ik heb hem toegevoegd',
  'twoFactor.code.label': 'Code uit de app',
  'twoFactor.code.submit': 'Tweestapsverificatie aanzetten',
  'twoFactor.code.pending': 'Wordt gecontroleerd',
  'twoFactor.code.invalid':
    'Deze code klopt niet. Controleer de tijd op je telefoon en voer de nieuwste code uit de app in.',
  'twoFactor.rateLimited.title': 'Te veel pogingen kort na elkaar',
  'twoFactor.rateLimited.password':
    'Wacht tot deze actie weer beschikbaar is en probeer het opnieuw. Je invoer is bewaard.',
  'twoFactor.rateLimited.code':
    'Wacht tot deze actie weer beschikbaar is en probeer het opnieuw. Je invoer is bewaard.',
  'twoFactor.codes.title': 'Je back-upcodes',
  'twoFactor.codes.body':
    'Elke code werkt eenmaal als je je telefoon verliest. Je ziet ze alleen nu, dus bewaar ze veilig.',
  'twoFactor.codes.copyAll': 'Alles kopiëren',
  'twoFactor.codes.copied': 'Back-upcodes gekopieerd',
  'twoFactor.codes.download': 'Downloaden als tekstbestand',
  'twoFactor.codes.copyFailed':
    'Je browser kon de codes niet kopiëren. Selecteer en kopieer ze handmatig.',
  'twoFactor.codes.stored': 'Ik heb deze back-upcodes bewaard',
  'twoFactor.codes.done': 'Klaar',
  'twoFactor.codes.gate': 'Vink het vakje aan om door te gaan.',
  'twoFactor.codes.lost':
    'Als je deze pagina eerder verlaat, kun je hier een nieuwe set maken. De oude werkt dan niet meer.',
  'twoFactor.codes.leave.title': 'Verlaten zonder je codes te bewaren?',
  'twoFactor.codes.leave.body':
    'Je back-upcodes worden maar eenmaal getoond. Als je nu vertrekt, kun je hier een nieuwe set maken. De oude werkt dan niet meer.',
  'twoFactor.codes.leave.stay': 'Hier blijven',
  'twoFactor.codes.leave.go': 'Verlaten',
  'twoFactor.on.title': 'Tweestapsverificatie staat aan',
  'twoFactor.codes.remaining': {
    one: '{value} back-upcode over',
    other: '{value} back-upcodes over',
  },
  'twoFactor.codes.none':
    'Je hebt geen back-upcodes meer. Maak een nieuwe set aan zolang je je authenticator-app kunt gebruiken.',
  'twoFactor.codes.failed':
    'We konden je back-upcodes niet controleren. Probeer het opnieuw.',
  'twoFactor.codes.checking': 'Je back-upcodes worden gecontroleerd',
  'twoFactor.codes.generate': 'Nieuwe back-upcodes aanmaken',
  'twoFactor.codes.stale':
    'Log opnieuw in om te zien hoeveel back-upcodes je nog hebt.',
  'twoFactor.on.badge': 'Aan',
  'twoFactor.on.body':
    'We vragen een app-code bij aanmelden met e-mail en wachtwoord, tenzij je deze browser vertrouwt. Aanmelden met Google, Apple of een toegangssleutel vraagt geen code.',
  'twoFactor.replace.action': 'Back-upcodes vervangen',
  'twoFactor.replace.title': 'Je back-upcodes vervangen?',
  'twoFactor.replace.body':
    'Je krijgt een nieuwe set. De huidige werkt niet meer zodra je doorgaat.',
  'twoFactor.replace.confirm': 'Vervangen',
  'twoFactor.replace.pending': 'Wordt vervangen',
  'twoFactor.nopassword.title': 'Stel eerst een wachtwoord in',
  'twoFactor.nopassword.body':
    'Tweestapsverificatie vereist een wachtwoord voor dit account. De volgende pagina vraagt je e-mail en stuurt een instellink. Een wachtwoord instellen meldt je overal af. Meld je opnieuw aan en kom hier terug.',
  'twoFactor.nopassword.action': 'Wachtwoord instellen',
  'twoFactor.setup.pending': 'Controleren',
  'twoFactor.off.action': 'Tweestapsverificatie uitschakelen',
  'twoFactor.off.title': 'Tweestapsverificatie uitschakelen?',
  'twoFactor.off.body':
    'Iedereen met je wachtwoord kan zich zonder code aanmelden.',
  'twoFactor.off.confirm': 'Uitschakelen',
  'twoFactor.off.pending': 'Bezig met uitschakelen',
  'twoFactor.off.cancel': 'Ingeschakeld houden',
  'security.other.label': 'Andere apparaten afmelden',
  'security.other.description':
    'Andere apparaten moeten opnieuw inloggen. Verbindingen sluiten asynchroon; vertrouwde browsers, Google, Apple en toegangssleutels blijven beschikbaar.',
  'security.other.committed':
    'Andere apparaten zijn afgemeld. Dit apparaat blijft ingelogd.',
  'security.other.refused':
    'Deze actie heeft niets gewijzigd. Log opnieuw in en bevestig binnen vijf minuten.',
  'security.other.unknown':
    'Het resultaat is onbekend. Controleer de status voordat je een andere actie start.',
  'security.other.pending':
    'Andere sessies zijn ingetrokken. Het sluiten van verbindingen kan langer duren.',
  'security.other.check': 'Status controleren',
  'twoFactor.security.effect':
    'Deze wijziging meldt andere apparaten af en verwijdert eerder browservertrouwen. Dit apparaat krijgt een nieuwe sessie.',
  'twoFactor.security.currentStep':
    'Gebruik de huidige code van je authenticator. Wacht op een nieuwe code als je deze al voor een beveiligingswijziging gebruikte.',
  'twoFactor.security.invalidProof':
    'Deze code is ongeldig of al gebruikt. Voer een nieuwe authenticatorcode of een ongebruikte back-upcode in.',
  'twoFactor.security.replace': 'Authenticator vervangen',
  'twoFactor.security.codesLost':
    'De wijziging is voltooid, maar de nieuwe back-upcodes kunnen niet opnieuw worden getoond. Meld je opnieuw aan om je instellingen te controleren.',
  'twoFactor.security.changed': 'Je beveiligingsinstellingen zijn gewijzigd.',
  'twoFactor.security.fresh':
    'Meld je opnieuw aan en bevestig deze beveiligingswijziging binnen vijf minuten.',
  'twoFactor.security.expired':
    'Deze configuratie is verlopen. Begin opnieuw; je actieve authenticator is niet gewijzigd.',
  'twoFactor.security.stale':
    'Je beveiligingsstatus is veranderd. Laad deze opnieuw voordat je iets anders wijzigt.',
  'twoFactor.security.upgrade':
    'Vernieuw deze pagina om de bijgewerkte beveiligingscontroles te gebruiken.',
  'twoFactor.security.unavailable':
    'Beveiligingswijzigingen zijn niet beschikbaar. Laad opnieuw om het nogmaals te controleren.',
  'workspace.delete.email.deleted': 'Werkruimte verwijderd',
  'workspace.delete.email.receipt':
    '{name} is definitief verwijderd. Je account blijft actief.',
  'workspace.delete.email.refused': 'Verwijdering werkruimte geweigerd',
  'workspace.delete.email.refusal':
    '{name} kon niet worden verwijderd. {reason}',
  'workspace.delete.email.billing-unavailable':
    'De facturering kon niet worden gecontroleerd. Probeer het opnieuw.',
  'workspace.delete.email.live-subscription':
    'Een lopend abonnement voorkomt verwijdering.',
  'workspace.delete.email.has-other-members':
    'Er zijn nog andere leden in deze werkruimte.',
  'workspace.delete.email.footer':
    'Je hebt gevraagd deze werkruimte te verwijderen.',

  'taxonomy.title': 'Plaatscategorieën',
  'taxonomy.description': 'Orden de plaatsen in deze werkruimte.',
  'taxonomy.addCategory': 'Categorie toevoegen',
  'taxonomy.readOnly':
    'Eigenaren en beheerders van de werkruimte kunnen categorieën beheren.',
  'taxonomy.empty':
    'Nog geen categorieën. Plaatsen kunnen zonder categorie blijven.',
  'taxonomy.placeCount': 'Plaatsen: {count}',
  'taxonomy.moveUp': '{name} omhoog verplaatsen',
  'taxonomy.moveDown': '{name} omlaag verplaatsen',
  'taxonomy.rename': '{name} hernoemen',
  'taxonomy.delete': '{name} verwijderen',
  'taxonomy.deleteTitle': 'Categorie {name} verwijderen?',
  'taxonomy.deleteImpact': 'Plaatsen die geen categorie meer hebben: {count}.',
  'taxonomy.deletePreserves':
    'De plaatsen blijven behouden. Het aantal kan veranderen terwijl anderen bewerken. Opgeslagen plaatsen met deze categorie krijgen ook geen categorie meer.',
  'taxonomy.loadFailed':
    'Categorieën konden niet worden geladen. Probeer opnieuw.',
  'taxonomy.unknownOutcome': 'Controleren of je wijziging is opgeslagen.',
  'taxonomy.reconcileFailed':
    'De opgeslagen staat kon niet worden bevestigd. Laad opnieuw voordat je het nogmaals probeert.',
  'taxonomy.stale':
    'Categorieën zijn gewijzigd tijdens het bewerken. Bekijk de actuele lijst.',
  'taxonomy.permissionChanged':
    'Je rechten in de werkruimte zijn veranderd. Je kunt categorieën nog steeds bekijken.',
  'taxonomy.usage':
    '{used} van {limit} plaatsen voor categorieën en tags gebruikt',
  'taxonomy.unlimited':
    'Gebruikte plaatsen voor categorieën en tags: {used}. Onbeperkt.',
  'taxonomy.limitReached':
    'De limiet voor categorieën en tags is bereikt. Verwijder eerst een ongebruikte vermelding.',
  'taxonomy.moved': '{name} is verplaatst.',
  'taxonomy.saved': 'Categorie opgeslagen.',
  'taxonomy.deleted': 'Categorie verwijderd. De plaatsen zijn behouden.',
  'taxonomy.reload': 'Opnieuw laden',
  'taxonomy.review':
    'Bekijk de actuele lijst voordat je het opnieuw probeert. Je concept blijft behouden.',
  'taxonomy.colourInvalid': 'Voer een hexadecimale kleur in, zoals #3b82f6.',
  'taxonomy.categoryRemoved':
    'Deze categorie is verwijderd. Kies een andere of laat de plaats zonder categorie.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Handboek',
  'help.eyebrow': 'Handboek',
  'help.title': 'planned.travel gebruiken',
  'help.description': 'Hoe de schermen samenhangen, in gewone woorden.',
  'help.search.label': 'Zoek een artikel op titel',
  'help.search.placeholder': 'Zoeken op titel',
  'help.search.count': {
    one: '{count} artikel',
    other: '{count} artikelen',
  },
  'help.search.clear': 'Zoekopdracht wissen',
  'help.empty.title': 'Niets gevonden',
  'help.empty.body':
    'Probeer een korter woord, of wis de zoekopdracht om alle artikelen te zien.',
  'help.contents': 'Inhoud',
  'help.contents.label': 'Inhoud van het handboek',
  'help.next': 'Volgende: {title}',
  'help.anchor.copy': 'Link naar {section} kopiëren',
  'help.anchor.copied': 'Link gekopieerd',
  'help.anchor.failed':
    'De link kon niet worden gekopieerd. De adresbalk verwijst nu naar dit onderdeel.',
  'help.notFound.title': 'Dat artikel bestaat niet',
  'help.notFound.body':
    'De link is misschien oud of verkeerd getypt. In het handboek staat de actuele lijst.',
  'help.notFound.back': 'Terug naar het handboek',
  'help.error': 'Het handboek is niet geladen',
  'help.article.getting-started.title': 'Aan de slag',
  'help.article.getting-started.summary':
    'Je werkruimte, je eerste reis en waar je alles vindt.',
  'help.article.getting-started.intro':
    'planned.travel houdt een reis op één plek bij: de dagen, de reserveringen, het inpakken en het geld.',
  'help.article.getting-started.workspace.heading':
    'Je werkruimte en je reizen',
  'help.article.getting-started.workspace.body':
    'Alles wat je plant, staat in een werkruimte, en elke reis hoort bij precies één werkruimte. Een nieuwe reis is alleen zichtbaar voor de leden ervan totdat de zichtbaarheid wordt gewijzigd.',
  'help.article.getting-started.workspace.switch':
    'Je werkt in één werkruimte tegelijk. In het accountmenu staan de werkruimtes waar je bij hoort, zodat je kunt wisselen of een nieuwe kunt maken.',
  'help.article.getting-started.trip.heading': 'Een reis beginnen',
  'help.article.getting-started.trip.open.title': 'Open je reizen',
  'help.article.getting-started.trip.open.detail':
    'Kies Mijn reizen in de navigatie en daarna Alle reizen. Heb je nog geen reizen, dan stelt het eerste scherm voor er een te beginnen.',
  'help.article.getting-started.trip.new.title': 'Kies Nieuwe reis',
  'help.article.getting-started.trip.new.detail':
    'Geef de reis een naam. Meer is niet nodig: de bestemming, de data en de valuta van het budget kunnen wachten.',
  'help.article.getting-started.trip.create.title': 'Maak de reis aan',
  'help.article.getting-started.trip.create.detail':
    'Kies Reis aanmaken. Als je data hebt ingevuld, wordt daarmee de planning per dag opgebouwd.',
  'help.article.getting-started.trip.undated.title': 'Nog geen data?',
  'help.article.getting-started.trip.undated.body':
    'Een reis zonder data heeft toch genummerde dagen, zodat je kunt gaan plannen voordat je iets boekt.',
  'help.article.getting-started.around.heading': 'De weg vinden',
  'help.article.getting-started.around.body':
    'Vier onderdelen staan altijd in de navigatie, bovenaan op een breed scherm en onderaan op een telefoon:',
  'help.article.getting-started.around.trips':
    'Mijn reizen: wat eraan komt en elke reis die je aan het plannen bent.',
  'help.article.getting-started.around.vacay':
    'Vakantie: de dagen dat je weg bent, naast die van alle anderen.',
  'help.article.getting-started.around.atlas':
    'Wereldkaart: een kaart van de landen waar je bent geweest.',
  'help.article.getting-started.around.journey':
    'Dagboek: een reisdagboek dat uit je reizen wordt opgebouwd.',
  'help.article.getting-started.around.tabs':
    'Binnen een reis zijn de tabbladen Dagplan, Vervoer, Boeken, Lijsten, Kosten, Bestanden en Overleg.',
  'help.article.getting-started.around.menu':
    'Het accountmenu, achter je foto, bevat Instellingen, Abonnement en facturen, en dit handboek.',
  'help.article.getting-started.next.heading': 'Waar je nu heen kunt',
  'help.article.getting-started.next.trips.label': 'Je reizen',
  'help.article.getting-started.next.trips.description':
    'Bekijk al je reizen of begin een nieuwe.',
  'help.article.getting-started.next.settings.label': 'Instellingen',
  'help.article.getting-started.next.settings.description':
    'Je profiel, taal, weergave en meldingen.',
  'help.article.planning-a-trip-day-by-day.title':
    'Een reis dag voor dag plannen',
  'help.article.planning-a-trip-day-by-day.summary':
    'Voeg plekken toe, geef ze een dag en houd er notities en trajecten bij.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Het tabblad Dagplan van een reis zet de reis dag voor dag uiteen, naast een kaart en een paneel met de plekken die je hebt verzameld.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Dagen en stops',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Elke dag heeft één lijst in de volgorde die je gaat volgen: stops, notities en trajecten. Een stop is een plek die je op een dag hebt gezet.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Een plek zonder dag wacht in het paneel Plekken tot je er een dag aan geeft.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Wie de planning kan wijzigen',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'De eigenaar en de bewerkers van de reis kunnen de planning wijzigen. Alle anderen kunnen haar lezen, en een gearchiveerde reis is alleen-lezen.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Een plek toevoegen',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Kies Plek toevoegen',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Er opent een formulier voor de nieuwe plek.',
  'help.article.planning-a-trip-day-by-day.add.name.title':
    'Geef de plek een naam',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Een naam is genoeg om te beginnen. De locatie kun je later instellen.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Kies een dag of laat de plek ongepland',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Met een dag wordt het daar een stop. Zonder dag blijft de plek in het paneel Plekken.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Wil je liever vanaf de kaart beginnen, open dan het menu naast Plek toevoegen, kies Op de kaart plaatsen en wijs de locatie aan.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Dingen tussen dagen verplaatsen',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Sleep een stop of notitie aan de greep om de volgorde te wijzigen of om die naar een andere dag te verplaatsen. Het menu van een stop biedt ook Naar een andere dag verplaatsen en Terug naar ongepland.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Een plek kan maar één keer op een dag staan, en een notitie hoort altijd bij een dag.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Met de focus op een sleepgreep: pak het item op, verplaats het met de pijltjestoetsen en druk nogmaals om het neer te zetten. Met Escape zet je het terug.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Stops met een tijd',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Als een nieuwe positie in strijd is met de tijd van een item, vragen we het je eerst. Bij verplaatsen wordt de tijd gewist.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notities',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Kies Notitie toevoegen bij een dag voor alles wat geen plek is, zoals een herinnering om tickets op te halen.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'De dag toont de ene regel van de notitie. Je kunt uitgebreidere details, een tijd en een pictogram toevoegen.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reserveringen en vervoer in de dag',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Selecteer een dag om de verblijven, notities en reserveringen bij elkaar te zien. Van daaruit kun je een verblijf toevoegen.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Trajecten die je op het tabblad Vervoer toevoegt, verschijnen op de dagen waarop ze plaatsvinden. De dag van een traject volgt uit de datums, dus pas die op dat tabblad aan.',
  'help.article.getting-started.next.planning.label':
    'Een reis dag voor dag plannen',
  'help.article.getting-started.next.planning.description':
    'Voeg plekken toe, orden je dagen en houd notities bij.',
  'help.article.money-and-who-owes-what.title': 'Geld en wie wat moet betalen',
  'help.article.money-and-who-owes-what.summary':
    'Houd bij wat een reis kost, verdeel het en zie wie wie nog moet betalen.',
  'help.article.money-and-who-owes-what.intro':
    'Open een reis en kies Kosten. Daar staan de uitgaven van de reis, met wat iedereen moet betalen en nog krijgt.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Een uitgave vastleggen',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Kies Uitgave toevoegen',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'De knop staat bovenaan het tabblad Kosten.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Zeg waar het voor was',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Geef een naam en een bedrag. Je kunt ook de categorie en de datum instellen en een notitie toevoegen.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Kies wie betaald heeft',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Betaald door staat eerst op Nog niemand. Kies wie heeft betaald, zodat de anderen die persoon iets verschuldigd zijn, en kies daarna Uitgave toevoegen.',
  'help.article.money-and-who-owes-what.expense.change':
    'Je kunt een uitgave in zijn rij bewerken of verwijderen. Verwijderen kan niet ongedaan worden gemaakt.',
  'help.article.money-and-who-owes-what.split.heading': 'Verdelen',
  'help.article.money-and-who-owes-what.split.body':
    'Een nieuwe uitgave wordt gelijk verdeeld over iedereen op de reis. Vink uit wie er niets mee te maken heeft, of kies een andere verdeling.',
  'help.article.money-and-who-owes-what.split.equal':
    'Gelijk: iedereen die meedoet betaalt hetzelfde.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exact: je typt wat iedereen moet betalen, en de bedragen moeten samen het totaal zijn.',
  'help.article.money-and-who-owes-what.split.shares':
    'Delen: je weegt de verdeling, bijvoorbeeld 2 delen voor een stel en 1 voor ieder ander.',
  'help.article.money-and-who-owes-what.split.percent':
    'Procent: je geeft iedereen een percentage, en samen moet dat 100 zijn.',
  'help.article.money-and-who-owes-what.currency.heading': 'Valuta',
  'help.article.money-and-who-owes-what.currency.budget':
    'Elke reis heeft een budgetvaluta, gekozen bij het aanmaken. Totalen en saldi staan in die valuta.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Heb je in een andere valuta betaald, kies die dan bij de uitgave en vul in wat het volgens je afschrift in de budgetvaluta was. Beide bedragen worden bewaard, en de koers ertussen verandert niet als de wisselkoersen veranderen. Heeft de reis al een koers voor die valuta, dan stelt het formulier een bedrag voor dat je kunt aanpassen.',
  'help.article.money-and-who-owes-what.currency.display':
    'Weergavevaluta voegt een tweede, geschat bedrag toe in een valuta die je zelf kiest, alleen voor jou. Een bedrag zonder vastgelegde koers is gemarkeerd als Niet omgerekend.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'De budgetvaluta wijzigen',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Alleen de eigenaar van de reis kan dat, op het tabblad Kosten. De eigenaar bevestigt één wisselkoers, en daarmee worden totalen en saldi omgerekend.',
  'help.article.money-and-who-owes-what.settle.heading': 'Afrekenen',
  'help.article.money-and-who-owes-what.settle.body':
    'Afrekenen stelt voor wie wie moet betalen zodat iedereen quitte staat. Saldi laat zien hoe iedereen ervoor staat.',
  'help.article.money-and-who-owes-what.settle.record':
    'Heeft iemand betaald, kies dan Afrekenen naast het voorstel, controleer de gegevens en leg de betaling vast. Kies voor elke andere betaling Betaling toevoegen.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Een betaling kun je niet bewerken. Klopt ze niet, verwijder ze dan en leg ze opnieuw vast.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Er wordt geen geld overgemaakt',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Een betaling vastleggen werkt alleen de saldi bij. Het geld maak je zelf over, bijvoorbeeld per bank of contant.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Wie de kosten kan wijzigen',
  'help.article.money-and-who-owes-what.roles.write':
    'Eigenaren en bewerkers van de reis kunnen uitgaven toevoegen, bewerken en verwijderen en betalingen vastleggen.',
  'help.article.money-and-who-owes-what.roles.read':
    'Kijkers, en leden van de werkruimte die de reis kunnen zien zonder eraan deel te nemen, kunnen de kosten lezen maar niet wijzigen. Bij een gearchiveerde reis kan niemand ze wijzigen tot ze is hersteld.',
  'help.article.getting-started.next.money.label':
    'Geld en wie wat moet betalen',
  'help.article.getting-started.next.money.description':
    'Leg kosten vast, verdeel ze en reken af.',
  'help.article.packing-lists.title': 'Paklijsten',
  'help.article.packing-lists.summary':
    'Maak paklijsten en to-do’s, vink ze af en kopieer een reis.',
  'help.article.packing-lists.intro':
    'Open een reis en kies Lijsten. Daar staan de paklijsten en to-do’s van de reis.',
  'help.article.packing-lists.packs.heading': 'Inpakken en to-do’s',
  'help.article.packing-lists.packs.add.title': 'Kies Nieuwe lijst',
  'help.article.packing-lists.packs.add.detail':
    'De knop staat bovenaan het tabblad Lijsten.',
  'help.article.packing-lists.packs.shape.title':
    'Bepaal waar de lijst voor is',
  'help.article.packing-lists.packs.shape.detail':
    'Geef de lijst een naam en kies de soort: Inpakken, Te doen, Boodschappen of Documenten. Laat bij Hoort bij de keuze Iedereen op de reis staan of kies één persoon.',
  'help.article.packing-lists.packs.items.title': 'Voeg items toe',
  'help.article.packing-lists.packs.items.detail':
    'Typ een item in het veld onder de lijst en druk op Enter. De knop naast het veld opent het volledige formulier, waar je een gewicht, groep of verantwoordelijke kiest.',
  'help.article.packing-lists.packs.groups':
    'Kies Groep toevoegen om items onder kopjes zoals Kleding te zetten. Een lege paklijst biedt ook Startset toevoegen, met veelgebruikte spullen om mee te beginnen.',
  'help.article.packing-lists.packs.templates':
    'Wil je een lijst opnieuw gebruiken, kies dan Opslaan als sjabloon in het menu. Iedereen in je werkruimte ziet het sjabloon, en Uit een sjabloon voegt daarmee een nieuwe lijst aan een reis toe.',
  'help.article.packing-lists.packs.roles.title': 'Wie lijsten kan wijzigen',
  'help.article.packing-lists.packs.roles.body':
    'De eigenaar en bewerkers van de reis kunnen lijsten wijzigen. Anderen die de reis zien, kunnen ze lezen. Bij een gearchiveerde reis kan niemand ze wijzigen tot de reis is hersteld.',
  'help.article.packing-lists.ticking.heading': 'Dingen afvinken',
  'help.article.packing-lists.ticking.body':
    'Vink het vakje naast een item aan als het is ingepakt of gedaan. Iedereen die de lijst opent, ziet hetzelfde vinkje, en de voortgangsbalk schuift mee.',
  'help.article.packing-lists.ticking.filters':
    'Nog te doen en Klaar filteren de items op hun vinkje. Gedeeld toont de lijsten voor iedereen op de reis, Van mij de lijsten die van jou zijn.',
  'help.article.packing-lists.ticking.all':
    'Het menu van een lijst heeft Alles afvinken, Alle vinkjes weghalen en Opnieuw instellen voor de volgende reis, waarbij de items blijven en de vinkjes verdwijnen.',
  'help.article.packing-lists.copy.heading': 'Een reis kopiëren',
  'help.article.packing-lists.copy.body':
    'Open bij Mijn reizen het menu van een reis en kies Kopiëren. Geef de kopie een naam, stel de datums in of kies Kopiëren zonder datums, en kies dan Reis kopiëren. Iedereen die een reis kan zien, kan die kopiëren, en de kopie is van die persoon.',
  'help.article.packing-lists.copy.carries':
    'Dagen, plaatsen, notities en lijsten gaan mee, behalve to-dolijsten. In een gekopieerde lijst is niets afgevinkt en niemand toegewezen.',
  'help.article.packing-lists.copy.stays.title': 'Wat achterblijft',
  'help.article.packing-lists.copy.stays.body':
    'Reserveringen, vervoer, verblijven, uitgaven, bestanden en de mensen op de reis worden niet gekopieerd.',
  'help.article.getting-started.next.packing.label': 'Paklijsten',
  'help.article.getting-started.next.packing.description':
    'Pak in, vink af en kopieer een reis.',
  'help.article.sharing-a-trip.title': 'Een reis delen',
  'help.article.sharing-a-trip.summary':
    'Voeg mensen toe aan een reis, kies wat ze mogen doen en bepaal wie de reis kan zien.',
  'help.article.sharing-a-trip.intro':
    'Delen, bovenaan een reis, opent het scherm Personen. Daar zie je wie er meegaat en wie de reis kan vinden.',
  'help.article.sharing-a-trip.members.heading': 'Reisleden en hun rollen',
  'help.article.sharing-a-trip.members.body':
    'Een reislid is iemand met een account die bij de reis hoort. Elk lid heeft één rol.',
  'help.article.sharing-a-trip.members.owner':
    'Eigenaar: kan alles wat een bewerker kan en wijzigt ook de gegevens van de reis, archiveert of verwijdert haar en beheert de personen.',
  'help.article.sharing-a-trip.members.editor':
    'Bewerker: wijzigt de planning en de kosten en doet mee aan het gesprek, de notities en de peilingen van de reis.',
  'help.article.sharing-a-trip.members.viewer':
    'Lezer: leest de reis, ook de kosten en het gesprek, maar wijzigt niets.',
  'help.article.sharing-a-trip.members.add':
    'Om iemand toe te voegen gaat een eigenaar naar Iemand toevoegen, zoekt een persoon uit de werkruimte, kiest een rol bij Doet mee als en daarna Aan de reis toevoegen.',
  'help.article.sharing-a-trip.members.change':
    'Een eigenaar kan de rol van een lid wijzigen of het lid uit de lijst verwijderen. Een reis kan meerdere eigenaren hebben.',
  'help.article.sharing-a-trip.members.link':
    'Een eigenaar kan ook een uitnodigingslink maken. Mensen uit de werkruimte die de link openen, kunnen meedoen als lezer of bewerker, nooit als eigenaar. Als de link wordt vervangen of uitgezet, werken eerder verstuurde kopieën niet meer.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Iemand buiten de werkruimte',
  'help.article.sharing-a-trip.members.workspace.body':
    'Alleen mensen uit je werkruimte kunnen reislid worden. Een eigenaar of beheerder van de werkruimte nodigt een nieuw persoon eerst uit bij Instellingen.',
  'help.article.sharing-a-trip.guests.heading': 'Gasten',
  'help.article.sharing-a-trip.guests.body':
    'Een gast is iemand die meereist en geen account heeft. Een gast is alleen een naam: die kan niet inloggen en krijgt geen meldingen.',
  'help.article.sharing-a-trip.guests.add':
    'Om een gast toe te voegen typt een eigenaar een naam bij Reizen met je mee en kiest Gast toevoegen. Twee gasten van een reis kunnen niet dezelfde naam hebben, en een reis heeft plaats voor 50 gasten.',
  'help.article.sharing-a-trip.guests.manage':
    'Een eigenaar kan een gast hernoemen of verwijderen. Doet die persoon later als lid mee, dan kan een eigenaar de gast samenvoegen met dat lid. Dit kan niet ongedaan worden gemaakt.',
  'help.article.sharing-a-trip.visibility.heading': 'Wie een reis kan zien',
  'help.article.sharing-a-trip.visibility.private':
    'Een nieuwe reis is privé: alleen de leden zien haar.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Onder Wie deze reis kan vinden kan een eigenaar Zichtbaar voor iedereen in de werkruimte aanzetten. Dan kan iedereen daar de reis openen en lezen, maar alleen eigenaren en bewerkers kunnen de planning wijzigen.',
  'help.article.sharing-a-trip.leaving.heading': 'Een reis verlaten',
  'help.article.sharing-a-trip.leaving.body':
    'Elk lid kan vertrekken: kies op het scherm Personen naast je naam Deze reis verlaten en bevestig.',
  'help.article.sharing-a-trip.leaving.private':
    'Wat je hebt toegevoegd, blijft in de reis. Een privéreis kun je niet meer openen, tenzij je opnieuw wordt toegevoegd. Is de reis zichtbaar voor de werkruimte, dan kun je haar nog lezen.',
  'help.article.sharing-a-trip.leaving.costs':
    'Vertrekken wist je aandeel in de kosten niet: je aandelen blijven staan en niet verrekend geld blijft in de saldo’s.',
  'help.article.sharing-a-trip.leaving.owner.title': 'De laatste eigenaar',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Een reis houdt altijd minstens één eigenaar. Ben jij de enige, maak dan eerst iemand anders eigenaar.',
  'help.article.getting-started.next.sharing.label': 'Een reis delen',
  'help.article.getting-started.next.sharing.description':
    'Voeg mensen toe, geef rollen en kies wie de reis ziet.',
  'help.article.your-account-and-security.title': 'Je account en beveiliging',
  'help.article.your-account-and-security.summary':
    'Je profiel, weergave en meldingen, inloggen en je werkruimte.',
  'help.article.your-account-and-security.intro':
    '‘Instellingen’ in het accountmenu bevat de opties voor je account en je werkruimte.',
  'help.article.your-account-and-security.profile.heading': 'Je profiel',
  'help.article.your-account-and-security.profile.body':
    '‘Profiel’ toont je naam, je e-mailadres en je rol in de werkruimte. Naam en e-mailadres komen van het account waarmee je inlogt.',
  'help.article.your-account-and-security.profile.regional':
    'Onder ‘Data, bedragen en eenheden’ kies je zelf je tijdzone, valuta, datumnotatie, eerste dag van de week en afstandseenheid. Wat op de standaard van de werkruimte blijft, volgt de werkruimte. Kies ‘Wijzigingen opslaan’ om je keuzes te bewaren.',
  'help.article.your-account-and-security.preferences.heading':
    'Taal, weergave en meldingen',
  'help.article.your-account-and-security.preferences.language':
    'Kies bij ‘Taal’ de taal waarin je het product leest. De keuze geldt alleen voor jou, op elk apparaat waarop je inlogt. Met ‘De werkruimte volgen’ ga je terug naar de taal van de werkruimte.',
  'help.article.your-account-and-security.preferences.appearance':
    'Bij ‘Weergave’ kun je:',
  'help.article.your-account-and-security.preferences.theme':
    'Het thema ‘Licht’, ‘Donker’ of ‘Systeem’ kiezen. ‘Systeem’ volgt je apparaat.',
  'help.article.your-account-and-security.preferences.layout':
    '‘Brede indeling’ aanzetten om de volle breedte van de app te gebruiken. Dit wordt alleen in deze browser bewaard.',
  'help.article.your-account-and-security.preferences.motion':
    '‘Beweging beperken’ aanzetten om animaties te beperken.',
  'help.article.your-account-and-security.preferences.map':
    'Bij ‘Kaartstijl’ de kaart voor de planner en de atlas kiezen.',
  'help.article.your-account-and-security.preferences.codes':
    '‘Bevestigingscodes verbergen tot ik erom vraag’ aanzetten, zodat bevestigingscodes bij reserveringen en vervoer verborgen blijven tot je er een aanklikt of aantikt.',
  'help.article.your-account-and-security.preferences.notifications':
    'Bij ‘Meldingen’ heeft elk soort gebeurtenis eigen schakelaars, waaronder ‘In de app’ en ‘E-mail’. Ze gelden alleen voor jou: er een uitzetten verandert wat je te horen krijgt, niet wat er gebeurt.',
  'help.article.your-account-and-security.security.heading':
    'Inloggen en beveiliging',
  'help.article.your-account-and-security.security.body':
    '‘Beveiliging’ laat zien of je e-mailadres geverifieerd is en hoe je inlogt.',
  'help.article.your-account-and-security.security.password':
    'Kies voor een nieuw wachtwoord ‘Wachtwoord wijzigen’ en daarna ‘Vraag een nieuwe link aan’. Je krijgt per e-mail een link die één keer werkt en na een uur verloopt.',
  'help.article.your-account-and-security.security.two-factor':
    '‘Tweestapsverificatie’ vraagt een code uit een authenticator-app als je met e-mail en wachtwoord inlogt. Kies ‘Aanzetten’, bevestig je wachtwoord, voeg de installatiesleutel toe aan de app en voer de getoonde code in.',
  'help.article.your-account-and-security.security.passkeys':
    'Bij ‘Toegangssleutels beheren’ voeg je passkeys toe, hernoem en verwijder je ze. Ermee log je in met je vingerafdruk, je gezicht of een beveiligingssleutel.',
  'help.article.your-account-and-security.security.backup.title':
    'Bewaar je back-upcodes',
  'help.article.your-account-and-security.security.backup.body':
    'Als je tweestapsverificatie aanzet, krijg je back-upcodes die alleen dan getoond worden. Elke code werkt één keer als je je authenticator-app niet kunt gebruiken.',
  'help.article.your-account-and-security.security.sessions':
    '‘Uitloggen’ beëindigt de sessie in deze browser; andere apparaten blijven ingelogd. Kies ‘Andere apparaten afmelden’, als dat wordt aangeboden, om die uit te loggen.',
  'help.article.your-account-and-security.workspace.heading': 'Je werkruimte',
  'help.article.your-account-and-security.workspace.body':
    'Een werkruimte heeft eigen reizen, plekken en mensen. Hoor je bij meer dan één, dan wissel je in het accountmenu.',
  'help.article.your-account-and-security.workspace.settings':
    '‘Werkruimte’ onder ‘Instellingen’ toont de leden en hun rollen, de gebruikte plaatsen en openstaande uitnodigingen. Onder ‘Gedeelde standaarden’ stelt een eigenaar of beheerder van de werkruimte de valuta, taal, tijdzone, datumnotatie, eerste dag van de week en afstandseenheid in waarmee leden beginnen.',
  'help.article.your-account-and-security.workspace.invite':
    'Om iemand uit te nodigen opent een eigenaar of beheerder ‘Beheer’ in het accountmenu en daarna ‘Leden’.',
  'help.article.your-account-and-security.workspace.leave':
    'Wil je vertrekken, kies dan ‘Werkruimte verlaten’ naast je naam in de ledenlijst en bevestig. Je verliest de toegang tot de werkruimte. Je account blijft bestaan, net als de reizen en kostenposten van de werkruimte.',
  'help.article.your-account-and-security.workspace.owner.title':
    'De laatste eigenaar',
  'help.article.your-account-and-security.workspace.owner.body':
    'Een werkruimte houdt altijd minstens één eigenaar. Ben jij de enige, dan kun je niet vertrekken.',
  'help.article.getting-started.next.account.label':
    'Je account en beveiliging',
  'help.article.getting-started.next.account.description':
    'Stel taal en thema in, beheer hoe je inlogt en bekijk je werkruimte.',
  'help.article.keyboard-shortcuts.title': 'Sneltoetsen',
  'help.article.keyboard-shortcuts.summary':
    'De toetsen die werken als je in een gesprek schrijft, dingen verplaatst in de planner en de kaart en de lijsten gebruikt.',
  'help.article.keyboard-shortcuts.intro':
    'Dit zijn alle sneltoetsen van het product. Geen enkele werkt overal: elke geldt alleen waar die beschreven staat.',
  'help.article.keyboard-shortcuts.conv.heading': 'Schrijven in een gesprek',
  'help.article.keyboard-shortcuts.conv.body':
    'In het berichtvak van een gesprek, op een apparaat met muis of trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Verstuurt het bericht.',
  'help.article.keyboard-shortcuts.conv.line': 'Voegt een nieuwe regel toe.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Annuleert terwijl je een bericht bewerkt of erop antwoordt.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Op een touchscreen voegt Enter een regel toe. Gebruik de verzendknop om te versturen.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Dingen verplaatsen in de planner',
  'help.article.keyboard-shortcuts.planner.body':
    'Elke stop, notitie en transportregel van een dag heeft een greep om te herschikken. Met een greep in focus:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Pakt het item op en laat het, zolang je het vasthoudt, vallen op de dag waarboven het hangt. Enter doet hetzelfde.',
  'help.article.keyboard-shortcuts.planner.move':
    'Verplaatst het vastgehouden item omhoog en omlaag in de route en over dagen heen.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Zet het vastgehouden item terug waar het was.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Als er niets wordt vastgehouden, stopt eerst het plaatsen van een speld op de kaart en wist daarna de selectie.',
  'help.article.keyboard-shortcuts.map.heading': 'De kaart en de lijsten',
  'help.article.keyboard-shortcuts.map.list':
    'In de atlas is de lijst met landen één stop voor de Tab-toets. Met een land in de lijst in focus:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Gaat omhoog en omlaag door de lijst, één land per keer.',
  'help.article.keyboard-shortcuts.map.page':
    'Gaat vijf landen omhoog. Page Down gaat er vijf omlaag.',
  'help.article.keyboard-shortcuts.map.home':
    'Gaat naar het eerste land. End gaat naar het laatste.',
  'help.article.keyboard-shortcuts.map.type':
    'Het begin van een landnaam typen springt naar dat land.',
  'help.article.keyboard-shortcuts.map.bars':
    'Het categoriefilter boven een kaart en de bediening van de kaart zijn werkbalken. Met een knop daarin in focus:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Gaat tussen de knoppen: langs het filter, of omhoog en omlaag door de bediening.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Gaat naar de eerste knop. End gaat naar de laatste.',
  'help.article.getting-started.next.shortcuts.label': 'Sneltoetsen',
  'help.article.getting-started.next.shortcuts.description':
    'Zie welke toetsen voor je schrijven, verplaatsen en bladeren.',
  'help.article.plans-and-billing.title': 'Abonnementen en betaling',
  'help.article.plans-and-billing.summary':
    'Lees het abonnement en de limieten van je werkruimte, wissel van abonnement en beheer de betaling.',
  'help.article.plans-and-billing.intro':
    'Een abonnement hoort bij een werkruimte, niet bij een persoon. Alles hier staat op het scherm ‘Facturering’ in Instellingen.',
  'help.article.plans-and-billing.read.heading':
    'Je abonnement en de limieten lezen',
  'help.article.plans-and-billing.read.body':
    'Bovenaan het scherm staat het huidige abonnement en of het wordt verlengd of eindigt. Daaronder laat het gebruik zien hoeveel van elke limiet de werkruimte heeft gebruikt: leden, reizen, opslag en plaatsen.',
  'help.article.plans-and-billing.read.live':
    'Het gebruik wordt live geteld en volgt het abonnement dat nu geldt. Een meter meldt wanneer de limiet op is en wanneer het abonnement geen limiet heeft.',
  'help.article.plans-and-billing.read.role.title':
    'Alleen eigenaren en beheerders kunnen iets wijzigen',
  'help.article.plans-and-billing.read.role.body':
    'Als je lid van de werkruimte bent, kun je het scherm ‘Facturering’ lezen maar niet wijzigen.',
  'help.article.plans-and-billing.change.heading': 'Van abonnement wisselen',
  'help.article.plans-and-billing.change.interval.title':
    'Maandelijks of jaarlijks kiezen',
  'help.article.plans-and-billing.change.interval.detail':
    'Gebruik de schakelaar ‘Facturatieritme’ boven de abonnementen.',
  'help.article.plans-and-billing.change.members.title': 'De leden instellen',
  'help.article.plans-and-billing.change.members.detail':
    'Kies bij een abonnement dat per lid wordt gefactureerd eerst het aantal leden. Het mag niet lager zijn dan het aantal mensen in de werkruimte.',
  'help.article.plans-and-billing.change.choose.title': 'Het abonnement kiezen',
  'help.article.plans-and-billing.change.choose.detail':
    'Druk op de knop bij het abonnement dat je wilt. Afhankelijk van de wijziging ga je naar Polar om te betalen, of de wijziging wordt toegepast en kom je hier terug.',
  'help.article.plans-and-billing.change.confirm':
    'Het scherm bevestigt dan het nieuwe abonnement, of meldt dat de wijziging gepland is en wanneer die ingaat. Wacht het nog, gebruik dan ‘Vernieuwen’.',
  'help.article.plans-and-billing.change.code':
    'Heb je een actiecode? Open ‘Heb je een promotiecode?’ boven de abonnementen en voer hem in. Hij geldt vanaf je volgende verlenging.',
  'help.article.plans-and-billing.pay.heading': 'De betaling beheren',
  'help.article.plans-and-billing.pay.body':
    '‘Facturatie beheren’ opent het factureringsportaal van Polar, onze betaalprovider. Je kaart, factuuradres en bonnen beheer je daar, en daar zeg je ook op.',
  'help.article.plans-and-billing.pay.none':
    'Zolang een werkruimte geen betaald abonnement heeft gekozen, is er geen factureringsprofiel en staat ‘Facturatie beheren’ uit. Een betaald abonnement kiezen maakt er een aan.',
  'help.article.plans-and-billing.pay.orders':
    '‘Bestellingen’, lager op het scherm, toont de bestellingen van de werkruimte, nieuwste eerst.',
  'help.article.plans-and-billing.pay.failed':
    'Is de laatste betaling niet gelukt, dan staat dat in het abonnementsblok bovenaan. Werk je kaart bij in het portaal.',
  'help.article.getting-started.next.billing.label': 'Abonnementen en betaling',
  'help.article.getting-started.next.billing.description':
    'Lees je abonnement en de limieten, wissel van abonnement en beheer de betaling.',
} satisfies TranslationOf<typeof En>

export default messages
