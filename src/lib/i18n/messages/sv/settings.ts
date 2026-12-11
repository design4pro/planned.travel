/**
 * Everything the settings module says, in Swedish.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Two senses of one English word.** `plan` is "abonnemang" when it is
 * something a workspace pays for and "dagsplan" when it is the itinerary; the
 * settings module only ever means the first. `Workspace` is "arbetsyta",
 * `seat` is "plats", `quota` is "kvot".
 *
 * **The three plan names are words, not proper nouns.** English calls them
 * Free, Solo and Crew; Swedish reads "Gratis", "Enskild" and "Grupp". What is
 * stable across languages is the plan *id* in `src/lib/plans.ts`, which the
 * invoice and Polar carry and no reader ever sees.
 *
 * **Two things Swedish must not borrow from English.** Currency names are lower
 * case, and "mile" is not "mil": a Swedish mil is ten kilometres, so the
 * imperial unit has to say "engelska mil" or the distance setting means the
 * opposite of what it says.
 *
 * **Plural.** `Intl.PluralRules('sv')` reports `one` and `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Versionshistorik',
  'nav.releases.hint': 'Se vad som har förbättrats',
  'releases.title': 'Versionshistorik',
  'releases.description':
    'Förbättringar och rättningar som har släppts i planned.travel.',
  'releases.version': 'Utgåva {version}',
  'releases.shipped': 'Släppt {date}',
  'releases.updated': 'Anteckningar uppdaterade {date}',
  'releases.features': 'Förbättringar',
  'releases.fixes': 'Rättningar',
  'releases.empty.title': 'Inga versionsanteckningar ännu',
  'releases.empty.body': 'Publicerade förbättringar och rättningar visas här.',
  'releases.error': 'Versionshistoriken kunde inte laddas. Försök igen.',
  'releases.olderError':
    'Äldre versioner kunde inte laddas. Din nuvarande lista finns kvar.',
  'releases.retry': 'Försök igen',
  'releases.loading': 'Laddar versionshistorik…',
  'releases.older': 'Visa äldre versioner',
  'releases.fallback': 'Dessa anteckningar finns på engelska.',
  'releases.loaded': {
    one: 'Inlästa äldre versioner: {value}.',
    other: 'Inlästa äldre versioner: {value}.',
  },

  'workspace.invite.invite': 'Bjud in',
  'workspace.invite.resend': 'Skicka igen',
  'workspace.invite.revoke': 'Återkalla',
  'workspace.invite.confirm': 'Återkalla inbjudan',
  'workspace.invite.expired': 'Utgången',
  'workspace.invite.by': 'Inbjuden av {name}',
  'workspace.invite.sent': 'Inbjudan skickad',
  'workspace.invite.revoked': 'Inbjudan återkallad',
  'workspace.invite.delivery':
    'Inbjudan sparad, men mejlet kunde inte skickas. Skicka igen.',
  'workspace.invite.duplicate': 'En inbjudan väntar redan. Skicka igen.',
  'workspace.invite.existing': 'Personen är redan medlem i arbetsytan.',
  'workspace.invite.failed':
    'Inbjudan är inte tillgänglig. Uppdatera listan och försök igen.',
  'workspace.invite.reload': 'Uppdatera inbjudningar',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Konto',
  'page.title': 'Inställningar',
  'page.description':
    'Allt om dig, din arbetsyta och hur planned.travel beter sig',
  'page.error': 'Inställningarna lästes inte in',

  'nav.label': 'Avsnitt i inställningarna',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Du, och hur datum och belopp läses',
  'nav.language': 'Språk',
  'nav.language.hint': 'Språket som varje skärm talar',
  'nav.appearance': 'Utseende',
  'nav.appearance.hint': 'Tema, rörelse och kartan',
  'nav.security': 'Säkerhet',
  'nav.security.hint': 'Lösenord, tvåstegskoder, nycklar',
  'nav.notifications': 'Aviseringar',
  'nav.notifications.hint': 'Inkorg, mejl och telefon',
  'nav.workspace': 'Arbetsyta',
  'nav.workspace.hint': 'Medlemmar och förval',
  'nav.admin': 'Arbetsytans konsol',
  'nav.admin.hint': 'Medlemmar, inbjudningar och senaste aktivitet',
  'nav.billing': 'Fakturering',
  'nav.billing.hint': 'Abonnemang, medlemmar och fakturor',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Spara ändringarna',
  'error.retryBody':
    'Ingenting gick förlorat. Kontrollera din uppkoppling och försök igen.',
  'role.owner': 'Ägare',
  'role.admin': 'Administratör',
  'role.member': 'Medlem',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Arbetsytans förval — {value}',
  'regional.currency.AUD': 'australisk dollar',
  'regional.currency.CAD': 'kanadensisk dollar',
  'regional.currency.CHF': 'schweizisk franc',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'brittiskt pund',
  'regional.currency.JPY': 'japansk yen',
  'regional.currency.PLN': 'polsk zloty',
  'regional.currency.SEK': 'svensk krona',
  'regional.currency.USD': 'amerikansk dollar',
  'regional.distance.metric': 'Kilometer',
  'regional.distance.imperial': 'Engelska mil',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Din profil lästes inte in',
  'profile.account.title': 'Ditt konto',
  'profile.account.description':
    'Namn och mejladress kommer från kontot du loggar in med.',
  'profile.email.verified': 'Mejladressen är bekräftad',
  'profile.email.unverified': 'Mejladressen är inte bekräftad',
  'profile.twoFactor.on': 'Tvåstegsverifiering på',
  'profile.figure.workspace': 'Arbetsyta',
  'profile.figure.role': 'Roll',
  'profile.figure.joined': 'Medlem sedan',
  'profile.figure.joinedUnknown': 'Inte noterat',
  'profile.regional.title': 'Datum, pengar och enheter',
  'profile.regional.description':
    'De här går före arbetsytans förval, men bara för dig. Det som står kvar på förvalet följer arbetsytan.',
  'profile.regional.saving': 'Dina inställningar sparas',
  'profile.regional.saved': 'Dina inställningar är sparade',
  'profile.regional.saveFailed': 'Dina inställningar sparades inte',
  'profile.language.label': 'Språk',
  'profile.language.hint':
    'Väljs på en egen skärm, där varje språk står i sin egen skrift.',
  'profile.language.action': 'Ändra',
  'profile.timezone.label': 'Tidszon',
  'profile.timezone.hint': 'Avgångs- och ankomsttider mäts mot den.',
  'profile.currency.label': 'Valuta',
  'profile.currency.hint':
    'Nya resor börjar i den här valutan; varje resa får avvika.',
  'profile.dateFormat.label': 'Datumformat',
  'profile.weekStart.label': 'Veckan börjar på',
  'profile.weekStart.hint':
    'Gäller varje kalender, även årsrutan för semestern.',
  'profile.distance.label': 'Avstånd',

  /* --------------------------------------------------------------- language */
  'language.error': 'Dina språkinställningar lästes inte in',
  'language.section.title': 'Språk',
  'language.section.description':
    'Varje skärm, varje knapp och varje datum läses på det språk du väljer här — tjugotre stycken, vart och ett i sin egen skrift.',
  'language.label': 'Välj ett språk',
  'language.followWorkspace': 'Följ arbetsytan',
  'language.state.yours': 'Ditt språk',
  'language.state.workspace': 'Bestäms av arbetsytan',
  'language.state.hint.override':
    'Ditt eget val. Det gäller bara dig, på varje enhet du loggar in från.',
  'language.state.hint.workspace':
    'Du har inte valt något eget språk, så du läser det arbetsytan står på. En ägare eller administratör ändrar det under Arbetsyta.',
  'language.saved': 'planned.travel talar nu {language}',
  'language.saveFailed': 'Ditt språk ändrades inte',
  'language.saveFailedBody':
    'Ingenting gick förlorat och du läser fortfarande {language}. Kontrollera din uppkoppling och välj sedan igen.',
  'language.reload.title': 'Ditt språk är sparat',
  'language.reload.body':
    'Den här sidan hann inte byta till {language}. Ladda om den för att läsa produkten på ditt nya språk.',
  'language.sample.title': 'Så kommer datum och tal att läsas',
  'language.sample.description':
    'Samma tre värden, skrivna som det här språket skriver dem.',
  'language.sample.date': 'Ett datum',
  'language.sample.number': 'Ett tal',
  'language.sample.money': 'Ett belopp',
  'language.legal':
    'Villkoren och integritetspolicyn finns bara på engelska. Allt annat i produkten är översatt.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Sidlayout',
  'appearance.layout.label': 'Bred layout',
  'appearance.layout.hint':
    'Använd appens fulla bredd och placera panelens widgetar i höjd med nästa resa. Sparas bara i den här webbläsaren.',
  'appearance.error': 'Utseendet lästes inte in',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'Båda temana är formgivna, inte omvända. Ta det du läser bekvämast i.',
  'appearance.theme.light': 'Ljust',
  'appearance.theme.lightHint': 'Varmt papper, hela dagen',
  'appearance.theme.dark': 'Mörkt',
  'appearance.theme.darkHint': 'Varmt kol, aldrig svart',
  'appearance.theme.system': 'Automatiskt',
  'appearance.theme.systemHint': 'Följ enheten',
  'appearance.theme.showing': 'Just nu visas den {palette} paletten.',
  'appearance.theme.showingSystem':
    'Just nu visas den {palette} paletten, efter din enhet.',
  'appearance.palette.light': 'ljusa',
  'appearance.palette.dark': 'mörka',
  'appearance.motion.title': 'Rörelse och kartor',
  'appearance.motion.label': 'Dämpa rörelse',
  'appearance.motion.hint':
    'Kortar ned inledande animationer till en enkel toning. Ditt operativsystems egen inställning följs alltid ändå.',
  'appearance.map.label': 'Kartstil',
  'appearance.map.hint': 'Bakgrundskartan i planeraren och på världskartan.',
  'appearance.map.workspace': 'Följ arbetsytan',
  'appearance.map.workspaceHint': 'Det som arbetsytans ägare har valt.',
  'appearance.map.auto': 'Automatisk',
  'appearance.map.autoHint': 'Följer ditt ljusa eller mörka tema.',
  'appearance.map.paper': 'Papper',
  'appearance.map.paperHint': 'Varm och ljus, oavsett tema.',
  'appearance.map.charcoal': 'Kol',
  'appearance.map.charcoalHint': 'Varm och mörk, oavsett tema.',
  'appearance.map.quiet': 'Lugn',
  'appearance.map.quietHint': 'Utan gatunamn, så syns dina nålar först.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'På en delad skärm',
  'appearance.privacy.codesLabel': 'Dölj bekräftelsekoder tills jag ber om dem',
  'appearance.privacy.codesHint':
    'Bokningsreferenser och bekräftelsenummer förblir dolda i bokningsvyn och bland transporterna tills du klickar eller trycker på dem, och döljs igen när du går vidare. Priser döljs aldrig.',
  'appearance.saveFailed': 'Den ändringen sparades inte',
  'appearance.saveFailedBody':
    'Här syns den, men inte på nästa enhet du loggar in från.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Säkerheten lästes inte in',
  'security.unverified.title': 'Din mejladress är inte bekräftad än',
  'security.unverified.body':
    'Nya lösenord och reseinbjudningar går till {email}. Bekräftelsen är beviset på att adressen är din.',
  'security.unverified.action': 'Skicka länken igen',
  'security.signin.title': 'Inloggning',
  'security.signin.description':
    'Hur du visar att det är du. Tvåstegsverifiering och lösenordsnycklar är båda starkare än ett lösenord ensamt.',
  'security.email.label': 'Mejladress',
  'security.email.verified': 'Bekräftad',
  'security.email.unverified': 'Obekräftad',
  'security.password.label': 'Lösenord',
  'security.password.hint':
    'Byt det när du vill — du får en engångslänk i stället för en fråga om det gamla.',
  'security.password.action': 'Byt lösenord',
  'security.twoFactor.label': 'Tvåstegsverifiering',
  'security.twoFactor.onHint':
    'En kod från appen efterfrågas vid inloggning med e-post och lösenord, om du inte litar på webbläsaren.',
  'security.twoFactor.offHint':
    'Lägg en sexsiffrig kod från en autentiseringsapp ovanpå lösenordet.',
  'security.twoFactor.on': 'På',
  'security.twoFactor.off': 'Av',
  'security.twoFactor.manage': 'Hantera',
  'security.twoFactor.enable': 'Slå på',
  'security.passkeys.label': 'Lösenordsnycklar',
  'security.passkeys.hint':
    'Logga in med fingeravtryck, ansiktslås eller en säkerhetsnyckel i stället för att skriva något.',
  'security.passkeys.action': 'Hantera lösenordsnycklar',
  'security.session.title': 'Den här sessionen',
  'security.session.description': 'Webbläsaren du läser det här i.',
  'security.session.label': 'Inloggad som',
  'security.session.expires': 'Går ut {date}',
  'security.session.expiresSoon': 'snart',
  'security.session.noExpiry': 'Ingen sluttid noterad',
  'security.signOut.label': 'Logga ut',
  'security.signOut.hint':
    'Avslutar den här sessionen och tar dig till inloggningen. Andra enheter förblir inloggade.',
  'security.signOut.pending': 'Du loggas ut',
  'security.signOut.failed': 'Du loggades inte ut',
  'security.signOut.failedBody': 'Kontrollera din uppkoppling och försök igen.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Inställningarna för aviseringar lästes inte in',
  'notifications.title': 'Aviseringar',
  'notifications.description':
    'Varje reglage gäller bara dig. Att slå av ett stoppar aldrig själva händelsen — bara att vi berättar om den.',
  'notifications.caption': 'Vilka aviseringar som når vilken kanal',
  'notifications.event': 'Händelse',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Den inställningen sparades inte',
  'notifications.saveFailedBody':
    'Reglaget står som förut igen. Kontrollera din uppkoppling och försök igen.',
  'notifications.channel.in_app': 'I appen',
  'notifications.channel.in_app.hint': 'Klockan i överkanten',
  'notifications.channel.email': 'E-post',
  'notifications.channel.email.hint': 'Till adressen du loggar in med',
  'notifications.channel.push': 'Mobil',
  'notifications.channel.push.hint': 'På enheter där du har tillåtit det',
  'notifications.event.trip.invited': 'Reseinbjudningar',
  'notifications.event.trip.invited.hint':
    'Någon lägger till dig på en resa hen planerar.',
  'notifications.event.trip.updated': 'Ändringar i planen',
  'notifications.event.trip.updated.hint':
    'En dag, ett stopp eller ett datum flyttas på en resa du är med på.',
  'notifications.event.trip.starting_soon': 'Påminnelser före avresa',
  'notifications.event.trip.starting_soon.hint':
    'En knuff dagarna innan en resa börjar.',
  'notifications.event.reservation.reminder': 'Påminnelser om bokningar',
  'notifications.event.reservation.reminder.hint':
    'Ett boende, ett bord eller en biljett närmar sig.',
  'notifications.event.expense.added': 'Nya utgifter',
  'notifications.event.expense.added.hint':
    'Någon för in pengar som lagts ut på en gemensam resa.',
  'notifications.event.expense.settled': 'Reglerade belopp',
  'notifications.event.expense.settled.hint':
    'Ett belopp du var del av har betalats.',
  'notifications.event.list.assigned': 'Tilldelade punkter',
  'notifications.event.list.assigned.hint':
    'Något på en packlista eller att göra-lista blir ditt.',
  'notifications.event.collab.message': 'Samtalet om resan',
  'notifications.event.collab.message.hint':
    'Nya meddelanden på en resa du är med på.',
  'notifications.event.organization.invited': 'Inbjudningar till arbetsytor',
  'notifications.event.organization.invited.hint':
    'Du bjuds in till en arbetsyta.',

  'notifications.event.billing.plan_changed': 'Abonnemangsändringar',
  'notifications.event.billing.plan_changed.hint':
    'Din arbetsyta byter abonnemang.',
  'notifications.event.billing.invoice_paid': 'Betalningskvitton',
  'notifications.event.billing.invoice_paid.hint':
    'En faktura för din arbetsyta har betalats.',
  'notifications.event.billing.payment_failed': 'Betalningsproblem',
  'notifications.event.billing.payment_failed.hint':
    'En betalning för din arbetsyta gick inte igenom.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Arbetsytan lästes inte in',
  'workspace.summary.description': 'Abonnemanget {plan} · skapad {date}',
  'workspace.summary.createdRecently': 'nyligen',
  'workspace.summary.billingAction': 'Abonnemang och betalning',
  'workspace.seats.label': 'Använda platser',
  'workspace.seats.value': '{used} av {limit}',
  'workspace.seats.note':
    'Obesvarade inbjudningar räknas mot era platser, så en arbetsyta kan aldrig ta fler än abonnemanget betalar för.',
  'workspace.seatsFull.title': 'Alla platser i det här abonnemanget är tagna',
  'workspace.seatsFull.body':
    '{members} och {invitations} fyller alla {limit} platser.',
  'workspace.seatsFull.action': 'Lägg till platser',
  'workspace.members.count': {
    one: '{value} medlem',
    other: '{value} medlemmar',
  },
  'workspace.invitations.count': {
    one: '{value} obesvarad inbjudan',
    other: '{value} obesvarade inbjudningar',
  },
  'workspace.members.title': 'Medlemmar',
  'workspace.members.description':
    'Alla som ser resorna, pengarna och filerna i den här arbetsytan.',
  'workspace.members.tableLabel': 'Medlemmar i den här arbetsytan',
  'workspace.members.person': 'Namn',
  'workspace.members.role': 'Roll',
  'workspace.members.joined': 'Med sedan',
  'workspace.invitations.title': 'Inbjudningar',
  'workspace.invitations.description':
    'Personer som är inbjudna men inte har anslutit än.',
  'workspace.invitations.emptyTitle': 'Inga obesvarade inbjudningar',
  'workspace.invitations.emptyBody':
    'Alla som bjudits in till den här arbetsytan är redan med.',
  'workspace.invitations.expires': 'Går ut {date}',
  'workspace.invitations.expiresSoon': 'snart',
  'workspace.defaults.title': 'Gemensamma förval',
  'workspace.defaults.description':
    'Vad en ny resa och en ny medlem börjar med. Var och en får gå förbi det i sin egen profil.',
  'workspace.defaults.readOnly': 'Skrivskyddat',
  'workspace.defaults.saving': 'Förvalen sparas',
  'workspace.defaults.saved': 'Arbetsytans förval är sparade',
  'workspace.defaults.saveFailed': 'Förvalen sparades inte',
  'workspace.defaults.saveFailedBody':
    'Bara en ägare eller administratör får ändra dem. Kontrollera din uppkoppling och försök sedan igen.',
  'workspace.currency.label': 'Standardvaluta',
  'workspace.currency.hint': 'Nya resor budgeteras i den.',
  'workspace.language.label': 'Språk',
  'workspace.language.hint':
    'Vad en medlem läser som inte har valt något eget språk.',
  'workspace.timezone.label': 'Tidszon',
  'workspace.dateFormat.label': 'Datumformat',
  'workspace.weekStart.label': 'Veckan börjar på',
  'workspace.distance.label': 'Avstånd',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Faktureringen lästes inte in',
  'billing.loading': 'Abonnemanget och kvittona läses in',
  'billing.status.none': 'Inget abonnemang',
  'billing.status.trialing': 'Provperiod',
  'billing.status.active': 'Aktivt',
  'billing.status.past_due': 'Betalningen gick inte igenom',
  'billing.status.unpaid': 'Obetalt',
  'billing.status.paused': 'Pausat',
  'billing.status.canceled': 'Uppsagt',
  'billing.status.incomplete': 'Ofullständigt',
  'billing.status.incomplete_expired': 'Utgånget',

  'billing.return.pending': 'Kontrollerar planändringen',
  'billing.return.checking': 'Kontrollerar faktureringsstatus',
  'billing.return.confirmed': 'Planen är bekräftad',
  'billing.return.scheduled': 'Planändringen är schemalagd',
  'billing.return.delayed': 'Bekräftelsen tar längre tid',
  'billing.return.body':
    'Uppdatera för att kontrollera igen. Kontakta supporten om ändringen förblir obekräftad.',
  'billing.return.scheduledBody':
    'Ändringen träder i kraft {date}. Din nuvarande plan gäller tills dess. Detta bekräftar inte ändringar av antalet platser.',

  'billing.checkout.cancelledTitle': 'Betalningen avbröts',
  'billing.checkout.cancelledBody':
    'Ingenting drogs och ditt abonnemang är oförändrat.',
  'billing.portal.backTitle': 'Tillbaka från Polar',
  'billing.portal.backBody':
    'Det du ändrade där landar här så fort Polar bekräftar det.',
  'billing.refresh': 'Uppdatera',
  'billing.readOnly.title': 'Du är medlem i den här arbetsytan',
  'billing.readOnly.body':
    'Bara en ägare eller administratör kan ändra abonnemanget. Allt nedanför kan du bara läsa.',

  'billing.hero.label': 'Nuvarande abonnemang',
  'billing.hero.endsAtPeriod': 'Upphör vid periodens slut',
  'billing.hero.perYear': '/ år',
  'billing.hero.perMonth': '/ månad',
  'billing.hero.freeAllowance': '{trips} resor, en resenär',
  'billing.hero.perSeatLine': '{seats} medlemmar × {price}',
  'billing.hero.singleTraveller': 'En resenär',
  'billing.price.free': 'Gratis',
  'billing.provider.opening': 'Polar öppnas',
  'billing.renewal.trialEndsToday':
    'Din testperiod slutar i dag. Den första debiteringen följer om du inte avbryter innan.',
  'billing.renewal.trialEndsIn': {
    one: 'Din testperiod slutar om {value} dag, sedan följer den första debiteringen om du inte avbryter innan.',
    other:
      'Din testperiod slutar om {value} dagar, sedan följer den första debiteringen om du inte avbryter innan.',
  },
  'billing.renewal.trialEnded': 'Din provperiod är slut.',
  'billing.renewal.endsNoDate':
    'Det här abonnemanget ska upphöra och förnyas inte.',
  'billing.renewal.endsOn':
    'Det här abonnemanget upphör den {date}. Ingenting raderas — de betalda modulerna låses bara.',
  'billing.renewal.pastDue':
    'Den senaste betalningen gick inte igenom. Uppdatera kortet så att de betalda modulerna blir kvar.',
  'billing.renewal.unpaid':
    'Det här abonnemanget är obetalt och de betalda modulerna är låsta.',
  'billing.renewal.paused':
    'Det här abonnemanget är pausat. Återuppta det när du vill ge dig ut igen.',
  'billing.renewal.lapsed':
    'Välj ett abonnemang nedan för att låsa upp bokningar och dagboken igen.',
  'billing.renewal.incomplete':
    'Polar väntar fortfarande på att den här betalningen ska bekräftas.',
  'billing.renewal.free':
    'Två resor åt gången, på huset. Byt upp dig när du växer ur det.',
  'billing.renewal.auto': 'Förnyas automatiskt.',
  'billing.renewal.renewsOn': 'Förnyas den {date}.',

  'billing.usage.title': 'Användning',
  'billing.usage.description':
    'Räknas direkt, så ingen mätare blir gammal. Gränserna följer det abonnemang som gäller just nu.',
  'billing.quota.seats': 'Medlemmar',
  'billing.quota.trips': 'Resor',
  'billing.quota.storageBytes': 'Lagring',
  'billing.quota.unlimited': 'Obegränsat',
  'billing.quota.places': 'Platser',
  'billing.quota.placesHint': 'Över alla resor i den här arbetsytan',
  'billing.quota.exhausted.places': 'Kvoten för platser är förbrukad',
  'billing.quota.over.places': 'Gränsen för platser överskrids med {value}',
  'billing.quota.noLimit': 'Ingen gräns i det här abonnemanget',
  'billing.quota.used': '{quota} använt',
  'billing.quota.value': '{used} av {limit}',
  'billing.quota.over.seats': {
    one: '{value} plats över gränsen i det här abonnemanget',
    other: '{value} platser över gränsen i det här abonnemanget',
  },
  'billing.quota.over.trips': {
    one: '{value} reseplats över gränsen i det här abonnemanget',
    other: '{value} reseplatser över gränsen i det här abonnemanget',
  },
  'billing.quota.over.storage': '{value} över gränsen i det här abonnemanget',
  'billing.quota.exhausted.seats':
    'Alla platser i det här abonnemanget är tagna',
  'billing.quota.exhausted.trips':
    'Alla reseplatser i det här abonnemanget används',
  'billing.quota.exhausted.storage': 'Lagringen i det här abonnemanget är full',
  'billing.quota.left': '{value} kvar',

  'billing.plans.title': 'Abonnemang',
  'billing.plans.description':
    'Byt abonnemang när du vill. Uppåt räknas av per dag; nedåt väntar bytet tills perioden du betalat för är slut.',
  'billing.interval.label': 'Betalningsintervall',
  'billing.interval.monthly': 'Månadsvis',
  'billing.interval.yearly': 'Årsvis',
  'billing.plan.free.name': 'Gratis',
  'billing.plan.free.tagline': 'Planera dina två nästa resor',
  'billing.plan.free.feature.trips':
    'Två resor åt gången och upp till 150 platser',
  'billing.plan.free.feature.itinerary': 'Dagsplan och karta, dag för dag',
  'billing.plan.free.feature.lists': 'Packlistor och enkla budgetar',
  'billing.plan.free.feature.atlas':
    'Världskartan som håller reda på var du varit',
  'billing.plan.solo.name': 'Enskild',
  'billing.plan.solo.tagline': 'För resenären som planerar varje detalj själv',
  'billing.plan.solo.feature.trips': 'Obegränsat med resor och platser',
  'billing.plan.solo.feature.modules':
    'Alla planeringsmoduler — bokningar, dagbok, budgetar, packning',
  'billing.plan.solo.feature.storage': '5 GB för foton och dokument',
  'billing.plan.solo.feature.export': 'Export till pdf och kalender',
  'billing.plan.crew.name': 'Grupp',
  'billing.plan.crew.tagline': 'För familjer, vänner och små lag',
  'billing.plan.crew.feature.members':
    'Upp till tio medlemmar, en avgift per person',
  'billing.plan.crew.feature.realtime':
    'Samarbete i realtid, varje hand syns på kartan',
  'billing.plan.crew.feature.everything':
    'Obegränsat med resor och platser samt alla moduler',
  'billing.plan.crew.feature.storage':
    'Gemensamt utrymme för allas foton och dokument',

  'billing.plan.current': 'Nuvarande abonnemang',
  'billing.plan.currentBadge': 'Nuvarande',
  'billing.plan.popular': 'Populärt',
  'billing.plan.switchYearly': 'Byt till årsvis',
  'billing.plan.switchMonthly': 'Byt till månadsvis',
  'billing.plan.upgradeTo': 'Uppgradera till {plan}',
  'billing.plan.changeTo': 'Byt till {plan}',
  'billing.plan.perMemberMonth': '/ medlem / månad',
  'billing.plan.perMonth': '/ månad',
  'billing.plan.alwaysFree': 'Alltid gratis, utan kort',
  'billing.plan.billedYearly': '{amount} faktureras per år',
  'billing.plan.billedMonthly': '{amount} faktureras per månad',
  'billing.plan.members': 'Medlemmar',
  'billing.plan.membersHint':
    'Går att ändra när som helst — faktureringen följer med.',
  'billing.plan.seatOption': {
    one: '{value} medlem',
    other: '{value} medlemmar',
  },

  'billing.invoices.number': 'Faktura',
  'billing.invoices.date': 'Datum',
  'billing.invoices.amount': 'Belopp',
  'billing.invoices.status': 'Betalstatus',
  'billing.invoice.paid': 'Betald',
  'billing.invoice.draft': 'Utkast',
  'billing.invoice.void': 'Annullerad',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Betalleverantören avvisade begäran. Försök igen om en stund.',
  'billing.failure.reference': 'Referens till supporten: {reference}',
  'billing.failure.forbidden':
    'Din roll tillåter inte det för den här arbetsytans fakturering. Be en ägare eller administratör.',
  'billing.failure.providerRefused':
    'Polar godtog inte ändringen. Jämför antalet platser med dina medlemmar och försök igen, eller använd faktureringsportalen.',
  'billing.failure.rateLimited':
    'Polar är upptaget just nu. Inget ändrades. Försök igen om en minut.',
  'billing.failure.notConnected':
    'Faktureringen är inte ansluten i den här driftsättningen ännu, så inget ändrades. Kontakta supporten.',
  'billing.failure.orderNotInvoiceable':
    'Polar kan inte utfärda en faktura för den här beställningen. Saknas faktureringsnamn eller adress, lägg till dem i faktureringsportalen och försök igen; kontakta annars supporten.',
  'billing.discount.toggle': 'Har du en kampanjkod?',
  'billing.discount.label': 'Kampanjkod',
  'billing.discount.hint': 'Används för den plan du väljer härnäst.',
  'billing.discount.hintCurrent':
    'Använd den för din nuvarande plan eller välj en plan nedan.',
  'billing.discount.applyCurrent': 'Använd på nuvarande plan',
  'billing.discount.applying': 'Koden tillämpas…',
  'billing.discount.invalidFormat':
    'Koder består av 3 till 64 bokstäver och siffror.',
  'billing.discount.rejected.invalid':
    'Koden är ogiltig. Kontrollera den och försök igen.',
  'billing.discount.rejected.rateLimited':
    'För många koder har provats. Försök igen om en timme.',
  'billing.discount.rejected.notApplicable':
    'Koden gäller inte för den här planen.',
  'billing.discount.rejected.busy':
    'Koder kan inte kontrolleras just nu. Försök igen om en minut.',
  'billing.discount.nextRenewal': 'Din kampanjkod gäller från nästa förnyelse.',
  'billing.discount.appliedTitle': 'Kampanjkoden har tillämpats',
  'billing.hero.manage': 'Hantera faktureringen',
  'billing.hero.manageHint':
    'Kort, faktureringsadress, momsnummer, kvitton och uppsägning finns hos Polar, som utfärdar fakturan.',
  'billing.hero.manageHintNone':
    'Det finns ännu ingen faktureringsprofil. Väljer du en betald plan nedan skapas en, och därefter öppnas portalen.',
  'billing.portal.opening': 'Faktureringsportalen öppnas',
  'billing.plan.notApplied': 'Den ändringen genomfördes inte',
  'billing.plan.cancelInPortal': 'Säg upp i portalen',
  'billing.plan.seatsOverMax': {
    one: 'Den här arbetsytan har {members} medlemmar och {plan} debiterar högst {max}. Ta bort {value} medlem innan du byter.',
    other:
      'Den här arbetsytan har {members} medlemmar och {plan} debiterar högst {max}. Ta bort {value} medlemmar innan du byter.',
  },
  'billing.plan.seatsBelowMembers':
    'Du har {members} medlemmar. Välj minst så många platser — Polar avvisar en prenumeration med färre platser än tilldelningar.',
  'billing.orders.title': 'Ordrar',
  'billing.orders.description':
    'Varje order i den här arbetsytan, senaste först.',
  'billing.orders.receipts': 'Alla kvitton',
  'billing.orders.unavailableTitle': 'Ordrarna laddas inte',
  'billing.orders.unavailableBody':
    'Polar svarade inte i tid för historiken. Allt ovan är aktuellt — försök igen om en stund eller läs hela registret i faktureringsportalen.',
  'billing.orders.emptyTitle': 'Inga ordrar än',
  'billing.orders.emptyCustomer':
    'Den första fakturan visas här så snart en faktureringsperiod avslutas.',
  'billing.orders.emptyNoCustomer':
    'Den här arbetsytan har aldrig debiterats. Välj en betald plan och fakturorna samlas här.',
  'billing.orders.tableLabel': 'Orderhistorik',
  'billing.orders.document': 'Dokument',
  'billing.orders.dateUnknown': 'Okänt datum',
  'billing.order.pending': 'Väntar',
  'billing.order.refunded': 'Återbetald',
  'billing.order.partiallyRefunded': 'Delvis återbetald',
  'billing.order.noInvoiceDraft': 'Ingen faktura så länge ordern är ett utkast',
  'billing.order.preparing': 'Förbereds',
  'billing.order.renderingHint':
    'Polar tar fortfarande fram faktura {number}. Nedladdningen kommer tillbaka om några sekunder.',
  'billing.order.fetching': 'Hämtar fakturan',
  'billing.order.generating': 'Polar förbereder fakturan',
  'billing.order.pdfLabel': 'Faktura {number} som PDF',
  'billing.order.stillWritingTitle': 'Polar skriver fortfarande den fakturan',
  'billing.order.stillWritingBody':
    'Faktura {number} tas fram. Nedladdningen kommer tillbaka av sig själv om några sekunder.',
  'billing.order.openFailed': 'Den fakturan gick inte att öppna',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Konto',
  'passkeys.page.title': 'Lösenordsnycklar',
  'passkeys.page.description':
    'Med en lösenordsnyckel loggar du in med fingeravtryck, ansiktslås eller en säkerhetsnyckel i stället för att skriva något.',
  'passkeys.page.back': 'Tillbaka till säkerhet',
  'passkeys.list.label': 'Dina lösenordsnycklar',
  'passkeys.add.action': 'Lägg till en lösenordsnyckel',
  'passkeys.add.loading': 'Väntar på din enhet',
  'passkeys.add.added': 'Lösenordsnyckel tillagd',
  'passkeys.add.dismissed': 'Ingen lösenordsnyckel lades till',
  'passkeys.add.exists':
    'Den här enheten har redan en lösenordsnyckel för ditt konto',
  'passkeys.add.failed': 'Lösenordsnyckeln lades inte till. Försök igen.',
  'passkeys.add.stale':
    'Av säkerhetsskäl kräver hantering av lösenordsnycklar en nyligen genomförd inloggning. Om du väljer ”Logga in igen” loggas du först ut och förs sedan till inloggningssidan.',
  'passkeys.error.sessionEnded':
    'Din session har avslutats. Logga in igen för att fortsätta hantera dina lösenordsnycklar.',
  'passkeys.signInAgain': 'Logga in igen',
  'passkeys.add.limit':
    'Du har nått gränsen på {value} lösenordsnycklar. Ta bort en för att lägga till en ny.',
  'passkeys.add.unsupported':
    'Den här webbläsaren kan inte skapa lösenordsnycklar. Prova en annan webbläsare eller enhet.',
  'passkeys.empty.title': 'Inga lösenordsnycklar än',
  'passkeys.empty.body':
    'Lägg till en så loggar du in med fingeravtryck, ansiktslås eller en säkerhetsnyckel i stället för att skriva något.',
  'passkeys.row.fallbackName': 'Lösenordsnyckel · tillagd {date}',
  'passkeys.row.added': 'Tillagd {date}',
  'passkeys.row.lastUsed': 'Senast använd {date}',
  'passkeys.row.neverUsed': 'Har inte använts för inloggning än',
  'passkeys.badge.synced': 'Synkad',
  'passkeys.badge.singleDevice': 'Bara på en enhet',
  'passkeys.error.title': 'Dina lösenordsnycklar gick inte att läsa in',
  'passkeys.error.retry': 'Försök igen',
  'passkeys.error.rateLimited':
    'För många försök. Försök igen om några minuter.',
  'passkeys.error.generic': 'Kontrollera din anslutning och försök igen.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Byt namn på {name}',
  'passkeys.rename.fieldLabel': 'Ge lösenordsnyckeln ett namn',
  'passkeys.rename.placeholder': 'Ge den ett namn, till exempel Jobbtelefon',
  'passkeys.rename.saving': 'Sparar namnet',
  'passkeys.rename.saved': 'Namnet sparades',
  'passkeys.rename.cancel': 'Avbryt',
  'passkeys.rename.save': 'Spara',
  'passkeys.rename.failed': 'Namnet sparades inte. Försök igen.',
  'passkeys.rename.missing':
    'Namnet sparades inte. Ladda om sidan och kontrollera listan över passkeys.',
  'passkeys.rename.unknown':
    'Det gick inte att bekräfta att namnet sparades. Ladda om sidan och kontrollera listan över nycklar.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Ta bort {name}',
  'passkeys.delete.title': 'Ta bort den här lösenordsnyckeln?',
  'passkeys.delete.body':
    'Du kan inte längre logga in på det här kontot med {name}.',
  'passkeys.delete.password': 'Lösenord',
  'passkeys.delete.passwordHint': 'Ange ditt lösenord för att bekräfta.',
  'passkeys.delete.unnamed': 'den här namnlösa lösenordsnyckeln',
  'passkeys.delete.savedEntry':
    'En sparad post kan finnas kvar på din enhet eller i din lösenordshanterare.',
  'passkeys.delete.confirmOnly':
    'Du kan fortfarande använda dina andra konfigurerade inloggningsmetoder. Du måste ha loggat in nyligen för att ta bort en lösenordsnyckel. Om sessionen är äldre behöver du logga in igen.',
  'passkeys.delete.impersonated':
    'Du kan inte ta bort en lösenordsnyckel när du agerar som ett annat konto.',
  'passkeys.delete.refreshed':
    'Lösenordsnyckeln var inte tillgänglig. Listan har uppdaterats.',
  'passkeys.delete.unknown':
    'Det gick inte att bekräfta borttagningen. Lösenordsnyckellistan har uppdaterats.',
  'passkeys.delete.confirm': 'Ta bort lösenordsnyckel',
  'passkeys.delete.cancel': 'Avbryt',
  'passkeys.delete.wrongPassword': 'Lösenordet stämmer inte.',
  'passkeys.delete.stale':
    'Av säkerhetsskäl kräver borttagning av en lösenordsnyckel en nyligen genomförd inloggning. Om du väljer ”Logga in igen” loggas du först ut och förs sedan till inloggningssidan.',
  'passkeys.delete.removed': 'Lösenordsnyckeln togs bort',
  'passkeys.delete.failed': 'Lösenordsnyckeln togs inte bort. Försök igen.',
  'passkeys.delete.removing': 'Tar bort lösenordsnyckeln',
  'passkeys.delete.passwordRequired':
    'Ange ditt lösenord för att ta bort den här lösenordsnyckeln.',
  'workspace.departure.leave': 'Lämna arbetsytan',
  'workspace.departure.remove': 'Ta bort medlem',
  'workspace.departure.title': 'Avsluta medlemskapet i {workspace}?',
  'workspace.departure.body':
    '{name} förlorar åtkomsten till {workspace}. Kontot samt sparade resor och kostnadsuppgifter finns kvar.',
  'workspace.departure.cancel': 'Avbryt',
  'workspace.departure.pending': 'Avslutar medlemskapet…',
  'workspace.departure.lastOwner':
    'Gör en annan medlem till ägare innan du lämnar eller tar bort den här ägaren.',
  'workspace.departure.notPermitted':
    'Din nuvarande roll tillåter inte att du tar bort den här medlemmen. Uppdatera medlemslistan innan du försöker igen.',
  'workspace.departure.notFound':
    'Den här personen är inte längre medlem i arbetsytan.',
  'workspace.departure.impersonated':
    'Sluta utge dig för att vara en annan användare innan du ändrar medlemskapet i arbetsytan.',
  'workspace.departure.failed':
    'Resultatet kunde inte bekräftas. Läs in arbetsytan igen innan du försöker igen.',
  'workspace.departure.removed': 'Medlem borttagen',
  'workspace.departure.reload': 'Läs in arbetsytan igen',
  'workspace.departure.activationFailed':
    'Du har lämnat den här arbetsytan. Öppna nästa för att fortsätta.',
  'workspace.departure.recover': 'Öppna nästa arbetsyta',
  'twoFactor.back': 'Tillbaka till säkerhet',
  'twoFactor.title': 'Tvåfaktorsautentisering',
  'twoFactor.description':
    'Lägg till ett andra steg när du loggar in med e-post och lösenord.',
  'twoFactor.error': 'Det gick inte att läsa in dina tvåfaktorsinställningar.',
  'twoFactor.steps.label': 'Ställ in tvåfaktor',
  'twoFactor.steps.password': 'Bekräfta din identitet',
  'twoFactor.steps.key': 'Lägg till i din autentiseringsapp',
  'twoFactor.steps.confirm': 'Ange en kod',
  'twoFactor.steps.state.done': 'Klart',
  'twoFactor.steps.state.current': 'Aktuellt steg',
  'twoFactor.steps.state.todo': 'Inte påbörjat',
  'twoFactor.password.label': 'Ditt lösenord',
  'twoFactor.password.hint': 'Vi frågar igen innan vi ändrar hur du loggar in.',
  'twoFactor.password.submit': 'Fortsätt',
  'twoFactor.password.pending': 'Ställer in',
  'twoFactor.password.invalid': 'Lösenordet stämmer inte.',
  'twoFactor.key.intro':
    'Lägg till den nya nyckeln i autentiseringsappen och bekräfta en kod. Din nuvarande inloggningsmetod ändras inte förrän du bekräftar.',
  'twoFactor.key.matrixLabel': 'Inställningskod. Samma nyckel finns som text',
  'twoFactor.key.matrixFailed':
    'Vi kunde inte skapa en kod för den här nyckeln. Ange inställningsnyckeln i din app.',
  'twoFactor.key.label': 'Inställningsnyckel',
  'twoFactor.key.copy': 'Kopiera nyckel',
  'twoFactor.key.copied': 'Nyckeln kopierad',
  'twoFactor.key.copyFailed':
    'Webbläsaren kunde inte kopiera nyckeln. Markera och kopiera den manuellt.',
  'twoFactor.key.open': 'Öppna i din autentiseringsapp',
  'twoFactor.key.startOver': 'Börja om',
  'twoFactor.key.startOverHint':
    'Om du avbryter den här konfigurationen ändras inte din nuvarande inloggningsmetod.',
  'twoFactor.key.next': 'Jag har lagt till den',
  'twoFactor.code.label': 'Kod från appen',
  'twoFactor.code.submit': 'Slå på tvåfaktor',
  'twoFactor.code.pending': 'Kontrollerar',
  'twoFactor.code.invalid':
    'Koden stämde inte. Kontrollera tiden på telefonen och ange den senaste koden från appen.',
  'twoFactor.rateLimited.title': 'För många försök på kort tid',
  'twoFactor.rateLimited.password':
    'Vänta tills åtgärden är tillgänglig igen och försök på nytt. Det du skrev finns kvar.',
  'twoFactor.rateLimited.code':
    'Vänta tills åtgärden är tillgänglig igen och försök på nytt. Det du skrev finns kvar.',
  'twoFactor.codes.title': 'Dina reservkoder',
  'twoFactor.codes.body':
    'Varje kod fungerar en gång om du tappar telefonen. De visas bara nu, så förvara dem säkert.',
  'twoFactor.codes.copyAll': 'Kopiera alla',
  'twoFactor.codes.copied': 'Reservkoderna kopierade',
  'twoFactor.codes.download': 'Ladda ned som textfil',
  'twoFactor.codes.copyFailed':
    'Webbläsaren kunde inte kopiera koderna. Markera och kopiera dem manuellt.',
  'twoFactor.codes.stored': 'Jag har sparat dessa reservkoder',
  'twoFactor.codes.done': 'Färdig',
  'twoFactor.codes.gate': 'Markera rutan för att fortsätta.',
  'twoFactor.codes.lost':
    'Om du lämnar sidan först kan du skapa en ny uppsättning här. Den gamla slutar fungera.',
  'twoFactor.codes.leave.title': 'Lämna utan att spara koderna?',
  'twoFactor.codes.leave.body':
    'Dina reservkoder visas bara en gång. Om du lämnar nu kan du skapa en ny uppsättning här. Den gamla slutar fungera.',
  'twoFactor.codes.leave.stay': 'Stanna här',
  'twoFactor.codes.leave.go': 'Lämna',
  'twoFactor.on.title': 'Tvåfaktor är på',
  'twoFactor.codes.remaining': {
    one: '{value} reservkod kvar',
    other: '{value} reservkoder kvar',
  },
  'twoFactor.codes.none':
    'Du har inga reservkoder kvar. Skapa en ny uppsättning medan du fortfarande kan använda din autentiseringsapp.',
  'twoFactor.codes.failed':
    'Vi kunde inte kontrollera dina reservkoder. Försök igen.',
  'twoFactor.codes.checking': 'Kontrollerar dina reservkoder',
  'twoFactor.codes.generate': 'Skapa nya reservkoder',
  'twoFactor.codes.stale':
    'Logga in igen för att se hur många reservkoder du har kvar.',
  'twoFactor.on.badge': 'På',
  'twoFactor.on.body':
    'Vi ber om en kod från appen när du loggar in med e-post och lösenord, om du inte litar på webbläsaren. Inloggning med Google, Apple eller en passnyckel kräver ingen kod.',
  'twoFactor.replace.action': 'Byt ut reservkoder',
  'twoFactor.replace.title': 'Byta ut dina reservkoder?',
  'twoFactor.replace.body':
    'Du får en ny uppsättning. Den nuvarande slutar fungera så snart du fortsätter.',
  'twoFactor.replace.confirm': 'Byt ut',
  'twoFactor.replace.pending': 'Byter ut',
  'twoFactor.nopassword.title': 'Ange ett lösenord först',
  'twoFactor.nopassword.body':
    'Tvåfaktor kräver ett lösenord på kontot. Nästa sida ber om din e-post och skickar en länk för att ange ett. När du gör det loggas du ut överallt. Logga in igen och kom tillbaka hit.',
  'twoFactor.nopassword.action': 'Ange ett lösenord',
  'twoFactor.setup.pending': 'Kontrollerar',
  'twoFactor.off.action': 'Stäng av tvåfaktorsautentisering',
  'twoFactor.off.title': 'Stäng av tvåfaktorsautentisering?',
  'twoFactor.off.body':
    'Alla som har ditt lösenord kommer att kunna logga in utan kod.',
  'twoFactor.off.confirm': 'Stäng av',
  'twoFactor.off.pending': 'Stänger av',
  'twoFactor.off.cancel': 'Behåll på',
  'security.other.label': 'Logga ut andra enheter',
  'security.other.description':
    'Andra enheter måste logga in igen. Anslutningar stängs asynkront; betrodda webbläsare, Google, Apple och passnycklar är fortfarande tillgängliga.',
  'security.other.committed':
    'Andra enheter är utloggade. Den här enheten förblir inloggad.',
  'security.other.refused':
    'Åtgärden ändrade ingenting. Logga in igen och bekräfta inom fem minuter.',
  'security.other.unknown':
    'Resultatet är okänt. Kontrollera status innan du startar en ny åtgärd.',
  'security.other.pending':
    'Andra sessioner har återkallats. Det kan ta längre tid att stänga anslutningar.',
  'security.other.check': 'Kontrollera status',
  'twoFactor.security.effect':
    'Ändringen loggar ut andra enheter och tar bort tidigare förtroende för webbläsare. Den här enheten får en ny session.',
  'twoFactor.security.currentStep':
    'Använd autentiseringsappens aktuella kod. Vänta på en ny kod om du redan har använt den för en säkerhetsändring.',
  'twoFactor.security.invalidProof':
    'Koden är ogiltig eller redan använd. Ange en ny autentiseringskod eller en oanvänd reservkod.',
  'twoFactor.security.replace': 'Byt autentiseringsapp',
  'twoFactor.security.codesLost':
    'Ändringen är klar, men de nya reservkoderna kan inte visas igen. Logga in igen för att kontrollera inställningarna.',
  'twoFactor.security.changed': 'Dina säkerhetsinställningar har ändrats.',
  'twoFactor.security.fresh':
    'Logga in igen och bekräfta säkerhetsändringen inom fem minuter.',
  'twoFactor.security.expired':
    'Konfigurationen har gått ut. Börja om; din aktiva autentiseringsapp är oförändrad.',
  'twoFactor.security.stale':
    'Ditt säkerhetsläge har ändrats. Läs in det igen före nästa ändring.',
  'twoFactor.security.upgrade':
    'Uppdatera sidan för att använda de nya säkerhetskontrollerna.',
  'twoFactor.security.unavailable':
    'Säkerhetsändringar är inte tillgängliga. Läs in sidan igen för att kontrollera.',
  'workspace.delete.email.deleted': 'Arbetsyta borttagen',
  'workspace.delete.email.receipt':
    '{name} har tagits bort permanent. Ditt konto är fortfarande aktivt.',
  'workspace.delete.email.refused': 'Borttagning av arbetsyta nekad',
  'workspace.delete.email.refusal':
    'Det gick inte att ta bort {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Faktureringen kunde inte verifieras. Försök igen.',
  'workspace.delete.email.live-subscription':
    'En pågående prenumeration förhindrar borttagning.',
  'workspace.delete.email.has-other-members':
    'Andra medlemmar tillhör fortfarande denna arbetsyta.',
  'workspace.delete.email.footer':
    'Du begärde att denna arbetsyta skulle tas bort.',

  'taxonomy.title': 'Platskategorier',
  'taxonomy.description': 'Ordna platserna i den här arbetsytan.',
  'taxonomy.addCategory': 'Lägg till kategori',
  'taxonomy.readOnly':
    'Arbetsytans ägare och administratörer kan hantera kategorier.',
  'taxonomy.empty': 'Inga kategorier ännu. Platser kan vara utan kategori.',
  'taxonomy.placeCount': 'Platser: {count}',
  'taxonomy.moveUp': 'Flytta {name} uppåt',
  'taxonomy.moveDown': 'Flytta {name} nedåt',
  'taxonomy.rename': 'Byt namn på {name}',
  'taxonomy.delete': 'Ta bort {name}',
  'taxonomy.deleteTitle': 'Ta bort kategorin {name}?',
  'taxonomy.deleteImpact': 'Platser som blir utan kategori: {count}.',
  'taxonomy.deletePreserves':
    'Platserna behålls. Antalet kan ändras när andra redigerar. Sparade platser med denna kategori blir också utan kategori.',
  'taxonomy.loadFailed': 'Kategorierna kunde inte laddas. Försök igen.',
  'taxonomy.unknownOutcome': 'Kontrollerar om ändringen sparades.',
  'taxonomy.reconcileFailed':
    'Det sparade läget kunde inte bekräftas. Ladda om innan du försöker igen.',
  'taxonomy.stale':
    'Kategorierna ändrades medan du redigerade. Granska den aktuella listan.',
  'taxonomy.permissionChanged':
    'Din behörighet i arbetsytan har ändrats. Du kan fortfarande se kategorierna.',
  'taxonomy.usage':
    '{used} av {limit} platser för kategorier och taggar används',
  'taxonomy.unlimited':
    'Använda platser för kategorier och taggar: {used}. Ingen gräns.',
  'taxonomy.limitReached':
    'Gränsen för kategorier och taggar har nåtts. Ta bort en oanvänd post innan du lägger till en ny.',
  'taxonomy.moved': '{name} har flyttats.',
  'taxonomy.saved': 'Kategorin sparades.',
  'taxonomy.deleted': 'Kategorin togs bort. Platserna behölls.',
  'taxonomy.reload': 'Ladda om',
  'taxonomy.review':
    'Granska den aktuella listan innan du försöker igen. Ditt utkast behålls.',
  'taxonomy.colourInvalid': 'Ange en hexadecimal färg, till exempel #3b82f6.',
  'taxonomy.categoryRemoved':
    'Den här kategorin har tagits bort. Välj en annan eller lämna platsen utan kategori.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Handbok',
  'help.eyebrow': 'Handbok',
  'help.title': 'Så använder du planned.travel',
  'help.description': 'Hur skärmarna hänger ihop, enkelt förklarat.',
  'help.search.label': 'Hitta en artikel efter rubrik',
  'help.search.placeholder': 'Sök på rubrik',
  'help.search.count': { one: '{count} artikel', other: '{count} artiklar' },
  'help.search.clear': 'Rensa sökningen',
  'help.empty.title': 'Inget matchar',
  'help.empty.body':
    'Prova ett kortare ord eller rensa sökningen för att se alla artiklar.',
  'help.contents': 'Innehåll',
  'help.contents.label': 'Handbokens innehåll',
  'help.next': 'Nästa: {title}',
  'help.anchor.copy': 'Kopiera länken till {section}',
  'help.anchor.copied': 'Länken kopierades',
  'help.anchor.failed':
    'Länken kunde inte kopieras. Adressfältet pekar nu på det här avsnittet.',
  'help.notFound.title': 'Artikeln finns inte',
  'help.notFound.body':
    'Länken kan vara gammal eller felskriven. Den aktuella listan finns i handboken.',
  'help.notFound.back': 'Tillbaka till handboken',
  'help.error': 'Handboken lästes inte in',
  'help.article.getting-started.title': 'Kom igång',
  'help.article.getting-started.summary':
    'Din arbetsyta, din första resa och var allt finns.',
  'help.article.getting-started.intro':
    'planned.travel samlar en resa på ett ställe: dagarna, bokningarna, packningen och pengarna.',
  'help.article.getting-started.workspace.heading':
    'Din arbetsyta och dina resor',
  'help.article.getting-started.workspace.body':
    'Allt du planerar finns i en arbetsyta, och varje resa hör till exakt en. En ny resa är privat för sina deltagare tills synligheten ändras.',
  'help.article.getting-started.workspace.switch':
    'Du arbetar i en arbetsyta åt gången. Kontomenyn visar dem du är med i, så att du kan växla mellan dem eller skapa en ny.',
  'help.article.getting-started.trip.heading': 'Börja en resa',
  'help.article.getting-started.trip.open.title': 'Öppna dina resor',
  'help.article.getting-started.trip.open.detail':
    'Välj Mina resor i navigeringen och sedan Alla resor. Om du inte har några resor ännu kan du starta en direkt från den första skärmen.',
  'help.article.getting-started.trip.new.title': 'Välj Ny resa',
  'help.article.getting-started.trip.new.detail':
    'Ge resan ett namn. Mer behövs inte: resmål, datum och budgetvaluta kan vänta.',
  'help.article.getting-started.trip.create.title': 'Skapa resan',
  'help.article.getting-started.trip.create.detail':
    'Välj Skapa resa. Om du har angett datum byggs resans dagsplan utifrån dem.',
  'help.article.getting-started.trip.undated.title': 'Inga datum ännu?',
  'help.article.getting-started.trip.undated.body':
    'En resa utan datum har ändå numrerade dagar, så du kan börja planera innan du bokar något.',
  'help.article.getting-started.around.heading': 'Hitta rätt',
  'help.article.getting-started.around.body':
    'Fyra avsnitt finns alltid i navigeringen, överst på en bred skärm och längst ned på en telefon:',
  'help.article.getting-started.around.trips':
    'Mina resor: det som närmar sig och alla resor du planerar.',
  'help.article.getting-started.around.vacay':
    'Semester: dagarna du är borta, jämförda med alla andras.',
  'help.article.getting-started.around.atlas':
    'Världskarta: en karta över länderna du har besökt.',
  'help.article.getting-started.around.journey':
    'Dagbok: en resedagbok skapad från dina resor.',
  'help.article.getting-started.around.tabs':
    'Inne i en resa finns flikarna Dagsplan, Transporter, Boka, Listor, Kostnader, Filer och Samarbete.',
  'help.article.getting-started.around.menu':
    'Kontomenyn, bakom din bild, innehåller Inställningar, Abonnemang och betalning och den här handboken.',
  'help.article.getting-started.next.heading': 'Gå vidare',
  'help.article.getting-started.next.trips.label': 'Dina resor',
  'help.article.getting-started.next.trips.description':
    'Se alla resor eller starta en ny.',
  'help.article.getting-started.next.settings.label': 'Inställningar',
  'help.article.getting-started.next.settings.description':
    'Din profil, språk, utseende och aviseringar.',
  'help.article.planning-a-trip-day-by-day.title':
    'Planera en resa dag för dag',
  'help.article.planning-a-trip-day-by-day.summary':
    'Lägg till platser, ge dem en dag och håll anteckningar och transporter samlade intill.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Fliken Dagsplan visar resan en dag i taget, bredvid en karta och en panel med platserna du har samlat.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Dagar och stopp',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Varje dag har en enda lista i den ordning du kommer att följa den: stopp, anteckningar och transporter. Ett stopp är en plats som du har lagt på en dag.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'En plats utan dag väntar i panelen Platser tills du ger den en.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Vem som kan ändra dagsplanen',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Resans ägare och redigerare kan ändra den. Alla andra kan läsa den, och en arkiverad resa är skrivskyddad.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Lägga till en plats',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Välj Lägg till en plats',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Då öppnas ett formulär för den nya platsen.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Ge den ett namn',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Ett namn räcker för att börja. Du kan ange läget senare.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Välj en dag eller lämna den oplanerad',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Med en dag blir den ett stopp där. Utan dag ligger den kvar i panelen Platser.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Vill du i stället börja från kartan öppnar du menyn bredvid Lägg till en plats, väljer Placera den på kartan och pekar ut stället.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Flytta saker mellan dagar',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Dra ett stopp eller en anteckning i handtaget för att ändra ordningen eller flytta till en annan dag. I menyn för ett stopp finns även Flytta till en annan dag och Tillbaka till oplanerat.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'En plats kan bara förekomma en gång per dag, och en anteckning hör alltid till en dag.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'När ett flytthandtag har fokus: plocka upp objektet, flytta det med piltangenterna och tryck igen för att släppa det. Escape lägger tillbaka det.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Stopp med klockslag',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Om en ny position strider mot klockslaget på ett objekt får du en fråga först. Om du flyttar det tas klockslaget bort.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Anteckningar',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Välj Lägg till en anteckning på en dag för allt som inte är en plats, till exempel en påminnelse om att hämta biljetter.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Dagen visar anteckningens enda rad. Du kan lägga till längre detaljer, ett klockslag och en ikon.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Bokningar och transporter under dagen',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Markera en dag för att se dess boenden, anteckningar och bokningar tillsammans. Du kan lägga till ett boende därifrån.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Transporter som du lägger till på fliken Transporter visas på de dagar de sker. Vilken dag en transport hamnar på styrs av dess datum, så ändra dem på den fliken.',
  'help.article.getting-started.next.planning.label':
    'Planera en resa dag för dag',
  'help.article.getting-started.next.planning.description':
    'Lägg till platser, ordna dina dagar och spara anteckningar.',
  'help.article.money-and-who-owes-what.title':
    'Pengar och vem som är skyldig vad',
  'help.article.money-and-who-owes-what.summary':
    'Anteckna vad en resa kostar, dela upp det och se vem som är skyldig vem.',
  'help.article.money-and-who-owes-what.intro':
    'Öppna en resa och välj Kostnader. Där finns resans utgifter och vad var och en är skyldig och ska få tillbaka.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Registrera en utgift',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Välj Lägg till utgift',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Knappen finns överst på fliken Kostnader.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Skriv vad det gällde',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Ge den ett namn och ett belopp. Du kan också ange kategori och datum och lägga till en anteckning.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Välj vem som betalade',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Betalad av står först på Ingen än. Välj den som betalade, så att de andra blir skyldiga den personen, och välj sedan Lägg till utgift.',
  'help.article.money-and-who-owes-what.expense.change':
    'Du kan redigera eller ta bort en utgift på dess rad. Det går inte att ångra en borttagning.',
  'help.article.money-and-who-owes-what.split.heading': 'Dela upp den',
  'help.article.money-and-who-owes-what.split.body':
    'En ny utgift delas jämnt mellan alla på resan. Avmarkera den som inte berörs, eller välj ett annat sätt att dela.',
  'help.article.money-and-who-owes-what.split.equal':
    'Jämnt: alla som är med betalar lika mycket.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exakt: du skriver vad var och en är skyldig, och beloppen måste bli totalsumman.',
  'help.article.money-and-who-owes-what.split.shares':
    'Andelar: du viktar uppdelningen, till exempel 2 andelar för ett par och 1 för var och en av de andra.',
  'help.article.money-and-who-owes-what.split.percent':
    'Procent: du ger var och en en procentsats, och de måste bli 100 tillsammans.',
  'help.article.money-and-who-owes-what.currency.heading': 'Valutor',
  'help.article.money-and-who-owes-what.currency.budget':
    'Varje resa har en budgetvaluta som väljs när resan skapas. Summor och saldon visas i den valutan.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Om du betalade i en annan valuta, välj den på utgiften och skriv in vad det blev i budgetvalutan enligt ditt kontoutdrag. Båda beloppen sparas, och kursen mellan dem ändras inte när växelkurserna gör det. Har resan redan en kurs för valutan föreslår formuläret ett belopp som du kan ändra.',
  'help.article.money-and-who-owes-what.currency.display':
    'Visningsvaluta lägger till en andra, ungefärlig siffra i en valuta du väljer, bara för dig. En siffra utan registrerad kurs markeras Inte omräknat.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Ändra budgetvaluta',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Bara resans ägare kan göra det, på fliken Kostnader. Ägaren bekräftar en växelkurs, och med den räknas summor och saldon om.',
  'help.article.money-and-who-owes-what.settle.heading': 'Göra upp',
  'help.article.money-and-who-owes-what.settle.body':
    'Gör upp föreslår vem som bör betala vem så att alla blir kvitt. Saldon visar hur var och en ligger till.',
  'help.article.money-and-who-owes-what.settle.record':
    'När någon har betalat väljer du Gör upp vid förslaget, kontrollerar uppgifterna och registrerar betalningen. För andra betalningar väljer du Lägg till betalning.',
  'help.article.money-and-who-owes-what.settle.fix':
    'En betalning kan inte redigeras. Är den fel tar du bort den och registrerar den igen.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Inga pengar flyttas',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Att registrera en betalning uppdaterar bara saldona. Pengarna skickar du själv, till exempel via banken eller kontant.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Vem som kan ändra kostnader',
  'help.article.money-and-who-owes-what.roles.write':
    'Resans ägare och redigerare kan lägga till, redigera och ta bort utgifter och registrera betalningar.',
  'help.article.money-and-who-owes-what.roles.read':
    'Läsare, och medlemmar i arbetsytan som kan se resan utan att vara med på den, kan läsa kostnaderna men inte ändra dem. På en arkiverad resa kan ingen ändra dem förrän den återställs.',
  'help.article.getting-started.next.money.label':
    'Pengar och vem som är skyldig vad',
  'help.article.getting-started.next.money.description':
    'Registrera kostnader, dela dem och gör upp.',
  'help.article.packing-lists.title': 'Packlistor',
  'help.article.packing-lists.summary':
    'Gör packlistor och att göra-listor, bocka av och kopiera en resa.',
  'help.article.packing-lists.intro':
    'Öppna en resa och välj Listor. Där finns resans packlistor och att göra-listor.',
  'help.article.packing-lists.packs.heading': 'Packning och att göra',
  'help.article.packing-lists.packs.add.title': 'Välj Ny lista',
  'help.article.packing-lists.packs.add.detail':
    'Knappen finns högst upp på fliken Listor.',
  'help.article.packing-lists.packs.shape.title': 'Ange vad listan är till för',
  'help.article.packing-lists.packs.shape.detail':
    'Ge den ett namn och välj sort: Packning, Att göra, Inköp eller Dokument. Under Tillhör behåller du Alla på resan eller väljer en person.',
  'help.article.packing-lists.packs.items.title': 'Lägg till saker',
  'help.article.packing-lists.packs.items.detail':
    'Skriv en sak i fältet under listan och tryck på Enter. Knappen bredvid fältet öppnar hela formuläret, där du kan ange vikt, grupp eller ansvarig.',
  'help.article.packing-lists.packs.groups':
    'Välj Lägg till en grupp för att samla saker under rubriker som Kläder. En tom packlista erbjuder även Lägg till startpaketet, med vanliga saker att börja med.',
  'help.article.packing-lists.packs.templates':
    'Vill du använda en lista igen väljer du Spara som mall i dess meny. Alla i din arbetsyta kan se mallen, och Från en mall lägger till en ny lista från den på en resa.',
  'help.article.packing-lists.packs.roles.title': 'Vem som kan ändra listor',
  'help.article.packing-lists.packs.roles.body':
    'Resans ägare och redaktörer kan ändra listor. Andra som kan se resan kan läsa dem. På en arkiverad resa kan ingen ändra dem förrän den har återställts.',
  'help.article.packing-lists.ticking.heading': 'Bocka av',
  'help.article.packing-lists.ticking.body':
    'Bocka i rutan bredvid en sak när den är packad eller klar. Alla som öppnar listan ser samma bock, och förloppsindikatorn rör sig med den.',
  'help.article.packing-lists.ticking.filters':
    'Kvar att göra och Klart filtrerar sakerna efter bock. Delade visar listorna för alla på resan, och Mina visar dem som tillhör dig.',
  'help.article.packing-lists.ticking.all':
    'En listas meny har Bocka av allt, Ta bort alla bockar och Nollställ för nästa resa, som behåller sakerna och tar bort bockarna.',
  'help.article.packing-lists.copy.heading': 'Kopiera en resa',
  'help.article.packing-lists.copy.body':
    'Öppna en resas meny under Mina resor och välj Kopiera. Namnge kopian, ange datum eller välj Kopiera utan datum, och välj sedan Kopiera resan. Alla som kan se en resa kan kopiera den, och kopian blir deras.',
  'help.article.packing-lists.copy.carries':
    'Dagar, platser, anteckningar och listor följer med, utom att göra-listor. I en kopierad lista är inget avbockat och ingen tilldelad.',
  'help.article.packing-lists.copy.stays.title': 'Det som inte följer med',
  'help.article.packing-lists.copy.stays.body':
    'Bokningar, transporter, vistelser, utgifter, filer och personerna på resan kopieras inte.',
  'help.article.getting-started.next.packing.label': 'Packlistor',
  'help.article.getting-started.next.packing.description':
    'Packa, bocka av och kopiera en resa.',
  'help.article.sharing-a-trip.title': 'Dela en resa',
  'help.article.sharing-a-trip.summary':
    'Lägg till personer på en resa, välj vad de får göra och bestäm vem som kan se den.',
  'help.article.sharing-a-trip.intro':
    'Dela, högst upp i en resa, öppnar skärmen Personer. Där ser du vilka som är med och vilka som kan hitta resan.',
  'help.article.sharing-a-trip.members.heading':
    'Resans medlemmar och deras roller',
  'help.article.sharing-a-trip.members.body':
    'En resemedlem är en person med ett konto som är med på resan. Varje medlem har en roll.',
  'help.article.sharing-a-trip.members.owner':
    'Ägare: kan allt som en redigerare kan, och ändrar även resans uppgifter, arkiverar eller raderar den och hanterar personerna.',
  'help.article.sharing-a-trip.members.editor':
    'Redigerare: ändrar planen och kostnaderna och deltar i resans konversation, anteckningar och omröstningar.',
  'help.article.sharing-a-trip.members.viewer':
    'Läsare: läser resan, även kostnaderna och konversationen, men ändrar ingenting.',
  'help.article.sharing-a-trip.members.add':
    'För att lägga till någon går en ägare till Lägg till någon, hittar en person i arbetsytan, väljer en roll under Går med som och sedan Lägg till på resan.',
  'help.article.sharing-a-trip.members.change':
    'En ägare kan ändra en medlems roll eller ta bort medlemmen från listan. En resa kan ha flera ägare.',
  'help.article.sharing-a-trip.members.link':
    'En ägare kan också skapa en inbjudningslänk. Personer i arbetsytan som öppnar den kan gå med som läsare eller redigerare, aldrig som ägare. Om länken ersätts eller stängs av slutar redan skickade kopior att fungera.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Någon utanför arbetsytan',
  'help.article.sharing-a-trip.members.workspace.body':
    'Bara personer i din arbetsyta kan bli resemedlemmar. En ägare eller administratör för arbetsytan bjuder först in en ny person i Inställningar.',
  'help.article.sharing-a-trip.guests.heading': 'Gäster',
  'help.article.sharing-a-trip.guests.body':
    'En gäst är någon som reser med dig och inte har något konto. En gäst är bara ett namn: gästen kan inte logga in och får inga aviseringar.',
  'help.article.sharing-a-trip.guests.add':
    'En ägare lägger till en gäst genom att skriva ett namn under Reser med dig och välja Lägg till gäst. Två gäster på en resa kan inte ha samma namn, och en resa rymmer upp till 50 gäster.',
  'help.article.sharing-a-trip.guests.manage':
    'En ägare kan byta namn på eller ta bort en gäst. Om personen senare går med som medlem kan en ägare slå ihop gästen med den medlemmen. Det går inte att ångra.',
  'help.article.sharing-a-trip.visibility.heading': 'Vem som kan se en resa',
  'help.article.sharing-a-trip.visibility.private':
    'En ny resa är privat: bara medlemmarna ser den.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Under Vilka som kan hitta resan kan en ägare slå på Synlig för alla i arbetsytan. Då kan alla där öppna och läsa resan, men bara ägare och redigerare kan ändra planen.',
  'help.article.sharing-a-trip.leaving.heading': 'Lämna en resa',
  'help.article.sharing-a-trip.leaving.body':
    'Alla medlemmar kan lämna: välj Lämna resan bredvid ditt namn på skärmen Personer och bekräfta.',
  'help.article.sharing-a-trip.leaving.private':
    'Det du har lagt till finns kvar på resan. En privat resa kan du inte längre öppna om du inte läggs till igen. Är resan synlig för arbetsytan kan du fortfarande läsa den.',
  'help.article.sharing-a-trip.leaving.costs':
    'Att lämna raderar inte din del av kostnaderna: dina andelar finns kvar och pengar som inte är reglerade ligger kvar i saldona.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Den sista ägaren',
  'help.article.sharing-a-trip.leaving.owner.body':
    'En resa har alltid minst en ägare. Är du den enda måste du först göra någon annan till ägare.',
  'help.article.getting-started.next.sharing.label': 'Dela en resa',
  'help.article.getting-started.next.sharing.description':
    'Lägg till personer, ge roller och välj vem som ser resan.',
  'help.article.your-account-and-security.title': 'Ditt konto och säkerheten',
  'help.article.your-account-and-security.summary':
    'Din profil, utseende och aviseringar, inloggning och din arbetsyta.',
  'help.article.your-account-and-security.intro':
    '”Inställningar” i kontomenyn samlar alternativen för ditt konto och din arbetsyta.',
  'help.article.your-account-and-security.profile.heading': 'Din profil',
  'help.article.your-account-and-security.profile.body':
    '”Profil” visar ditt namn, din e-postadress och din roll i arbetsytan. Namn och e-post kommer från kontot du loggar in med.',
  'help.article.your-account-and-security.profile.regional':
    'Under ”Datum, pengar och enheter” kan du själv välja tidszon, valuta, datumformat, veckans första dag och avståndsenhet. Det som står kvar på arbetsytans standard följer arbetsytan. Välj ”Spara ändringarna” för att behålla dina val.',
  'help.article.your-account-and-security.preferences.heading':
    'Språk, utseende och aviseringar',
  'help.article.your-account-and-security.preferences.language':
    'Under ”Språk” väljer du språket du läser produkten på. Valet gäller bara dig, på alla enheter där du loggar in. ”Följ arbetsytan” tar dig tillbaka till arbetsytans språk.',
  'help.article.your-account-and-security.preferences.appearance':
    'Under ”Utseende” kan du:',
  'help.article.your-account-and-security.preferences.theme':
    'Välja temat ”Ljust”, ”Mörkt” eller ”Automatiskt”. ”Automatiskt” följer din enhet.',
  'help.article.your-account-and-security.preferences.layout':
    'Slå på ”Bred layout” för att använda appens hela bredd. Det sparas bara i den här webbläsaren.',
  'help.article.your-account-and-security.preferences.motion':
    'Slå på ”Dämpa rörelse” för att dämpa animationer.',
  'help.article.your-account-and-security.preferences.map':
    'Välja karta för planeraren och atlasen under ”Kartstil”.',
  'help.article.your-account-and-security.preferences.codes':
    'Slå på ”Dölj bekräftelsekoder tills jag ber om dem” så att bekräftelsekoder för bokningar och transporter är dolda tills du klickar eller trycker på en.',
  'help.article.your-account-and-security.preferences.notifications':
    'Under ”Aviseringar” har varje typ av händelse egna reglage, bland annat ”I appen” och ”E-post”. De gäller bara dig: att stänga av ett ändrar vad du får veta, inte vad som händer.',
  'help.article.your-account-and-security.security.heading':
    'Inloggning och säkerhet',
  'help.article.your-account-and-security.security.body':
    '”Säkerhet” visar om din e-postadress är verifierad och hur du loggar in.',
  'help.article.your-account-and-security.security.password':
    'För ett nytt lösenord väljer du ”Byt lösenord” och sedan ”Begär en ny länk”. Du får en länk via e-post som fungerar en gång och slutar gälla efter en timme.',
  'help.article.your-account-and-security.security.two-factor':
    '”Tvåstegsverifiering” kräver en kod från en autentiseringsapp när du loggar in med e-post och lösenord. Välj ”Slå på”, bekräfta lösenordet, lägg till installationsnyckeln i appen och ange koden den visar.',
  'help.article.your-account-and-security.security.passkeys':
    'Under ”Hantera lösenordsnycklar” lägger du till, byter namn på och tar bort nycklar (passkeys), så att du kan logga in med fingeravtryck, ansikte eller säkerhetsnyckel.',
  'help.article.your-account-and-security.security.backup.title':
    'Spara dina reservkoder',
  'help.article.your-account-and-security.security.backup.body':
    'När du slår på tvåfaktorsinloggning får du reservkoder som bara visas då. Var och en fungerar en gång om du inte kan använda autentiseringsappen.',
  'help.article.your-account-and-security.security.sessions':
    '”Logga ut” avslutar sessionen i den här webbläsaren, medan andra enheter förblir inloggade. Välj ”Logga ut andra enheter”, när det erbjuds, för att avsluta dem.',
  'help.article.your-account-and-security.workspace.heading': 'Din arbetsyta',
  'help.article.your-account-and-security.workspace.body':
    'En arbetsyta har egna resor, platser och personer. Tillhör du flera byter du mellan dem i kontomenyn.',
  'help.article.your-account-and-security.workspace.settings':
    '”Arbetsyta” under ”Inställningar” visar medlemmarna och deras roller, använda platser och väntande inbjudningar. Under ”Gemensamma förval” anger en ägare eller administratör för arbetsytan den valuta, det språk, den tidszon, det datumformat, den första veckodag och den avståndsenhet som medlemmar börjar med.',
  'help.article.your-account-and-security.workspace.invite':
    'För att bjuda in någon öppnar en ägare eller administratör ”Administration” i kontomenyn och sedan ”Medlemmar”.',
  'help.article.your-account-and-security.workspace.leave':
    'Vill du lämna väljer du ”Lämna arbetsytan” bredvid ditt namn i medlemslistan och bekräftar. Du förlorar åtkomsten till arbetsytan. Ditt konto finns kvar, liksom arbetsytans resor och utgiftsposter.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Den sista ägaren',
  'help.article.your-account-and-security.workspace.owner.body':
    'En arbetsyta har alltid minst en ägare. Är du den enda kan du inte lämna den.',
  'help.article.getting-started.next.account.label':
    'Ditt konto och säkerheten',
  'help.article.getting-started.next.account.description':
    'Ställ in språk och tema, hantera inloggningen och se din arbetsyta.',
  'help.article.keyboard-shortcuts.title': 'Kortkommandon',
  'help.article.keyboard-shortcuts.summary':
    'Tangenterna som fungerar när du skriver i en konversation, flyttar saker i planeraren och använder kartan och dess listor.',
  'help.article.keyboard-shortcuts.intro':
    'Det här är alla produktens kortkommandon. Inget fungerar överallt: varje kommando gäller bara där det beskrivs.',
  'help.article.keyboard-shortcuts.conv.heading': 'Skriva i en konversation',
  'help.article.keyboard-shortcuts.conv.body':
    'I meddelanderutan i en konversation, på en enhet med mus eller styrplatta:',
  'help.article.keyboard-shortcuts.conv.send': 'Skickar meddelandet.',
  'help.article.keyboard-shortcuts.conv.line': 'Lägger till en ny rad.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Avbryter medan du redigerar ett meddelande eller svarar på ett.',
  'help.article.keyboard-shortcuts.conv.touch':
    'På en pekskärm lägger Enter till en rad. Använd skicka-knappen för att skicka.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Flytta saker i planeraren',
  'help.article.keyboard-shortcuts.planner.body':
    'Varje stopp, anteckning och transport under en dag har ett handtag för omordning. Med ett handtag i fokus:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Lyfter objektet och släpper det, så länge det hålls, på den dag det är över. Enter gör samma sak.',
  'help.article.keyboard-shortcuts.planner.move':
    'Flyttar det hållna objektet uppåt och nedåt i resplanen och mellan dagar.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Lägger tillbaka det hållna objektet där det var.',
  'help.article.keyboard-shortcuts.planner.escape':
    'När inget hålls slutar det först placera en nål på kartan och rensar sedan markeringen.',
  'help.article.keyboard-shortcuts.map.heading': 'Kartan och dess listor',
  'help.article.keyboard-shortcuts.map.list':
    'I atlasen är landlistan ett enda stopp för Tab-tangenten. Med ett land i listan i fokus:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Går uppåt och nedåt i listan, ett land i taget.',
  'help.article.keyboard-shortcuts.map.page':
    'Går fem länder uppåt. Page Down går fem nedåt.',
  'help.article.keyboard-shortcuts.map.home':
    'Går till det första landet. End går till det sista.',
  'help.article.keyboard-shortcuts.map.type':
    'Att skriva början av ett lands namn hoppar till det.',
  'help.article.keyboard-shortcuts.map.bars':
    'Kategorifiltret ovanför en karta och kartans kontroller är verktygsfält. Med en knapp i ett av dem i fokus:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Flyttar mellan knapparna: längs filtret eller uppåt och nedåt bland kontrollerna.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Går till den första knappen. End går till den sista.',
  'help.article.getting-started.next.shortcuts.label': 'Kortkommandon',
  'help.article.getting-started.next.shortcuts.description':
    'Se vilka tangenter som skriver, flyttar och bläddrar åt dig.',
  'help.article.plans-and-billing.title': 'Abonnemang och betalning',
  'help.article.plans-and-billing.summary':
    'Läs arbetsytans abonnemang och gränser, byt abonnemang och hantera betalningen.',
  'help.article.plans-and-billing.intro':
    'Ett abonnemang hör till en arbetsyta, inte till en person. Allt här finns på skärmen ”Fakturering” i Inställningar.',
  'help.article.plans-and-billing.read.heading':
    'Läsa ditt abonnemang och dess gränser',
  'help.article.plans-and-billing.read.body':
    'Överst på skärmen står det nuvarande abonnemanget och om det förnyas eller upphör. Under det visar användningen hur mycket av varje gräns arbetsytan har använt: medlemmar, resor, lagring och platser.',
  'help.article.plans-and-billing.read.live':
    'Användningen räknas live och följer det abonnemang som gäller just nu. En mätare säger till när gränsen är slut och när abonnemanget saknar gräns.',
  'help.article.plans-and-billing.read.role.title':
    'Bara ägare och administratörer kan ändra något',
  'help.article.plans-and-billing.read.role.body':
    'Är du medlem i arbetsytan kan du läsa skärmen ”Fakturering” men inte ändra den.',
  'help.article.plans-and-billing.change.heading': 'Byta abonnemang',
  'help.article.plans-and-billing.change.interval.title': 'Välj månad eller år',
  'help.article.plans-and-billing.change.interval.detail':
    'Använd omkopplaren ”Betalningsintervall” ovanför abonnemangen.',
  'help.article.plans-and-billing.change.members.title': 'Ange medlemmarna',
  'help.article.plans-and-billing.change.members.detail':
    'Välj först antalet medlemmar på ett abonnemang som faktureras per medlem. Det kan inte vara färre än de som redan finns i arbetsytan.',
  'help.article.plans-and-billing.change.choose.title': 'Välj abonnemang',
  'help.article.plans-and-billing.change.choose.detail':
    'Tryck på knappen för det abonnemang du vill ha. Beroende på ändringen går du till Polar för att betala, eller så görs ändringen direkt och du kommer tillbaka hit.',
  'help.article.plans-and-billing.change.confirm':
    'Skärmen bekräftar sedan det nya abonnemanget, eller säger att ändringen är schemalagd och när den gäller. Väntar den fortfarande, använd ”Uppdatera”.',
  'help.article.plans-and-billing.change.code':
    'Har du en kampanjkod? Öppna ”Har du en kampanjkod?” ovanför abonnemangen och skriv in den. Den gäller från nästa förnyelse.',
  'help.article.plans-and-billing.pay.heading': 'Hantera betalningen',
  'help.article.plans-and-billing.pay.body':
    '”Hantera faktureringen” öppnar faktureringsportalen hos Polar, vår betalleverantör. Kort, faktureringsadress och kvitton hanteras där, liksom uppsägning.',
  'help.article.plans-and-billing.pay.none':
    'Tills en arbetsyta har valt ett betalt abonnemang finns ingen faktureringsprofil och ”Hantera faktureringen” är avstängd. Att välja ett betalt abonnemang skapar en.',
  'help.article.plans-and-billing.pay.orders':
    '”Ordrar” längre ned på skärmen listar arbetsytans ordrar, nyaste först.',
  'help.article.plans-and-billing.pay.failed':
    'Gick den senaste betalningen inte igenom säger abonnemangsblocket överst det. Uppdatera ditt kort i portalen.',
  'help.article.getting-started.next.billing.label': 'Abonnemang och betalning',
  'help.article.getting-started.next.billing.description':
    'Läs abonnemang och gränser, byt abonnemang och hantera betalningen.',
} satisfies TranslationOf<typeof En>

export default messages
