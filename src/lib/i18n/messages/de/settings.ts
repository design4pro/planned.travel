/**
 * Everything the settings module says, in German.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** Second person singular, as everywhere else in the German
 * catalogue. Even the billing screen says „du": a settings page that switched
 * to „Sie" for money would read as a different product.
 *
 * **Two senses of one English word.** `plan` is „Tarif" when it is something a
 * workspace pays for and „Ablauf" when it is the day-by-day itinerary; the
 * settings module only ever means the first. `Workspace` is „Arbeitsbereich"
 * throughout, `seat` is „Platz", `quota` is „Kontingent".
 *
 * **The three plan names are words, not proper nouns.** English calls them
 * Free, Solo and Crew; German reads „Gratis", „Einzel" and „Gruppe". What is
 * stable across languages is the plan *id* in `src/lib/plans.ts`, which the
 * invoice and Polar carry and no reader ever sees.
 *
 * **The euro carries its region.** Every other currency in the list is named by
 * the country that issues it — „Britisches Pfund", „US-Dollar" — so the euro is
 * given the same parenthetical rather than sitting there as a bare word with no
 * home.
 *
 * **Plural.** `Intl.PluralRules('de')` reports `one` and `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Versionsverlauf',
  'nav.releases.hint': 'Entdecke die Verbesserungen',
  'releases.title': 'Versionsverlauf',
  'releases.description':
    'Veröffentlichte Verbesserungen und Fehlerbehebungen in planned.travel.',
  'releases.version': 'Ausgabe {version}',
  'releases.shipped': 'Veröffentlicht am {date}',
  'releases.updated': 'Hinweise aktualisiert am {date}',
  'releases.features': 'Verbesserungen',
  'releases.fixes': 'Fehlerbehebungen',
  'releases.empty.title': 'Noch keine Versionshinweise',
  'releases.empty.body':
    'Hier erscheinen veröffentlichte Verbesserungen und Fehlerbehebungen.',
  'releases.error':
    'Der Versionsverlauf konnte nicht geladen werden. Versuche es erneut.',
  'releases.olderError':
    'Ältere Versionen konnten nicht geladen werden. Deine aktuelle Liste bleibt erhalten.',
  'releases.retry': 'Erneut versuchen',
  'releases.loading': 'Versionsverlauf wird geladen…',
  'releases.older': 'Ältere Versionen anzeigen',
  'releases.fallback': 'Diese Hinweise sind auf Englisch verfügbar.',
  'releases.loaded': {
    one: 'Geladene ältere Versionen: {value}.',
    other: 'Geladene ältere Versionen: {value}.',
  },

  'workspace.invite.invite': 'Einladen',
  'workspace.invite.resend': 'Erneut senden',
  'workspace.invite.revoke': 'Widerrufen',
  'workspace.invite.confirm': 'Einladung widerrufen',
  'workspace.invite.expired': 'Abgelaufen',
  'workspace.invite.by': 'Eingeladen von {name}',
  'workspace.invite.sent': 'Einladung gesendet',
  'workspace.invite.revoked': 'Einladung widerrufen',
  'workspace.invite.delivery':
    'Einladung gespeichert, aber der E-Mail-Versand ist fehlgeschlagen. Bitte erneut senden.',
  'workspace.invite.duplicate':
    'Eine Einladung steht bereits aus. Bitte erneut senden.',
  'workspace.invite.existing':
    'Diese Person ist bereits Mitglied des Arbeitsbereichs.',
  'workspace.invite.failed':
    'Einladung nicht verfügbar. Liste aktualisieren und erneut versuchen.',
  'workspace.invite.reload': 'Einladungen aktualisieren',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Konto',
  'page.title': 'Einstellungen',
  'page.description':
    'Alles über dich, deinen Arbeitsbereich und das Verhalten von planned.travel',
  'page.error': 'Die Einstellungen wurden nicht geladen',

  'nav.label': 'Bereiche der Einstellungen',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Du, Datum, Geld und Einheiten',
  'nav.language': 'Sprache',
  'nav.language.hint': 'Die Sprache aller Bildschirme',
  'nav.appearance': 'Darstellung',
  'nav.appearance.hint': 'Thema, Bewegung und Karte',
  'nav.security': 'Sicherheit',
  'nav.security.hint': 'Passwort, Zwei-Faktor, Schlüssel',
  'nav.notifications': 'Mitteilungen',
  'nav.notifications.hint': 'Posteingang, E-Mail und Handy',
  'nav.workspace': 'Arbeitsbereich',
  'nav.workspace.hint': 'Mitglieder und Vorgaben',
  'nav.admin': 'Arbeitsbereichskonsole',
  'nav.admin.hint': 'Mitglieder, Einladungen und letzte Aktivitäten',
  'nav.billing': 'Abrechnung',
  'nav.billing.hint': 'Tarif, Plätze und Rechnungen',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Änderungen speichern',
  'error.retryBody':
    'Nichts ist verloren. Prüfe deine Verbindung und versuche es noch einmal.',
  'role.owner': 'Inhaber',
  'role.admin': 'Administrator',
  'role.member': 'Mitglied',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Vom Arbeitsbereich — {value}',
  'regional.currency.AUD': 'Australischer Dollar',
  'regional.currency.CAD': 'Kanadischer Dollar',
  'regional.currency.CHF': 'Schweizer Franken',
  'regional.currency.EUR': 'Euro (Eurozone)',
  'regional.currency.GBP': 'Britisches Pfund',
  'regional.currency.JPY': 'Japanischer Yen',
  'regional.currency.PLN': 'Polnischer Złoty',
  'regional.currency.SEK': 'Schwedische Krone',
  'regional.currency.USD': 'US-Dollar',
  'regional.distance.metric': 'Kilometer',
  'regional.distance.imperial': 'Meilen',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Dein Profil wurde nicht geladen',
  'profile.account.title': 'Dein Konto',
  'profile.account.description':
    'Name und E-Mail stammen aus dem Konto, mit dem du dich anmeldest.',
  'profile.email.verified': 'E-Mail bestätigt',
  'profile.email.unverified': 'E-Mail nicht bestätigt',
  'profile.twoFactor.on': 'Zwei-Faktor aktiv',
  'profile.figure.workspace': 'Arbeitsbereich',
  'profile.figure.role': 'Rolle',
  'profile.figure.joined': 'Mitglied seit',
  'profile.figure.joinedUnknown': 'Nicht erfasst',
  'profile.regional.title': 'Datum, Geld und Einheiten',
  'profile.regional.description':
    'Diese Angaben gelten nur für dich und übergehen die Vorgaben des Arbeitsbereichs. Was auf der Vorgabe stehen bleibt, folgt weiter dem Arbeitsbereich.',
  'profile.regional.saving': 'Deine Einstellungen werden gespeichert',
  'profile.regional.saved': 'Deine Einstellungen sind gespeichert',
  'profile.regional.saveFailed': 'Deine Einstellungen wurden nicht gespeichert',
  'profile.language.label': 'Sprache',
  'profile.language.hint':
    'Wird auf einem eigenen Bildschirm gewählt, wo jede Sprache in ihrer eigenen Schrift steht.',
  'profile.language.action': 'Ändern',
  'profile.timezone.label': 'Zeitzone',
  'profile.timezone.hint':
    'Abfahrts- und Ankunftszeiten werden daran gemessen.',
  'profile.currency.label': 'Währung',
  'profile.currency.hint':
    'Neue Reisen starten in dieser Währung; jede Reise darf davon abweichen.',
  'profile.dateFormat.label': 'Datumsformat',
  'profile.weekStart.label': 'Woche beginnt am',
  'profile.weekStart.hint':
    'Gilt für jeden Kalender, auch für das Jahresraster im Urlaub.',
  'profile.distance.label': 'Entfernung',

  /* --------------------------------------------------------------- language */
  'language.error': 'Deine Spracheinstellungen wurden nicht geladen',
  'language.section.title': 'Sprache',
  'language.section.description':
    'Jeder Bildschirm, jede Schaltfläche und jedes Datum liest sich in der Sprache, die du hier wählst — dreiundzwanzig davon, jede in ihrer eigenen Schrift.',
  'language.label': 'Sprache wählen',
  'language.followWorkspace': 'Dem Arbeitsbereich folgen',
  'language.state.yours': 'Deine Sprache',
  'language.state.workspace': 'Vom Arbeitsbereich vorgegeben',
  'language.state.hint.override':
    'Deine eigene Wahl. Sie gilt nur für dich, auf jedem Gerät, mit dem du dich anmeldest.',
  'language.state.hint.workspace':
    'Du hast keine eigene Sprache gewählt, also liest du das, worauf der Arbeitsbereich eingestellt ist. Ein Inhaber oder Administrator kann das unter Arbeitsbereich ändern.',
  'language.saved': 'planned.travel spricht jetzt {language}',
  'language.saveFailed': 'Deine Sprache wurde nicht geändert',
  'language.saveFailedBody':
    'Nichts ist verloren und du liest weiterhin {language}. Prüfe deine Verbindung und wähle dann noch einmal.',
  'language.reload.title': 'Deine Sprache ist gespeichert',
  'language.reload.body':
    'Diese Seite konnte den Wechsel zu {language} nicht zu Ende bringen. Lade sie neu, um das Produkt in deiner neuen Sprache zu lesen.',
  'language.sample.title': 'So werden Datum und Zahlen gelesen',
  'language.sample.description':
    'Dieselben drei Werte, geschrieben, wie diese Sprache sie schreibt.',
  'language.sample.date': 'Ein Datum',
  'language.sample.number': 'Eine Zahl',
  'language.sample.money': 'Ein Betrag',
  'language.legal':
    'Die Nutzungsbedingungen und der Datenschutzhinweis erscheinen nur auf Englisch. Alles andere im Produkt ist übersetzt.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Anordnung',
  'appearance.layout.label': 'Breites Layout',
  'appearance.layout.hint':
    'Nutze die volle App-Breite und richte Dashboard-Widgets an der nächsten Reise aus. Wird nur in diesem Browser gespeichert.',
  'appearance.error': 'Die Darstellung wurde nicht geladen',
  'appearance.theme.title': 'Thema',
  'appearance.theme.description':
    'Beide Themen sind gestaltet, nicht umgedreht. Nimm das, mit dem du am angenehmsten liest.',
  'appearance.theme.light': 'Hell',
  'appearance.theme.lightHint': 'Warmes Papier, den ganzen Tag',
  'appearance.theme.dark': 'Dunkel',
  'appearance.theme.darkHint': 'Warme Kohle, niemals Schwarz',
  'appearance.theme.system': 'Automatisch',
  'appearance.theme.systemHint': 'Dem Gerät folgen',
  'appearance.theme.showing': 'Zu sehen ist gerade die {palette} Palette.',
  'appearance.theme.showingSystem':
    'Zu sehen ist gerade die {palette} Palette, passend zu deinem Gerät.',
  'appearance.palette.light': 'helle',
  'appearance.palette.dark': 'dunkle',
  'appearance.motion.title': 'Bewegung und Karten',
  'appearance.motion.label': 'Bewegung reduzieren',
  'appearance.motion.hint':
    'Kürzt Einblendungen auf ein schlichtes Aufblenden. Die Einstellung deines Betriebssystems wird ohnehin immer beachtet.',
  'appearance.map.label': 'Kartenstil',
  'appearance.map.hint': 'Die Grundkarte für Planer und Weltkarte.',
  'appearance.map.workspace': 'Dem Arbeitsbereich folgen',
  'appearance.map.workspaceHint':
    'Was der Inhaber des Arbeitsbereichs gewählt hat.',
  'appearance.map.auto': 'Automatisch',
  'appearance.map.autoHint': 'Folgt dem hellen oder dunklen Erscheinungsbild.',
  'appearance.map.paper': 'Papier',
  'appearance.map.paperHint': 'Warm und hell, in jedem Erscheinungsbild.',
  'appearance.map.charcoal': 'Kohle',
  'appearance.map.charcoalHint': 'Warm und dunkel, in jedem Erscheinungsbild.',
  'appearance.map.quiet': 'Ruhig',
  'appearance.map.quietHint':
    'Ohne Straßennamen, damit die Pins zuerst gelesen werden.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Auf einem geteilten Bildschirm',
  'appearance.privacy.codesLabel':
    'Bestätigungscodes verbergen, bis ich sie sehen möchte',
  'appearance.privacy.codesHint':
    'Buchungsreferenzen und Bestätigungsnummern bleiben im Buchungsbereich und bei den Transporten verdeckt, bis Sie darauf klicken oder tippen, und werden wieder verdeckt, sobald Sie weitergehen. Preise werden nie verborgen.',
  'appearance.saveFailed': 'Diese Änderung wurde nicht gespeichert',
  'appearance.saveFailedBody':
    'Hier ist sie zu sehen, auf dem nächsten Gerät, mit dem du dich anmeldest, aber nicht.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Die Sicherheit wurde nicht geladen',
  'security.unverified.title': 'Deine E-Mail-Adresse ist noch nicht bestätigt',
  'security.unverified.body':
    'Neue Passwörter und Reiseeinladungen gehen an {email}. Die Bestätigung ist der Nachweis, dass die Adresse dir gehört.',
  'security.unverified.action': 'Link noch einmal senden',
  'security.signin.title': 'Anmeldung',
  'security.signin.description':
    'Wie du nachweist, dass du es bist. Zwei-Faktor und Zugangsschlüssel sind beide stärker als ein Passwort allein.',
  'security.email.label': 'E-Mail-Adresse',
  'security.email.verified': 'Bestätigt',
  'security.email.unverified': 'Nicht bestätigt',
  'security.password.label': 'Passwort',
  'security.password.hint':
    'Ändere es, wann du willst — du bekommst einen einmaligen Link, statt nach dem alten gefragt zu werden.',
  'security.password.action': 'Passwort ändern',
  'security.twoFactor.label': 'Zwei-Faktor-Anmeldung',
  'security.twoFactor.onHint':
    'Bei der Anmeldung mit E-Mail und Passwort wird ein Code aus deiner Authenticator-App abgefragt, außer du vertraust diesem Browser.',
  'security.twoFactor.offHint':
    'Ergänze dein Passwort um einen sechsstelligen Code aus einer Authenticator-App.',
  'security.twoFactor.on': 'An',
  'security.twoFactor.off': 'Aus',
  'security.twoFactor.manage': 'Verwalten',
  'security.twoFactor.enable': 'Einschalten',
  'security.passkeys.label': 'Zugangsschlüssel',
  'security.passkeys.hint':
    'Melde dich mit Fingerabdruck, Gesichtserkennung oder einem Sicherheitsstick an, statt etwas zu tippen.',
  'security.passkeys.action': 'Zugangsschlüssel verwalten',
  'security.session.title': 'Diese Sitzung',
  'security.session.description': 'Der Browser, in dem du das gerade liest.',
  'security.session.label': 'Angemeldet als',
  'security.session.expires': 'Läuft ab {date}',
  'security.session.expiresSoon': 'bald',
  'security.session.noExpiry': 'Kein Ablauf erfasst',
  'security.signOut.label': 'Abmelden',
  'security.signOut.hint':
    'Beendet diese Sitzung und bringt dich zurück zur Anmeldung. Andere Geräte bleiben angemeldet.',
  'security.signOut.pending': 'Du wirst abgemeldet',
  'security.signOut.failed': 'Du wurdest nicht abgemeldet',
  'security.signOut.failedBody':
    'Prüfe deine Verbindung und versuche es noch einmal.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Die Mitteilungseinstellungen wurden nicht geladen',
  'notifications.title': 'Mitteilungen',
  'notifications.description':
    'Jeder Schalter gilt nur für dich. Ihn auszuschalten verhindert nie das Ereignis selbst — nur, dass wir dir davon erzählen.',
  'notifications.caption': 'Welche Mitteilungen welchen Kanal erreichen',
  'notifications.event': 'Ereignis',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Diese Einstellung wurde nicht gespeichert',
  'notifications.saveFailedBody':
    'Der Schalter steht wieder wie vorher. Prüfe deine Verbindung und versuche es noch einmal.',
  'notifications.channel.in_app': 'In der App',
  'notifications.channel.in_app.hint': 'Die Glocke in der Kopfzeile',
  'notifications.channel.email': 'E-Mail',
  'notifications.channel.email.hint': 'An deine Anmeldeadresse',
  'notifications.channel.push': 'Handy',
  'notifications.channel.push.hint':
    'Auf Geräten, auf denen du es erlaubt hast',
  'notifications.event.trip.invited': 'Reiseeinladungen',
  'notifications.event.trip.invited.hint':
    'Jemand nimmt dich in eine Reise auf, die er plant.',
  'notifications.event.trip.updated': 'Planänderungen',
  'notifications.event.trip.updated.hint':
    'Ein Tag, ein Halt oder ein Datum verschiebt sich auf einer Reise, auf der du bist.',
  'notifications.event.trip.starting_soon': 'Erinnerung vor der Abreise',
  'notifications.event.trip.starting_soon.hint':
    'Ein Hinweis in den Tagen vor dem Start.',
  'notifications.event.reservation.reminder': 'Buchungserinnerungen',
  'notifications.event.reservation.reminder.hint':
    'Eine Unterkunft, ein Tisch oder ein Ticket steht an.',
  'notifications.event.expense.added': 'Neue Ausgaben',
  'notifications.event.expense.added.hint':
    'Jemand trägt Geld ein, das auf einer gemeinsamen Reise ausgegeben wurde.',
  'notifications.event.expense.settled': 'Ausgeglichene Beträge',
  'notifications.event.expense.settled.hint':
    'Ein Betrag, an dem du beteiligt warst, ist bezahlt.',
  'notifications.event.list.assigned': 'Zugewiesene Punkte',
  'notifications.event.list.assigned.hint':
    'Etwas auf einer Pack- oder Aufgabenliste wird dir zugeteilt.',
  'notifications.event.collab.message': 'Gespräch zur Reise',
  'notifications.event.collab.message.hint':
    'Neue Nachrichten auf einer Reise, auf der du unterwegs bist.',
  'notifications.event.organization.invited': 'Einladungen in Arbeitsbereiche',
  'notifications.event.organization.invited.hint':
    'Du wirst in einen Arbeitsbereich eingeladen.',

  'notifications.event.billing.plan_changed': 'Abo-Änderungen',
  'notifications.event.billing.plan_changed.hint':
    'Dein Arbeitsbereich wechselt den Tarif.',
  'notifications.event.billing.invoice_paid': 'Zahlungsbelege',
  'notifications.event.billing.invoice_paid.hint':
    'Eine Rechnung deines Arbeitsbereichs wurde bezahlt.',
  'notifications.event.billing.payment_failed': 'Zahlungsprobleme',
  'notifications.event.billing.payment_failed.hint':
    'Eine Abbuchung für deinen Arbeitsbereich ist fehlgeschlagen.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Der Arbeitsbereich wurde nicht geladen',
  'workspace.summary.description': 'Tarif {plan} · angelegt {date}',
  'workspace.summary.createdRecently': 'kürzlich',
  'workspace.summary.billingAction': 'Tarif und Abrechnung',
  'workspace.seats.label': 'Belegte Plätze',
  'workspace.seats.value': '{used} von {limit}',
  'workspace.seats.note':
    'Offene Einladungen zählen gegen eure Plätze, damit ein Arbeitsbereich nie mehr belegt, als sein Tarif bezahlt.',
  'workspace.seatsFull.title': 'Alle Plätze dieses Tarifs sind belegt',
  'workspace.seatsFull.body':
    '{members} und {invitations} füllen alle {limit} Plätze.',
  'workspace.seatsFull.action': 'Plätze hinzubuchen',
  'workspace.members.count': {
    one: '{value} Mitglied',
    other: '{value} Mitglieder',
  },
  'workspace.invitations.count': {
    one: '{value} offene Einladung',
    other: '{value} offene Einladungen',
  },
  'workspace.members.title': 'Mitglieder',
  'workspace.members.description':
    'Alle, die die Reisen, das Geld und die Dateien in diesem Arbeitsbereich sehen.',
  'workspace.members.tableLabel': 'Mitglieder dieses Arbeitsbereichs',
  'workspace.members.person': 'Name',
  'workspace.members.role': 'Rolle',
  'workspace.members.joined': 'Dabei seit',
  'workspace.invitations.title': 'Einladungen',
  'workspace.invitations.description':
    'Menschen, die eingeladen wurden, aber noch nicht dabei sind.',
  'workspace.invitations.emptyTitle': 'Keine offenen Einladungen',
  'workspace.invitations.emptyBody':
    'Alle, die in diesen Arbeitsbereich eingeladen wurden, sind schon dabei.',
  'workspace.invitations.expires': 'Läuft ab {date}',
  'workspace.invitations.expiresSoon': 'bald',
  'workspace.defaults.title': 'Gemeinsame Vorgaben',
  'workspace.defaults.description':
    'Womit eine neue Reise und ein neues Mitglied starten. Jede und jeder darf das im eigenen Profil übergehen.',
  'workspace.defaults.readOnly': 'Nur lesen',
  'workspace.defaults.saving': 'Die Vorgaben werden gespeichert',
  'workspace.defaults.saved':
    'Die Vorgaben des Arbeitsbereichs sind gespeichert',
  'workspace.defaults.saveFailed': 'Die Vorgaben wurden nicht gespeichert',
  'workspace.defaults.saveFailedBody':
    'Nur Inhaber und Administratoren dürfen sie ändern. Prüfe deine Verbindung und versuche es dann noch einmal.',
  'workspace.currency.label': 'Standardwährung',
  'workspace.currency.hint': 'Darin werden neue Reisen budgetiert.',
  'workspace.language.label': 'Sprache',
  'workspace.language.hint':
    'Was ein Mitglied liest, das keine eigene Sprache gewählt hat.',
  'workspace.timezone.label': 'Zeitzone',
  'workspace.dateFormat.label': 'Datumsformat',
  'workspace.weekStart.label': 'Woche beginnt am',
  'workspace.distance.label': 'Entfernung',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Die Abrechnung wurde nicht geladen',
  'billing.loading': 'Tarif und Belege werden geladen',
  'billing.status.none': 'Kein Abonnement',
  'billing.status.trialing': 'Testphase',
  'billing.status.active': 'Aktiv',
  'billing.status.past_due': 'Zahlung fehlgeschlagen',
  'billing.status.unpaid': 'Unbezahlt',
  'billing.status.paused': 'Pausiert',
  'billing.status.canceled': 'Gekündigt',
  'billing.status.incomplete': 'Unvollständig',
  'billing.status.incomplete_expired': 'Abgelaufen',

  'billing.return.pending': 'Planänderung wird geprüft',
  'billing.return.checking': 'Abrechnungsstatus wird geprüft',
  'billing.return.confirmed': 'Plan bestätigt',
  'billing.return.scheduled': 'Planänderung vorgemerkt',
  'billing.return.delayed': 'Die Bestätigung dauert länger',
  'billing.return.body':
    'Aktualisiere die Seite, um erneut zu prüfen. Bleibt die Änderung unbestätigt, kontaktiere den Support.',
  'billing.return.scheduledBody':
    'Die Änderung gilt ab {date}. Bis dahin bleibt dein aktueller Plan bestehen. Änderungen der Anzahl der Plätze sind damit nicht bestätigt.',

  'billing.checkout.cancelledTitle': 'Bezahlvorgang abgebrochen',
  'billing.checkout.cancelledBody':
    'Es wurde nichts abgebucht und dein Tarif ist unverändert.',
  'billing.portal.backTitle': 'Zurück von Polar',
  'billing.portal.backBody':
    'Was du dort geändert hast, landet hier, sobald Polar es bestätigt.',
  'billing.refresh': 'Aktualisieren',
  'billing.readOnly.title': 'Du bist Mitglied dieses Arbeitsbereichs',
  'billing.readOnly.body':
    'Nur Inhaber und Administratoren können das Abonnement ändern. Alles darunter kannst du nur lesen.',

  'billing.hero.label': 'Aktueller Tarif',
  'billing.hero.endsAtPeriod': 'Endet zum Periodenschluss',
  'billing.hero.perYear': '/ Jahr',
  'billing.hero.perMonth': '/ Monat',
  'billing.hero.freeAllowance': '{trips} Reisen, eine Person',
  'billing.hero.perSeatLine': '{seats} Mitglieder × {price}',
  'billing.hero.singleTraveller': 'Eine reisende Person',
  'billing.price.free': 'Kostenlos',
  'billing.provider.opening': 'Polar wird geöffnet',
  'billing.renewal.trialEndsToday':
    'Deine Testphase endet heute. Die erste Abbuchung folgt, sofern du vorher nicht kündigst.',
  'billing.renewal.trialEndsIn': {
    one: 'Deine Testphase endet in {value} Tag, danach folgt die erste Abbuchung, sofern du vorher nicht kündigst.',
    other:
      'Deine Testphase endet in {value} Tagen, danach folgt die erste Abbuchung, sofern du vorher nicht kündigst.',
  },
  'billing.renewal.trialEnded': 'Deine Testphase ist vorbei.',
  'billing.renewal.endsNoDate':
    'Dieser Tarif ist zum Auslaufen vorgemerkt und verlängert sich nicht.',
  'billing.renewal.endsOn':
    'Dieser Tarif endet am {date}. Gelöscht wird nichts — die bezahlten Module schließen einfach zu.',
  'billing.renewal.pastDue':
    'Die letzte Zahlung ging nicht durch. Aktualisiere deine Karte, damit die bezahlten Module bleiben.',
  'billing.renewal.unpaid':
    'Dieses Abonnement ist unbezahlt und die bezahlten Module sind zu.',
  'billing.renewal.paused':
    'Dieses Abonnement pausiert. Setz es fort, sobald du wieder losziehst.',
  'billing.renewal.lapsed':
    'Wähle unten einen Tarif, um Buchungen und Tagebuch wieder zu öffnen.',
  'billing.renewal.incomplete':
    'Polar wartet noch auf die Bestätigung dieser Zahlung.',
  'billing.renewal.free':
    'Zwei Reisen gleichzeitig, aufs Haus. Wechsle, sobald dir das zu eng wird.',
  'billing.renewal.auto': 'Verlängert sich automatisch.',
  'billing.renewal.renewsOn': 'Verlängert sich am {date}.',

  'billing.usage.title': 'Nutzung',
  'billing.usage.description':
    'Live gezählt, damit kein Balken veraltet. Die Grenzen richten sich nach dem Tarif, der gerade gilt.',
  'billing.quota.seats': 'Mitglieder',
  'billing.quota.trips': 'Reisen',
  'billing.quota.storageBytes': 'Speicher',
  'billing.quota.unlimited': 'Unbegrenzt',
  'billing.quota.places': 'Orte',
  'billing.quota.placesHint': 'Über alle Reisen in diesem Arbeitsbereich',
  'billing.quota.exhausted.places': 'Das Kontingent für Orte ist aufgebraucht',
  'billing.quota.over.places': 'Limit für Orte um {value} überschritten',
  'billing.quota.noLimit': 'In diesem Tarif ohne Grenze',
  'billing.quota.used': '{quota} belegt',
  'billing.quota.value': '{used} von {limit}',
  'billing.quota.over.seats': {
    one: '{value} Platz über der Grenze dieses Tarifs',
    other: '{value} Plätze über der Grenze dieses Tarifs',
  },
  'billing.quota.over.trips': {
    one: '{value} Reiseplatz über der Grenze dieses Tarifs',
    other: '{value} Reiseplätze über der Grenze dieses Tarifs',
  },
  'billing.quota.over.storage': '{value} über der Grenze dieses Tarifs',
  'billing.quota.exhausted.seats': 'Alle Plätze dieses Tarifs sind belegt',
  'billing.quota.exhausted.trips': 'Alle Reiseplätze dieses Tarifs sind belegt',
  'billing.quota.exhausted.storage': 'Der Speicher dieses Tarifs ist voll',
  'billing.quota.left': 'noch {value}',

  'billing.plans.title': 'Tarife',
  'billing.plans.description':
    'Wechsle den Tarif, wann du willst. Nach oben wird taggenau verrechnet; nach unten wartet der Wechsel, bis die bezahlte Periode vorbei ist.',
  'billing.interval.label': 'Abrechnungsintervall',
  'billing.interval.monthly': 'Monatlich',
  'billing.interval.yearly': 'Jährlich',
  'billing.plan.free.name': 'Gratis',
  'billing.plan.free.tagline': 'Plane deine nächsten zwei Reisen',
  'billing.plan.free.feature.trips':
    'Zwei Reisen gleichzeitig und bis zu 150 Orte',
  'billing.plan.free.feature.itinerary': 'Ablauf Tag für Tag, auf der Karte',
  'billing.plan.free.feature.lists': 'Packlisten und einfache Budgets',
  'billing.plan.free.feature.atlas':
    'Die Weltkarte, die festhält, wo du gewesen bist',
  'billing.plan.solo.name': 'Einzel',
  'billing.plan.solo.tagline': 'Für alle, die jede Kleinigkeit selbst planen',
  'billing.plan.solo.feature.trips': 'Unbegrenzt viele Reisen und Orte',
  'billing.plan.solo.feature.modules':
    'Alle Planungsmodule — Buchungen, Tagebuch, Budgets, Packen',
  'billing.plan.solo.feature.storage': '5 GB für Fotos und Dokumente',
  'billing.plan.solo.feature.export': 'Export als PDF und Kalender',
  'billing.plan.crew.name': 'Gruppe',
  'billing.plan.crew.tagline': 'Für Familien, Freundeskreise und kleine Teams',
  'billing.plan.crew.feature.members':
    'Bis zu zehn Mitglieder, pro Person abgerechnet',
  'billing.plan.crew.feature.realtime':
    'Zusammenarbeit in Echtzeit, jede Hand sichtbar auf der Karte',
  'billing.plan.crew.feature.everything':
    'Unbegrenzt viele Reisen und Orte sowie alle Module',
  'billing.plan.crew.feature.storage':
    'Gemeinsamer Platz für die Fotos und Dokumente aller',

  'billing.plan.current': 'Aktueller Tarif',
  'billing.plan.currentBadge': 'Aktuell',
  'billing.plan.popular': 'Beliebt',
  'billing.plan.switchYearly': 'Auf jährlich wechseln',
  'billing.plan.switchMonthly': 'Auf monatlich wechseln',
  'billing.plan.upgradeTo': 'Auf {plan} hochstufen',
  'billing.plan.changeTo': 'Auf {plan} umstellen',
  'billing.plan.perMemberMonth': '/ Mitglied / Monat',
  'billing.plan.perMonth': '/ Monat',
  'billing.plan.alwaysFree': 'Immer gratis, ohne Karte',
  'billing.plan.billedYearly': '{amount} jährlich abgerechnet',
  'billing.plan.billedMonthly': '{amount} monatlich abgerechnet',
  'billing.plan.members': 'Mitglieder',
  'billing.plan.membersHint': 'Jederzeit änderbar — die Abrechnung folgt mit.',
  'billing.plan.seatOption': {
    one: '{value} Mitglied',
    other: '{value} Mitglieder',
  },

  'billing.invoices.number': 'Rechnung',
  'billing.invoices.date': 'Datum',
  'billing.invoices.amount': 'Betrag',
  'billing.invoices.status': 'Zahlungsstatus',
  'billing.invoice.paid': 'Bezahlt',
  'billing.invoice.draft': 'Entwurf',
  'billing.invoice.void': 'Storniert',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Der Zahlungsanbieter hat die Anfrage abgelehnt. Versuche es in einem Moment erneut.',
  'billing.failure.reference': 'Referenz für den Support: {reference}',
  'billing.failure.forbidden':
    'Deine Rolle erlaubt das für die Abrechnung dieses Arbeitsbereichs nicht. Bitte eine Inhaberin, einen Inhaber oder eine Administration darum.',
  'billing.failure.providerRefused':
    'Polar hat diese Änderung nicht angenommen. Prüfe die Platzanzahl gegen deine Mitglieder und versuche es dann erneut oder nutze das Abrechnungsportal.',
  'billing.failure.rateLimited':
    'Polar ist gerade ausgelastet. Es wurde nichts geändert. Versuche es in einer Minute erneut.',
  'billing.failure.notConnected':
    'Die Abrechnung ist in dieser Bereitstellung noch nicht verbunden, daher wurde nichts geändert. Wende dich an den Support.',
  'billing.failure.orderNotInvoiceable':
    'Polar kann für diese Bestellung keine Rechnung ausstellen. Fehlen Rechnungsname oder -adresse, trage sie im Abrechnungsportal nach und versuche es erneut; andernfalls wende dich an den Support.',
  'billing.discount.toggle': 'Haben Sie einen Aktionscode?',
  'billing.discount.label': 'Aktionscode',
  'billing.discount.hint': 'Gilt für den Tarif, den Sie als Nächstes wählen.',
  'billing.discount.hintCurrent':
    'Wenden Sie ihn auf Ihren aktuellen Tarif an oder wählen Sie unten einen Tarif.',
  'billing.discount.applyCurrent': 'Auf aktuellen Tarif anwenden',
  'billing.discount.applying': 'Code wird angewendet…',
  'billing.discount.invalidFormat':
    'Codes bestehen aus 3 bis 64 Buchstaben und Ziffern.',
  'billing.discount.rejected.invalid':
    'Dieser Code ist ungültig. Prüfen Sie ihn und versuchen Sie es erneut.',
  'billing.discount.rejected.rateLimited':
    'Zu viele Codes versucht. Versuchen Sie es in einer Stunde erneut.',
  'billing.discount.rejected.notApplicable':
    'Dieser Code gilt nicht für diesen Tarif.',
  'billing.discount.rejected.busy':
    'Codes können gerade nicht geprüft werden. Versuchen Sie es in einer Minute erneut.',
  'billing.discount.nextRenewal':
    'Ihr Aktionscode gilt ab Ihrer nächsten Verlängerung.',
  'billing.discount.appliedTitle': 'Aktionscode angewendet',
  'billing.hero.manage': 'Abrechnung verwalten',
  'billing.hero.manageHint':
    'Karten, Rechnungsadresse, USt-IdNr., Belege und Kündigung liegen bei Polar, das die Rechnung ausstellt.',
  'billing.hero.manageHintNone':
    'Es gibt noch kein Abrechnungsprofil. Mit einem bezahlten Tarif unten entsteht eines, und ab dann öffnet sich das Portal.',
  'billing.portal.opening': 'Abrechnungsportal wird geöffnet',
  'billing.plan.notApplied': 'Diese Änderung wurde nicht übernommen',
  'billing.plan.cancelInPortal': 'Im Portal kündigen',
  'billing.plan.seatsOverMax': {
    one: 'Dieser Workspace hat {members} Mitglieder, und {plan} rechnet höchstens {max} ab. Entferne {value} Mitglied, bevor du wechselst.',
    other:
      'Dieser Workspace hat {members} Mitglieder, und {plan} rechnet höchstens {max} ab. Entferne {value} Mitglieder, bevor du wechselst.',
  },
  'billing.plan.seatsBelowMembers':
    'Du hast {members} Mitglieder. Wähle mindestens so viele Plätze — Polar lehnt ein Abo mit weniger Plätzen als Zuweisungen ab.',
  'billing.orders.title': 'Bestellungen',
  'billing.orders.description':
    'Jede Bestellung dieses Workspace, neueste zuerst.',
  'billing.orders.receipts': 'Alle Belege',
  'billing.orders.unavailableTitle': 'Bestellungen laden nicht',
  'billing.orders.unavailableBody':
    'Polar hat für die Historie nicht rechtzeitig geantwortet. Alles darüber ist aktuell — versuche es in einem Moment erneut oder lies den vollen Verlauf im Abrechnungsportal.',
  'billing.orders.emptyTitle': 'Noch keine Bestellungen',
  'billing.orders.emptyCustomer':
    'Die erste Rechnung erscheint hier, sobald ein Abrechnungszeitraum endet.',
  'billing.orders.emptyNoCustomer':
    'Diesem Workspace wurde noch nie etwas berechnet. Wähle einen bezahlten Tarif, dann sammeln sich die Rechnungen hier.',
  'billing.orders.tableLabel': 'Bestellverlauf',
  'billing.orders.document': 'Dokument',
  'billing.orders.dateUnknown': 'Datum unbekannt',
  'billing.order.pending': 'Ausstehend',
  'billing.order.refunded': 'Erstattet',
  'billing.order.partiallyRefunded': 'Teils erstattet',
  'billing.order.noInvoiceDraft':
    'Keine Rechnung, solange die Bestellung ein Entwurf ist',
  'billing.order.preparing': 'Wird vorbereitet',
  'billing.order.renderingHint':
    'Polar erstellt Rechnung {number} noch. Der Download kommt in wenigen Sekunden zurück.',
  'billing.order.fetching': 'Rechnung wird geholt',
  'billing.order.generating': 'Polar bereitet die Rechnung vor',
  'billing.order.pdfLabel': 'Rechnung {number} als PDF',
  'billing.order.stillWritingTitle': 'Polar schreibt diese Rechnung noch',
  'billing.order.stillWritingBody':
    'Rechnung {number} wird erstellt. Der Download kommt von selbst in wenigen Sekunden zurück.',
  'billing.order.openFailed': 'Diese Rechnung ließ sich nicht öffnen',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Konto',
  'passkeys.page.title': 'Zugangsschlüssel',
  'passkeys.page.description':
    'Mit einem Zugangsschlüssel meldest du dich per Fingerabdruck, Gesichtserkennung oder Sicherheitsstick an, statt etwas zu tippen.',
  'passkeys.page.back': 'Zurück zur Sicherheit',
  'passkeys.list.label': 'Deine Zugangsschlüssel',
  'passkeys.add.action': 'Zugangsschlüssel hinzufügen',
  'passkeys.add.loading': 'Warten auf dein Gerät',
  'passkeys.add.added': 'Zugangsschlüssel hinzugefügt',
  'passkeys.add.dismissed': 'Es wurde kein Zugangsschlüssel hinzugefügt',
  'passkeys.add.exists':
    'Dieses Gerät hat bereits einen Zugangsschlüssel für dein Konto',
  'passkeys.add.failed':
    'Der Zugangsschlüssel wurde nicht hinzugefügt. Versuch es noch einmal.',
  'passkeys.add.stale':
    'Zu deiner Sicherheit erfordert die Verwaltung von Zugangsschlüsseln eine aktuelle Anmeldung. Wenn du „Erneut anmelden“ wählst, wirst du zuerst abgemeldet und dann zur Anmeldeseite weitergeleitet.',
  'passkeys.error.sessionEnded':
    'Deine Sitzung ist beendet. Melde dich erneut an, um deine Zugangsschlüssel weiter zu verwalten.',
  'passkeys.signInAgain': 'Erneut anmelden',
  'passkeys.add.limit':
    'Du hast das Limit von {value} Zugangsschlüsseln erreicht. Entferne einen, um einen weiteren hinzuzufügen.',
  'passkeys.add.unsupported':
    'Dieser Browser kann keine Zugangsschlüssel erstellen. Probiere einen anderen Browser oder ein anderes Gerät.',
  'passkeys.empty.title': 'Noch keine Zugangsschlüssel',
  'passkeys.empty.body':
    'Füge einen hinzu und melde dich per Fingerabdruck, Gesichtserkennung oder Sicherheitsstick an, statt etwas zu tippen.',
  'passkeys.row.fallbackName': 'Zugangsschlüssel · hinzugefügt am {date}',
  'passkeys.row.added': 'Hinzugefügt am {date}',
  'passkeys.row.lastUsed': 'Zuletzt verwendet am {date}',
  'passkeys.row.neverUsed': 'Noch nicht zum Anmelden verwendet',
  'passkeys.badge.synced': 'Synchronisiert',
  'passkeys.badge.singleDevice': 'Nur auf einem Gerät',
  'passkeys.error.title': 'Deine Zugangsschlüssel wurden nicht geladen',
  'passkeys.error.retry': 'Erneut versuchen',
  'passkeys.error.rateLimited':
    'Zu viele Versuche. Versuch es in ein paar Minuten noch einmal.',
  'passkeys.error.generic':
    'Prüfe deine Verbindung und versuch es noch einmal.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '{name} umbenennen',
  'passkeys.rename.fieldLabel': 'Gib diesem Zugangsschlüssel einen Namen',
  'passkeys.rename.placeholder': 'Gib ihm einen Namen, z. B. Diensthandy',
  'passkeys.rename.saving': 'Name wird gespeichert',
  'passkeys.rename.saved': 'Name gespeichert',
  'passkeys.rename.cancel': 'Abbrechen',
  'passkeys.rename.save': 'Speichern',
  'passkeys.rename.failed':
    'Der Name wurde nicht gespeichert. Versuche es erneut.',
  'passkeys.rename.missing':
    'Der Name wurde nicht gespeichert. Lade die Seite neu und prüfe die Liste der Passkeys.',
  'passkeys.rename.unknown':
    'Das Speichern konnte nicht bestätigt werden. Lade die Seite neu und prüfe deine Passkey-Liste.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': '{name} entfernen',
  'passkeys.delete.title': 'Diesen Zugangsschlüssel entfernen?',
  'passkeys.delete.body':
    'Du kannst dich dann nicht mehr mit {name} bei diesem Konto anmelden.',
  'passkeys.delete.password': 'Passwort',
  'passkeys.delete.passwordHint': 'Gib zur Bestätigung dein Passwort ein.',
  'passkeys.delete.unnamed': 'diesem unbenannten Passkey',
  'passkeys.delete.savedEntry':
    'Der gespeicherte Eintrag kann auf deinem Gerät oder in deinem Passwortmanager verbleiben.',
  'passkeys.delete.confirmOnly':
    'Deine anderen eingerichteten Anmeldemethoden kannst du weiterhin nutzen. Zum Entfernen eines Passkeys musst du dich vor Kurzem angemeldet haben. Bei einer älteren Sitzung musst du dich erneut anmelden.',
  'passkeys.delete.impersonated':
    'Du kannst keinen Passkey entfernen, während du ein anderes Konto übernimmst.',
  'passkeys.delete.refreshed':
    'Dieser Passkey war nicht verfügbar. Die Liste wurde aktualisiert.',
  'passkeys.delete.unknown':
    'Das Entfernen konnte nicht bestätigt werden. Die Passkey-Liste wurde aktualisiert.',
  'passkeys.delete.confirm': 'Zugangsschlüssel entfernen',
  'passkeys.delete.cancel': 'Abbrechen',
  'passkeys.delete.wrongPassword': 'Dieses Passwort ist nicht richtig.',
  'passkeys.delete.stale':
    'Zu deiner Sicherheit erfordert das Entfernen eines Zugangsschlüssels eine aktuelle Anmeldung. Wenn du „Erneut anmelden“ wählst, wirst du zuerst abgemeldet und dann zur Anmeldeseite weitergeleitet.',
  'passkeys.delete.removed': 'Zugangsschlüssel entfernt',
  'passkeys.delete.failed':
    'Der Zugangsschlüssel wurde nicht entfernt. Versuche es erneut.',
  'passkeys.delete.removing': 'Zugangsschlüssel wird entfernt',
  'passkeys.delete.passwordRequired':
    'Gib dein Passwort ein, um diesen Zugangsschlüssel zu entfernen.',
  'workspace.departure.leave': 'Arbeitsbereich verlassen',
  'workspace.departure.remove': 'Mitglied entfernen',
  'workspace.departure.title': 'Mitgliedschaft in {workspace} beenden?',
  'workspace.departure.body':
    '{name} verliert den Zugriff auf {workspace}. Das Konto sowie aufbewahrte Reisen und Kostenaufzeichnungen bleiben erhalten.',
  'workspace.departure.cancel': 'Abbrechen',
  'workspace.departure.pending': 'Mitgliedschaft wird beendet…',
  'workspace.departure.lastOwner':
    'Ernenne ein anderes Mitglied zum Eigentümer, bevor du den Arbeitsbereich verlässt oder diesen Eigentümer entfernst.',
  'workspace.departure.notPermitted':
    'Deine aktuelle Rolle erlaubt es nicht, dieses Mitglied zu entfernen. Aktualisiere die Mitgliederliste und versuche es erneut.',
  'workspace.departure.notFound':
    'Diese Person ist kein Mitglied dieses Arbeitsbereichs mehr.',
  'workspace.departure.impersonated':
    'Beende die Identitätsübernahme, bevor du die Mitgliedschaft im Arbeitsbereich änderst.',
  'workspace.departure.failed':
    'Das Ergebnis konnte nicht bestätigt werden. Lade den Arbeitsbereich neu und versuche es erneut.',
  'workspace.departure.removed': 'Mitglied entfernt',
  'workspace.departure.reload': 'Arbeitsbereich neu laden',
  'workspace.departure.activationFailed':
    'Du hast diesen Arbeitsbereich verlassen. Öffne den nächsten, um fortzufahren.',
  'workspace.departure.recover': 'Nächsten Arbeitsbereich öffnen',
  'twoFactor.back': 'Zurück zur Sicherheit',
  'twoFactor.title': 'Zwei-Faktor-Authentifizierung',
  'twoFactor.description':
    'Füge beim Anmelden mit E-Mail und Passwort einen zweiten Schritt hinzu.',
  'twoFactor.error':
    'Deine Zwei-Faktor-Einstellungen konnten nicht geladen werden.',
  'twoFactor.steps.label': 'Zwei-Faktor einrichten',
  'twoFactor.steps.password': 'Bestätige deine Identität',
  'twoFactor.steps.key': 'Zur Authenticator-App hinzufügen',
  'twoFactor.steps.confirm': 'Code eingeben',
  'twoFactor.steps.state.done': 'Erledigt',
  'twoFactor.steps.state.current': 'Aktueller Schritt',
  'twoFactor.steps.state.todo': 'Nicht begonnen',
  'twoFactor.password.label': 'Dein Passwort',
  'twoFactor.password.hint':
    'Wir fragen erneut, bevor sich deine Anmeldung ändert.',
  'twoFactor.password.submit': 'Weiter',
  'twoFactor.password.pending': 'Wird eingerichtet',
  'twoFactor.password.invalid': 'Dieses Passwort stimmt nicht.',
  'twoFactor.key.intro':
    'Füge diesen neuen Schlüssel deiner Authenticator-App hinzu und bestätige einen Code. Deine bisherige Anmeldemethode bleibt bis zur Bestätigung unverändert.',
  'twoFactor.key.matrixLabel':
    'Einrichtungscode. Derselbe Schlüssel ist als Text verfügbar',
  'twoFactor.key.matrixFailed':
    'Für diesen Schlüssel konnte kein Code erstellt werden. Gib den Einrichtungsschlüssel in deiner App ein.',
  'twoFactor.key.label': 'Einrichtungsschlüssel',
  'twoFactor.key.copy': 'Schlüssel kopieren',
  'twoFactor.key.copied': 'Schlüssel kopiert',
  'twoFactor.key.copyFailed':
    'Dein Browser konnte den Schlüssel nicht kopieren. Markiere und kopiere ihn manuell.',
  'twoFactor.key.open': 'In deiner Authenticator-App öffnen',
  'twoFactor.key.startOver': 'Neu beginnen',
  'twoFactor.key.startOverHint':
    'Wenn du diese Einrichtung verwirfst, bleibt deine bisherige Anmeldemethode unverändert.',
  'twoFactor.key.next': 'Ich habe ihn hinzugefügt',
  'twoFactor.code.label': 'Code aus der App',
  'twoFactor.code.submit': 'Zwei-Faktor aktivieren',
  'twoFactor.code.pending': 'Wird geprüft',
  'twoFactor.code.invalid':
    'Der Code stimmt nicht. Prüfe die Uhrzeit deines Handys und gib den neuesten Code der App ein.',
  'twoFactor.rateLimited.title': 'Zu viele Versuche in kurzer Zeit',
  'twoFactor.rateLimited.password':
    'Warte, bis diese Aktion wieder verfügbar ist, und versuche es erneut. Deine Eingaben bleiben erhalten.',
  'twoFactor.rateLimited.code':
    'Warte, bis diese Aktion wieder verfügbar ist, und versuche es erneut. Deine Eingaben bleiben erhalten.',
  'twoFactor.codes.title': 'Deine Ersatzcodes',
  'twoFactor.codes.body':
    'Jeder Code funktioniert einmal, falls du dein Handy verlierst. Sie werden nur jetzt angezeigt. Bewahre sie sicher auf.',
  'twoFactor.codes.copyAll': 'Alle kopieren',
  'twoFactor.codes.copied': 'Ersatzcodes kopiert',
  'twoFactor.codes.download': 'Als Textdatei herunterladen',
  'twoFactor.codes.copyFailed':
    'Dein Browser konnte die Codes nicht kopieren. Markiere und kopiere sie manuell.',
  'twoFactor.codes.stored': 'Ich habe diese Ersatzcodes gespeichert',
  'twoFactor.codes.done': 'Fertig',
  'twoFactor.codes.gate': 'Aktiviere das Kästchen, um fortzufahren.',
  'twoFactor.codes.lost':
    'Wenn du diese Seite vorher verlässt, kannst du hier einen neuen Satz erstellen. Der alte funktioniert dann nicht mehr.',
  'twoFactor.codes.leave.title': 'Ohne gespeicherte Codes verlassen?',
  'twoFactor.codes.leave.body':
    'Deine Ersatzcodes werden nur einmal angezeigt. Wenn du jetzt gehst, kannst du hier einen neuen Satz erstellen. Der alte funktioniert dann nicht mehr.',
  'twoFactor.codes.leave.stay': 'Hier bleiben',
  'twoFactor.codes.leave.go': 'Verlassen',
  'twoFactor.on.title': 'Zwei-Faktor ist aktiviert',
  'twoFactor.codes.remaining': {
    one: '{value} Ersatzcode übrig',
    other: '{value} Ersatzcodes übrig',
  },
  'twoFactor.codes.none':
    'Du hast keine Ersatzcodes mehr. Erstelle einen neuen Satz, solange du deine Authentifizierungs-App nutzen kannst.',
  'twoFactor.codes.failed':
    'Wir konnten deine Ersatzcodes nicht prüfen. Versuche es erneut.',
  'twoFactor.codes.checking': 'Ersatzcodes werden geprüft',
  'twoFactor.codes.generate': 'Neue Ersatzcodes erstellen',
  'twoFactor.codes.stale':
    'Melde dich erneut an, um zu sehen, wie viele Ersatzcodes du noch hast.',
  'twoFactor.on.badge': 'Aktiviert',
  'twoFactor.on.body':
    'Bei der Anmeldung mit E-Mail und Passwort fragen wir nach einem App-Code, außer du vertraust diesem Browser. Die Anmeldung mit Google, Apple oder einem Passkey erfordert keinen Code.',
  'twoFactor.replace.action': 'Ersatzcodes ersetzen',
  'twoFactor.replace.title': 'Deine Ersatzcodes ersetzen?',
  'twoFactor.replace.body':
    'Du erhältst einen neuen Satz. Der aktuelle funktioniert nicht mehr, sobald du fortfährst.',
  'twoFactor.replace.confirm': 'Ersetzen',
  'twoFactor.replace.pending': 'Wird ersetzt',
  'twoFactor.nopassword.title': 'Zuerst ein Passwort festlegen',
  'twoFactor.nopassword.body':
    'Zwei-Faktor benötigt ein Passwort für dieses Konto. Die nächste Seite fragt nach deiner E-Mail und sendet einen Link zum Festlegen. Dabei wirst du überall abgemeldet. Melde dich danach erneut an und kehre hierher zurück.',
  'twoFactor.nopassword.action': 'Passwort festlegen',
  'twoFactor.setup.pending': 'Wird geprüft',
  'twoFactor.off.action': 'Zwei-Faktor-Authentifizierung ausschalten',
  'twoFactor.off.title': 'Zwei-Faktor-Authentifizierung ausschalten?',
  'twoFactor.off.body':
    'Jeder mit deinem Passwort kann sich ohne Code anmelden.',
  'twoFactor.off.confirm': 'Ausschalten',
  'twoFactor.off.pending': 'Wird ausgeschaltet',
  'twoFactor.off.cancel': 'Eingeschaltet lassen',
  'security.other.label': 'Andere Geräte abmelden',
  'security.other.description':
    'Andere Geräte müssen sich erneut anmelden. Verbindungen werden zeitversetzt geschlossen; vertrauenswürdige Browser, Google, Apple und Passkeys bleiben verfügbar.',
  'security.other.committed':
    'Andere Geräte sind abgemeldet. Dieses Gerät bleibt angemeldet.',
  'security.other.refused':
    'Dieser Vorgang hat nichts geändert. Melde dich erneut an und bestätige innerhalb von fünf Minuten.',
  'security.other.unknown':
    'Das Ergebnis ist unbekannt. Prüfe den Status, bevor du einen weiteren Vorgang startest.',
  'security.other.pending':
    'Andere Sitzungen sind widerrufen. Das Schließen der Verbindungen kann länger dauern.',
  'security.other.check': 'Status prüfen',
  'twoFactor.security.effect':
    'Diese Änderung meldet andere Geräte ab und hebt das bisherige Browservertrauen auf. Dieses Gerät erhält eine neue Sitzung.',
  'twoFactor.security.currentStep':
    'Verwende den aktuellen Authenticator-Code. Warte auf einen neuen Code, wenn du ihn bereits für eine Sicherheitsänderung verwendet hast.',
  'twoFactor.security.invalidProof':
    'Dieser Code ist ungültig oder bereits verwendet. Gib einen neuen Authenticator-Code oder einen unbenutzten Ersatzcode ein.',
  'twoFactor.security.replace': 'Authenticator ersetzen',
  'twoFactor.security.codesLost':
    'Die Änderung ist abgeschlossen, aber die neuen Ersatzcodes können nicht erneut angezeigt werden. Melde dich erneut an, um deine Einstellungen zu prüfen.',
  'twoFactor.security.changed':
    'Deine Sicherheitseinstellungen wurden geändert.',
  'twoFactor.security.fresh':
    'Melde dich erneut an und bestätige diese Sicherheitsänderung innerhalb von fünf Minuten.',
  'twoFactor.security.expired':
    'Diese Einrichtung ist abgelaufen. Beginne erneut; dein aktiver Authenticator ist unverändert.',
  'twoFactor.security.stale':
    'Dein Sicherheitsstatus hat sich geändert. Lade ihn vor einer weiteren Änderung neu.',
  'twoFactor.security.upgrade':
    'Aktualisiere diese Seite, um die neuen Sicherheitsprüfungen zu verwenden.',
  'twoFactor.security.unavailable':
    'Sicherheitsänderungen sind nicht verfügbar. Lade die Seite zur erneuten Prüfung neu.',
  'workspace.delete.email.deleted': 'Arbeitsbereich gelöscht',
  'workspace.delete.email.receipt':
    '{name} wurde dauerhaft gelöscht. Dein Konto bleibt aktiv.',
  'workspace.delete.email.refused': 'Löschung des Arbeitsbereichs abgelehnt',
  'workspace.delete.email.refusal':
    '{name} konnte nicht gelöscht werden. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Die Abrechnung konnte nicht überprüft werden. Bitte versuche es erneut.',
  'workspace.delete.email.live-subscription':
    'Ein laufendes Abonnement verhindert die Löschung.',
  'workspace.delete.email.has-other-members':
    'Andere Mitglieder gehören noch zu diesem Arbeitsbereich.',
  'workspace.delete.email.footer':
    'Du hast die Löschung dieses Arbeitsbereichs angefordert.',

  'taxonomy.title': 'Ortskategorien',
  'taxonomy.description': 'Ordne die Orte in diesem Arbeitsbereich.',
  'taxonomy.addCategory': 'Kategorie hinzufügen',
  'taxonomy.readOnly':
    'Eigentümer und Administratoren des Arbeitsbereichs können Kategorien verwalten.',
  'taxonomy.empty':
    'Noch keine Kategorien. Orte können ohne Kategorie bleiben.',
  'taxonomy.placeCount': 'Orte: {count}',
  'taxonomy.moveUp': '{name} nach oben verschieben',
  'taxonomy.moveDown': '{name} nach unten verschieben',
  'taxonomy.rename': '{name} umbenennen',
  'taxonomy.delete': '{name} löschen',
  'taxonomy.deleteTitle': 'Kategorie {name} löschen?',
  'taxonomy.deleteImpact': 'Orte, die ohne Kategorie bleiben: {count}.',
  'taxonomy.deletePreserves':
    'Die Orte bleiben erhalten. Die Anzahl kann sich durch andere Bearbeitungen ändern. Gespeicherte Orte dieser Kategorie werden ebenfalls keiner Kategorie mehr zugeordnet.',
  'taxonomy.loadFailed':
    'Kategorien konnten nicht geladen werden. Versuche es erneut.',
  'taxonomy.unknownOutcome':
    'Es wird geprüft, ob deine Änderung gespeichert wurde.',
  'taxonomy.reconcileFailed':
    'Der gespeicherte Stand konnte nicht bestätigt werden. Lade vor einem neuen Versuch neu.',
  'taxonomy.stale':
    'Kategorien wurden während der Bearbeitung geändert. Prüfe die aktuelle Liste.',
  'taxonomy.permissionChanged':
    'Deine Berechtigung im Arbeitsbereich hat sich geändert. Du kannst Kategorien weiterhin ansehen.',
  'taxonomy.usage': '{used} von {limit} Plätzen für Kategorien und Tags belegt',
  'taxonomy.unlimited':
    'Belegte Plätze für Kategorien und Tags: {used}. Unbegrenzt.',
  'taxonomy.limitReached':
    'Das Limit für Kategorien und Tags ist erreicht. Entferne zuerst einen ungenutzten Eintrag.',
  'taxonomy.moved': '{name} wurde verschoben.',
  'taxonomy.saved': 'Kategorie gespeichert.',
  'taxonomy.deleted': 'Kategorie gelöscht. Die Orte bleiben erhalten.',
  'taxonomy.reload': 'Neu laden',
  'taxonomy.review':
    'Prüfe vor einem neuen Versuch die aktuelle Liste. Dein Entwurf bleibt erhalten.',
  'taxonomy.colourInvalid': 'Gib eine Hex-Farbe ein, etwa #3b82f6.',
  'taxonomy.categoryRemoved':
    'Diese Kategorie wurde entfernt. Wähle eine andere oder lasse den Ort ohne Kategorie.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Handbuch',
  'help.eyebrow': 'Handbuch',
  'help.title': 'So nutzt du planned.travel',
  'help.description': 'Wie die Ansichten zusammenhängen, einfach erklärt.',
  'help.search.label': 'Artikel nach Titel finden',
  'help.search.placeholder': 'Nach Titel suchen',
  'help.search.count': {
    one: '{count} Artikel gefunden',
    other: '{count} Artikel gefunden',
  },
  'help.search.clear': 'Suche löschen',
  'help.empty.title': 'Dazu passt nichts',
  'help.empty.body':
    'Versuch es mit einem kürzeren Wort oder lösche die Suche, um alle Artikel zu sehen.',
  'help.contents': 'Inhalt',
  'help.contents.label': 'Inhalt des Handbuchs',
  'help.next': 'Weiter: {title}',
  'help.anchor.copy': 'Link zu {section} kopieren',
  'help.anchor.copied': 'Link kopiert',
  'help.anchor.failed':
    'Der Link konnte nicht kopiert werden. Die Adresszeile zeigt jetzt auf diesen Abschnitt.',
  'help.notFound.title': 'Diesen Artikel gibt es nicht',
  'help.notFound.body':
    'Der Link ist vielleicht veraltet oder falsch geschrieben. Im Handbuch steht die aktuelle Liste.',
  'help.notFound.back': 'Zurück zum Handbuch',
  'help.error': 'Das Handbuch wurde nicht geladen',
  'help.article.getting-started.title': 'Erste Schritte',
  'help.article.getting-started.summary':
    'Dein Arbeitsbereich, deine erste Reise und wo du alles findest.',
  'help.article.getting-started.intro':
    'planned.travel hält eine Reise an einem Ort zusammen: die Tage, die Reservierungen, das Gepäck und das Geld.',
  'help.article.getting-started.workspace.heading':
    'Dein Arbeitsbereich und deine Reisen',
  'help.article.getting-started.workspace.body':
    'Alles, was du planst, liegt in einem Arbeitsbereich, und jede Reise gehört zu genau einem. Eine neue Reise ist nur für ihre Mitglieder sichtbar, bis die Sichtbarkeit geändert wird.',
  'help.article.getting-started.workspace.switch':
    'Du arbeitest immer in einem Arbeitsbereich. Das Kontomenü listet alle auf, zu denen du gehörst, damit du zwischen ihnen wechseln oder einen neuen anlegen kannst.',
  'help.article.getting-started.trip.heading': 'Eine Reise beginnen',
  'help.article.getting-started.trip.open.title': 'Öffne deine Reisen',
  'help.article.getting-started.trip.open.detail':
    'Wähle in der Navigation Meine Reisen und dann Alle Reisen. Wenn du noch keine Reise hast, bietet dir der erste Bildschirm an, eine zu beginnen.',
  'help.article.getting-started.trip.new.title': 'Wähle Neue Reise',
  'help.article.getting-started.trip.new.detail':
    'Gib der Reise einen Namen. Mehr braucht es nicht: Ziel, Daten und Budgetwährung können warten.',
  'help.article.getting-started.trip.create.title': 'Lege die Reise an',
  'help.article.getting-started.trip.create.detail':
    'Wähle Reise anlegen. Wenn du Daten eingegeben hast, entsteht daraus der Ablauf Tag für Tag.',
  'help.article.getting-started.trip.undated.title': 'Noch keine Daten?',
  'help.article.getting-started.trip.undated.body':
    'Auch eine Reise ohne Daten hat nummerierte Tage, sodass du planen kannst, bevor du etwas buchst.',
  'help.article.getting-started.around.heading': 'Dich zurechtfinden',
  'help.article.getting-started.around.body':
    'Vier Bereiche sind immer in der Navigation, auf einem breiten Bildschirm oben und auf dem Telefon unten:',
  'help.article.getting-started.around.trips':
    'Meine Reisen: was als Nächstes ansteht und jede Reise, die du planst.',
  'help.article.getting-started.around.vacay':
    'Urlaub: die Tage, an denen du weg bist, neben denen aller anderen.',
  'help.article.getting-started.around.atlas':
    'Weltkarte: eine Karte der Länder, in denen du warst.',
  'help.article.getting-started.around.journey':
    'Tagebuch: ein Reisetagebuch aus deinen Reisen.',
  'help.article.getting-started.around.tabs':
    'Innerhalb einer Reise gibt es die Tabs Ablauf, Transfers, Buchen, Listen, Kosten, Dateien und Austausch.',
  'help.article.getting-started.around.menu':
    'Im Kontomenü hinter deinem Bild findest du Einstellungen, Tarif und Abrechnung und dieses Handbuch.',
  'help.article.getting-started.next.heading': 'Wie es weitergeht',
  'help.article.getting-started.next.trips.label': 'Deine Reisen',
  'help.article.getting-started.next.trips.description':
    'Sieh dir alle Reisen an oder beginne eine neue.',
  'help.article.getting-started.next.settings.label': 'Einstellungen',
  'help.article.getting-started.next.settings.description':
    'Dein Profil, Sprache, Darstellung und Benachrichtigungen.',
  'help.article.planning-a-trip-day-by-day.title':
    'Eine Reise Tag für Tag planen',
  'help.article.planning-a-trip-day-by-day.summary':
    'Füge Orte hinzu, gib ihnen einen Tag und behalte Notizen und Transfers gleich daneben.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Der Tab Ablauf einer Reise zeigt sie Tag für Tag, neben einer Karte und einem Bereich mit den Orten, die du gesammelt hast.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Tage und Stopps',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Jeder Tag hat eine Liste in der Reihenfolge, in der du ihn erlebst: Stopps, Notizen und Transfers. Ein Stopp ist ein Ort, den du auf einen Tag gelegt hast.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Ein Ort ohne Tag wartet im Bereich Orte, bis du ihm einen gibst.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Wer den Plan ändern kann',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Der Inhaber der Reise und die Bearbeiter können ihn ändern. Alle anderen können ihn lesen, und eine archivierte Reise ist schreibgeschützt.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Einen Ort hinzufügen',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Wähle Ort hinzufügen',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Damit öffnet sich ein Formular für den neuen Ort.',
  'help.article.planning-a-trip-day-by-day.add.name.title':
    'Gib ihm einen Namen',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Ein Name reicht für den Anfang. Die Position kannst du später festlegen.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Wähle einen Tag oder lass ihn ungeplant',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Mit einem Tag wird er dort zu einem Stopp. Ohne Tag bleibt er im Bereich Orte.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Wenn du lieber auf der Karte beginnst, öffne das Menü neben Ort hinzufügen, wähle Auf der Karte platzieren und markiere die Stelle.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Zwischen Tagen verschieben',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Ziehe einen Stopp oder eine Notiz am Griff, um die Reihenfolge zu ändern oder den Eintrag auf einen anderen Tag zu legen. Im Menü eines Stopps findest du auch Auf einen anderen Tag verschieben und Zurück zu ungeplant.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Ein Ort kann an einem Tag nur einmal vorkommen, und eine Notiz gehört immer zu einem Tag.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Wenn ein Griff zum Umsortieren den Fokus hat: Nimm den Eintrag auf, bewege ihn mit den Pfeiltasten und drücke erneut, um ihn abzulegen. Escape setzt ihn zurück.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Stopps mit Uhrzeit',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Widerspricht eine neue Position der Uhrzeit eines Eintrags, wirst du vorher gefragt. Beim Verschieben wird die Uhrzeit entfernt.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notizen',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Wähle an einem Tag Notiz hinzufügen für alles, was kein Ort ist, etwa eine Erinnerung, Tickets abzuholen.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Im Tag erscheint die eine Zeile der Notiz. Du kannst ausführlichere Angaben, eine Uhrzeit und ein Symbol ergänzen.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reservierungen und Transport im Tag',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Wähle einen Tag aus, um Übernachtungen, Notizen und Reservierungen zusammen zu sehen. Von dort aus kannst du eine Übernachtung hinzufügen.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Transfers, die du im Tab Transfers hinzufügst, erscheinen an den Tagen, an denen sie stattfinden. Der Tag eines Transfers ergibt sich aus seinen Daten, ändere sie also in diesem Tab.',
  'help.article.getting-started.next.planning.label':
    'Eine Reise Tag für Tag planen',
  'help.article.getting-started.next.planning.description':
    'Orte hinzufügen, Tage ordnen und Notizen festhalten.',
  'help.article.money-and-who-owes-what.title': 'Geld und wer wem was schuldet',
  'help.article.money-and-who-owes-what.summary':
    'Halte fest, was eine Reise kostet, teile es auf und sieh, wer wem etwas schuldet.',
  'help.article.money-and-who-owes-what.intro':
    'Öffne eine Reise und wähle Kosten. Dort stehen die Ausgaben der Reise und was jede Person schuldet und bekommt.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Eine Ausgabe erfassen',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Ausgabe hinzufügen wählen',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Die Schaltfläche steht oben im Tab Kosten.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Sagen, wofür es war',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Gib einen Namen und einen Betrag ein. Du kannst auch Kategorie und Datum setzen und eine Notiz hinzufügen.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Wählen, wer bezahlt hat',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Bezahlt von steht zunächst auf Noch niemand. Wähle die Person, die bezahlt hat, damit die anderen ihr etwas schulden, und dann Ausgabe hinzufügen.',
  'help.article.money-and-who-owes-what.expense.change':
    'Eine Ausgabe kannst du in ihrer Zeile bearbeiten oder löschen. Das Löschen lässt sich nicht rückgängig machen.',
  'help.article.money-and-who-owes-what.split.heading': 'Aufteilen',
  'help.article.money-and-who-owes-what.split.body':
    'Eine neue Ausgabe wird gleichmäßig auf alle in der Reise aufgeteilt. Entferne den Haken bei allen, die es nicht betrifft, oder wähle eine andere Aufteilung.',
  'help.article.money-and-who-owes-what.split.equal':
    'Gleichmäßig: Alle Beteiligten zahlen gleich viel.',
  'help.article.money-and-who-owes-what.split.exact':
    'Genau: Du trägst ein, was jede Person schuldet, und die Beträge müssen die Gesamtsumme ergeben.',
  'help.article.money-and-who-owes-what.split.shares':
    'Anteile: Du gewichtest die Aufteilung, zum Beispiel 2 Anteile für ein Paar und 1 für alle anderen.',
  'help.article.money-and-who-owes-what.split.percent':
    'Prozent: Du gibst jeder Person einen Prozentsatz, und zusammen müssen es 100 sein.',
  'help.article.money-and-who-owes-what.currency.heading': 'Währungen',
  'help.article.money-and-who-owes-what.currency.budget':
    'Jede Reise hat eine Budgetwährung, die beim Anlegen gewählt wird. Summen und Salden stehen in dieser Währung.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Hast du in einer anderen Währung bezahlt, wähle sie bei der Ausgabe und trage ein, was es laut Kontoauszug in der Budgetwährung war. Beide Beträge werden gespeichert, und der Kurs dazwischen ändert sich nicht, wenn sich die Wechselkurse ändern. Hat die Reise für diese Währung schon einen Kurs, schlägt das Formular einen Betrag vor, den du ändern kannst.',
  'help.article.money-and-who-owes-what.currency.display':
    'Die Anzeigewährung ergänzt einen zweiten, ungefähren Wert in einer Währung deiner Wahl, nur für dich. Ein Wert ohne erfassten Kurs ist als Nicht umgerechnet markiert.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Budgetwährung ändern',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Das kann nur der Inhaber der Reise, im Tab Kosten. Er bestätigt einen Wechselkurs, und zu diesem werden Summen und Salden umgerechnet.',
  'help.article.money-and-who-owes-what.settle.heading': 'Abrechnen',
  'help.article.money-and-who-owes-what.settle.body':
    'Unter Ausgleich steht, wer wem zahlen sollte, damit alle quitt sind. Salden zeigt, wie jede Person steht.',
  'help.article.money-and-who-owes-what.settle.record':
    'Wenn jemand bezahlt hat, wähle beim Vorschlag Ausgleichen, prüfe die Angaben und erfasse die Zahlung. Für jede andere Zahlung wähle Zahlung erfassen.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Eine Zahlung lässt sich nicht bearbeiten. Ist sie falsch, lösche sie und erfasse sie neu.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Es fließt kein Geld',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Eine erfasste Zahlung aktualisiert nur die Salden. Das Geld schickst du selbst, zum Beispiel per Überweisung oder bar.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Wer die Kosten ändern kann',
  'help.article.money-and-who-owes-what.roles.write':
    'Inhaber und Bearbeiter der Reise können Ausgaben hinzufügen, bearbeiten und löschen sowie Zahlungen erfassen.',
  'help.article.money-and-who-owes-what.roles.read':
    'Betrachter und Mitglieder des Arbeitsbereichs, die die Reise sehen, ohne dabei zu sein, können die Kosten lesen, aber nicht ändern. Bei einer archivierten Reise kann sie niemand ändern, bis sie wiederhergestellt ist.',
  'help.article.getting-started.next.money.label':
    'Geld und wer wem was schuldet',
  'help.article.getting-started.next.money.description':
    'Kosten erfassen, aufteilen und abrechnen.',
  'help.article.packing-lists.title': 'Packlisten',
  'help.article.packing-lists.summary':
    'Packlisten und Aufgaben anlegen, abhaken und eine Reise kopieren.',
  'help.article.packing-lists.intro':
    'Öffne eine Reise und wähle Listen. Dort stehen die Packlisten und Aufgaben der Reise.',
  'help.article.packing-lists.packs.heading': 'Packlisten und Aufgaben',
  'help.article.packing-lists.packs.add.title': 'Neue Liste wählen',
  'help.article.packing-lists.packs.add.detail':
    'Die Schaltfläche steht oben im Tab Listen.',
  'help.article.packing-lists.packs.shape.title':
    'Den Zweck der Liste festlegen',
  'help.article.packing-lists.packs.shape.detail':
    'Gib ihr einen Namen und wähle die Art: Packen, Zu tun, Einkäufe oder Dokumente. Lass unter Gehört zu die Auswahl Alle auf der Reise stehen oder wähle eine Person.',
  'help.article.packing-lists.packs.items.title': 'Einträge hinzufügen',
  'help.article.packing-lists.packs.items.detail':
    'Tippe einen Eintrag in das Feld unter der Liste und drücke Enter. Die Schaltfläche neben dem Feld öffnet das ganze Formular, in dem du Gewicht, Gruppe oder zuständige Person angibst.',
  'help.article.packing-lists.packs.groups':
    'Mit Gruppe hinzufügen ordnest du Einträge unter Überschriften wie Kleidung. Eine leere Packliste bietet außerdem Starterset hinzufügen an, mit üblichen Dingen für den Anfang.',
  'help.article.packing-lists.packs.templates':
    'Um eine Liste wiederzuverwenden, wähle in ihrem Menü Als Vorlage speichern. Alle in deinem Arbeitsbereich sehen die Vorlage, und Aus einer Vorlage fügt einer Reise daraus eine neue Liste hinzu.',
  'help.article.packing-lists.packs.roles.title': 'Wer Listen ändern kann',
  'help.article.packing-lists.packs.roles.body':
    'Wer die Reise besitzt oder bearbeiten darf, kann Listen ändern. Alle anderen, die die Reise sehen, können sie lesen. Bei einer archivierten Reise kann sie niemand ändern, bis sie wiederhergestellt ist.',
  'help.article.packing-lists.ticking.heading': 'Dinge abhaken',
  'help.article.packing-lists.ticking.body':
    'Hake das Kästchen neben einem Eintrag ab, wenn er eingepackt oder erledigt ist. Alle, die die Liste öffnen, sehen denselben Haken, und der Fortschrittsbalken wächst mit.',
  'help.article.packing-lists.ticking.filters':
    'Noch zu tun und Fertig filtern die Einträge nach ihrem Haken. Geteilt zeigt die Listen für alle auf der Reise, Meine die, die dir gehören.',
  'help.article.packing-lists.ticking.all':
    'Das Menü einer Liste bietet Alles abhaken, Alle Häkchen entfernen und Für die nächste Reise zurücksetzen, wobei die Einträge bleiben und die Haken verschwinden.',
  'help.article.packing-lists.copy.heading': 'Eine Reise kopieren',
  'help.article.packing-lists.copy.body':
    'Öffne unter Meine Reisen das Menü einer Reise und wähle Kopieren. Benenne die Kopie, setze die Daten oder wähle Ohne Daten kopieren und dann Reise kopieren. Wer eine Reise sehen kann, kann sie kopieren, und die Kopie gehört dieser Person.',
  'help.article.packing-lists.copy.carries':
    'Tage, Orte, Notizen und Listen werden übernommen, Aufgabenlisten ausgenommen. In einer kopierten Liste ist nichts abgehakt und niemand zugewiesen.',
  'help.article.packing-lists.copy.stays.title': 'Was zurückbleibt',
  'help.article.packing-lists.copy.stays.body':
    'Reservierungen, Transporte, Aufenthalte, Ausgaben, Dateien und die Personen der Reise werden nicht kopiert.',
  'help.article.getting-started.next.packing.label': 'Packlisten',
  'help.article.getting-started.next.packing.description':
    'Packen, abhaken und eine Reise kopieren.',
  'help.article.sharing-a-trip.title': 'Eine Reise teilen',
  'help.article.sharing-a-trip.summary':
    'Füge Personen zu einer Reise hinzu, lege fest, was sie dürfen, und wer sie sehen kann.',
  'help.article.sharing-a-trip.intro':
    'Über Teilen oben in einer Reise öffnest du die Seite Personen. Sie zeigt, wer dabei ist und wer die Reise finden kann.',
  'help.article.sharing-a-trip.members.heading':
    'Reisemitglieder und ihre Rollen',
  'help.article.sharing-a-trip.members.body':
    'Ein Reisemitglied ist eine Person mit Konto, die zur Reise gehört. Jedes Mitglied hat genau eine Rolle.',
  'help.article.sharing-a-trip.members.owner':
    'Inhaber: darf alles, was ein Bearbeiter darf, und ändert außerdem die Angaben zur Reise, archiviert oder löscht sie und verwaltet ihre Personen.',
  'help.article.sharing-a-trip.members.editor':
    'Bearbeiter: ändert den Plan und die Kosten und beteiligt sich an Unterhaltung, Notizen und Umfragen der Reise.',
  'help.article.sharing-a-trip.members.viewer':
    'Betrachter: liest die Reise samt Kosten und Unterhaltung, ändert aber nichts.',
  'help.article.sharing-a-trip.members.add':
    'Um jemanden hinzuzufügen, sucht ein Inhaber unter Jemanden hinzufügen eine Person aus dem Arbeitsbereich aus, wählt bei Kommt dazu als eine Rolle und dann Zur Reise hinzufügen.',
  'help.article.sharing-a-trip.members.change':
    'Ein Inhaber kann die Rolle eines Mitglieds ändern oder es aus der Liste entfernen. Eine Reise kann mehrere Inhaber haben.',
  'help.article.sharing-a-trip.members.link':
    'Ein Inhaber kann auch einen Einladungslink erstellen. Wer zum Arbeitsbereich gehört und ihn öffnet, kann als Betrachter oder Bearbeiter beitreten, nie als Inhaber. Wird der Link ersetzt oder ausgeschaltet, funktionieren bereits verschickte Kopien nicht mehr.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Jemand außerhalb des Arbeitsbereichs',
  'help.article.sharing-a-trip.members.workspace.body':
    'Nur Personen aus deinem Arbeitsbereich können Reisemitglieder werden. Neue Personen lädt zuerst ein Inhaber oder Admin des Arbeitsbereichs in den Einstellungen ein.',
  'help.article.sharing-a-trip.guests.heading': 'Gäste',
  'help.article.sharing-a-trip.guests.body':
    'Ein Gast ist jemand, der mitreist und kein Konto hat. Ein Gast ist nur ein Name: Er kann sich nicht anmelden und erhält keine Benachrichtigungen.',
  'help.article.sharing-a-trip.guests.add':
    'Dafür trägt ein Inhaber unter Reisen mit dir einen Namen ein und wählt Gast hinzufügen. Zwei Gäste einer Reise können nicht denselben Namen haben, und eine Reise fasst bis zu 50 Gäste.',
  'help.article.sharing-a-trip.guests.manage':
    'Ein Inhaber kann einen Gast umbenennen oder entfernen. Tritt die Person später als Mitglied bei, kann ein Inhaber den Gast mit diesem Mitglied zusammenführen. Das lässt sich nicht rückgängig machen.',
  'help.article.sharing-a-trip.visibility.heading': 'Wer eine Reise sehen kann',
  'help.article.sharing-a-trip.visibility.private':
    'Eine neue Reise ist privat: Nur ihre Mitglieder sehen sie.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Unter Wer diese Reise finden kann kann ein Inhaber Für alle im Arbeitsbereich sichtbar einschalten. Dann können alle dort die Reise öffnen und lesen, den Plan ändern aber nur Inhaber und Bearbeiter.',
  'help.article.sharing-a-trip.leaving.heading': 'Eine Reise verlassen',
  'help.article.sharing-a-trip.leaving.body':
    'Jedes Mitglied kann gehen: Wähle auf der Seite Personen neben deinem Namen Diese Reise verlassen und bestätige.',
  'help.article.sharing-a-trip.leaving.private':
    'Was du hinzugefügt hast, bleibt in der Reise. Eine private Reise kannst du erst wieder öffnen, wenn du erneut hinzugefügt wirst. Ist die Reise für den Arbeitsbereich sichtbar, kannst du sie weiterhin lesen.',
  'help.article.sharing-a-trip.leaving.costs':
    'Das Verlassen löscht deinen Anteil an den Kosten nicht: Deine Anteile bleiben, und noch nicht beglichenes Geld bleibt in den Salden.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Der letzte Inhaber',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Eine Reise behält immer mindestens einen Inhaber. Bist du der einzige, mache zuerst jemand anderen zum Inhaber.',
  'help.article.getting-started.next.sharing.label': 'Eine Reise teilen',
  'help.article.getting-started.next.sharing.description':
    'Personen hinzufügen, Rollen vergeben und die Sichtbarkeit wählen.',
  'help.article.your-account-and-security.title':
    'Dein Konto und die Sicherheit',
  'help.article.your-account-and-security.summary':
    'Dein Profil, das Aussehen und die Benachrichtigungen, die Anmeldung und dein Arbeitsbereich.',
  'help.article.your-account-and-security.intro':
    'Unter „Einstellungen“ im Kontomenü findest du die Optionen für dein Konto und deinen Arbeitsbereich.',
  'help.article.your-account-and-security.profile.heading': 'Dein Profil',
  'help.article.your-account-and-security.profile.body':
    '„Profil“ zeigt deinen Namen, deine E-Mail-Adresse und deine Rolle im Arbeitsbereich. Name und E-Mail-Adresse stammen aus dem Konto, mit dem du dich anmeldest.',
  'help.article.your-account-and-security.profile.regional':
    'Unter „Datum, Geld und Einheiten“ kannst du Zeitzone, Währung, Datumsformat, Wochenbeginn und Entfernungseinheit selbst wählen. Was auf der Vorgabe des Arbeitsbereichs bleibt, folgt dem Arbeitsbereich. Mit „Änderungen speichern“ behältst du deine Auswahl.',
  'help.article.your-account-and-security.preferences.heading':
    'Sprache, Aussehen und Benachrichtigungen',
  'help.article.your-account-and-security.preferences.language':
    'Unter „Sprache“ wählst du die Sprache, in der du das Produkt liest. Die Wahl gilt nur für dich, auf jedem Gerät, auf dem du dich anmeldest. Mit „Dem Arbeitsbereich folgen“ gilt wieder die Sprache des Arbeitsbereichs.',
  'help.article.your-account-and-security.preferences.appearance':
    'Unter „Darstellung“ kannst du:',
  'help.article.your-account-and-security.preferences.theme':
    'Das Design „Hell“, „Dunkel“ oder „Automatisch“ wählen. „Automatisch“ folgt deinem Gerät.',
  'help.article.your-account-and-security.preferences.layout':
    '„Breites Layout“ einschalten, um die ganze Breite der App zu nutzen. Das wird nur in diesem Browser gespeichert.',
  'help.article.your-account-and-security.preferences.motion':
    '„Bewegung reduzieren“ einschalten, um Animationen zurückzunehmen.',
  'help.article.your-account-and-security.preferences.map':
    'Unter „Kartenstil“ die Karte für den Planer und den Atlas wählen.',
  'help.article.your-account-and-security.preferences.codes':
    '„Bestätigungscodes verbergen, bis ich sie sehen möchte“ einschalten, damit Bestätigungscodes bei Reservierungen und Transporten verdeckt bleiben, bis du einen anklickst oder antippst.',
  'help.article.your-account-and-security.preferences.notifications':
    'Unter „Mitteilungen“ hat jede Art von Ereignis eigene Schalter, darunter „In der App“ und „E-Mail“. Sie gelten nur für dich: Ein ausgeschalteter Schalter ändert, was dir mitgeteilt wird, nicht was passiert.',
  'help.article.your-account-and-security.security.heading':
    'Anmeldung und Sicherheit',
  'help.article.your-account-and-security.security.body':
    '„Sicherheit“ zeigt, ob deine E-Mail-Adresse bestätigt ist und wie du dich anmeldest.',
  'help.article.your-account-and-security.security.password':
    'Für ein neues Passwort wähle „Passwort ändern“ und dann „Neuen Link anfordern“. Du erhältst per E-Mail einen Link, der nur einmal funktioniert und nach einer Stunde abläuft.',
  'help.article.your-account-and-security.security.two-factor':
    '„Zwei-Faktor-Anmeldung“ verlangt bei der Anmeldung mit E-Mail-Adresse und Passwort einen Code aus einer Authenticator-App. Wähle „Einschalten“, bestätige dein Passwort, füge den Einrichtungsschlüssel in der App hinzu und gib den angezeigten Code ein.',
  'help.article.your-account-and-security.security.passkeys':
    'Unter „Zugangsschlüssel verwalten“ fügst du Passkeys hinzu, benennst sie um und entfernst sie. Mit ihnen meldest du dich per Fingerabdruck, Gesicht oder Sicherheitsschlüssel an.',
  'help.article.your-account-and-security.security.backup.title':
    'Bewahre deine Backup-Codes auf',
  'help.article.your-account-and-security.security.backup.body':
    'Wenn du die Zwei-Faktor-Anmeldung einschaltest, bekommst du Backup-Codes, die nur dann angezeigt werden. Jeder funktioniert einmal, falls du deine Authenticator-App nicht nutzen kannst.',
  'help.article.your-account-and-security.security.sessions':
    '„Abmelden“ beendet die Sitzung in diesem Browser, andere Geräte bleiben angemeldet. Um sie abzumelden, wähle „Andere Geräte abmelden“, sofern angeboten.',
  'help.article.your-account-and-security.workspace.heading':
    'Dein Arbeitsbereich',
  'help.article.your-account-and-security.workspace.body':
    'Ein Arbeitsbereich hat eigene Reisen, Orte und Personen. Gehörst du zu mehreren, wechselst du im Kontomenü zwischen ihnen.',
  'help.article.your-account-and-security.workspace.settings':
    '„Arbeitsbereich“ unter „Einstellungen“ zeigt die Mitglieder und ihre Rollen, die belegten Plätze und offene Einladungen. Unter „Gemeinsame Vorgaben“ legt ein Inhaber oder Admin des Arbeitsbereichs Währung, Sprache, Zeitzone, Datumsformat, Wochenbeginn und Entfernungseinheit fest, mit denen Mitglieder starten.',
  'help.article.your-account-and-security.workspace.invite':
    'Um jemanden einzuladen, öffnet ein Inhaber oder Admin im Kontomenü „Verwaltung“ und dann „Mitglieder“.',
  'help.article.your-account-and-security.workspace.leave':
    'Zum Verlassen wähle in der Mitgliederliste neben deinem Namen „Arbeitsbereich verlassen“ und bestätige. Du verlierst den Zugriff auf den Arbeitsbereich. Dein Konto bleibt bestehen, ebenso die Reisen und Kosteneinträge des Arbeitsbereichs.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Der letzte Inhaber',
  'help.article.your-account-and-security.workspace.owner.body':
    'Ein Arbeitsbereich behält immer mindestens einen Inhaber. Bist du der einzige, kannst du ihn nicht verlassen.',
  'help.article.getting-started.next.account.label':
    'Dein Konto und die Sicherheit',
  'help.article.getting-started.next.account.description':
    'Sprache und Design einstellen, die Anmeldung verwalten und den Arbeitsbereich ansehen.',
  'help.article.keyboard-shortcuts.title': 'Tastenkürzel',
  'help.article.keyboard-shortcuts.summary':
    'Die Tasten, die beim Schreiben in einer Unterhaltung, beim Verschieben im Planer sowie auf der Karte und in ihren Listen funktionieren.',
  'help.article.keyboard-shortcuts.intro':
    'Das sind alle Tastenkürzel des Produkts. Keines gilt überall: Jedes wirkt nur dort, wo es beschrieben ist.',
  'help.article.keyboard-shortcuts.conv.heading':
    'In einer Unterhaltung schreiben',
  'help.article.keyboard-shortcuts.conv.body':
    'Im Nachrichtenfeld einer Unterhaltung, auf einem Gerät mit Maus oder Trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Sendet die Nachricht.',
  'help.article.keyboard-shortcuts.conv.line': 'Fügt eine neue Zeile ein.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Bricht ab, solange du eine Nachricht bearbeitest oder auf eine antwortest.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Auf einem Touchscreen fügt Enter eine Zeile ein. Zum Senden nutzt du die Senden-Schaltfläche.',
  'help.article.keyboard-shortcuts.planner.heading': 'Im Planer verschieben',
  'help.article.keyboard-shortcuts.planner.body':
    'Jeder Halt, jede Notiz und jeder Transport eines Tages hat einen Griff zum Umsortieren. Mit fokussiertem Griff:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Hebt das Element an und legt es, solange es gehalten wird, auf dem Tag ab, über dem es steht. Enter macht dasselbe.',
  'help.article.keyboard-shortcuts.planner.move':
    'Bewegt das gehaltene Element in der Route nach oben und unten und über Tage hinweg.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Legt das gehaltene Element wieder dorthin, wo es war.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Wenn nichts gehalten wird, beendet es zuerst das Setzen einer Markierung auf der Karte und hebt dann die Auswahl auf.',
  'help.article.keyboard-shortcuts.map.heading': 'Die Karte und ihre Listen',
  'help.article.keyboard-shortcuts.map.list':
    'Im Atlas ist die Länderliste ein einziger Halt für die Tab-Taste. Mit einem fokussierten Land in der Liste:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Geht in der Liste nach oben und unten, ein Land nach dem anderen.',
  'help.article.keyboard-shortcuts.map.page':
    'Geht fünf Länder nach oben. Page Down geht fünf nach unten.',
  'help.article.keyboard-shortcuts.map.home':
    'Geht zum ersten Land. End geht zum letzten.',
  'help.article.keyboard-shortcuts.map.type':
    'Wer den Anfang eines Ländernamens tippt, springt zu diesem Land.',
  'help.article.keyboard-shortcuts.map.bars':
    'Der Kategoriefilter über einer Karte und die Steuerelemente der Karte sind Werkzeugleisten. Mit einer fokussierten Schaltfläche darin:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Wechselt zwischen den Schaltflächen: entlang des Filters oder nach oben und unten durch die Steuerelemente.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Geht zur ersten Schaltfläche. End geht zur letzten.',
  'help.article.getting-started.next.shortcuts.label': 'Tastenkürzel',
  'help.article.getting-started.next.shortcuts.description':
    'Sieh, welche Tasten für dich schreiben, verschieben und durchblättern.',
  'help.article.plans-and-billing.title': 'Tarife und Abrechnung',
  'help.article.plans-and-billing.summary':
    'Lies den Tarif und die Grenzen deines Arbeitsbereichs, wechsle den Tarif und verwalte die Zahlung.',
  'help.article.plans-and-billing.intro':
    'Ein Tarif gehört zu einem Arbeitsbereich, nicht zu einer Person. Alles hier steht auf dem Bildschirm „Abrechnung“ in den Einstellungen.',
  'help.article.plans-and-billing.read.heading': 'Tarif und Grenzen lesen',
  'help.article.plans-and-billing.read.body':
    'Oben auf dem Bildschirm steht der aktuelle Tarif und ob er sich verlängert oder endet. Darunter zeigt die Nutzung, wie viel von jeder Grenze der Arbeitsbereich verbraucht hat: Mitglieder, Reisen, Speicher und Orte.',
  'help.article.plans-and-billing.read.live':
    'Die Nutzung wird live gezählt und folgt dem Tarif, der gerade gilt. Eine Anzeige sagt, wenn ihre Grenze aufgebraucht ist und wenn der Tarif keine Grenze hat.',
  'help.article.plans-and-billing.read.role.title':
    'Nur Inhaber und Admins können etwas ändern',
  'help.article.plans-and-billing.read.role.body':
    'Als Mitglied des Arbeitsbereichs kannst du den Bildschirm „Abrechnung“ lesen, aber nicht ändern.',
  'help.article.plans-and-billing.change.heading': 'Tarif wechseln',
  'help.article.plans-and-billing.change.interval.title':
    'Monatlich oder jährlich wählen',
  'help.article.plans-and-billing.change.interval.detail':
    'Nutze den Schalter „Abrechnungsintervall“ über den Tarifen.',
  'help.article.plans-and-billing.change.members.title':
    'Die Mitglieder festlegen',
  'help.article.plans-and-billing.change.members.detail':
    'Bei einem Tarif, der pro Mitglied abgerechnet wird, wähle zuerst die Zahl der Mitglieder. Sie darf nicht unter der Zahl der Personen im Arbeitsbereich liegen.',
  'help.article.plans-and-billing.change.choose.title': 'Den Tarif wählen',
  'help.article.plans-and-billing.change.choose.detail':
    'Drücke die Schaltfläche beim gewünschten Tarif. Je nach Änderung gehst du zu Polar, um zu zahlen, oder die Änderung wird angewendet und du kommst hierher zurück.',
  'help.article.plans-and-billing.change.confirm':
    'Der Bildschirm bestätigt dann den neuen Tarif oder nennt das Datum, an dem die geplante Änderung gilt. Wartet er noch, nutze „Aktualisieren“.',
  'help.article.plans-and-billing.change.code':
    'Du hast einen Aktionscode? Öffne „Haben Sie einen Aktionscode?“ über den Tarifen und gib ihn ein. Er gilt ab deiner nächsten Verlängerung.',
  'help.article.plans-and-billing.pay.heading': 'Zahlung verwalten',
  'help.article.plans-and-billing.pay.body':
    '„Abrechnung verwalten“ öffnet das Abrechnungsportal von Polar, unserem Zahlungsanbieter. Karte, Rechnungsadresse und Belege verwaltest du dort, und dort kündigst du auch.',
  'help.article.plans-and-billing.pay.none':
    'Solange ein Arbeitsbereich keinen kostenpflichtigen Tarif gewählt hat, gibt es kein Abrechnungsprofil, und „Abrechnung verwalten“ ist ausgeschaltet. Ein kostenpflichtiger Tarif legt eines an.',
  'help.article.plans-and-billing.pay.orders':
    '„Bestellungen“ weiter unten listet die Bestellungen des Arbeitsbereichs, die neueste zuerst.',
  'help.article.plans-and-billing.pay.failed':
    'Ging die letzte Zahlung nicht durch, sagt das der Tarifblock oben. Aktualisiere deine Karte im Portal.',
  'help.article.getting-started.next.billing.label': 'Tarife und Abrechnung',
  'help.article.getting-started.next.billing.description':
    'Tarif und Grenzen lesen, den Tarif wechseln und die Zahlung verwalten.',
} satisfies TranslationOf<typeof En>

export default messages
