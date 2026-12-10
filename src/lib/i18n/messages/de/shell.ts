/**
 * Everything the application shell says, in German.
 *
 * Authored from `../en/shell.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** Second person singular throughout. A travel planner talks to
 * the traveller, so the whole German catalogue says „du", never „Sie", and no
 * screen switches voice halfway down.
 *
 * **Plural.** `Intl.PluralRules('de')` reports `one` and `other`, the same two
 * branches English needs.
 *
 * **Words chosen once and kept.** `trip` is „Reise" everywhere, `workspace` is
 * „Arbeitsbereich", `plan` in the billing sense is „Tarif" and `plan` in the
 * itinerary sense is „Ablauf" — English uses one word for both and German must
 * not, or the trip tab and the subscription row read as the same thing.
 * `Atlas` is „Weltkarte", because the section is the world map that records
 * where the traveller has been and a German reader would not look for it under
 * a Latin noun.
 *
 * **Length.** Compound nouns run long, so every label that shares a row with
 * others — the nav, the tab bar, the status badges — is kept to one word or two
 * short ones, and the `.short` forms are genuinely shorter rather than copies.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/shell'

const messages = {
  'validation.visibleName': 'Gib mindestens ein sichtbares Zeichen ein.',
  'dashboard.mascot.notification': 'Eine Benachrichtigung wartet auf dich.',
  'dashboard.mascot.actionNotification':
    'Eine Benachrichtigung wartet auf deine Antwort.',
  'dashboard.mascot.event': 'Ein geplantes Ereignis beginnt am {date}.',
  'dashboard.mascot.openEvent': 'Reiseplan ansehen',
  'dashboard.mascot.empty': 'Derzeit gibt es keine Vorschläge.',
  'dashboard.mascot.sourceUnavailable':
    'Einige Vorschläge konnten nicht geladen werden.',
  'dashboard.mascot.retry': 'Erneut versuchen',
  'dashboard.mascot.reservation':
    'Eine bestätigte Reservierung beginnt am {date}.',
  'dashboard.mascot.openReservation': 'Reservierungen ansehen',
  'dashboard.mascot.openChat': 'Reisechat öffnen',
  'dashboard.mascot.chatUnavailableTitle': 'Der Reisechat ist nicht verfügbar',
  'dashboard.mascot.chatUnavailableBody':
    'Du kannst weiterhin deine Benachrichtigungen und Reisedetails ansehen.',
  'dashboard.mascot.openInbox': 'Benachrichtigungen öffnen',
  'dashboard.mascot.pause': 'Animation pausieren',
  'account.platformConsole': 'Plattformkonsole',
  'toaster.label': 'Benachrichtigungen',
  /* -------------------------------------------------------------- navigation */
  'nav.primary': 'Hauptbereiche',
  'nav.mobile': 'Bereiche',
  'nav.dashboardLink': 'planned.travel Übersicht',
  'nav.homeLink': 'planned.travel Startseite',
  'nav.newTrip': 'Neue Reise',

  'nav.trips': 'Meine Reisen',
  'nav.trips.short': 'Reisen',
  'nav.vacay': 'Urlaub',
  'nav.vacay.short': 'Urlaub',
  'nav.atlas': 'Weltkarte',
  'nav.atlas.short': 'Karte',
  'nav.journey': 'Tagebuch',
  'nav.journey.short': 'Tagebuch',

  /* ---------------------------------------------------------- trip sub-nav */
  'trip.nav.label': 'Bereiche dieser Reise',
  'trip.nav.back': 'Reisen',
  'trip.nav.share': 'Teilen',
  'trip.nav.shareLabel': 'Diese Reise teilen',
  'trip.tab.plan': 'Ablauf',
  'trip.tab.transports': 'Transfers',
  'trip.tab.book': 'Buchen',
  'trip.tab.lists': 'Listen',
  'trip.tab.costs': 'Kosten',
  'trip.tab.files': 'Dateien',
  'trip.tab.collab': 'Austausch',

  /* ------------------------------------------------------------ user menu */
  'account.menu': '{name}, Kontomenü',
  'account.settings': 'Einstellungen',
  'account.billing': 'Tarif und Abrechnung',
  'account.admin': 'Verwaltung',
  'account.signOut': 'Abmelden',
  'account.signingOut': 'Du wirst abgemeldet …',
  'account.signOutFailed': 'Das Abmelden hat nicht geklappt',
  'account.signOutFailedBody':
    'Prüfe deine Verbindung und versuche es noch einmal.',

  /* ------------------------------------------------------ workspace switcher */
  'workspace.label': 'Arbeitsbereich',
  'workspace.switched': 'Zu {name} gewechselt',
  'workspace.switchFailed': 'Der Arbeitsbereich konnte nicht gewechselt werden',
  'workspace.switchFailedBody':
    'Prüfe deine Verbindung und versuche es noch einmal.',
  'workspace.switchUnconfirmedBody':
    'Der aktive Arbeitsbereich konnte nicht bestätigt werden. Lade die Seite neu, bevor du fortfährst.',
  'workspace.switchRateLimitedBody':
    'Zu viele Arbeitsbereichswechsel. Warte einen Moment und versuche es erneut.',
  'workspace.create': 'Arbeitsbereich erstellen',
  'workspace.createTitle': 'Einen Arbeitsbereich erstellen',
  'workspace.createDescription':
    'Ein eigener Bereich mit eigenen Reisen, Orten und Personen. Er startet im Tarif Gratis und teilt den Tarif des Arbeitsbereichs, in dem du bist, nicht.',
  'workspace.createPermanent':
    'In planned.travel gibt es noch keine Möglichkeit, einen Arbeitsbereich zu löschen. Jeder Arbeitsbereich, den du erstellst oder dem du beitrittst, zählt zum Limit: Gehörst du {limit} Arbeitsbereichen an, kannst du keinen weiteren erstellen.',
  'workspace.createName': 'Name des Arbeitsbereichs',
  'workspace.createNameRequired': 'Gib einen Namen für den Arbeitsbereich ein.',
  'workspace.createUpgrade':
    '„{workspace}“ ist im Tarif Gratis, und nur ein Arbeitsbereich mit Bezahltarif kann einen weiteren erstellen. Hat einer deiner anderen Arbeitsbereiche einen Bezahltarif, wechsle zu ihm und erstelle von dort aus. Andernfalls stelle „{workspace}“ auf einen Bezahltarif um.',
  'workspace.createLimitReached':
    'Du gehörst so vielen Arbeitsbereichen an, wie das Limit erlaubt, daher kannst du keinen weiteren erstellen.',
  'workspace.createRoleRequired':
    'Nur ein Administrator des Arbeitsbereichs kann einen Arbeitsbereich erstellen. Frag einen Administrator dieses Arbeitsbereichs oder wechsle zu einem Arbeitsbereich, den du verwaltest.',
  'workspace.createFailed': 'Der Arbeitsbereich konnte nicht erstellt werden',

  /* --------------------------------------------------------- theme switcher */
  'theme.label': 'Darstellung',
  'theme.light': 'Hell',
  'theme.dark': 'Dunkel',
  'theme.system': 'Wie das Gerät',
  'theme.state.light': 'hell',
  'theme.state.dark': 'dunkel',
  'theme.state.system': 'wie das Gerät',
  'theme.trigger': 'Darstellung: {state}. Darstellung wechseln',
  'language.trigger': 'Sprache: {language}. Sprache ändern',
  'language.hint':
    'Wird auf diesem Gerät gespeichert. Nach der Anmeldung gilt die Sprache aus Ihrem Konto; Sie können sie in den Einstellungen ändern.',
  'language.announce': 'Sprache auf {language} geändert',
  'language.signedIn':
    'Du bist angemeldet. Jetzt gilt deine persönliche Sprache oder die deines Arbeitsbereichs. Ändere sie in den Einstellungen.',
  'language.notApplied':
    'Dieser Browser hat Ihre Auswahl nicht gespeichert. Erlauben Sie Cookies für diese Website und wählen Sie erneut.',

  /* ------------------------------------------------------------------ bell */
  'bell.none': 'Mitteilungen, alles gelesen',
  'bell.unread': {
    one: 'Mitteilungen, {unread} ungelesen',
    other: 'Mitteilungen, {unread} ungelesen',
  },

  /* ----------------------------------------------------------------- inbox */
  'inbox.eyebrow': 'Posteingang',
  'inbox.title': 'Mitteilungen',
  'inbox.error': 'Dein Posteingang wurde nicht geladen',
  'inbox.allRead': 'Alles gelesen',
  'inbox.unread': {
    one: '{unread} ungelesene Nachricht',
    other: '{unread} ungelesene Nachrichten',
  },
  'inbox.markAll': 'Alle als gelesen',
  'inbox.markingAll': 'Alles wird als gelesen markiert',
  'inbox.cleared': 'Posteingang geleert',
  'inbox.markAllFailed': 'Es ließ sich nicht alles als gelesen markieren',
  'inbox.retryHint': 'Prüfe deine Verbindung und versuche es noch einmal.',
  'inbox.filter.all': 'Alles',
  'inbox.filter.unread': 'Ungelesen',
  'inbox.waiting': {
    one: '{invitations} Einladung wartet',
    other: '{invitations} Einladungen warten',
  },
  'inbox.empty.title': 'Dein Posteingang ist leer',
  'inbox.empty.body':
    'Reiseeinladungen, Planänderungen, Buchungserinnerungen und beglichene Beträge landen alle hier.',
  'inbox.empty.action': 'Zurück zur Übersicht',
  'inbox.emptyUnread.title': 'Nichts Ungelesenes',
  'inbox.emptyUnread.body':
    'Du hast alles gelesen. Wechsle auf Alles, um in der Historie zurückzublättern.',
  'inbox.emptyUnread.action': 'Alles anzeigen',
  'inbox.row.new': 'Neu',
  'inbox.row.accepted': 'Angenommen',
  'inbox.row.declined': 'Abgelehnt',
  'inbox.row.open': 'Öffnen',
  'inbox.row.markRead': 'Gelesen',
  'inbox.row.markingRead': 'Wird als gelesen markiert',
  'inbox.row.markReadFailed': 'Das ließ sich nicht als gelesen markieren',
  'inbox.preferences':
    'Lege fest, was davon deinen Posteingang, deine E-Mails und dein Handy erreicht.',
  'inbox.preferencesAction': 'Mitteilungseinstellungen',

  /* ----------------------------------------------- stored notification copy */
  'notification.trip.invited.title': 'Du wurdest zu {tripTitle} eingeladen',
  'notification.trip.invited.body':
    '{actorName} hat dich zu der Reise hinzugefügt.',
  'notification.trip.updated.title': '{tripTitle} wurde geändert',
  'notification.trip.updated.body': '{actorName} hat den Ablauf angepasst.',
  'notification.trip.member_added.title':
    '{memberName} ist jetzt bei {tripTitle} dabei',
  'notification.trip.member_added.body':
    'Ablauf, Buchungen und Kosten sind damit einsehbar.',
  'notification.trip.member_removed.title':
    '{memberName} hat {tripTitle} verlassen',
  'notification.trip.member_removed.body':
    'Der Zugang zu dieser Reise ist beendet.',
  'notification.trip.starting_soon.title': {
    one: '{tripTitle} beginnt in {days} Tag',
    other: '{tripTitle} beginnt in {days} Tagen',
  },
  'notification.trip.starting_soon.body':
    'Zeit, Packliste und Buchungen durchzugehen.',
  'notification.trip.deletion_due.title': {
    one: '{tripTitle} wird in {days} Tag gelöscht',
    other: '{tripTitle} wird in {days} Tagen gelöscht',
  },
  'notification.trip.deletion_due.body':
    'Die Reise liegt seit einem Jahr im Archiv. Stelle sie wieder her, um sie zu behalten.',
  'notification.trip.copied.title': '{tripTitle} ist fertig',
  'notification.trip.copied.body': {
    one: 'Übernommen: {days} Tag',
    other: 'Übernommen: {days} Tage',
  },
  'notification.trip.copied.places': {
    one: '{places} Ort',
    other: '{places} Orte',
  },
  'notification.trip.copied.dropped': {
    one: '{dropped} Notiz entfallen',
    other: '{dropped} Notizen entfallen',
  },
  'notification.trip.copyFailed.title':
    '{tripTitle} konnte nicht kopiert werden',
  'notification.trip.copyFailed.body':
    'Es ging nichts verloren. Versuche es erneut vom Original aus.',
  'notification.reservation.reminder.title': '{title} steht bevor',
  'notification.reservation.reminder.body':
    'Prüfe Uhrzeit und Buchungsnummer direkt bei der Buchung.',
  'notification.reservation.confirmed.title': '{title} ist bestätigt',
  'notification.reservation.confirmed.body':
    'Die Buchung wurde bei {tripTitle} als bestätigt vermerkt.',
  'notification.expense.added.title': '{actorName} hat eine Ausgabe erfasst',
  'notification.expense.added.body': '{title} bei {tripTitle}.',
  'notification.expense.settled.title': '{actorName} hat ausgeglichen',
  'notification.expense.settled.body':
    'Der offene Betrag bei {tripTitle} ist bezahlt.',
  'notification.list.assigned.title':
    '{actorName} hat dir einen Punkt zugewiesen',
  'notification.list.assigned.body': '{title} bei {tripTitle}.',
  'notification.list.category_assigned.title':
    '{actorName} bittet dich, {categoryName} zu packen',
  'notification.list.category_assigned.body': 'In {listName} für {tripTitle}.',
  'notification.collab.message.title':
    '{actorName} hat bei {tripTitle} geschrieben',
  /**
   * The reader's own words, set in German quotation marks. English hands the
   * preview through bare; a quoted fragment is what marks it as somebody else's
   * sentence rather than ours, and every language in this catalogue set does it
   * with its own pair of marks.
   */
  'notification.collab.message.body': '„{preview}"',
  'notification.collab.poll.title': 'Bei {tripTitle} läuft eine Abstimmung',
  'notification.collab.poll.body': '„{question}"',
  'notification.organization.invited.title':
    'Du wurdest zu {organizationName} eingeladen',
  'notification.organization.invited.body':
    'Nimm an, um dem Arbeitsbereich und allem darin beizutreten.',
  'notification.journey.published.title': '{title} ist veröffentlicht',
  'notification.journey.published.body':
    'Wer den Link hat, kann das Tagebuch ab jetzt lesen.',
  'notification.billing.plan_changed.title': 'Dein Tarif hat sich geändert',
  'notification.billing.plan_changed.body':
    '{organizationName} nutzt jetzt den Tarif {plan}.',
  'notification.billing.invoice_paid.title': 'Zahlung eingegangen',
  'notification.billing.invoice_paid.body':
    'Die letzte Rechnung für {organizationName} ist bezahlt.',
  'notification.billing.payment_failed.title':
    'Eine Zahlung ist fehlgeschlagen',
  'notification.billing.payment_failed.body':
    'Bei {organizationName} ist eine Zahlung überfällig. Aktualisiere die Zahlungsmethode, um den Tarif zu behalten.',
  'notification.fallback.title':
    'In deinem Arbeitsbereich hat sich etwas geändert',
  'notification.fallback.body': 'Öffne die Reise, um zu sehen, was es war.',

  /* ------------------------------------------------------------- dashboard */
  'dashboard.error': 'Die Übersicht wurde nicht geladen',
  'dashboard.blank.title': 'Hier beginnt deine nächste Reise',
  'dashboard.blank.body':
    'Leg eine Reise an, setz die Orte auf die Karte, die du sehen willst, und planned.travel baut den Ablauf Tag für Tag darum herum.',
  'dashboard.blank.action': 'Reise planen',
  'dashboard.blank.secondary': 'Zur Weltkarte',

  'dashboard.upNext': 'Als Nächstes',
  'dashboard.openPlan': 'Ablauf öffnen',
  'dashboard.hero.travellers': 'Mitreisende',
  'dashboard.hero.datesMissing': 'Daten eintragen, dann entstehen die Tage',
  'dashboard.hero.startsIn': 'Beginnt in',
  'dashboard.hero.started': 'Begonnen vor',
  'dashboard.hero.today': 'Heute',
  'dashboard.hero.startUnknown': 'kein Startdatum',
  'dashboard.hero.startToday': 'gute Reise',
  'dashboard.hero.startPast': { one: 'Tag', other: 'Tagen' },
  'dashboard.hero.startFuture': { one: 'Tag', other: 'Tagen' },
  'dashboard.hero.nights': 'Nächte',
  'dashboard.hero.companionsHint': 'auf dieser Reise',
  'dashboard.hero.progress': 'Unterwegs',
  'dashboard.hero.places': 'Orte',
  'dashboard.hero.placesNone': 'noch nichts auf der Karte',
  'dashboard.hero.placesHint': 'auf der Karte',

  'dashboard.stat.countries': 'Bereiste Länder',
  'dashboard.stat.countriesUnit': 'von {total}',
  'dashboard.stat.countriesNone':
    'Markiere ein Land, dann beginnt deine Weltkarte',
  'dashboard.stat.visits': {
    one: '{visits} Aufenthalt erfasst',
    other: '{visits} Aufenthalte erfasst',
  },
  'dashboard.stat.trips': 'Reisen insgesamt',
  'dashboard.stat.tripsCaption': '{planning} in Planung · {booked} gebucht',
  'dashboard.stat.places': 'Orte auf der Karte',
  'dashboard.stat.placesNone': 'Noch nichts auf der Karte',
  'dashboard.stat.placesAcross': {
    one: 'auf {trips} Reise',
    other: 'auf {trips} Reisen',
  },
  'dashboard.stat.bookings': 'Bestätigte Buchungen',
  'dashboard.stat.bookingsNone': 'Keine Buchungen in Sicht',
  'dashboard.stat.bookingsSoon': {
    one: '{bookings} Buchung steht an',
    other: '{bookings} Buchungen stehen an',
  },

  'dashboard.trips.label': 'Deine Reisen',
  'dashboard.trips.all': 'Alle Reisen',
  'dashboard.trips.empty.title': 'Noch keine Reisen',
  'dashboard.trips.empty.body':
    'Alles, was du planst, taucht hier auf, das Neueste zuerst.',
  'dashboard.trips.empty.action': 'Reise anlegen',

  'dashboard.bookings.label': 'Kommende Buchungen',
  'dashboard.bookings.empty.title': 'Noch nichts gebucht',
  'dashboard.bookings.empty.body':
    'Bestätigte Unterkünfte, Tische und Tickets erscheinen hier, sobald ihr Datum näher rückt.',

  'dashboard.pipeline.label': 'Reisen nach Stand',
  'dashboard.pipeline.empty':
    'Noch nichts in Arbeit. Deine erste Reise schlüsselt das hier nach Stand auf.',
  'dashboard.pipeline.favourites': {
    one: '{favourites} Favorit',
    other: '{favourites} Favoriten',
  },
  'dashboard.pipeline.archived': {
    one: '{archived} archivierte Reise',
    other: '{archived} archivierte Reisen',
  },

  'dashboard.storage.label': 'Speicher',
  'dashboard.storage.count': '{used} von {limit}',
  'dashboard.storage.files': {
    one: '{files} Datei über alle Reisen hinweg, Fotos und Tickets inbegriffen.',
    other:
      '{files} Dateien über alle Reisen hinweg, Fotos und Tickets inbegriffen.',
  },
  'dashboard.storage.more': 'Mehr Platz nötig?',
  'dashboard.storage.plans': 'Tarife ansehen',
  /* 01-S5 — the reference column and its clock */
  'dashboard.widgets.label': 'Referenz',
  'dashboard.widgets.choose': 'Widgets auswählen',
  'dashboard.widgets.description':
    'Die Widgets, die Sie neben Ihrem Dashboard behalten.',
  'dashboard.clock.label': 'Weltzeituhr',
  'dashboard.clock.add': 'Zeitzone hinzufügen',
  'dashboard.clock.search': 'Städte und Regionen suchen',
  'dashboard.clock.noMatches': 'Keine Zeitzone mit diesem Namen',
  'dashboard.clock.remove': '{zone} entfernen',
  'dashboard.clock.offset': '{offset} zu Ihrer eigenen Zeit',
  'dashboard.clock.here': 'Ihre eigene Zeit',
  'dashboard.clock.empty.title': 'Keine Zeitzonen angeheftet',
  'dashboard.clock.empty.body':
    'Heften Sie einen Ort an und lesen Sie seine Uhr neben Ihrer eigenen.',
  'dashboard.clock.unknown.title': 'Dieses Gerät kennt {zone} nicht',
  'dashboard.clock.unknown.body':
    'Seine Zeit lässt sich hier nicht lesen. Entfernen Sie die Zeile, um das zu beheben.',

  /* ----------------------------------------------------------------- admin */
  'admin.error': 'Die Verwaltung wurde nicht geladen',
  'admin.denied.title':
    'Das öffnen nur Inhaber und Administratoren des Arbeitsbereichs',
  'admin.denied.body':
    'Bitte einen Inhaber oder einen Administrator dieses Arbeitsbereichs, deine Rolle zu ändern, wenn du das brauchst.',
  'admin.denied.action': 'Zurück zur Übersicht',
  'admin.nav.label': 'Arbeitsbereichsverwaltung',
  'admin.nav.overview': 'Übersicht',
  'admin.nav.members': 'Mitglieder',
  'admin.nav.audit': 'Prüfprotokoll',
  'admin.members.error': 'Mitglieder konnten nicht geladen werden',
  'admin.audit.error': 'Letzte Aktivitäten konnten nicht geladen werden',
  'admin.eyebrow': 'Workspace-Konsole',
  'admin.description': 'Tarif {plan} · angelegt {date}',
  'admin.createdUnknown': 'kürzlich',
  'admin.workspaceSettings': 'Einstellungen des Arbeitsbereichs',
  'admin.billing': 'Tarif und Abrechnung',

  'admin.invitations.title': {
    one: '{invitations} Einladung ist noch offen',
    other: '{invitations} Einladungen sind noch offen',
  },
  'admin.invitations.body':
    'Jede offene Einladung zählt gegen die Plätze, die dein Tarif bezahlt.',
  'admin.invitations.action': 'Einladungen prüfen',

  'admin.stat.members': 'Mitglieder',
  'admin.stat.membersCaption': {
    one: '{invitations} Einladung offen',
    other: '{invitations} Einladungen offen',
  },
  'admin.stat.storage': 'Speicher',
  'admin.stat.storageUnit': 'von {limit}',
  'admin.stat.storageUnlimited': 'ohne Grenze',
  'admin.stat.storageCaption': 'Dateien, Fotos und Exporte',
  'admin.stat.audit': 'Letzte Prüfprotokolleinträge',
  'admin.stat.auditCaption': 'Bis zu 25 neueste Einträge im Prüfprotokoll',
  'admin.stat.plan': 'Tarif',
  'admin.stat.planCaption':
    'Kontingente greifen unten an der Datenschicht, nicht im Bildschirm',

  'admin.quotas.label': 'Kontingente',
  'admin.quotas.count': {
    one: '{metrics} Kennzahl',
    other: '{metrics} Kennzahlen',
  },
  'admin.quotas.unlimited': 'Unbegrenzt',
  'admin.quotas.value': '{used} von {limit}',

  'admin.members.label': 'Mitglieder',
  'admin.members.table': 'Mitglieder dieses Arbeitsbereichs',
  'admin.members.person': 'Name',
  'admin.members.role': 'Rolle',
  'admin.members.joined': 'Dabei seit',
  'admin.members.role.label': 'Rolle von {name}',
  'admin.members.role.saved': '{name} ist jetzt {role}.',
  'admin.members.role.impersonated':
    'In dieser Sitzung können keine Rollen geändert werden. Melde dich erneut an oder beende die Identitätsübernahme, bevor du Rollen änderst.',
  'admin.members.role.notPermitted':
    'Du kannst diese Änderung nicht vornehmen. Bitte einen Workspace-Eigentümer, die Eigentümerrolle zu vergeben oder einen Eigentümer zu ändern.',
  'admin.members.role.lastOwner':
    'Der Workspace muss einen Eigentümer behalten. Mache zuerst ein anderes Mitglied zum Eigentümer.',
  'admin.members.role.notFound':
    'Diese Person gehört nicht mehr zum Arbeitsbereich. Die Liste wurde aktualisiert.',
  'admin.members.role.failed':
    'Die Rolle konnte nicht geändert werden. Versuche es noch einmal.',
  'admin.members.role.demote.title': 'Eigene Rolle ändern?',
  'admin.members.role.demote.admin':
    'Du kannst keine Workspace-Eigentümer mehr verwalten. Nur ein anderer Eigentümer kann deine Rolle wiederherstellen.',
  'admin.members.role.demote.member':
    'Du verlierst den Zugriff auf die Workspace-Konsole und deren Abrechnung, Mitglieder und Einstellungen. Bitte einen Workspace-Eigentümer, deine Rolle wiederherzustellen.',
  'admin.members.role.demote.confirm': 'Meine Rolle ändern',
  'admin.members.role.pending': 'Rolle wird geändert…',
  'admin.members.role.promote.title': '{name} zum Inhaber machen?',
  'admin.members.role.promote.body':
    '{name} hat dann dieselbe Macht wie du: Abrechnung, Mitglieder und Einstellungen. Ein Inhaber kann jeden anderen Inhaber herabstufen oder entfernen, auch dich.',
  'admin.members.role.promote.confirm': 'Zum Inhaber machen',
  'admin.members.role.promote.cancel': 'Abbrechen',

  'admin.activity.label': 'Letzte Vorgänge',
  'admin.activity.empty.title': 'Noch nichts aufgezeichnet',
  'admin.activity.empty.body':
    'Jeder Schreibvorgang, der zählt, wird laufend im Protokoll ergänzt.',
  'admin.activity.workspace': 'der Arbeitsbereich selbst',
  'admin.actions.label': 'Häufigste Vorgänge',
  'admin.actions.count': {
    one: '{actions} Vorgang',
    other: '{actions} Vorgänge',
  },

  /* ---------------------------------------------------------- domain words */
  'tripStatus.draft': 'Entwurf',
  'tripStatus.planning': 'In Planung',
  'tripStatus.booked': 'Gebucht',
  'tripStatus.active': 'Läuft',
  'tripStatus.completed': 'Abgeschlossen',
  'tripStatus.archived': 'Archiviert',

  'bookingStatus.none': 'Nicht gebucht',
  'bookingStatus.pending': 'Ausstehend',
  'bookingStatus.confirmed': 'Bestätigt',
  'bookingStatus.cancelled': 'Storniert',
  'bookingStatus.completed': 'Erledigt',

  'bookingType.accommodation': 'Unterkunft',
  'bookingType.restaurant': 'Tisch',
  'bookingType.activity': 'Aktivität',
  'bookingType.tour': 'Führung',
  'bookingType.ticket': 'Eintritt',
  'bookingType.transport': 'Fahrt',
  'bookingType.other': 'Buchung',

  'role.owner': 'Inhaber',
  'role.admin': 'Administrator',
  'role.member': 'Mitglied',

  /* ------------------------------------------- the trips index */
  'trips.count.trips': {
    one: '{value} Reise',
    other: '{value} Reisen',
  },
  'trips.count.favourites': {
    one: '{value} Favorit',
    other: '{value} Favoriten',
  },
  'trips.count.archived': {
    one: '{value} archiviert',
    other: '{value} archiviert',
  },
  'trips.atLimit.body':
    'Dein Tarif deckt {trips} ab. Archiviere eine abgeschlossene oder wechsle in einen höheren Tarif, um mehr gleichzeitig offen zu halten.',
  /* --------------------------------------- the new-trip dialog */
  /* ------------------- the journey and collection dialogs */
  'newJourney.trigger': 'Neues Tagebuch',
  'newJourney.title': 'Tagebuch beginnen',
  'newJourney.description':
    'Ein Tagebuch ist die geschriebene Seite einer Reise — Einträge in Datumsfolge, mit den Fotos und dem Wetter, an die du dich erinnerst.',
  'newJourney.titlePlaceholder': 'Zwei Wochen in Kyoto',
  'newJourney.subtitle': 'Untertitel',
  'newJourney.subtitleHint': 'Eine Zeile unter dem Titel, auf dem Umschlag.',
  'newJourney.subtitlePlaceholder': 'Tempel, Züge und viel zu viel Matcha',
  'newJourney.trip': 'Auf Basis einer Reise',
  'newJourney.tripHint': 'Optional — verbindet die Geschichte mit ihrem Plan.',
  'newJourney.tripNone': 'Keiner Reise zugeordnet',
  'newJourney.datesError': 'Das Enddatum liegt vor dem Start.',
  'newJourney.submit': 'Tagebuch anlegen',
  'newJourney.creating': 'Tagebuch wird angelegt',
  'newJourney.created': 'Tagebuch begonnen',
  'newJourney.createdBody':
    'Füge den ersten Eintrag hinzu, um die Geschichte zu beginnen.',
  'newJourney.error':
    'Das Tagebuch konnte nicht angelegt werden. Versuche es in einem Moment erneut.',
  'newCollection.trigger': 'Neue Sammlung',
  'newCollection.title': 'Sammlung beginnen',
  'newCollection.description':
    'Ein Ort für die Orte, die du findest, bevor du weißt, zu welcher Reise sie gehören.',
  'newCollection.namePlaceholder':
    'Kaffee, für den man quer durch die Stadt geht',
  'newCollection.descriptionHint': 'Was hier hineingehört und was nicht.',
  'newCollection.submit': 'Sammlung anlegen',
  'newCollection.creating': 'Sammlung wird angelegt',
  'newCollection.created': 'Sammlung angelegt',
  'newCollection.createdBody': 'Fang an, Orte darin zu speichern.',
  'newCollection.error':
    'Die Sammlung konnte nicht angelegt werden. Versuche es in einem Moment erneut.',

  'newTrip.title': 'Neue Reise beginnen',
  'newTrip.description':
    'Ein Titel reicht. Daten bauen den Tagesplan, und alles andere kann warten, bis du es weißt.',
  'newTrip.name': 'Reisename',
  'newTrip.namePlaceholder': 'Kyoto zur Kirschblüte',
  'newTrip.destination': 'Ziel',
  'newTrip.destinationHint': 'Eine Stadt, eine Region oder die ganze Route.',
  'newTrip.destinationPlaceholder': 'Kyoto, Japan',
  'newTrip.departure': 'Abreise',
  'newTrip.return': 'Rückreise',
  'newTrip.returnError': 'Das Rückreisedatum liegt vor der Abreise.',
  'newTrip.currency': 'Budgetwährung',
  'newTrip.currencyHint': 'In ihr wird jede Ausgabe dieser Reise summiert.',
  'newTrip.currencySearch': 'Nach Code oder Name suchen',
  'newTrip.currencyEmpty': 'Keine Währung passt dazu.',
  'newTrip.currencyFavourites': 'Favoriten',
  'newTrip.currencyAll': 'Alle Währungen',
  'newTrip.summary': 'Zusammenfassung',
  'newTrip.summaryPlaceholder': 'Zwei Wochen Tempel, Züge und Ramen.',
  'newTrip.duration': 'Dauer in Tagen',
  'newTrip.durationHint':
    'Ohne Daten beginnt die Reise mit so vielen Tagen ohne Datum.',
  'newTrip.durationDerived': 'Aus den beiden Daten berechnet.',
  'newTrip.reminder': 'Erinnerung vor der Abreise',
  'newTrip.reminderNone': 'Keine',
  'newTrip.reminderBefore': {
    one: '{count} Tag vorher',
    other: '{count} Tage vorher',
  },
  'newTrip.reminderCustom': 'Benutzerdefiniert',
  'newTrip.reminderCustomDays': 'Tage vor der Abreise',
  'newTrip.reminderOn': 'Erinnerung am {date}',
  'newTrip.reminderNoDeparture': 'Abreisedatum wählen, um den Tag zu sehen.',
  'newTrip.submit': 'Reise anlegen',
  'newTrip.creating': 'Reise wird angelegt',
  'newTrip.error':
    'Die Reise konnte nicht angelegt werden. Versuche es in einem Moment erneut.',
  'newTrip.created': 'Reise angelegt',
  'newTrip.createdBody': 'Fang an, Orte auf der Karte zu setzen.',
  'newTrip.coverChoose': 'Titelbild hinzufügen',
  'newTrip.coverChange': 'Titelbild ändern',
  'newTrip.coverHint':
    'Zieh ein Bild hierher, füge eines ein oder wähle eine Datei. PNG, JPEG, WebP, AVIF oder GIF.',
  'newTrip.coverChosen': 'Titelbild: {name}',
  'newTrip.coverRemove': 'Titelbild entfernen',
  'newTrip.coverTypeError':
    '„{name}“ kann nicht als Titelbild dienen. Wähle eine PNG-, JPEG-, WebP-, AVIF- oder GIF-Datei.',
  'newTrip.coverSizeError':
    '„{name}“ ist größer als {max}. Wähle ein kleineres Bild.',
  'newTrip.coverUploading': 'Titelbild wird hochgeladen',
  'newTrip.coverFailedTitle': 'Das Titelbild wurde nicht hinzugefügt',
  'newTrip.coverFailed':
    'Die Reise wurde angelegt, aber „{name}“ konnte nicht als Titelbild hochgeladen werden.',
  'newTrip.coverRetry': 'Erneut versuchen',
  'newTrip.coverContinue': 'Reise ohne Titelbild öffnen',
  'newTrip.people': 'Personen',
  'newTrip.peopleHint':
    'Sie werden hinzugefügt, sobald die Reise angelegt ist. Du bleibst ihr Eigentümer.',
  'newTrip.peoplePlaceholder': 'Aus deinem Arbeitsbereich wählen',
  'newTrip.peopleSearch': 'Nach Namen suchen',
  'newTrip.peopleLoading': 'Personen deines Arbeitsbereichs werden geladen',
  'newTrip.peopleLoadError':
    'Die Personen deines Arbeitsbereichs konnten nicht geladen werden. Lege die Reise an und füge sie auf ihrer Seite „Personen“ hinzu.',
  'newTrip.peopleNone':
    'Du bist bisher die einzige Person in diesem Arbeitsbereich.',
  'newTrip.peopleNoneMember':
    'Eigentümer oder Admins des Arbeitsbereichs können weitere Personen einladen.',
  'newTrip.peopleInvite': 'Personen in den Arbeitsbereich einladen',
  'newTrip.peopleChosen': 'Ausgewählte Personen und ihre Rollen',
  'newTrip.peopleFailedTitle':
    'Die Reise wurde angelegt, aber nicht alle wurden hinzugefügt',
  'newTrip.noticeBothTitle':
    'Die Reise wurde angelegt, aber nicht alles wurde hinzugefügt',
  'newTrip.peopleNotInWorkspace':
    '{name} ist nicht mehr in diesem Arbeitsbereich und wurde deshalb nicht hinzugefügt.',
  'newTrip.peopleAlreadyOn': '{name} war bereits auf dieser Reise.',
  'newTrip.peopleUnconfirmed':
    '{name} konnte nicht bestätigt werden. Prüfe unter „Personen“, ob die Person hinzugefügt wurde.',
  'newTrip.peopleContinue': 'Weiter',
  'newTrip.peopleRetry': 'Erneut versuchen',
  'newTrip.coverRetryOnly': 'Titelbild erneut versuchen',
  'newTrip.peopleOpen': 'Personen öffnen',
  'newTrip.createdBodyPeople':
    'Sieh unter Personen nach, wer hinzugefügt wurde.',
  'newTrip.peopleAdding': 'Personen werden hinzugefügt · {done} von {total}',
  'newTrip.peopleAddingOne': 'Personen werden hinzugefügt',
  'newTrip.peopleAddingStarted': {
    one: '{count} Person wird hinzugefügt',
    other: '{count} Personen werden hinzugefügt',
  },
  'newTrip.peopleAddingDone': 'Hinzufügen der Personen abgeschlossen',

  /* ------------------------------- the trip action menu */
  'tripActions.trigger': 'Aktionen für {title}',
  'tripActions.copy': 'Kopieren',
  'tripActions.favourite': 'Zu Favoriten',
  'tripActions.unfavourite': 'Aus Favoriten entfernen',
  'tripActions.edit': 'Bearbeiten',
  'tripActions.archive': 'Archivieren',
  'tripActions.restore': 'Wiederherstellen',
  'tripActions.delete': 'Löschen',
  'tripActions.deleteForGood': 'Endgültig löschen',
  'tripActions.starFailed': 'Der Favorit wurde nicht gespeichert',
  'tripActions.starFallback': 'Die Reise ist wieder wie zuvor.',
  'tripActions.archived': 'Reise archiviert',
  'tripActions.archiveFailed': 'Die Reise konnte nicht archiviert werden',
  'tripActions.restored': 'Reise wiederhergestellt',
  'tripActions.restoreFailed':
    'Die Reise konnte nicht wiederhergestellt werden',
  /* --------------------------------- the trip edit sheet */
  'editTrip.title': 'Reise bearbeiten',
  'editTrip.submit': 'Änderungen speichern',
  'editTrip.saving': 'Reise wird gespeichert',
  'editTrip.cancel': 'Abbrechen',
  'editTrip.saved': 'Reise aktualisiert',
  'editTrip.errorTitle': 'Das wurde nicht gespeichert',
  'editTrip.retry': 'Erneut versuchen',
  'editTrip.error':
    'Die Reise konnte nicht gespeichert werden. Versuche es gleich noch einmal.',
  'editTrip.coverFailed':
    '„{name}“ konnte nicht als Titelbild hochgeladen werden. Sonst wurde noch nichts gespeichert.',
  'editTrip.coverContinue': 'Ohne das neue Titelbild speichern',
  'editTrip.currencyLocked':
    'Diese Reise enthält bereits Preise, deshalb lässt sich die Budgetwährung hier nicht ändern. Nutze auf dem Tab „Kosten“ die Schaltfläche „Budgetwährung ändern“ oder stelle wieder {current} ein, um deine übrigen Änderungen zu speichern.',
  'editTrip.currencyReadonly':
    'Die Budgetwährung wird auf dem Tab „Kosten“ geändert.',
  'editTrip.currencyUnsaved':
    'Speichere oder verwirf deine Änderungen, bevor du den Tab „Kosten“ öffnest.',
  'editTrip.currencyArchived':
    'Solange die Reise archiviert ist, kann die Budgetwährung nicht geändert werden.',
  'editTrip.currencyLink': 'Tab „Kosten“ öffnen',
  /* ------------------------------ the delete-trip dialog */
  'deleteTrip.title': '„{title}“ endgültig löschen?',
  'deleteTrip.description':
    'Es gibt kein Rückgängig und keinen Papierkorb. Das Archiv nimmt eine Reise aus der Liste, ohne sie zu verlieren.',
  'deleteTrip.reading': 'Inhalt dieser Reise wird gelesen',
  'deleteTrip.errorTitle': 'Das wurde nicht geladen',
  'deleteTrip.summaryError':
    'Der Inhalt dieser Reise konnte nicht gelesen werden.',
  'deleteTrip.confirmLabel': 'Zum Bestätigen den Namen der Reise eingeben',
  'deleteTrip.deleting': 'Reise wird gelöscht',
  'deleteTrip.deleted': 'Reise gelöscht',
  'deleteTrip.failed': 'Die Reise konnte nicht gelöscht werden',
  'deleteTrip.carried.reservations': {
    one: 'Buchung',
    other: 'Buchungen',
  },
  'deleteTrip.carried.transports': {
    one: 'Fahrt',
    other: 'Fahrten',
  },
  'deleteTrip.carried.expenses': {
    one: 'Ausgabe',
    other: 'Ausgaben',
  },
  'deleteTrip.carried.files': {
    one: 'Datei',
    other: 'Dateien',
  },
  'deleteTrip.carried.members': {
    one: 'Person',
    other: 'Personen',
  },
  'copyTrip.title': '„{title}“ kopieren',
  'copyTrip.nameLabel': 'Name der Kopie',
  'copyTrip.titleRequired': 'Gib der Kopie einen Namen.',
  'copyTrip.datesLabel': 'Zeitraum',
  'copyTrip.datesTogether': 'Setze beide Daten oder lösche beide.',
  'copyTrip.clearDates': 'Ohne Daten kopieren',
  'copyTrip.carries':
    'Tage, Orte, Notizen und Listen (außer Aufgabenlisten) kommen mit. Buchungen, Geld, Dateien und Personen nicht.',
  'copyTrip.shorter':
    'Das ist kürzer als das Original. Die Orte der überzähligen Tage wandern zu den Ideen, ihre Notizen entfallen.',
  'copyTrip.submit': 'Reise kopieren',
  'copyTrip.copying': 'Reise wird kopiert',
  'copyTrip.cancel': 'Abbrechen',
  'copyTrip.started': '„{title}“ wird kopiert',
  'copyTrip.errorTitle': 'Das wurde nicht kopiert',
  'copyTrip.error':
    'Die Reise konnte nicht kopiert werden. Versuche es gleich noch einmal.',

  'trips.error': 'Deine Reisen wurden nicht geladen',
  'trips.eyebrow': 'Arbeitsbereich',
  'trips.nothingPlanned': 'Noch nichts geplant',
  'trips.search': 'Reisen suchen',
  'trips.atLimit.title':
    'Du hast jede Reise ausgeschöpft, die dein Tarif erlaubt',
  'trips.atLimit.action': 'Tarife vergleichen',
  'trips.noMatch.title': 'Zu diesem Filter passt nichts',
  'trips.noMatch.body':
    'Wähle eine andere Phase, leere die Suche oder schau im Archiv.',
  'trips.noMatch.action': 'Filter zurücksetzen',
  'trips.empty.body':
    'Eine Reise hält den Tagesplan, die Karte, die Buchungen, die Packlisten und das Geld. Fang eine an, der Rest folgt.',
  'trips.next.title': 'Irgendwohin als Nächstes',
  'trips.next.body':
    'Starte eine Reise, und planned.travel legt für jedes Datum einen Tag an, bereit für alles Gespeicherte.',
  'trips.savedPlaces': 'Gespeicherte Orte',
  'trips.filter.all': 'Alle',
  'trips.filter.favourites': 'Favoriten',
  'trips.view.label': 'Ansicht',
  'trips.view.grid': 'Raster',
  'trips.view.list': 'Liste',
  'trips.card.favourite': 'Favorit',
  'trips.card.noDestination': 'Ziel noch offen',
  'trips.card.noDates': 'Daten noch offen',
  'trips.card.startsIn': 'in {days} T',
  'trips.card.days': '{days} T',
  'trips.card.copying': 'Wird kopiert',
  'trips.card.copyingLabel': '{title} wird noch kopiert',
  'trips.card.copyingReason': 'Warte, bis die Kopie fertig ist.',
  'trips.card.archivedReason':
    'Stelle diese Reise wieder her, um sie zu bearbeiten.',
  'metric.trips': 'Reisen',
  'metric.places': 'Orte',
  'metric.members': 'Mitglieder',
  'metric.files': 'Dateien',
  'metric.storage_bytes': 'Speicher',
  'metric.collections': 'Sammlungen',
  'metric.journeys': 'Tagebücher',

  /* -------------------------------------------------------------- failures */
  'error.title': 'Das wurde nicht geladen',
  'error.body':
    'Nichts ist verloren. Versuch es noch einmal, und wenn es weiter passiert, schick uns die Angabe von unten.',
  'error.retry': 'Noch einmal versuchen',
  'error.dashboard': 'Zurück zur Übersicht',
  'error.reported': 'Wir wurden benachrichtigt und sehen uns das an.',
  'error.reference': 'Referenz',
  'error.feedback.open': 'Sagen Sie uns, was passiert ist',
  'error.feedback.label': 'Was haben Sie gerade getan, als das passierte?',
  'error.feedback.send': 'Senden',
  'error.feedback.sent': 'Danke — das hilft uns weiter.',
  'error.feedback.failed':
    'Das ging nicht raus. Die Referenz oben erreicht uns trotzdem.',
  'error.root': 'Da ist etwas vom Weg abgekommen',
  'error.session': 'Dein Zugang zum Arbeitsbereich hat sich geändert',

  /* ------------------------------------------------- reporting a problem */
  'feedback.triggerLabel': 'Problem melden',
  'feedback.formTitle': 'Problem melden',
  'feedback.messageLabel': 'Was ist falsch, oder was sollte sich ändern?',
  'feedback.messagePlaceholder':
    'Was hast du erwartet, und was ist stattdessen passiert?',
  'feedback.emailLabel': 'E-Mail-Adresse',
  'feedback.emailPlaceholder': 'du@example.com',
  'feedback.isRequiredLabel': '(erforderlich)',
  'feedback.submitButtonLabel': 'Meldung senden',
  'feedback.cancelButtonLabel': 'Abbrechen',
  'feedback.confirmButtonLabel': 'Bestätigen',
  'feedback.addScreenshotButtonLabel': 'Screenshot hinzufügen',
  'feedback.removeScreenshotButtonLabel': 'Screenshot entfernen',
  'feedback.highlightToolText': 'Hervorheben',
  'feedback.hideToolText': 'Verbergen',
  'feedback.successMessageText': 'Danke — deine Meldung ist bei uns.',
  'feedback.errorEmptyMessageText':
    'Schreib zuerst einen Satz — eine leere Meldung sagt uns nichts.',
  'feedback.errorTimeoutText':
    'Das dauert zu lange, und wir können nicht bestätigen, dass die Meldung angekommen ist.',
  'feedback.errorForbiddenText': 'Diese Seite darf keine Meldungen senden.',
  'feedback.errorGenericText':
    'Das ging nicht raus. Prüfe die Verbindung und ob ein Werbeblocker dazwischenfunkt.',

  'notFound.eyebrow': 'Fehler 404',
  'notFound.title': 'Diese Seite steht auf keiner Karte',
  'notFound.body':
    'Der Link ist womöglich veraltet, oder die Reise dahinter wurde verschoben oder gelöscht.',
  'notFound.trips': 'Alle Reisen',
  'notFound.rootBody':
    'Wir haben die ganze Strecke abgesucht. Vielleicht ist die Adresse vertippt, oder die Seite ist längst weitergezogen.',
  'notFound.home': 'Zurück zum Anfang',
  'notFound.plans': 'Tarife ansehen',

  'session.noWorkspace':
    'Dein Konto hängt noch an keinem Arbeitsbereich. Melde dich ab und wieder an, um das abzuschließen.',
  'session.membershipRemoved':
    'Deine Mitgliedschaft in diesem Arbeitsbereich wurde beendet.',
  'session.workspaceChanged':
    'Der Arbeitsbereich wurde in einem anderen Tab oder Fenster gewechselt. Es wurde nichts gespeichert.',
  'session.workspaceChangedTitle':
    'Der Arbeitsbereich hat sich in einem anderen Tab geändert',
  'session.workspaceChangedBody':
    'Dieser Tab zeigt {name}, aber der Arbeitsbereich wurde in einem anderen Tab oder Fenster gewechselt. Es wurde nichts gespeichert.',
  'session.openCurrentWorkspace': 'Aktuellen Arbeitsbereich öffnen',
  'session.workspaceChangedDismiss': 'Jetzt nicht',
  'session.workspaceCheck': 'Diesen Arbeitsbereich prüfen',
  'session.workspaceCheckPending':
    'Zugriff auf den Arbeitsbereich wird geprüft…',
  'session.workspaceCheckFailed':
    'Der Zugriff auf diesen Arbeitsbereich konnte nicht bestätigt werden. Es wurde nichts erneut ausgeführt. Du kannst es noch einmal prüfen.',
  'dashboard.currency.label': 'Währungsrechner',
  'dashboard.currency.amount': 'Betrag',
  'dashboard.currency.from': 'Ausgangswährung',
  'dashboard.currency.to': 'Zielwährung',
  'dashboard.currency.swap': 'Währungen tauschen',
  'dashboard.currency.refresh': 'Kurse aktualisieren',
  'dashboard.currency.result': 'Umgerechneter Betrag',
  'dashboard.currency.invalid':
    'Geben Sie einen Betrag von 0 bis 1.000.000.000 ein.',
  'dashboard.currency.unsupported': 'Dieses Währungspaar ist nicht verfügbar.',
  'dashboard.currency.stale':
    'Diese Referenzkurse sind möglicherweise veraltet.',
  'dashboard.currency.blocked': 'Das Limit des Kursdienstes wurde erreicht.',
  'dashboard.currency.failed': 'Die Kurse konnten nicht aktualisiert werden.',
  'dashboard.currency.cooldown': 'Versuchen Sie es nach {time} erneut.',
  'dashboard.currency.source': 'EZB-Referenzkurse über Frankfurter',
  'dashboard.currency.notice':
    'Berechnung zur Information; kein Transaktionsangebot.',
  'dashboard.currency.free':
    'EZB-Referenzkurse sind bei der EZB kostenlos verfügbar.',
  'dashboard.currency.date': 'Kursdatum: {date}',
} satisfies TranslationOf<typeof En>

export default messages
