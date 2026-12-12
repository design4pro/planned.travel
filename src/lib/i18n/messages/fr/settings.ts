/**
 * Everything the settings module says, in French.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** Vouvoiement, as everywhere else in the French catalogue.
 *
 * **Plural.** `Intl.PluralRules('fr')` reports `one`, `many` and `other`;
 * `many` is CLDR's branch for the millions and inflects like `other`.
 *
 * **Length is load-bearing here.** Two controls on these screens truncate: the
 * hint under each section link, and the trigger of every regional select. Each
 * `nav.*.hint` therefore stays inside the English one's width, and
 * `regional.workspaceDefault` leads with «Par défaut» rather than a full
 * translation of «workspace default», which would push the currency name out of
 * the trigger.
 *
 * **Currency names are lower case**, as French writes them, and the ISO code
 * beside them is derived in the route rather than translated.
 *
 * **Plan names are words, not proper nouns.** `Solo` and `Crew` name a way of
 * travelling, so French says «En solo» and «En groupe»; the stable identifier
 * is the plan id in `src/lib/plans.ts`, which no reader ever sees.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Historique des versions',
  'nav.releases.hint': 'Découvrez les améliorations',
  'releases.title': 'Historique des versions',
  'releases.description':
    'Améliorations et corrections publiées dans planned.travel.',
  'releases.version': 'Version n° {version}',
  'releases.shipped': 'Publiée le {date}',
  'releases.updated': 'Notes mises à jour le {date}',
  'releases.features': 'Améliorations',
  'releases.fixes': 'Corrections',
  'releases.empty.title': 'Aucune note de version pour le moment',
  'releases.empty.body':
    'Les améliorations et corrections publiées apparaîtront ici.',
  'releases.error':
    'Impossible de charger l’historique des versions. Réessayez.',
  'releases.olderError':
    'Impossible de charger les anciennes versions. Votre liste actuelle reste disponible.',
  'releases.retry': 'Réessayer',
  'releases.loading': 'Chargement de l’historique des versions…',
  'releases.older': 'Afficher les anciennes versions',
  'releases.fallback': 'Ces notes sont disponibles en anglais.',
  'releases.loaded': {
    one: 'Anciennes versions chargées : {value}.',
    many: 'Anciennes versions chargées : {value}.',
    other: 'Anciennes versions chargées : {value}.',
  },

  'workspace.invite.invite': 'Inviter',
  'workspace.invite.resend': 'Renvoyer',
  'workspace.invite.revoke': 'Révoquer',
  'workspace.invite.confirm': 'Révoquer l’invitation',
  'workspace.invite.expired': 'Expirée',
  'workspace.invite.by': 'Invitation de {name}',
  'workspace.invite.sent': 'Invitation envoyée',
  'workspace.invite.revoked': 'Invitation révoquée',
  'workspace.invite.delivery':
    'Invitation enregistrée, mais l’envoi a échoué. Renvoyez-la.',
  'workspace.invite.duplicate':
    'Une invitation est déjà en attente. Renvoyez-la.',
  'workspace.invite.existing':
    'Cette personne est déjà membre de l’espace de travail.',
  'workspace.invite.failed':
    'Invitation indisponible. Actualisez la liste et réessayez.',
  'workspace.invite.reload': 'Actualiser les invitations',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Compte',
  'page.title': 'Réglages',
  'page.description':
    'Tout ce qui vous concerne, votre espace de travail et la façon dont planned.travel se comporte',
  'page.error': 'Les réglages ne se sont pas chargés',

  'nav.label': 'Sections des réglages',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Vous, les dates et l’argent',
  'nav.language': 'Langue',
  'nav.language.hint': 'La langue de chaque écran',
  'nav.appearance': 'Apparence',
  'nav.appearance.hint': 'Thème, animations et carte',
  'nav.security': 'Sécurité',
  'nav.security.hint': 'Mot de passe, codes, clés',
  'nav.notifications': 'Vos notifications',
  'nav.notifications.hint': 'Boîte, e-mails et mobile',
  'nav.workspace': 'Espace de travail',
  'nav.workspace.hint': 'Membres et réglages communs',
  'nav.admin': 'Console de l’espace de travail',
  'nav.admin.hint': 'Membres, invitations et activité récente',
  'nav.billing': 'Facturation',
  'nav.billing.hint': 'Formule, places et factures',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Enregistrer les modifications',
  'error.retryBody': 'Rien n’est perdu. Vérifiez votre connexion et réessayez.',
  'role.owner': 'Propriétaire',
  'role.admin': 'Administrateur',
  'role.member': 'Membre',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Par défaut — {value}',
  'regional.currency.AUD': 'dollar australien',
  'regional.currency.CAD': 'dollar canadien',
  'regional.currency.CHF': 'franc suisse',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'livre sterling',
  'regional.currency.JPY': 'yen japonais',
  'regional.currency.PLN': 'zloty polonais',
  'regional.currency.SEK': 'couronne suédoise',
  'regional.currency.USD': 'dollar américain',
  'regional.distance.metric': 'Kilomètres',
  'regional.distance.imperial': 'Milles',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Votre profil ne s’est pas chargé',
  'profile.account.title': 'Votre compte',
  'profile.account.description':
    'Votre nom et votre e-mail viennent du compte avec lequel vous vous connectez.',
  'profile.email.verified': 'Adresse vérifiée',
  'profile.email.unverified': 'Adresse non vérifiée',
  'profile.twoFactor.on': 'Double authentification active',
  'profile.figure.workspace': 'Espace de travail',
  'profile.figure.role': 'Rôle',
  'profile.figure.joined': 'Membre depuis',
  'profile.figure.joinedUnknown': 'Non enregistré',
  'profile.regional.title': 'Dates, argent et unités',
  'profile.regional.description':
    'Ces réglages remplacent ceux de l’espace de travail, pour vous seul. Laissez-en un tel quel et il suit l’espace.',
  'profile.regional.saving': 'Enregistrement de vos préférences',
  'profile.regional.saved': 'Vos préférences sont enregistrées',
  'profile.regional.saveFailed': 'Vos préférences n’ont pas été enregistrées',
  'profile.language.label': 'Langue',
  'profile.language.hint':
    'Choisie sur son propre écran, où chaque langue est écrite dans son écriture.',
  'profile.language.action': 'Changer',
  'profile.timezone.label': 'Fuseau horaire',
  'profile.timezone.hint':
    'Les heures de départ et d’arrivée sont affichées dans ce fuseau.',
  'profile.currency.label': 'Devise',
  'profile.currency.hint':
    'Les nouveaux voyages démarrent dans cette devise ; chacun peut en changer.',
  'profile.dateFormat.label': 'Format de date',
  'profile.weekStart.label': 'La semaine commence le',
  'profile.weekStart.hint':
    'Vaut pour tous les calendriers, y compris la grille annuelle des vacances.',
  'profile.distance.label': 'Unité de distance',

  /* --------------------------------------------------------------- language */
  'language.error': 'Vos réglages de langue ne se sont pas chargés',
  'language.section.title': 'Langue',
  'language.section.description':
    'Chaque écran, chaque bouton et chaque date se lisent dans la langue choisie ici — vingt-trois, chacune écrite dans sa propre écriture.',
  'language.label': 'Choisissez une langue',
  'language.followWorkspace': 'Suivre l’espace de travail',
  'language.state.yours': 'Votre langue',
  'language.state.workspace': 'Fournie par l’espace de travail',
  'language.state.hint.override':
    'Votre propre choix. Il vaut pour vous seul, sur tous les appareils depuis lesquels vous vous connectez.',
  'language.state.hint.workspace':
    'Vous n’avez pas de langue à vous\u00a0: vous lisez celle de l’espace de travail. Un propriétaire ou un administrateur peut la changer dans Espace de travail.',
  'language.saved': 'planned.travel parle maintenant {language}',
  'language.saveFailed': 'Votre langue n’a pas été changée',
  'language.saveFailedBody':
    'Rien n’est perdu et vous lisez toujours {language}. Vérifiez votre connexion, puis choisissez de nouveau.',
  'language.reload.title': 'Votre langue est enregistrée',
  'language.reload.body':
    'Cette page n’a pas pu terminer le passage à {language}. Rechargez-la pour lire le produit dans votre nouvelle langue.',
  'language.sample.title': 'Comment se liront les dates et les nombres',
  'language.sample.description':
    'Les trois mêmes valeurs, écrites comme cette langue les écrit.',
  'language.sample.date': 'Une date',
  'language.sample.number': 'Un nombre',
  'language.sample.money': 'Un montant',
  'language.legal':
    'Les conditions et la politique de confidentialité ne sont publiées qu’en anglais. Tout le reste du produit est traduit.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Disposition',
  'appearance.layout.label': 'Disposition large',
  'appearance.layout.hint':
    'Utilisez toute la largeur de l’application et alignez les widgets du tableau de bord sur le prochain voyage. Enregistré uniquement dans ce navigateur.',
  'appearance.error': 'L’apparence ne s’est pas chargée',
  'appearance.theme.title': 'Thème',
  'appearance.theme.description':
    'Les deux thèmes sont dessinés, pas inversés. Prenez celui que vous lisez le plus confortablement.',
  'appearance.theme.light': 'Clair',
  'appearance.theme.lightHint': 'Papier chaud, toute la journée',
  'appearance.theme.dark': 'Sombre',
  'appearance.theme.darkHint': 'Charbon chaud, jamais noir',
  'appearance.theme.system': 'Système',
  'appearance.theme.systemHint': 'Suivre l’appareil',
  'appearance.theme.showing': 'Palette {palette} à l’écran.',
  'appearance.theme.showingSystem':
    'Palette {palette} à l’écran, d’après votre appareil.',
  'appearance.palette.light': 'claire',
  'appearance.palette.dark': 'sombre',
  'appearance.motion.title': 'Animations et cartes',
  'appearance.motion.label': 'Réduire les animations',
  'appearance.motion.hint':
    'Réduit les animations d’entrée à un simple fondu. Le réglage de réduction des animations de votre système est toujours respecté, lui aussi.',
  'appearance.map.label': 'Style de carte',
  'appearance.map.hint':
    'Le fond de carte utilisé par le planificateur et la carte du monde.',
  'appearance.map.workspace': 'Suivre l’espace de travail',
  'appearance.map.workspaceHint':
    'Le choix du propriétaire de l’espace de travail.',
  'appearance.map.auto': 'Automatique',
  'appearance.map.autoHint': 'Suit votre thème clair ou sombre.',
  'appearance.map.paper': 'Papier',
  'appearance.map.paperHint': 'Chaud et clair, quel que soit votre thème.',
  'appearance.map.charcoal': 'Charbon',
  'appearance.map.charcoalHint': 'Chaud et sombre, quel que soit votre thème.',
  'appearance.map.quiet': 'Discret',
  'appearance.map.quietHint':
    'Sans noms de rues, pour que vos épingles ressortent d’abord.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Sur un écran partagé',
  'appearance.privacy.codesLabel':
    'Masquer les codes de confirmation jusqu’à ce que je les demande',
  'appearance.privacy.codesHint':
    'Les références de réservation et les numéros de confirmation restent masqués sur le bureau des réservations et sur les transports jusqu’à ce que vous cliquiez dessus ou les touchiez, et se masquent de nouveau dès que vous passez à autre chose. Les prix ne sont jamais masqués.',
  'appearance.saveFailed': 'Ce changement n’a pas été enregistré',
  'appearance.saveFailedBody':
    'Il s’applique ici, mais le prochain appareil depuis lequel vous vous connecterez ne l’aura pas.',

  /* --------------------------------------------------------------- security */
  'security.error': 'La sécurité ne s’est pas chargée',
  'security.unverified.title': 'Votre adresse e-mail n’est pas encore vérifiée',
  'security.unverified.body':
    'Les réinitialisations de mot de passe et les invitations aux voyages sont envoyées à {email}. La vérifier, c’est prouver que l’adresse est bien la vôtre.',
  'security.unverified.action': 'Renvoyer le lien',
  'security.signin.title': 'Connexion',
  'security.signin.description':
    'Comment vous prouvez que c’est vous. La double authentification et les clés d’accès sont toutes deux plus solides qu’un mot de passe seul.',
  'security.email.label': 'Adresse e-mail',
  'security.email.verified': 'Vérifiée',
  'security.email.unverified': 'Non vérifiée',
  'security.password.label': 'Mot de passe',
  'security.password.hint':
    'Changez-le quand vous voulez — un lien à usage unique vous sera envoyé plutôt qu’une demande de l’ancien.',
  'security.password.action': 'Changer de mot de passe',
  'security.twoFactor.label': 'Double authentification',
  'security.twoFactor.onHint':
    'Un code de votre application est demandé lors de la connexion par e-mail et mot de passe, sauf si ce navigateur est approuvé.',
  'security.twoFactor.offHint':
    'Ajoutez un code à six chiffres d’une application d’authentification par-dessus votre mot de passe.',
  'security.twoFactor.on': 'Active',
  'security.twoFactor.off': 'Inactive',
  'security.twoFactor.manage': 'Gérer',
  'security.twoFactor.enable': 'Activer',
  'security.passkeys.label': 'Clés d’accès',
  'security.passkeys.hint':
    'Connectez-vous avec votre empreinte, votre visage ou une clé de sécurité, sans rien saisir.',
  'security.passkeys.action': 'Gérer les clés d’accès',
  'security.session.title': 'Cette session',
  'security.session.description': 'Le navigateur dans lequel vous lisez ceci.',
  'security.session.label': 'Connecté en tant que',
  'security.session.expires': 'Expire {date}',
  'security.session.expiresSoon': 'bientôt',
  'security.session.noExpiry': 'Aucune expiration enregistrée',
  'security.signOut.label': 'Se déconnecter',
  'security.signOut.hint':
    'Met fin à cette session et vous ramène à la page de connexion. Les autres appareils restent connectés.',
  'security.signOut.pending': 'Déconnexion en cours',
  'security.signOut.failed': 'Vous n’avez pas été déconnecté',
  'security.signOut.failedBody': 'Vérifiez votre connexion et réessayez.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Les réglages de notification ne se sont pas chargés',
  'notifications.title': 'Vos notifications',
  'notifications.description':
    'Chaque interrupteur ne vaut que pour vous. En couper un n’empêche jamais l’événement d’avoir lieu — cela empêche seulement qu’on vous en parle.',
  'notifications.caption': 'Quelles notifications atteignent quel canal',
  'notifications.event': 'Événement',
  'notifications.switch': '{event}\u00a0: {channel}',
  'notifications.saveFailed': 'Cette préférence n’a pas été enregistrée',
  'notifications.saveFailedBody':
    'L’interrupteur a été remis en place. Vérifiez votre connexion et réessayez.',
  'notifications.channel.in_app': 'Dans l’application',
  'notifications.channel.in_app.hint': 'La cloche de la barre du haut',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'Vers votre adresse de connexion',
  'notifications.channel.push': 'Mobile',
  'notifications.channel.push.hint':
    'Sur les appareils où vous l’avez autorisé',
  'notifications.event.trip.invited': 'Invitations aux voyages',
  'notifications.event.trip.invited.hint':
    'Quelqu’un vous ajoute à un voyage qu’il prépare.',
  'notifications.event.trip.updated': 'Changements de programme',
  'notifications.event.trip.updated.hint':
    'Une journée, une étape ou une date bouge sur un voyage où vous êtes.',
  'notifications.event.trip.starting_soon': 'Rappels de départ',
  'notifications.event.trip.starting_soon.hint':
    'Un rappel dans les jours qui précèdent un départ.',
  'notifications.event.reservation.reminder': 'Rappels de réservation',
  'notifications.event.reservation.reminder.hint':
    'Un hébergement, une table ou un billet approche.',
  'notifications.event.expense.added': 'Nouvelles dépenses',
  'notifications.event.expense.added.hint':
    'Quelqu’un note de l’argent dépensé sur un voyage partagé.',
  'notifications.event.expense.settled': 'Comptes soldés',
  'notifications.event.expense.settled.hint':
    'Un solde auquel vous participiez a été réglé.',
  'notifications.event.list.assigned': 'Éléments attribués',
  'notifications.event.list.assigned.hint':
    'Quelque chose d’une liste de bagages ou de tâches devient le vôtre.',
  'notifications.event.collab.message': 'Conversation du voyage',
  'notifications.event.collab.message.hint':
    'Nouveaux messages dans un voyage auquel vous participez.',
  'notifications.event.organization.invited': 'Invitations aux espaces',
  'notifications.event.organization.invited.hint':
    'On vous invite dans un espace de travail.',

  'notifications.event.billing.plan_changed': 'Changements d’abonnement',
  'notifications.event.billing.plan_changed.hint':
    'Votre espace de travail change de formule.',
  'notifications.event.billing.invoice_paid': 'Reçus de paiement',
  'notifications.event.billing.invoice_paid.hint':
    'Une facture de votre espace de travail a été réglée.',
  'notifications.event.billing.payment_failed': 'Problèmes de paiement',
  'notifications.event.billing.payment_failed.hint':
    'Un prélèvement pour votre espace de travail a échoué.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'L’espace de travail ne s’est pas chargé',
  'workspace.summary.description': 'Formule {plan} · créé le {date}',
  'workspace.summary.createdRecently': 'récemment',
  'workspace.summary.billingAction': 'Formule et facturation',
  'workspace.seats.label': 'Places occupées',
  'workspace.seats.value': '{used} sur {limit}',
  'workspace.seats.note':
    'Les invitations en attente comptent dans vos places\u00a0: un espace ne peut donc jamais dépasser la formule qu’il paie.',
  'workspace.seatsFull.title': 'Toutes les places de cette formule sont prises',
  'workspace.seatsFull.body':
    '{members} et {invitations} remplissent les {limit} places.',
  'workspace.seatsFull.action': 'Ajouter des places',
  'workspace.members.count': {
    one: '{value} membre',
    many: '{value} membres',
    other: '{value} membres',
  },
  'workspace.invitations.count': {
    one: '{value} invitation en attente',
    many: '{value} invitations en attente',
    other: '{value} invitations en attente',
  },
  'workspace.members.title': 'Membres',
  'workspace.members.description':
    'Toutes les personnes qui voient les voyages, les comptes et les fichiers de cet espace.',
  'workspace.members.tableLabel': 'Membres de cet espace de travail',
  'workspace.members.person': 'Personne',
  'workspace.members.role': 'Rôle',
  'workspace.members.joined': 'Arrivée',
  'workspace.invitations.title': 'Invitations en attente',
  'workspace.invitations.description':
    'Les personnes invitées qui n’ont pas encore rejoint l’espace.',
  'workspace.invitations.emptyTitle': 'Aucune invitation en attente',
  'workspace.invitations.emptyBody':
    'Toutes les personnes invitées dans cet espace l’ont déjà rejoint.',
  'workspace.invitations.expires': 'Expire {date}',
  'workspace.invitations.expiresSoon': 'bientôt',
  'workspace.defaults.title': 'Réglages communs',
  'workspace.defaults.description':
    'Ce avec quoi démarrent un nouveau voyage et un nouveau membre. Chacun peut les remplacer pour lui-même dans son profil.',
  'workspace.defaults.readOnly': 'Lecture seule',
  'workspace.defaults.saving': 'Enregistrement des réglages communs',
  'workspace.defaults.saved': 'Les réglages communs sont enregistrés',
  'workspace.defaults.saveFailed':
    'Les réglages communs n’ont pas été enregistrés',
  'workspace.defaults.saveFailedBody':
    'Seul un propriétaire ou un administrateur peut les changer. Vérifiez votre connexion, puis réessayez.',
  'workspace.currency.label': 'Devise par défaut',
  'workspace.currency.hint': 'Les nouveaux voyages sont budgétés dedans.',
  'workspace.language.label': 'Langue',
  'workspace.language.hint':
    'Ce que lit un membre qui n’a pas choisi de langue à lui.',
  'workspace.timezone.label': 'Fuseau horaire',
  'workspace.dateFormat.label': 'Format de date',
  'workspace.weekStart.label': 'La semaine commence le',
  'workspace.distance.label': 'Unité de distance',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'La facturation ne s’est pas chargée',
  'billing.loading': 'Chargement de la formule et de ses reçus',
  'billing.status.none': 'Aucun abonnement',
  'billing.status.trialing': 'Essai',
  'billing.status.active': 'Actif',
  'billing.status.past_due': 'Paiement refusé',
  'billing.status.unpaid': 'Impayé',
  'billing.status.paused': 'En pause',
  'billing.status.canceled': 'Résilié',
  'billing.status.incomplete': 'Incomplet',
  'billing.status.incomplete_expired': 'Expiré',

  'billing.return.pending': 'Vérification du changement de forfait',
  'billing.return.checking': 'Vérification de la facturation',
  'billing.return.confirmed': 'Forfait confirmé',
  'billing.return.scheduled': 'Changement de forfait programmé',
  'billing.return.delayed': 'La confirmation prend plus de temps',
  'billing.return.body':
    'Actualisez pour vérifier à nouveau. Si le changement reste non confirmé, contactez l’assistance.',
  'billing.return.scheduledBody':
    'Le changement prendra effet le {date}. Votre forfait actuel reste en vigueur jusque-là. Cela ne confirme pas les changements du nombre de places.',

  'billing.checkout.cancelledTitle': 'Paiement abandonné',
  'billing.checkout.cancelledBody':
    'Rien n’a été débité et votre formule n’a pas changé.',
  'billing.portal.backTitle': 'De retour de Polar',
  'billing.portal.backBody':
    'Ce que vous y avez changé arrive ici dès que Polar le confirme.',
  'billing.refresh': 'Actualiser',
  'billing.readOnly.title': 'Vous êtes membre de cet espace de travail',
  'billing.readOnly.body':
    'Seul un propriétaire ou un administrateur peut changer l’abonnement. Tout ce qui suit est en lecture seule pour vous.',

  'billing.hero.label': 'Formule en cours',
  'billing.hero.endsAtPeriod': 'Prend fin à la clôture de la période',
  'billing.hero.perYear': '/ an',
  'billing.hero.perMonth': '/ mois',
  'billing.hero.freeAllowance': '{trips} voyages, un voyageur',
  'billing.hero.perSeatLine': '{seats} membres × {price}',
  'billing.hero.singleTraveller': 'Un voyageur',
  'billing.price.free': 'Gratuit',
  'billing.provider.opening': 'Ouverture de Polar',
  'billing.renewal.trialEndsToday':
    "Votre essai se termine aujourd'hui. Le premier prélèvement suit, sauf si vous annulez avant.",
  'billing.renewal.trialEndsIn': {
    one: 'Votre essai se termine dans {value} jour, puis le premier prélèvement suit, sauf si vous annulez avant.',
    many: 'Votre essai se termine dans {value} jours, puis le premier prélèvement suit, sauf si vous annulez avant.',
    other:
      'Votre essai se termine dans {value} jours, puis le premier prélèvement suit, sauf si vous annulez avant.',
  },
  'billing.renewal.trialEnded': 'Votre essai est terminé.',
  'billing.renewal.endsNoDate':
    'Cette formule est prévue pour s’arrêter et ne sera pas reconduite.',
  'billing.renewal.endsOn':
    'Cette formule s’arrête le {date}. Rien n’est supprimé — les modules payants se verrouillent, voilà tout.',
  'billing.renewal.pastDue':
    'Le dernier paiement n’est pas passé. Mettez votre carte à jour pour ne pas perdre les modules payants.',
  'billing.renewal.unpaid':
    'Cet abonnement est impayé et les modules payants sont verrouillés.',
  'billing.renewal.paused':
    'Cet abonnement est en pause. Reprenez-le quand vous serez prêt à repartir.',
  'billing.renewal.lapsed':
    'Choisissez une formule ci-dessous pour rouvrir les réservations et le journal.',
  'billing.renewal.incomplete':
    'Polar attend encore la confirmation de ce paiement.',
  'billing.renewal.free':
    'Deux voyages à la fois, offerts. Changez de formule le jour où cela devient étroit.',
  'billing.renewal.auto': 'Reconduction automatique.',
  'billing.renewal.renewsOn': 'Reconduction le {date}.',

  'billing.usage.title': 'Consommation',
  'billing.usage.description':
    'Comptée en direct, donc aucun compteur n’est périmé. Les limites suivent la formule en vigueur à l’instant.',
  'billing.quota.seats': 'Membres',
  'billing.quota.trips': 'Voyages',
  'billing.quota.storageBytes': 'Stockage',
  'billing.quota.unlimited': 'Illimité',
  'billing.quota.places': 'Lieux',
  'billing.quota.placesHint': 'Sur tous les voyages de cet espace de travail',
  'billing.quota.exhausted.places': 'Le quota de lieux est épuisé',
  'billing.quota.over.places': 'Limite de lieux dépassée de {value}',
  'billing.quota.noLimit': 'Aucune limite sur cette formule',
  'billing.quota.used': '{quota} utilisés',
  'billing.quota.value': '{used} sur {limit}',
  'billing.quota.over.seats': {
    one: '{value} place au-dessus de la limite de cette formule',
    many: '{value} places au-dessus de la limite de cette formule',
    other: '{value} places au-dessus de la limite de cette formule',
  },
  'billing.quota.over.trips': {
    one: '{value} voyage au-dessus de la limite de cette formule',
    many: '{value} voyages au-dessus de la limite de cette formule',
    other: '{value} voyages au-dessus de la limite de cette formule',
  },
  'billing.quota.over.storage':
    '{value} au-dessus de la limite de cette formule',
  'billing.quota.exhausted.seats':
    'Toutes les places de cette formule sont prises',
  'billing.quota.exhausted.trips':
    'Tous les emplacements de voyage de cette formule servent déjà',
  'billing.quota.exhausted.storage': 'Le stockage de cette formule est plein',
  'billing.quota.left': 'Il reste {value}',

  'billing.plans.title': 'Formules',
  'billing.plans.description':
    'Changez de formule quand vous voulez. Une montée en gamme est calculée au jour près ; une baisse attend la fin de la période déjà payée.',
  'billing.interval.label': 'Période de facturation',
  'billing.interval.monthly': 'Mensuelle',
  'billing.interval.yearly': 'Annuelle',
  'billing.plan.free.name': 'Gratuite',
  'billing.plan.free.tagline': 'Préparez vos deux prochains voyages',
  'billing.plan.free.feature.trips':
    'Deux voyages à la fois et jusqu’à 150 lieux',
  'billing.plan.free.feature.itinerary': 'Programme jour par jour et carte',
  'billing.plan.free.feature.lists': 'Listes de bagages et budgets simples',
  'billing.plan.free.feature.atlas':
    'La carte du monde qui retient où vous êtes allé',
  'billing.plan.solo.name': 'En solo',
  'billing.plan.solo.tagline': 'Pour le voyageur qui prépare tout',
  'billing.plan.solo.feature.trips': 'Voyages et lieux illimités',
  'billing.plan.solo.feature.modules':
    'Tous les modules — réservations, journal, budgets, bagages',
  'billing.plan.solo.feature.storage': '5 Go pour les photos et documents',
  'billing.plan.solo.feature.export': 'Export PDF et calendrier',
  'billing.plan.crew.name': 'En groupe',
  'billing.plan.crew.tagline': 'Pour les familles, les amis et les équipes',
  'billing.plan.crew.feature.members':
    'Jusqu’à dix membres, facturés par personne',
  'billing.plan.crew.feature.realtime':
    'Collaboration en direct, curseurs compris',
  'billing.plan.crew.feature.everything':
    'Voyages et lieux illimités et tous les modules',
  'billing.plan.crew.feature.storage':
    'De la place partagée pour les photos et les documents de tout le monde',

  'billing.plan.current': 'Formule en cours',
  'billing.plan.currentBadge': 'En cours',
  'billing.plan.popular': 'La plus choisie',
  'billing.plan.switchYearly': 'Passer à l’année',
  'billing.plan.switchMonthly': 'Passer au mois',
  'billing.plan.upgradeTo': 'Monter vers {plan}',
  'billing.plan.changeTo': 'Changer pour {plan}',
  'billing.plan.perMemberMonth': '/ membre / mois',
  'billing.plan.perMonth': '/ mois',
  'billing.plan.alwaysFree': 'Toujours gratuite, sans carte',
  'billing.plan.billedYearly': '{amount} facturés à l’année',
  'billing.plan.billedMonthly': '{amount} facturés au mois',
  'billing.plan.members': 'Membres',
  'billing.plan.membersHint': 'Modifiable à tout moment — la facture suit.',
  'billing.plan.seatOption': {
    one: '{value} membre',
    many: '{value} membres',
    other: '{value} membres',
  },

  'billing.invoices.number': 'Facture',
  'billing.invoices.date': 'Date d’émission',
  'billing.invoices.amount': 'Montant',
  'billing.invoices.status': 'Statut',
  'billing.invoice.paid': 'Payée',
  'billing.invoice.draft': 'Brouillon',
  'billing.invoice.void': 'Annulée',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Le prestataire de paiement a refusé cette demande. Réessayez dans un instant.',
  'billing.failure.reference':
    'Référence à communiquer au support : {reference}',
  'billing.failure.forbidden':
    'Votre rôle ne permet pas cela pour la facturation de cet espace de travail. Demandez à un propriétaire ou à un administrateur.',
  'billing.failure.providerRefused':
    'Polar n’a pas accepté cette modification. Comparez le nombre de places à vos membres, puis réessayez ou utilisez le portail de facturation.',
  'billing.failure.rateLimited':
    'Polar est très sollicité en ce moment. Rien n’a été modifié. Réessayez dans une minute.',
  'billing.failure.notConnected':
    'La facturation n’est pas encore connectée sur ce déploiement, donc rien n’a été modifié. Contactez le support.',
  'billing.failure.orderNotInvoiceable':
    'Polar ne peut pas émettre de facture pour cette commande. S’il manque le nom ou l’adresse de facturation, ajoutez-les dans le portail de facturation et réessayez ; sinon, contactez le support.',
  'billing.discount.toggle': 'Vous avez un code promo ?',
  'billing.discount.label': 'Code promo',
  'billing.discount.hint': 'Appliqué à la formule que vous choisirez ensuite.',
  'billing.discount.hintCurrent':
    'Appliquez-le à votre formule actuelle ou choisissez une formule ci-dessous.',
  'billing.discount.applyCurrent': 'Appliquer à la formule actuelle',
  'billing.discount.applying': 'Application du code…',
  'billing.discount.invalidFormat':
    'Un code compte de 3 à 64 lettres et chiffres.',
  'billing.discount.rejected.invalid':
    'Ce code n’est pas valide. Vérifiez-le et réessayez.',
  'billing.discount.rejected.rateLimited':
    'Trop de codes essayés. Réessayez dans une heure.',
  'billing.discount.rejected.notApplicable':
    'Ce code ne s’applique pas à cette formule.',
  'billing.discount.rejected.busy':
    'Impossible de vérifier les codes pour le moment. Réessayez dans une minute.',
  'billing.discount.nextRenewal':
    'Votre code promo s’applique à partir de votre prochain renouvellement.',
  'billing.discount.appliedTitle': 'Code promo appliqué',
  'billing.hero.manage': 'Gérer la facturation',
  'billing.hero.manageHint':
    'Cartes, adresse de facturation, numéro de TVA, reçus et résiliation sont chez Polar, qui émet la facture.',
  'billing.hero.manageHintNone':
    "Il n'y a pas encore de profil de facturation. Choisir une formule payante ci-dessous en crée un, et le portail s'ouvre ensuite.",
  'billing.portal.opening': 'Ouverture du portail de facturation',
  'billing.plan.notApplied': "Ce changement n'a pas été appliqué",
  'billing.plan.cancelInPortal': 'Résilier dans le portail',
  'billing.plan.seatsOverMax': {
    one: 'Cet espace compte {members} membres et {plan} en facture {max} au maximum. Retirez {value} membre avant de changer.',
    many: 'Cet espace compte {members} membres et {plan} en facture {max} au maximum. Retirez {value} membres avant de changer.',
    other:
      'Cet espace compte {members} membres et {plan} en facture {max} au maximum. Retirez {value} membres avant de changer.',
  },
  'billing.plan.seatsBelowMembers':
    'Vous avez {members} membres. Choisissez au moins autant de places — Polar refuse un abonnement comptant moins de places que d’affectations.',
  'billing.orders.title': 'Commandes',
  'billing.orders.description':
    'Toutes les commandes de cet espace, la plus récente en premier.',
  'billing.orders.receipts': 'Tous les reçus',
  'billing.orders.unavailableTitle': 'Les commandes ne se chargent pas',
  'billing.orders.unavailableBody':
    "Polar n'a pas répondu à temps pour l'historique. Tout ce qui précède est à jour — réessayez dans un instant ou consultez le relevé complet dans le portail de facturation.",
  'billing.orders.emptyTitle': 'Aucune commande',
  'billing.orders.emptyCustomer':
    "La première facture apparaît ici dès la clôture d'une période de facturation.",
  'billing.orders.emptyNoCustomer':
    'Cet espace n’a jamais été facturé. Choisissez une formule payante et les factures se rassembleront ici.',
  'billing.orders.tableLabel': 'Historique des commandes',
  'billing.orders.document': 'Document',
  'billing.orders.dateUnknown': 'Date inconnue',
  'billing.order.pending': 'En attente',
  'billing.order.refunded': 'Remboursée',
  'billing.order.partiallyRefunded': 'Partiellement remboursée',
  'billing.order.noInvoiceDraft':
    'Pas de facture tant que la commande est un brouillon',
  'billing.order.preparing': 'Préparation',
  'billing.order.renderingHint':
    'Polar génère encore la facture {number}. Le téléchargement revient dans quelques secondes.',
  'billing.order.fetching': 'Récupération de la facture',
  'billing.order.generating': 'Polar prépare la facture',
  'billing.order.pdfLabel': 'Facture {number} en PDF',
  'billing.order.stillWritingTitle': 'Polar rédige encore cette facture',
  'billing.order.stillWritingBody':
    'La facture {number} est en cours de génération. Le téléchargement revient de lui-même dans quelques secondes.',
  'billing.order.openFailed': "Cette facture ne s'est pas ouverte",
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Compte',
  'passkeys.page.title': 'Clés d’accès',
  'passkeys.page.description':
    'Une clé d’accès vous permet de vous connecter avec votre empreinte, votre visage ou une clé de sécurité, sans rien saisir.',
  'passkeys.page.back': 'Retour à la sécurité',
  'passkeys.list.label': 'Vos clés d’accès',
  'passkeys.add.action': 'Ajouter une clé d’accès',
  'passkeys.add.loading': 'En attente de votre appareil',
  'passkeys.add.added': 'Clé d’accès ajoutée',
  'passkeys.add.dismissed': 'Aucune clé d’accès n’a été ajoutée',
  'passkeys.add.exists':
    'Cet appareil a déjà une clé d’accès pour votre compte',
  'passkeys.add.failed': 'La clé d’accès n’a pas été ajoutée. Réessayez.',
  'passkeys.add.stale':
    'Pour votre sécurité, la gestion des clés d’accès exige une connexion récente. Choisir « Se reconnecter » ferme d’abord votre session, puis vous amène à la page de connexion.',
  'passkeys.error.sessionEnded':
    'Votre session est terminée. Reconnectez-vous pour continuer à gérer vos clés d’accès.',
  'passkeys.signInAgain': 'Se reconnecter',
  'passkeys.add.limit':
    'Vous avez atteint la limite de {value} clés d’accès. Supprimez-en une pour en ajouter une autre.',
  'passkeys.add.unsupported':
    'Ce navigateur ne peut pas créer de clés d’accès. Essayez un autre navigateur ou un autre appareil.',
  'passkeys.empty.title': 'Aucune clé d’accès pour l’instant',
  'passkeys.empty.body':
    'Ajoutez-en une et connectez-vous avec votre empreinte, votre visage ou une clé de sécurité, sans rien saisir.',
  'passkeys.row.fallbackName': 'Clé d’accès · ajoutée le {date}',
  'passkeys.row.added': 'Ajoutée le {date}',
  'passkeys.row.lastUsed': 'Dernière utilisation : {date}',
  'passkeys.row.neverUsed': 'Pas encore utilisée pour se connecter',
  'passkeys.badge.synced': 'Synchronisée',
  'passkeys.badge.singleDevice': 'Sur un seul appareil',
  'passkeys.error.title': 'Vos clés d’accès ne se sont pas chargées',
  'passkeys.error.retry': 'Réessayer',
  'passkeys.error.rateLimited':
    'Trop de tentatives. Réessayez dans quelques minutes.',
  'passkeys.error.generic': 'Vérifiez votre connexion et réessayez.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Renommer {name}',
  'passkeys.rename.fieldLabel': 'Nommez cette clé d’accès',
  'passkeys.rename.placeholder': 'Donnez-lui un nom, par exemple Téléphone pro',
  'passkeys.rename.saving': 'Enregistrement du nom',
  'passkeys.rename.saved': 'Nom enregistré',
  'passkeys.rename.cancel': 'Annuler',
  'passkeys.rename.save': 'Enregistrer',
  'passkeys.rename.failed': 'Le nom n’a pas été enregistré. Réessaie.',
  'passkeys.rename.missing':
    'Le nom n’a pas été enregistré. Recharge la page et vérifie la liste de tes clés d’accès.',
  'passkeys.rename.unknown':
    'Impossible de confirmer l’enregistrement. Rechargez la page et vérifiez votre liste de clés d’accès.',
  'passkeys.rename.failedFor': '{name} : {detail}',
  'passkeys.delete.action': 'Supprimer {name}',
  'passkeys.delete.title': 'Supprimer cette clé d’accès ?',
  'passkeys.delete.body':
    'Vous ne pourrez plus vous connecter à ce compte avec {name}.',
  'passkeys.delete.password': 'Mot de passe',
  'passkeys.delete.passwordHint':
    'Saisissez votre mot de passe pour confirmer.',
  'passkeys.delete.unnamed': 'cette clé d’accès sans nom',
  'passkeys.delete.savedEntry':
    'Une entrée enregistrée peut rester sur votre appareil ou dans votre gestionnaire de mots de passe.',
  'passkeys.delete.confirmOnly':
    'Vos autres méthodes de connexion configurées restent utilisables. Pour supprimer une clé d’accès, vous devez vous être connecté récemment. Si votre session est ancienne, vous devrez vous reconnecter.',
  'passkeys.delete.impersonated':
    'Vous ne pouvez pas supprimer une clé d’accès lorsque vous agissez au nom d’un autre compte.',
  'passkeys.delete.refreshed':
    'Cette clé d’accès n’était pas disponible. La liste a été actualisée.',
  'passkeys.delete.unknown':
    'La suppression n’a pas pu être confirmée. La liste des clés d’accès a été actualisée.',
  'passkeys.delete.confirm': 'Supprimer la clé d’accès',
  'passkeys.delete.cancel': 'Annuler',
  'passkeys.delete.wrongPassword': 'Ce mot de passe n’est pas le bon.',
  'passkeys.delete.stale':
    'Pour votre sécurité, la suppression d’une clé d’accès exige une connexion récente. Choisir « Se reconnecter » ferme d’abord votre session, puis vous amène à la page de connexion.',
  'passkeys.delete.removed': 'Clé d’accès supprimée',
  'passkeys.delete.failed': 'La clé d’accès n’a pas été supprimée. Réessayez.',
  'passkeys.delete.removing': 'Suppression de la clé d’accès',
  'passkeys.delete.passwordRequired':
    'Saisissez votre mot de passe pour supprimer cette clé d’accès.',
  'workspace.departure.leave': 'Quitter l’espace de travail',
  'workspace.departure.remove': 'Retirer le membre',
  'workspace.departure.title': 'Mettre fin à l’adhésion à {workspace} ?',
  'workspace.departure.body':
    '{name} perdra l’accès à {workspace}. Son compte ainsi que les voyages et les relevés de frais conservés resteront.',
  'workspace.departure.cancel': 'Annuler',
  'workspace.departure.pending': 'Fin de l’adhésion…',
  'workspace.departure.lastOwner':
    'Désignez un autre membre comme propriétaire avant de quitter cet espace ou de retirer ce propriétaire.',
  'workspace.departure.notPermitted':
    'Votre rôle actuel ne permet pas de retirer ce membre. Actualisez la liste des membres avant de réessayer.',
  'workspace.departure.notFound':
    'Cette personne n’est plus membre de cet espace de travail.',
  'workspace.departure.impersonated':
    'Arrêtez l’usurpation d’identité avant de modifier l’adhésion à l’espace de travail.',
  'workspace.departure.failed':
    'Le résultat n’a pas pu être confirmé. Rechargez l’espace de travail avant de réessayer.',
  'workspace.departure.removed': 'Membre supprimé',
  'workspace.departure.reload': 'Recharger l’espace de travail',
  'workspace.departure.activationFailed':
    'Vous avez quitté cet espace de travail. Ouvrez le suivant pour continuer.',
  'workspace.departure.recover': 'Ouvrir le prochain espace',
  'twoFactor.back': 'Retour à la sécurité',
  'twoFactor.title': 'Authentification à deux facteurs',
  'twoFactor.description':
    'Ajoutez une étape lors de la connexion par e-mail et mot de passe.',
  'twoFactor.error': 'Impossible de charger vos paramètres à deux facteurs.',
  'twoFactor.steps.label': 'Configurer les deux facteurs',
  'twoFactor.steps.password': 'Confirmez votre identité',
  'twoFactor.steps.key': 'Ajoutez la clé à votre application',
  'twoFactor.steps.confirm': 'Saisissez un code',
  'twoFactor.steps.state.done': 'Terminé',
  'twoFactor.steps.state.current': 'Étape actuelle',
  'twoFactor.steps.state.todo': 'Non commencé',
  'twoFactor.password.label': 'Votre mot de passe',
  'twoFactor.password.hint':
    'Nous le redemandons avant de modifier votre connexion.',
  'twoFactor.password.submit': 'Continuer',
  'twoFactor.password.pending': 'Configuration en cours',
  'twoFactor.password.invalid': 'Ce mot de passe est incorrect.',
  'twoFactor.key.intro':
    "Ajoutez cette nouvelle clé à votre application d'authentification, puis confirmez un code. Votre méthode de connexion actuelle reste inchangée jusqu'à la confirmation.",
  'twoFactor.key.matrixLabel':
    'Code de configuration. La même clé est disponible en texte',
  'twoFactor.key.matrixFailed':
    'Impossible de générer un code pour cette clé. Saisissez la clé de configuration dans votre application.',
  'twoFactor.key.label': 'Clé de configuration',
  'twoFactor.key.copy': 'Copier la clé',
  'twoFactor.key.copied': 'Clé copiée',
  'twoFactor.key.copyFailed':
    'Votre navigateur n’a pas copié la clé. Sélectionnez-la et copiez-la manuellement.',
  'twoFactor.key.open': 'Ouvrir dans votre application d’authentification',
  'twoFactor.key.startOver': 'Recommencer',
  'twoFactor.key.startOverHint':
    'Abandonner cette configuration ne change pas votre méthode de connexion actuelle.',
  'twoFactor.key.next': 'Je l’ai ajoutée',
  'twoFactor.code.label': 'Code de l’application',
  'twoFactor.code.submit': 'Activer les deux facteurs',
  'twoFactor.code.pending': 'Vérification en cours',
  'twoFactor.code.invalid':
    'Ce code ne correspond pas. Vérifiez l’heure du téléphone et saisissez le code le plus récent de l’application.',
  'twoFactor.rateLimited.title': 'Trop de tentatives rapprochées',
  'twoFactor.rateLimited.password':
    'Attendez que cette action soit de nouveau disponible, puis réessayez. Votre saisie a été conservée.',
  'twoFactor.rateLimited.code':
    'Attendez que cette action soit de nouveau disponible, puis réessayez. Votre saisie a été conservée.',
  'twoFactor.codes.title': 'Vos codes de secours',
  'twoFactor.codes.body':
    'Chaque code fonctionne une fois si vous perdez votre téléphone. Ils ne sont affichés que maintenant : conservez-les en lieu sûr.',
  'twoFactor.codes.copyAll': 'Tout copier',
  'twoFactor.codes.copied': 'Codes de secours copiés',
  'twoFactor.codes.download': 'Télécharger au format texte',
  'twoFactor.codes.copyFailed':
    'Votre navigateur n’a pas copié les codes. Sélectionnez-les et copiez-les manuellement.',
  'twoFactor.codes.stored': 'J’ai conservé ces codes de secours',
  'twoFactor.codes.done': 'Terminer',
  'twoFactor.codes.gate': 'Cochez la case pour continuer.',
  'twoFactor.codes.lost':
    'Si vous quittez cette page avant, vous pourrez créer un nouveau jeu ici. L’ancien ne fonctionnera plus.',
  'twoFactor.codes.leave.title': 'Partir sans conserver vos codes ?',
  'twoFactor.codes.leave.body':
    'Vos codes de secours ne sont affichés qu’une fois. Si vous partez, vous pourrez créer un nouveau jeu ici. L’ancien ne fonctionnera plus.',
  'twoFactor.codes.leave.stay': 'Rester ici',
  'twoFactor.codes.leave.go': 'Quitter',
  'twoFactor.on.title': 'Les deux facteurs sont activés',
  'twoFactor.codes.remaining': {
    one: '{value} code de secours restant',
    many: '{value} codes de secours restants',
    other: '{value} codes de secours restants',
  },
  'twoFactor.codes.none':
    "Il ne vous reste aucun code de secours. Générez un nouveau jeu tant que vous pouvez utiliser votre application d'authentification.",
  'twoFactor.codes.failed':
    "Nous n'avons pas pu vérifier vos codes de secours. Réessayez.",
  'twoFactor.codes.checking': 'Vérification de vos codes de secours',
  'twoFactor.codes.generate': 'Générer de nouveaux codes de secours',
  'twoFactor.codes.stale':
    'Reconnectez-vous pour voir combien de codes de secours il vous reste.',
  'twoFactor.on.badge': 'Activés',
  'twoFactor.on.body':
    'Nous demandons un code de l’application lors de la connexion par e-mail et mot de passe, sauf si ce navigateur est approuvé. Les connexions par Google, Apple ou clé d’accès ne demandent pas de code.',
  'twoFactor.replace.action': 'Remplacer les codes de secours',
  'twoFactor.replace.title': 'Remplacer vos codes de secours ?',
  'twoFactor.replace.body':
    'Vous recevrez un nouveau jeu. Le jeu actuel cesse de fonctionner dès que vous continuez.',
  'twoFactor.replace.confirm': 'Remplacer',
  'twoFactor.replace.pending': 'Remplacement en cours',
  'twoFactor.nopassword.title': 'Définissez d’abord un mot de passe',
  'twoFactor.nopassword.body':
    'Les deux facteurs nécessitent un mot de passe pour ce compte. La page suivante demande votre e-mail et envoie un lien pour en définir un. Cela vous déconnecte partout. Reconnectez-vous, puis revenez ici.',
  'twoFactor.nopassword.action': 'Définir un mot de passe',
  'twoFactor.setup.pending': 'Vérification',
  'twoFactor.off.action': 'Désactiver la double authentification',
  'twoFactor.off.title': 'Désactiver la double authentification ?',
  'twoFactor.off.body':
    'Toute personne connaissant votre mot de passe pourra se connecter sans code.',
  'twoFactor.off.confirm': 'Désactiver',
  'twoFactor.off.pending': 'Désactivation',
  'twoFactor.off.cancel': 'La garder activée',
  'security.other.label': 'Déconnecter les autres appareils',
  'security.other.description':
    'Les autres appareils devront se reconnecter. Les connexions se ferment de façon asynchrone ; les navigateurs de confiance, Google, Apple et les clés d’accès restent disponibles.',
  'security.other.committed':
    'Les autres appareils sont déconnectés. Cet appareil reste connecté.',
  'security.other.refused':
    'Cette opération n’a rien modifié. Reconnectez-vous et confirmez dans les cinq minutes.',
  'security.other.unknown':
    'Le résultat est inconnu. Vérifiez l’état avant de lancer une autre opération.',
  'security.other.pending':
    'Les autres sessions sont révoquées. La fermeture des connexions peut prendre plus de temps.',
  'security.other.check': 'Vérifier l’état',
  'twoFactor.security.effect':
    'Ce changement déconnecte les autres appareils et retire la confiance accordée aux navigateurs. Cet appareil reçoit une nouvelle session.',
  'twoFactor.security.currentStep':
    'Utilisez le code actuel de l’authentificateur. Attendez un nouveau code si vous l’avez déjà utilisé pour modifier la sécurité.',
  'twoFactor.security.invalidProof':
    'Ce code est invalide ou déjà utilisé. Saisissez un nouveau code de l’authentificateur ou un code de secours inutilisé.',
  'twoFactor.security.replace': 'Remplacer l’authentificateur',
  'twoFactor.security.codesLost':
    'Le changement est terminé, mais les nouveaux codes de secours ne peuvent plus être affichés. Reconnectez-vous pour vérifier vos paramètres.',
  'twoFactor.security.changed': 'Vos paramètres de sécurité ont changé.',
  'twoFactor.security.fresh':
    'Reconnectez-vous, puis confirmez ce changement de sécurité dans les cinq minutes.',
  'twoFactor.security.expired':
    'Cette configuration a expiré. Recommencez ; votre authentificateur actif n’a pas changé.',
  'twoFactor.security.stale':
    'Votre état de sécurité a changé. Rechargez-le avant une autre modification.',
  'twoFactor.security.upgrade':
    'Actualisez cette page pour utiliser les nouveaux contrôles de sécurité.',
  'twoFactor.security.unavailable':
    'Les changements de sécurité sont indisponibles. Rechargez pour vérifier à nouveau.',
  'workspace.delete.email.deleted': 'Espace de travail supprimé',
  'workspace.delete.email.receipt':
    '{name} a été supprimé définitivement. Votre compte reste actif.',
  'workspace.delete.email.refused': 'Suppression de l’espace refusée',
  'workspace.delete.email.refusal': 'Impossible de supprimer {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'La facturation n’a pas pu être vérifiée. Veuillez réessayer.',
  'workspace.delete.email.live-subscription':
    'Un abonnement en cours empêche la suppression.',
  'workspace.delete.email.has-other-members':
    'D’autres membres appartiennent encore à cet espace.',
  'workspace.delete.email.footer':
    'Vous avez demandé la suppression de cet espace de travail.',

  'taxonomy.title': 'Catégories de lieux',
  'taxonomy.description': 'Organisez les lieux de cet espace de travail.',
  'taxonomy.addCategory': 'Ajouter une catégorie',
  'taxonomy.readOnly':
    'Les propriétaires et administrateurs de l’espace peuvent gérer les catégories.',
  'taxonomy.empty':
    'Aucune catégorie pour le moment. Les lieux peuvent rester sans catégorie.',
  'taxonomy.placeCount': 'Lieux : {count}',
  'taxonomy.moveUp': 'Monter {name}',
  'taxonomy.moveDown': 'Descendre {name}',
  'taxonomy.rename': 'Renommer {name}',
  'taxonomy.delete': 'Supprimer {name}',
  'taxonomy.deleteTitle': 'Supprimer la catégorie {name} ?',
  'taxonomy.deleteImpact': 'Lieux qui seront sans catégorie : {count}.',
  'taxonomy.deletePreserves':
    'Les lieux seront conservés. Le nombre peut changer pendant les modifications des autres. Les lieux enregistrés dans cette catégorie seront aussi sans catégorie.',
  'taxonomy.loadFailed': 'Impossible de charger les catégories. Réessayez.',
  'taxonomy.unknownOutcome':
    'Vérification de l’enregistrement de votre modification.',
  'taxonomy.reconcileFailed':
    'Impossible de confirmer l’état enregistré. Rechargez avant de réessayer.',
  'taxonomy.stale':
    'Les catégories ont changé pendant la modification. Consultez la liste actuelle.',
  'taxonomy.permissionChanged':
    'Vos droits dans l’espace ont changé. Vous pouvez toujours consulter les catégories.',
  'taxonomy.usage':
    '{used} emplacements de catégories et d’étiquettes utilisés sur {limit}',
  'taxonomy.unlimited':
    'Emplacements de catégories et d’étiquettes utilisés : {used}. Sans limite.',
  'taxonomy.limitReached':
    'Limite de catégories et d’étiquettes atteinte. Supprimez une entrée inutilisée avant d’en ajouter une.',
  'taxonomy.moved': '{name} a été déplacé.',
  'taxonomy.saved': 'Catégorie enregistrée.',
  'taxonomy.deleted': 'Catégorie supprimée. Les lieux ont été conservés.',
  'taxonomy.reload': 'Recharger',
  'taxonomy.review':
    'Consultez la liste actuelle avant de réessayer. Votre brouillon est conservé.',
  'taxonomy.colourInvalid':
    'Saisissez une couleur hexadécimale, par exemple #3b82f6.',
  'taxonomy.categoryRemoved':
    'Cette catégorie a été supprimée. Choisissez-en une autre ou laissez le lieu sans catégorie.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Guide',
  'help.eyebrow': 'Guide',
  'help.title': 'Utiliser planned.travel',
  'help.description': 'Comment les écrans s’articulent, expliqué simplement.',
  'help.search.label': 'Trouver un article par son titre',
  'help.search.placeholder': 'Rechercher par titre',
  'help.search.count': {
    one: '{count} article trouvé',
    many: '{count} d’articles trouvés',
    other: '{count} articles trouvés',
  },
  'help.search.clear': 'Effacer la recherche',
  'help.empty.title': 'Aucun résultat',
  'help.empty.body':
    'Essayez un mot plus court ou effacez la recherche pour voir tous les articles.',
  'help.contents': 'Sommaire',
  'help.contents.label': 'Sommaire du guide',
  'help.next': 'Suivant : {title}',
  'help.anchor.copy': 'Copier le lien vers {section}',
  'help.anchor.copied': 'Lien copié',
  'help.anchor.failed':
    'Impossible de copier le lien. La barre d’adresse pointe maintenant vers cette section.',
  'help.notFound.title': 'Cet article n’existe pas',
  'help.notFound.body':
    'Le lien est peut-être ancien ou mal saisi. La liste à jour se trouve dans le guide.',
  'help.notFound.back': 'Retour au guide',
  'help.error': 'Le guide ne s’est pas chargé',
  'help.article.getting-started.title': 'Premiers pas',
  'help.article.getting-started.summary':
    'Votre espace, votre premier voyage et où tout se trouve.',
  'help.article.getting-started.intro':
    'planned.travel réunit un voyage au même endroit : les jours, les réservations, les bagages et l’argent.',
  'help.article.getting-started.workspace.heading':
    'Votre espace et vos voyages',
  'help.article.getting-started.workspace.body':
    'Tout ce que vous préparez se trouve dans un espace, et chaque voyage appartient à un seul d’entre eux. Un nouveau voyage reste privé, réservé à ses membres, tant que sa visibilité n’est pas modifiée.',
  'help.article.getting-started.workspace.switch':
    'Vous travaillez dans un espace à la fois. Le menu du compte liste ceux dont vous faites partie, pour passer de l’un à l’autre ou en créer un.',
  'help.article.getting-started.trip.heading': 'Commencer un voyage',
  'help.article.getting-started.trip.open.title': 'Ouvrez vos voyages',
  'help.article.getting-started.trip.open.detail':
    'Choisissez Mes voyages dans la navigation, puis Tous les voyages. Si vous n’avez pas encore de voyage, le premier écran vous propose d’en commencer un.',
  'help.article.getting-started.trip.new.title': 'Choisissez Nouveau voyage',
  'help.article.getting-started.trip.new.detail':
    'Donnez un nom au voyage. C’est tout ce qu’il faut : la destination, les dates et la devise du budget peuvent attendre.',
  'help.article.getting-started.trip.create.title': 'Créez le voyage',
  'help.article.getting-started.trip.create.detail':
    'Choisissez Créer le voyage. Si vous avez saisi des dates, elles servent à construire son programme jour par jour.',
  'help.article.getting-started.trip.undated.title': 'Pas encore de dates ?',
  'help.article.getting-started.trip.undated.body':
    'Un voyage sans dates a quand même des jours numérotés : vous pouvez commencer à le préparer avant de réserver quoi que ce soit.',
  'help.article.getting-started.around.heading': 'Se repérer',
  'help.article.getting-started.around.body':
    'Quatre sections sont toujours présentes dans la navigation, en haut d’un grand écran et en bas d’un téléphone :',
  'help.article.getting-started.around.trips':
    'Mes voyages : ce qui approche et tous les voyages que vous préparez.',
  'help.article.getting-started.around.vacay':
    'Vacances : les jours où vous êtes absent, à côté de ceux des autres.',
  'help.article.getting-started.around.atlas':
    'Carte du monde : une carte des pays où vous êtes allé.',
  'help.article.getting-started.around.journey':
    'Journal : un carnet de voyage composé à partir de vos voyages.',
  'help.article.getting-started.around.tabs':
    'Dans un voyage, les onglets sont Programme, Trajets, Réservations, Listes, Dépenses, Fichiers et Groupe.',
  'help.article.getting-started.around.menu':
    'Le menu du compte, derrière votre photo, contient Réglages, Formule et facturation et ce guide.',
  'help.article.getting-started.next.heading': 'Et ensuite',
  'help.article.getting-started.next.trips.label': 'Vos voyages',
  'help.article.getting-started.next.trips.description':
    'Voir tous les voyages ou en commencer un nouveau.',
  'help.article.getting-started.next.settings.label': 'Réglages',
  'help.article.getting-started.next.settings.description':
    'Votre profil, la langue, l’apparence et les notifications.',
  'help.article.planning-a-trip-day-by-day.title':
    'Préparer un voyage jour par jour',
  'help.article.planning-a-trip-day-by-day.summary':
    'Ajoutez des lieux, donnez-leur un jour et gardez les notes et les trajets à leurs côtés.',
  'help.article.planning-a-trip-day-by-day.intro':
    'L’onglet Programme d’un voyage le présente jour par jour, à côté d’une carte et d’un panneau réunissant les lieux que vous avez rassemblés.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Jours et étapes',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Chaque jour contient une seule liste, dans l’ordre que vous suivrez : étapes, notes et trajets. Une étape est un lieu que vous avez placé sur un jour.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Un lieu sans jour attend dans le panneau Lieux jusqu’à ce que vous lui en donniez un.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Qui peut modifier le programme',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Le propriétaire du voyage et les éditeurs peuvent le modifier. Les autres peuvent le consulter, et un voyage archivé est en lecture seule.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Ajouter un lieu',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Choisissez Ajouter un lieu',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Un formulaire s’ouvre pour le nouveau lieu.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Donnez-lui un nom',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Un nom suffit pour commencer. Vous pourrez définir sa position plus tard.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Choisissez un jour ou laissez-le non planifié',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Avec un jour, il y devient une étape. Sans jour, il reste dans le panneau Lieux.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Pour partir plutôt de la carte, ouvrez le menu à côté d’Ajouter un lieu, choisissez Le placer sur la carte et désignez l’endroit.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Déplacer des éléments d’un jour à l’autre',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Faites glisser une étape ou une note par sa poignée pour la réorganiser ou la déplacer vers un autre jour. Le menu d’une étape propose aussi Déplacer vers un autre jour et Remettre en non planifié.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Un lieu ne peut figurer qu’une fois par jour, et une note appartient toujours à un jour.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Quand une poignée de réorganisation a le focus : saisissez l’élément, déplacez-le avec les touches fléchées, puis appuyez de nouveau pour le déposer. Escape le remet à sa place.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Étapes avec une heure',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Si une nouvelle position contredit l’heure d’un élément, on vous demande d’abord confirmation. Le déplacer efface l’heure.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notes',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Choisissez Ajouter une note sur un jour pour tout ce qui n’est pas un lieu, par exemple un rappel pour retirer les billets.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Le jour affiche l’unique ligne de la note. Vous pouvez ajouter des détails plus longs, une heure et une icône.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Réservations et transports dans la journée',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Sélectionnez un jour pour voir ensemble ses hébergements, ses notes et ses réservations. Vous pouvez y ajouter un hébergement.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Les trajets que vous ajoutez dans l’onglet Trajets apparaissent les jours où ils ont lieu. Le jour d’un trajet découle de ses dates : modifiez-les dans cet onglet.',
  'help.article.getting-started.next.planning.label':
    'Préparer un voyage jour par jour',
  'help.article.getting-started.next.planning.description':
    'Ajoutez des lieux, ordonnez vos journées et gardez des notes.',
  'help.article.money-and-who-owes-what.title': 'L’argent et qui doit quoi',
  'help.article.money-and-who-owes-what.summary':
    'Notez ce que coûte un voyage, répartissez-le et voyez qui doit à qui.',
  'help.article.money-and-who-owes-what.intro':
    'Ouvrez un voyage et choisissez Dépenses. Les dépenses du voyage y sont listées, avec ce que chacun doit et ce qu’on lui doit.',
  'help.article.money-and-who-owes-what.expense.heading': 'Noter une dépense',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Choisissez Ajouter la dépense',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Le bouton se trouve en haut de l’onglet Dépenses.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Dites à quoi elle correspond',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Donnez-lui un nom et un montant. Vous pouvez aussi indiquer la catégorie et la date, et ajouter une note.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Choisissez qui a payé',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Payé par affiche d’abord Personne encore. Choisissez la personne qui a payé, pour que les autres lui doivent leur part, puis Ajouter la dépense.',
  'help.article.money-and-who-owes-what.expense.change':
    'Vous pouvez modifier ou supprimer une dépense depuis sa ligne. La suppression est définitive.',
  'help.article.money-and-who-owes-what.split.heading': 'La répartir',
  'help.article.money-and-who-owes-what.split.body':
    'Une nouvelle dépense est répartie à parts égales entre toutes les personnes du voyage. Décochez celles qu’elle ne concerne pas, ou choisissez une autre répartition.',
  'help.article.money-and-who-owes-what.split.equal':
    'À parts égales : chaque personne incluse paie la même somme.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exact : vous saisissez ce que chacun doit, et les montants doivent atteindre le total.',
  'help.article.money-and-who-owes-what.split.shares':
    'Quotes-parts : vous pondérez la répartition, par exemple 2 parts pour un couple et 1 pour chacun des autres.',
  'help.article.money-and-who-owes-what.split.percent':
    'Pourcentage : vous attribuez un pourcentage à chacun, et le total doit faire 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Devises',
  'help.article.money-and-who-owes-what.currency.budget':
    'Chaque voyage a une devise du budget, choisie à sa création. Les totaux et les soldes sont dans cette devise.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Si vous avez payé dans une autre devise, choisissez-la sur la dépense et saisissez ce que cela a représenté dans la devise du budget sur votre relevé. Les deux montants sont conservés, et le taux entre eux ne bouge pas quand les cours changent. Si le voyage a déjà un taux pour cette devise, le formulaire propose un montant que vous pouvez modifier.',
  'help.article.money-and-who-owes-what.currency.display':
    'La Devise d’affichage ajoute un second montant, approximatif, dans la devise de votre choix, pour vous seul. Un montant sans taux enregistré est marqué Non converti.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Changer la devise du budget',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Seul le propriétaire du voyage peut le faire, depuis l’onglet Dépenses. Il confirme un taux unique, et les totaux et les soldes sont convertis à ce taux.',
  'help.article.money-and-who-owes-what.settle.heading': 'Faire les comptes',
  'help.article.money-and-who-owes-what.settle.body':
    'Règlement propose qui devrait payer qui pour que tout le monde soit quitte. Soldes indique où en est chacun.',
  'help.article.money-and-who-owes-what.settle.record':
    'Quand quelqu’un a payé, choisissez Régler à côté de la proposition, vérifiez les informations et enregistrez le paiement. Pour tout autre paiement, choisissez Ajouter un paiement.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Un paiement ne peut pas être modifié. S’il est erroné, supprimez-le et enregistrez-le de nouveau.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Aucun argent ne circule',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Enregistrer un paiement ne fait que mettre à jour les soldes. C’est vous qui envoyez l’argent, par virement ou en espèces par exemple.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Qui peut modifier les dépenses',
  'help.article.money-and-who-owes-what.roles.write':
    'Les propriétaires et les éditeurs du voyage peuvent ajouter, modifier et supprimer des dépenses et enregistrer des paiements.',
  'help.article.money-and-who-owes-what.roles.read':
    'Les lecteurs, et les membres de l’espace de travail qui voient le voyage sans en faire partie, peuvent consulter les dépenses sans les modifier. Sur un voyage archivé, personne ne peut les modifier tant qu’il n’est pas restauré.',
  'help.article.getting-started.next.money.label': 'L’argent et qui doit quoi',
  'help.article.getting-started.next.money.description':
    'Notez les dépenses, répartissez-les et faites les comptes.',
  'help.article.packing-lists.title': 'Listes de bagages',
  'help.article.packing-lists.summary':
    'Créez des listes de bagages et de choses à faire, cochez-les et copiez un voyage.',
  'help.article.packing-lists.intro':
    'Ouvrez un voyage et choisissez Listes. Vous y trouvez les listes de bagages et les choses à faire du voyage.',
  'help.article.packing-lists.packs.heading': 'Bagages et choses à faire',
  'help.article.packing-lists.packs.add.title': 'Choisissez Nouvelle liste',
  'help.article.packing-lists.packs.add.detail':
    'Le bouton se trouve en haut de l’onglet Listes.',
  'help.article.packing-lists.packs.shape.title': 'Dites à quoi sert la liste',
  'help.article.packing-lists.packs.shape.detail':
    'Nommez-la et choisissez son type : Bagages, À faire, Courses ou Papiers. Sous Appartient à, gardez Tout le monde sur le voyage ou choisissez une personne.',
  'help.article.packing-lists.packs.items.title': 'Ajoutez les éléments',
  'help.article.packing-lists.packs.items.detail':
    'Saisissez un élément dans le champ sous la liste et appuyez sur Enter. Le bouton à côté du champ ouvre le formulaire complet, où indiquer un poids, un groupe ou un responsable.',
  'help.article.packing-lists.packs.groups':
    'Choisissez Ajouter un groupe pour ranger les éléments sous des titres comme Vêtements. Une liste de bagages vide propose aussi Ajouter le kit de départ, avec des affaires courantes pour commencer.',
  'help.article.packing-lists.packs.templates':
    'Pour réutiliser une liste, choisissez Enregistrer comme modèle dans son menu. Tous les membres de votre espace de travail voient le modèle, et Depuis un modèle en ajoute une nouvelle liste à un voyage.',
  'help.article.packing-lists.packs.roles.title':
    'Qui peut modifier les listes',
  'help.article.packing-lists.packs.roles.body':
    'Le propriétaire et les éditeurs du voyage peuvent modifier les listes. Les autres personnes qui voient le voyage peuvent les lire. Sur un voyage archivé, personne ne peut les modifier tant qu’il n’est pas restauré.',
  'help.article.packing-lists.ticking.heading': 'Cocher les éléments',
  'help.article.packing-lists.ticking.body':
    'Cochez la case d’un élément quand il est dans la valise ou fait. Toutes les personnes qui ouvrent la liste voient la même coche, et la barre de progression avance.',
  'help.article.packing-lists.ticking.filters':
    'Encore à faire et Terminé filtrent les éléments selon leur coche. Partagées montre les listes de tout le voyage, et Les miennes celles qui vous appartiennent.',
  'help.article.packing-lists.ticking.all':
    'Le menu d’une liste propose Tout cocher, Tout décocher et Réinitialiser pour le prochain voyage, qui garde les éléments et retire leurs coches.',
  'help.article.packing-lists.copy.heading': 'Copier un voyage',
  'help.article.packing-lists.copy.body':
    'Dans Mes voyages, ouvrez le menu d’un voyage et choisissez Copier. Nommez la copie, fixez ses dates ou choisissez Copier sans dates, puis Copier le voyage. Toute personne qui voit un voyage peut le copier, et la copie lui appartient.',
  'help.article.packing-lists.copy.carries':
    'Les jours, les lieux, les notes et les listes sont repris, sauf les listes de choses à faire. Une liste copiée arrive sans rien de coché ni personne d’assigné.',
  'help.article.packing-lists.copy.stays.title': 'Ce qui n’est pas copié',
  'help.article.packing-lists.copy.stays.body':
    'Les réservations, les transports, les séjours, les dépenses, les fichiers et les personnes du voyage ne sont pas copiés.',
  'help.article.getting-started.next.packing.label': 'Listes de bagages',
  'help.article.getting-started.next.packing.description':
    'Faites vos bagages, cochez et copiez un voyage.',
  'help.article.sharing-a-trip.title': 'Partager un voyage',
  'help.article.sharing-a-trip.summary':
    'Ajoutez des personnes à un voyage, choisissez ce qu’elles peuvent faire et qui peut le voir.',
  'help.article.sharing-a-trip.intro':
    'Partager, en haut d’un voyage, ouvre l’écran Personnes. Il montre qui participe au voyage et qui peut le trouver.',
  'help.article.sharing-a-trip.members.heading':
    'Les membres du voyage et leurs rôles',
  'help.article.sharing-a-trip.members.body':
    'Un membre du voyage est une personne avec un compte qui participe au voyage. Chaque membre a un seul rôle.',
  'help.article.sharing-a-trip.members.owner':
    'Propriétaire : fait tout ce que fait un éditeur, et modifie aussi les informations du voyage, l’archive ou le supprime et gère ses participants.',
  'help.article.sharing-a-trip.members.editor':
    'Éditeur : modifie le programme et les dépenses, et prend part à la conversation, aux notes et aux sondages du voyage.',
  'help.article.sharing-a-trip.members.viewer':
    'Lecteur : consulte le voyage, y compris les dépenses et la conversation, sans rien modifier.',
  'help.article.sharing-a-trip.members.add':
    'Pour ajouter quelqu’un, un propriétaire va dans Ajouter quelqu’un, trouve une personne de l’espace de travail, choisit un rôle sous Rejoint en tant que, puis Ajouter au voyage.',
  'help.article.sharing-a-trip.members.change':
    'Un propriétaire peut changer le rôle d’un membre ou le retirer de la liste. Un voyage peut avoir plusieurs propriétaires.',
  'help.article.sharing-a-trip.members.link':
    'Un propriétaire peut aussi créer un lien d’invitation. Les personnes de l’espace de travail qui l’ouvrent peuvent rejoindre le voyage comme lecteurs ou éditeurs, jamais comme propriétaires. Remplacer ou désactiver le lien rend inutilisables les copies déjà envoyées.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Une personne hors de l’espace de travail',
  'help.article.sharing-a-trip.members.workspace.body':
    'Seules les personnes de votre espace de travail peuvent devenir membres d’un voyage. Un propriétaire ou un administrateur de l’espace doit d’abord inviter la nouvelle personne dans les paramètres.',
  'help.article.sharing-a-trip.guests.heading': 'Les invités',
  'help.article.sharing-a-trip.guests.body':
    'Un invité est une personne qui voyage avec vous sans avoir de compte. Ce n’est qu’un nom : il ne peut pas se connecter et ne reçoit aucune notification.',
  'help.article.sharing-a-trip.guests.add':
    'Pour en ajouter un, un propriétaire saisit un nom sous Ils voyagent avec vous, puis choisit Ajouter un invité. Deux invités d’un voyage ne peuvent pas porter le même nom, et un voyage accueille jusqu’à 50 invités.',
  'help.article.sharing-a-trip.guests.manage':
    'Un propriétaire peut renommer ou retirer un invité. Si la personne rejoint ensuite le voyage comme membre, un propriétaire peut fusionner l’invité avec ce membre. Cette action est irréversible.',
  'help.article.sharing-a-trip.visibility.heading': 'Qui peut voir un voyage',
  'help.article.sharing-a-trip.visibility.private':
    'Un nouveau voyage est privé : seuls ses membres le voient.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Sous Qui peut trouver ce voyage, un propriétaire peut activer Visible par tout l’espace de travail. Tout le monde peut alors ouvrir et consulter le voyage, mais seuls ses propriétaires et éditeurs peuvent modifier le programme.',
  'help.article.sharing-a-trip.leaving.heading': 'Quitter un voyage',
  'help.article.sharing-a-trip.leaving.body':
    'Tout membre peut partir : sur l’écran Personnes, choisissez Quitter ce voyage à côté de votre nom, puis confirmez.',
  'help.article.sharing-a-trip.leaving.private':
    'Ce que vous avez ajouté reste dans le voyage. Vous ne pouvez plus ouvrir un voyage privé, sauf si l’on vous ajoute de nouveau. Si le voyage est visible par l’espace de travail, vous pouvez toujours le consulter.',
  'help.article.sharing-a-trip.leaving.costs':
    'Partir n’efface pas votre part des dépenses : vos parts sont conservées et les sommes non réglées restent dans les soldes.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Le dernier propriétaire',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Un voyage garde toujours au moins un propriétaire. Si vous êtes le seul, nommez d’abord un autre propriétaire.',
  'help.article.getting-started.next.sharing.label': 'Partager un voyage',
  'help.article.getting-started.next.sharing.description':
    'Ajouter des personnes, donner des rôles et choisir qui voit le voyage.',
  'help.article.your-account-and-security.title': 'Votre compte et sa sécurité',
  'help.article.your-account-and-security.summary':
    'Votre profil, l’apparence et les notifications, la connexion et votre espace de travail.',
  'help.article.your-account-and-security.intro':
    '« Réglages », dans le menu du compte, réunit les options de votre compte et de votre espace de travail.',
  'help.article.your-account-and-security.profile.heading': 'Votre profil',
  'help.article.your-account-and-security.profile.body':
    '« Profil » affiche votre nom, votre adresse e-mail et votre rôle dans l’espace de travail. Le nom et l’adresse proviennent du compte avec lequel vous vous connectez.',
  'help.article.your-account-and-security.profile.regional':
    'Sous « Dates, argent et unités », vous pouvez choisir votre fuseau horaire, votre devise, le format de date, le premier jour de la semaine et l’unité de distance. Ce qui reste sur la valeur par défaut suit l’espace de travail. Choisissez « Enregistrer les modifications » pour conserver vos choix.',
  'help.article.your-account-and-security.preferences.heading':
    'Langue, apparence et notifications',
  'help.article.your-account-and-security.preferences.language':
    'Dans « Langue », choisissez la langue dans laquelle vous lisez le produit. Ce choix ne vaut que pour vous, sur chaque appareil où vous vous connectez. « Suivre l’espace de travail » vous ramène à la langue de l’espace de travail.',
  'help.article.your-account-and-security.preferences.appearance':
    'Dans « Apparence », vous pouvez :',
  'help.article.your-account-and-security.preferences.theme':
    'Choisir le thème « Clair », « Sombre » ou « Système ». « Système » suit votre appareil.',
  'help.article.your-account-and-security.preferences.layout':
    'Activer « Disposition large » pour utiliser toute la largeur de l’application. Ce réglage n’est enregistré que dans ce navigateur.',
  'help.article.your-account-and-security.preferences.motion':
    'Activer « Réduire les animations » pour atténuer les animations.',
  'help.article.your-account-and-security.preferences.map':
    'Choisir, sous « Style de carte », la carte du planificateur et de l’atlas.',
  'help.article.your-account-and-security.preferences.codes':
    'Activer « Masquer les codes de confirmation jusqu’à ce que je les demande » pour garder masqués les codes de confirmation des réservations et des transports jusqu’à ce que vous cliquiez ou touchiez l’un d’eux.',
  'help.article.your-account-and-security.preferences.notifications':
    'Dans « Vos notifications », chaque type d’événement a ses propres interrupteurs, dont « Dans l’application » et « E-mail ». Ils ne concernent que vous : en désactiver un change ce qu’on vous signale, pas ce qui se passe.',
  'help.article.your-account-and-security.security.heading':
    'Connexion et sécurité',
  'help.article.your-account-and-security.security.body':
    '« Sécurité » indique si votre adresse e-mail est vérifiée et comment vous vous connectez.',
  'help.article.your-account-and-security.security.password':
    'Pour définir un nouveau mot de passe, choisissez « Changer de mot de passe », puis « Demander un nouveau lien ». Vous recevez par e-mail un lien utilisable une seule fois, qui expire au bout d’une heure.',
  'help.article.your-account-and-security.security.two-factor':
    '« Double authentification » demande un code d’une application d’authentification quand vous vous connectez avec votre e-mail et votre mot de passe. Choisissez « Activer », confirmez votre mot de passe, ajoutez la clé de configuration à l’application et saisissez le code affiché.',
  'help.article.your-account-and-security.security.passkeys':
    '« Gérer les clés d’accès » permet d’ajouter, de renommer et de supprimer des clés d’accès, qui vous connectent avec votre empreinte, votre visage ou une clé de sécurité.',
  'help.article.your-account-and-security.security.backup.title':
    'Gardez vos codes de secours',
  'help.article.your-account-and-security.security.backup.body':
    'En activant la double authentification, vous recevez des codes de secours, affichés uniquement à ce moment-là. Chacun fonctionne une fois si vous ne pouvez pas utiliser votre application d’authentification.',
  'help.article.your-account-and-security.security.sessions':
    '« Se déconnecter » ferme la session dans ce navigateur ; les autres appareils restent connectés. Pour les déconnecter, choisissez « Déconnecter les autres appareils » quand l’option est proposée.',
  'help.article.your-account-and-security.workspace.heading':
    'Votre espace de travail',
  'help.article.your-account-and-security.workspace.body':
    'Un espace de travail a ses propres voyages, lieux et personnes. Si vous en avez plusieurs, passez de l’un à l’autre dans le menu du compte.',
  'help.article.your-account-and-security.workspace.settings':
    '« Espace de travail », dans « Réglages », montre les membres et leurs rôles, les places utilisées et les invitations en attente. Sous « Réglages communs », un propriétaire ou un administrateur de l’espace fixe la devise, la langue, le fuseau horaire, le format de date, le premier jour de la semaine et l’unité de distance de départ des membres.',
  'help.article.your-account-and-security.workspace.invite':
    'Pour inviter quelqu’un, un propriétaire ou un administrateur ouvre « Administration » dans le menu du compte, puis « Membres ».',
  'help.article.your-account-and-security.workspace.leave':
    'Pour partir, choisissez « Quitter l’espace de travail » à côté de votre nom dans la liste des membres et confirmez. Vous perdez l’accès à l’espace de travail. Votre compte reste, tout comme les voyages et les dépenses enregistrées de l’espace.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Le dernier propriétaire',
  'help.article.your-account-and-security.workspace.owner.body':
    'Un espace de travail garde toujours au moins un propriétaire. Si vous êtes le seul, vous ne pouvez pas le quitter.',
  'help.article.getting-started.next.account.label':
    'Votre compte et sa sécurité',
  'help.article.getting-started.next.account.description':
    'Réglez la langue et le thème, gérez votre connexion et consultez votre espace de travail.',
  'help.article.keyboard-shortcuts.title': 'Raccourcis clavier',
  'help.article.keyboard-shortcuts.summary':
    'Les touches qui fonctionnent quand vous écrivez dans une conversation, déplacez des éléments dans le planning, et utilisez la carte et ses listes.',
  'help.article.keyboard-shortcuts.intro':
    'Ce sont tous les raccourcis clavier du produit. Aucun ne fonctionne partout : chacun s’applique seulement là où il est décrit.',
  'help.article.keyboard-shortcuts.conv.heading':
    'Écrire dans une conversation',
  'help.article.keyboard-shortcuts.conv.body':
    'Dans la zone de message d’une conversation, sur un appareil avec souris ou pavé tactile :',
  'help.article.keyboard-shortcuts.conv.send': 'Envoie le message.',
  'help.article.keyboard-shortcuts.conv.line': 'Ajoute une nouvelle ligne.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Annule pendant que vous modifiez un message ou y répondez.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Sur un écran tactile, Entrée ajoute une ligne. Utilisez le bouton d’envoi pour envoyer.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Déplacer des éléments dans le planning',
  'help.article.keyboard-shortcuts.planner.body':
    'Chaque étape, note et transport d’une journée a une poignée de réorganisation. Quand une poignée a le focus :',
  'help.article.keyboard-shortcuts.planner.lift':
    'Saisit l’élément et, tant qu’il est tenu, le dépose sur la journée au-dessus de laquelle il se trouve. Entrée fait la même chose.',
  'help.article.keyboard-shortcuts.planner.move':
    'Déplace l’élément tenu vers le haut et le bas de l’itinéraire et d’une journée à l’autre.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Remet l’élément tenu là où il était.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Quand rien n’est tenu, arrête d’abord le placement d’une épingle sur la carte, puis efface la sélection.',
  'help.article.keyboard-shortcuts.map.heading': 'La carte et ses listes',
  'help.article.keyboard-shortcuts.map.list':
    'Dans l’atlas, la liste des pays est un seul arrêt pour la touche Tab. Quand un pays de la liste a le focus :',
  'help.article.keyboard-shortcuts.map.arrows':
    'Monte et descend dans la liste, un pays à la fois.',
  'help.article.keyboard-shortcuts.map.page':
    'Monte de cinq pays. Page suivante descend de cinq.',
  'help.article.keyboard-shortcuts.map.home':
    'Va au premier pays. Fin va au dernier.',
  'help.article.keyboard-shortcuts.map.type':
    'Saisir le début du nom d’un pays y mène directement.',
  'help.article.keyboard-shortcuts.map.bars':
    'Le filtre de catégories au-dessus d’une carte et les commandes de la carte sont des barres d’outils. Quand un de leurs boutons a le focus :',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Passe d’un bouton à l’autre : le long du filtre, ou de haut en bas dans les commandes.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Va au premier bouton. Fin va au dernier.',
  'help.article.getting-started.next.shortcuts.label': 'Raccourcis clavier',
  'help.article.getting-started.next.shortcuts.description':
    'Découvrez les touches qui écrivent, déplacent et parcourent pour vous.',
  'help.article.plans-and-billing.title': 'Formules et facturation',
  'help.article.plans-and-billing.summary':
    'Lisez la formule et les limites de votre espace de travail, changez de formule et gérez le paiement.',
  'help.article.plans-and-billing.intro':
    'Une formule appartient à un espace de travail, pas à une personne. Tout se passe sur l’écran « Facturation » des paramètres.',
  'help.article.plans-and-billing.read.heading':
    'Lire sa formule et ses limites',
  'help.article.plans-and-billing.read.body':
    'Le haut de l’écran indique la formule actuelle et si elle se renouvelle ou prend fin. En dessous, l’utilisation montre ce que l’espace de travail a consommé de chaque limite : membres, voyages, stockage et lieux.',
  'help.article.plans-and-billing.read.live':
    'L’utilisation est comptée en direct et suit la formule en vigueur. Une jauge indique quand sa limite est atteinte, et quand la formule n’a pas de limite.',
  'help.article.plans-and-billing.read.role.title':
    'Seuls les propriétaires et les admins peuvent modifier',
  'help.article.plans-and-billing.read.role.body':
    'Si vous êtes membre de l’espace de travail, vous pouvez lire l’écran « Facturation » sans le modifier.',
  'help.article.plans-and-billing.change.heading': 'Changer de formule',
  'help.article.plans-and-billing.change.interval.title':
    'Choisir mensuel ou annuel',
  'help.article.plans-and-billing.change.interval.detail':
    'Utilisez le sélecteur « Période de facturation » au-dessus des formules.',
  'help.article.plans-and-billing.change.members.title': 'Fixer les membres',
  'help.article.plans-and-billing.change.members.detail':
    'Pour une formule facturée par membre, choisissez d’abord le nombre de membres. Il ne peut pas être inférieur au nombre de personnes déjà dans l’espace de travail.',
  'help.article.plans-and-billing.change.choose.title': 'Choisir la formule',
  'help.article.plans-and-billing.change.choose.detail':
    'Appuyez sur le bouton de la formule voulue. Selon le changement, vous passez par Polar pour payer, ou le changement est appliqué et vous revenez ici.',
  'help.article.plans-and-billing.change.confirm':
    'L’écran confirme ensuite la nouvelle formule, ou indique que le changement est programmé avec sa date d’effet. S’il attend encore, utilisez « Actualiser ».',
  'help.article.plans-and-billing.change.code':
    'Un code promotionnel ? Ouvrez « Vous avez un code promo ? » au-dessus des formules et saisissez-le. Il s’applique dès votre prochain renouvellement.',
  'help.article.plans-and-billing.pay.heading': 'Gérer le paiement',
  'help.article.plans-and-billing.pay.body':
    '« Gérer la facturation » ouvre le portail de facturation de Polar, notre prestataire de paiement. Votre carte, votre adresse de facturation et vos reçus s’y gèrent, tout comme la résiliation.',
  'help.article.plans-and-billing.pay.none':
    'Tant qu’un espace de travail n’a pas choisi de formule payante, il n’a pas de profil de facturation et « Gérer la facturation » est désactivé. Choisir une formule payante en crée un.',
  'help.article.plans-and-billing.pay.orders':
    '« Commandes », plus bas sur l’écran, liste les commandes de l’espace de travail, les plus récentes d’abord.',
  'help.article.plans-and-billing.pay.failed':
    'Si le dernier paiement n’a pas abouti, le bloc de formule en haut l’indique. Mettez votre carte à jour dans le portail.',
  'help.article.getting-started.next.billing.label': 'Formules et facturation',
  'help.article.getting-started.next.billing.description':
    'Lire sa formule et ses limites, changer de formule et gérer le paiement.',
} satisfies TranslationOf<typeof En>

export default messages
