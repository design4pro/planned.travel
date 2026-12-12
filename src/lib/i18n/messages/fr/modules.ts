/**
 * The trip modules' own copy, in fr.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Pluriel.** `one` · `many` · `other`. **Typographie.** Le français cite avec « … ».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} sur {total}',
  'files.preview.download': 'Télécharger {name}',
  'files.preview.loading': 'Chargement de l’aperçu',
  'files.preview.missing': 'La copie enregistrée est introuvable.',
  'files.preview.failed':
    'Impossible de charger l’aperçu. Réessayez ou téléchargez le fichier.',
  'files.preview.previous': 'Image précédente',
  'files.preview.next': 'Image suivante',
  'vacay.page.eyebrow': 'Temps libre',
  'vacay.page.title': 'Congés',
  'vacay.page.description':
    'Planifiez vos jours d’absence et comparez-les à ceux des autres',
  'vacay.people.title': 'Voyageurs',
  'vacay.people.you': '{name} (vous)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Non défini',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Connexion',
  'presence.connecting.body':
    'Nous entrons dans le salon en direct de ce voyage.',
  'presence.live.title': 'En direct',
  'presence.live.body':
    'Messages, notes et votes arrivent ici au fur et à mesure.',
  'presence.reconnecting.title': 'Reconnexion',
  'presence.reconnecting.body':
    'La connexion a lâché. Nouvelle tentative — tout ce que vous envoyez est quand même enregistré.',
  'presence.offline.title': 'Hors direct',
  'presence.offline.body':
    'Les mises à jour en direct sont coupées. Tout s’enregistre encore ; rechargez ou réessayez pour rattraper.',
  'presence.reconnect': 'Se reconnecter',
  'presence.workspaceChanged.title':
    'Les mises à jour en direct se sont arrêtées',
  'presence.workspaceChanged.body':
    'Cet onglet appartient à un espace de travail qui a été changé dans un autre onglet ou une autre fenêtre. Les modifications faites ici ne seront pas enregistrées.',
  'presence.workspaceChanged.discard':
    'Le texte que vous n’avez pas envoyé dans cet onglet sera perdu.',
  'presence.workspaceChanged.confirm': 'Ouvrir quand même',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Tous les trajets',
  'transports.empty.title': 'Aucun trajet pour l’instant',
  'transports.empty.body':
    'Vols, trains, ferries et le trajet depuis l’aéroport vivent ici, avec leurs codes de réservation et numéros de siège sous la main le jour J — et chaque enchaînement vérifié contre le précédent.',
  'transports.empty.action': 'Ajouter le premier trajet',
  'transports.filtered.title': 'Aucun trajet de ce type',
  'transports.filtered.body':
    'Chaque trajet de ce voyage se fait autrement. Revenez à « {label} » pour les voir tous.',
  'transports.filtered.action': 'Afficher tous les trajets',
  'transports.alert.impossible.title': {
    one: 'Un enchaînement est impossible',
    many: '{value} enchaînements sont impossibles',
    other: '{value} enchaînements sont impossibles',
  },
  'transports.alert.impossible.body':
    'Un trajet part avant l’arrivée du précédent. Les jonctions ci-dessous disent lesquelles, et de combien.',
  'transports.alert.tight.title': {
    one: 'Un enchaînement est juste',
    many: '{value} enchaînements sont justes',
    other: '{value} enchaînements sont justes',
  },
  'transports.alert.tight.body':
    'Il y a du temps, mais peu pour le mode que vous attrapez. Les jonctions ci-dessous montrent ce que chacune laisse.',
  'transports.badge.impossible': {
    one: '{value} enchaînement rompu',
    many: '{value} enchaînements rompus',
    other: '{value} enchaînements rompus',
  },
  'transports.badge.tight': {
    one: '{value} enchaînement juste',
    many: '{value} enchaînements justes',
    other: '{value} enchaînements justes',
  },
  'transports.badge.ok': 'Chaque enchaînement tient',
  'transports.remove.body':
    'Le trajet quitte ce voyage pour de bon, avec sa référence de réservation et son siège. S’il est seulement annulé, mettez plutôt son statut sur Annulé.',
  'transports.remove.confirm': 'Supprimer le trajet',
  'transports.menu.edit': 'Modifier le trajet…',
  'transports.field.service': 'Liaison',
  'transports.field.bookingRef': 'Référence de réservation',
  'transports.field.seat': 'Siège',
  'transports.field.distance': 'Distance parcourue',
  'transports.noTime': 'Pas encore d’horaire',
  'transports.toast.statusFailed.title': 'Le statut n’a pas changé',
  'transports.toast.statusFailed.body':
    'Le trajet est resté dans son état précédent.',
  'transports.refusal.gone':
    'Ce trajet a été supprimé pendant que cette fenêtre était ouverte. Enregistrez votre brouillon comme nouveau trajet ou fermez cette fenêtre pour voir la liste à jour.',
  'transports.action.saveAsNew': 'Enregistrer comme nouveau trajet',
  'transports.refusal.goneTitle': 'Ce trajet n’existe plus',
  'transports.error.saveFallback': 'Réessayez dans un instant.',
  'transports.toast.removed': 'Trajet supprimé',
  'transports.toast.removeFailed': 'Le trajet n’a pas été supprimé',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Ajouter un trajet',
  'transports.dialog.editTitle': 'Modifier ce trajet',
  'transports.dialog.description':
    'Vols, trains, ferries et le trajet depuis l’aéroport. Les horaires sont ceux, locaux, imprimés sur le billet.',
  'transports.form.modeLegend': 'Comment voyagez-vous',
  'transports.form.timingError': 'Vérifiez les horaires',
  'transports.field.namePlaceholder': 'Air France de CDG à HND',
  'transports.field.place': 'Lieu',
  'transports.field.code': 'Indicatif',
  'transports.field.date': 'Jour',
  'transports.field.time': 'Départ à partir de',
  'transports.field.departurePlaceholder': 'Paris Charles-de-Gaulle',
  'transports.field.arrivalPlaceholder': 'Tokyo-Haneda',
  'transports.field.carrier': 'Transporteur',
  'transports.field.serviceNumber': 'Numéro de service',
  'transports.field.bookingRefHint': 'Le code que vous donnerez au comptoir.',
  'transports.field.notesPlaceholder':
    'Place côté couloir demandée. Bagages enregistrés jusqu’à Kyoto.',
  'transports.action.add': 'Ajouter le trajet',
  'transports.action.save': 'Enregistrer le trajet',
  'transports.action.saving': 'Enregistrement du trajet',
  'transports.toast.added': 'Trajet ajouté',
  'transports.toast.addedBody': 'Il est désormais dans l’ordre du voyage.',
  'transports.toast.addFailed': 'Le trajet n’a pas été ajouté',
  'transports.toast.updated': 'Trajet mis à jour',
  'transports.toast.updateFailed': 'Le trajet n’a pas été mis à jour',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Libellé',
  'field.time': 'Heure',
  'field.price': 'Prix',
  'field.notes': 'Remarques',
  'field.status': 'Statut',
  'form.saveError': 'Cela n’a pas été enregistré',
  'action.cancel': 'Annuler',
  'action.showCode': 'Afficher {label}',
  'book.status.none': 'Sans statut',
  'book.status.pending': 'En attente',
  'book.status.confirmed': 'Confirmée',
  'book.status.completed': 'Terminée',
  'book.status.cancelled': 'Annulée',
  'book.toast.statusFailed': 'Le statut n’a pas changé',
  'book.toast.statusFailedBody':
    'La réservation est restée dans son état précédent.',
  'book.toast.removed': 'Réservation supprimée',
  'book.toast.removeFailed': 'La réservation n’a pas été supprimée',
  'book.empty.title': 'Rien de réservé pour l’instant',
  'book.empty.body':
    'Hébergements, tables, visites et billets vont ici — avec le numéro de confirmation là où vous le retrouverez à la porte, et la date qui les place sur la frise.',
  'book.empty.action': 'Ajouter la première réservation',
  'book.filtered.title': 'Rien de ce type pour l’instant',
  'book.filtered.body':
    'Rien n’est réservé parmi les types que vous avez choisis. Effacez le filtre pour voir le reste du comptoir.',
  'book.filtered.action': 'Effacer le filtre',
  'book.panel.outstanding': 'Encore à régler',
  'book.panel.outstandingEmpty': 'Rien en attente — tout ici est réglé.',
  'book.panel.settled': 'Réglé',
  'book.panel.settledEmpty':
    'Rien de réglé pour l’instant — tout reste à relancer.',
  'book.import.badge': 'Import non vérifié',
  'book.import.hint':
    'Importé depuis une confirmation. Ouvrez-le et enregistrez-le pour le marquer vérifié.',
  'book.import.action': 'Importer',
  'book.import.title': 'Importer des réservations depuis un fichier',
  'book.import.description':
    'Dépose une confirmation, nous la lirons. Rien n’entre dans le voyage avant que tu l’aies vu.',
  'book.import.drop.idle': 'Dépose les fichiers ici, ou parcours-les',
  'book.import.drop.active': 'Relâche pour ajouter',
  'book.import.drop.formats':
    'PDF, e-mail enregistré, page web, photo, Word, Excel, fichier de calendrier ou export JSON.',
  'book.import.drop.limits':
    'Jusqu’à {files} fichiers à la fois, chacun jusqu’à {size}.',
  'book.import.drop.browse': 'Parcourir les fichiers',
  'book.import.refused.format':
    '« {filename} » n’est pas un fichier que cet import sait lire. Il lit un PDF, un e-mail enregistré, une page web, une photo, un document Word ou Excel, un fichier de calendrier ou un export JSON.',
  'book.import.refused.tooMany':
    'Seulement {files} fichiers à la fois. Le reste n’a pas été ajouté.',
  'book.import.refused.tooLarge':
    '« {filename} » pèse {size}. Un import lit des fichiers jusqu’à {limit}.',
  'book.import.refused.empty':
    '« {filename} » est vide, il n’y a donc rien à lire.',
  'book.import.ceiling.title':
    'Cet espace a lu toutes ses confirmations ce mois-ci',
  'book.import.ceiling.body':
    'La formule comprend {ceiling} lectures de fichier par mois, et le quota se renouvelle le premier. Tu peux toujours ajouter une réservation à la main.',
  'book.import.ceiling.none':
    'Lire un fichier de confirmation ne fait pas partie de la formule de cet espace',
  'book.import.ceiling.noneBody':
    'Change de formule pour qu’une confirmation soit lue pour toi. Ajouter une réservation à la main reste toujours possible.',
  'book.import.widget.title': 'Lecture des confirmations',
  'book.import.widget.working': '{done} sur {total} lus',
  'book.import.widget.file': 'Lecture de « {filename} »',
  'book.import.widget.done': {
    one: 'Une réservation prête à vérifier',
    many: '{count} réservations prêtes à vérifier',
    other: '{count} réservations prêtes à vérifier',
  },
  'book.import.widget.review': 'Vérifier',
  'book.import.widget.failed': '« {filename} » n’a pas pu être lu',
  'book.import.widget.stalled': 'C’est plus long que prévu',
  'book.import.widget.check': 'Revérifier',
  'book.import.widget.dismiss': 'Masquer',
  'book.import.review.dismissWarning':
    'Ignorer « {filename} » ? Les lignes non confirmées ne seront plus accessibles depuis ce registre. Fermer la vérification conserve la tâche. Si les lignes ne s’affichent plus, les données temporaires ont peut-être expiré ; vous pouvez ignorer la tâche ou vérifier à nouveau.',
  'book.import.review.title': 'Ce que nous avons lu',
  'book.import.review.from': 'De « {filename} »',
  'book.import.review.selectAll': 'Tout sélectionner',
  'book.import.review.selectNone': 'Ne rien sélectionner',
  'book.import.review.confirm': {
    one: 'Ajouter {count} réservation',
    many: 'Ajouter {count} réservations',
    other: 'Ajouter {count} réservations',
  },
  'book.import.review.confirmNone': 'Sélectionne une réservation à ajouter',
  'book.import.review.cancel': 'Annuler',
  'book.import.review.needsReview': 'À regarder',
  'book.import.review.needsReviewHint':
    'Certains champs n’étaient pas dans le document. Ouvre la réservation après l’avoir ajoutée.',
  'book.import.review.noPrice': 'Aucun prix lu',
  'book.import.review.noPriceHint':
    'Le document n’en indiquait aucun clairement, le champ est donc resté vide plutôt que deviné.',
  'book.import.review.untitled': 'Réservation sans titre',
  'book.import.empty.title':
    'Nous n’avons trouvé aucune réservation dans ce fichier',
  'book.import.empty.body':
    '« {filename} » ne contenait rien qui ressemble à une confirmation. Essaie un autre fichier, ou ajoute la réservation à la main.',
  'book.import.failed.title': '« {filename} » n’a pas pu être lu',
  'book.import.failed.body':
    'Le fichier s’est ouvert mais rien n’en est sorti. Essaie un autre fichier, ou ajoute la réservation à la main.',
  'book.import.failed.retry': 'Essayer un autre fichier',
  'book.import.uploadFailed': '« {filename} » n’a pas été envoyé',
  'book.import.uploadRetry': 'Réessayer',
  'book.import.actionFailed': 'Réessayez dans un instant.',
  'book.import.toast.added': {
    one: 'Une réservation ajoutée',
    many: '{count} réservations ajoutées',
    other: '{count} réservations ajoutées',
  },
  'book.import.partial.title':
    '{written} réservations sur {total} ont été ajoutées',
  'book.import.partial.body':
    'Le reste est toujours sélectionné. Réessayer n’écrit que celles-là.',
  'book.import.partial.retry': 'Ajouter le reste',
  'book.journeyLink': 'Dans l’onglet transports',
  'filter.all': 'Tout',
  'book.remove.body':
    'Elle quitte la frise définitivement. Si elle est seulement annulée, mettez plutôt son statut sur Annulée pour garder la trace.',
  'book.remove.confirm': 'Supprimer la réservation',
  'book.menu.edit': 'Modifier la réservation…',
  'book.menu.open': 'Ouvrir la réservation',
  'book.noDate': 'Pas encore de date',
  'book.until': 'Jusqu’au',
  'book.provider': 'Prestataire',
  'book.where': 'Où',
  'book.guests': 'Personnes',
  'book.confirmation': 'Référence',
  'book.undated': 'Donnez-leur une date et elles rejoignent la frise',
  statusOf: 'Statut de {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Pas encore de statut',
  'book.statusChoice.pending': 'En attente — de leur côté',
  'book.dialog.addTitle': 'Ajouter une réservation',
  'book.dialog.editTitle': 'Modifier cette réservation',
  'book.dialog.typeLegend': 'Quel type de réservation',
  'book.field.namePlaceholder': '15 rue de Rivoli',
  'book.field.priceHint': 'Laissez vide si ce n’est pas encore réglé.',
  'book.field.confirmation': 'Numéro de confirmation',
  'book.field.confirmationHint': 'Le code qu’on vous demandera au comptoir.',
  'book.field.day': 'Rattacher à un jour',
  'book.field.dayHint':
    'L’épingle à l’itinéraire pour qu’elle apparaisse au programme.',
  'book.field.noDay': 'Hors itinéraire',
  'book.field.link': 'Lien',
  'book.field.notesPlaceholder':
    'Arrivée tardive convenue. Demander une chambre loin de l’ascenseur.',
  'book.action.add': 'Ajouter la réservation',
  'book.action.save': 'Enregistrer la réservation',
  'book.action.saving': 'Enregistrement de la réservation',
  'book.toast.added': 'Réservation ajoutée',
  'book.toast.addedBody': 'Elle est désormais sur la frise.',
  'book.toast.addFailed': 'La réservation n’a pas été ajoutée',
  'book.toast.updated': 'Réservation mise à jour',
  'book.toast.updateFailed': 'La réservation n’a pas été mise à jour',
  'book.toast.ledgerRefused': 'Enregistré, mais pas ajouté aux dépenses',
  'book.toast.ledgerRefusedBody':
    'Ouvrez la réservation et enregistrez-la de nouveau pour ajouter sa ligne de dépense.',

  'book.emptyFacts':
    'Rien d’autre que le nom pour l’instant. Ouvre-le pour ajouter l’heure, le prix et le numéro de confirmation.',
  'book.onItinerary': 'À l’itinéraire : {day}',
  'book.dayNumber': 'Jour {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Autre',
  'book.field.host': 'Hôtel ou hôte',
  'book.field.restaurant': 'Nom du restaurant',
  'book.field.operator': 'Organisateur',
  'book.field.issuer': 'Émis par',
  'book.field.carrier': 'Transporteur',
  'book.field.address': 'Adresse',
  'book.field.meetingPoint': 'Point de rendez-vous',
  'book.field.venue': 'Lieu',
  'book.field.fromTo': 'De et vers',
  'book.field.checkIn': 'Arrivée',
  'book.field.date': 'Jour',
  'book.field.validOn': 'Valable le',
  'book.field.departs': 'Départ',
  'book.field.checkOut': 'Départ',
  'book.field.ends': 'Fin',
  'book.field.arrives': 'Arrivée',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Musée Ghibli',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Qui garde cela pour vous',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 chambres twin',
  'book.example.restaurantTitle': 'Dîner au Den',
  'book.example.activityTitle': 'teamLab Planets, 4 billets',
  'book.example.tourTitle': 'Balade dans la bambouseraie d’Arashiyama',
  'book.example.ticketTitle': 'Musée Ghibli, entrée à 10:00',
  'book.example.transportTitle': 'Nozomi 21 pour Kyoto',
  'book.example.otherTitle': 'Ce que vous avez réservé',
  'book.hint.accommodation':
    'Un hôtel, un ryokan, un appartement — partout où vous dormez.',
  'book.hint.restaurant': 'Une table réservée. C’est l’heure qui vous engage.',
  'book.hint.activity': 'Un cours, un bain public, une expérience réservée.',
  'book.hint.tour': 'Un lieu, une heure, et un guide qui attend.',
  'book.hint.ticket':
    'Une entrée horodatée, un pass musée, un match. Garde le code à portée.',
  'book.hint.transport':
    'Une place réservée. Les trajets complets avec codes vont dans {module}.',
  'book.hint.other':
    'Tout ce qui est retenu à votre nom et n’entre pas ailleurs.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Bagages',
  'lists.kind.todo': 'À faire',
  'lists.kind.shopping': 'Courses',
  'lists.kind.documents': 'Papiers',
  'lists.kind.fallback': 'Liste',
  'colour.none': 'Sans couleur',
  'colour.pine': 'Pin',
  'colour.inkBlue': 'Bleu encre',
  'colour.amber': 'Ambre',
  'colour.green': 'Vert',
  'colour.red': 'Rouge',
  'colour.slate': 'Ardoise',
  'lists.toast.created': 'Liste créée',
  'lists.toast.createdBody':
    'Ajoute la première chose que tu ne dois pas oublier.',
  'lists.toast.createFailed': 'La liste n’a pas été créée',
  'lists.toast.updated': 'Liste mise à jour',
  'lists.toast.updateFailed': 'La liste n’a pas été mise à jour',
  'lists.error.weightLimit':
    'Une limite de poids est un nombre entier de grammes.',
  'lists.dialog.editTitle': 'Modifier cette liste',
  'lists.dialog.editBody':
    'Renomme-la, change son type ou confie-la à un seul voyageur.',
  'lists.dialog.addBody':
    'Bagages, tâches, courses et les documents à ne pas oublier — chacun a sa propre liste.',
  'lists.action.new': 'Nouvelle liste',
  'lists.field.namePlaceholder': 'Bagage à main',
  'lists.field.kind': 'Type',
  'lists.field.kindAria': 'Type de liste',
  'lists.field.owner': 'Appartient à',
  'lists.field.ownerHint': 'Les listes partagées se cochent à plusieurs.',
  'lists.field.everyone': 'Tout le monde sur le voyage',
  'lists.field.weightLimit': 'Limite de poids',
  'lists.field.weightLimitHint':
    'Grammes. Laisse vide s’il n’y a aucune limite à respecter.',
  'colour.legend': 'Couleur',
  'lists.action.saving': 'Enregistrement de la liste',
  'lists.action.save': 'Enregistrer la liste',
  'lists.action.create': 'Créer la liste',
  'lists.item.toast.added': 'Élément ajouté',
  'lists.item.toast.addFailed': 'L’élément n’a pas été ajouté',
  'lists.item.toast.updated': 'Élément mis à jour',
  'lists.item.toast.updateFailed': 'L’élément n’a pas été mis à jour',
  'lists.item.error.quantity': 'Une quantité est un nombre entier de 1 à 999.',
  'lists.item.error.weight': 'Un poids est un nombre entier de grammes.',
  'lists.item.dialog.editTitle': 'Modifier cet élément',
  'lists.item.dialog.addTitle': 'Ajouter un élément',
  'lists.item.field.label': 'Élément',
  'lists.item.field.placeholder': 'Passeport',
  'field.category': 'Catégorie',
  'lists.item.field.priority': 'Priorité',
  'lists.priorityChoice.high': 'Haute — ne pas oublier',
  'lists.priorityChoice.low': 'Basse — s’il reste de la place',
  'lists.priorityChoice.normal': 'Normale',
  'lists.item.field.quantity': 'Quantité',
  'lists.item.field.weight': 'Poids',
  'lists.item.field.weightHint': 'Grammes, par unité.',
  'lists.item.field.owner': 'À qui revient cette tâche',
  'lists.item.owner.nobody': 'Personne en particulier',
  'lists.item.action.saving': 'Enregistrement de l’élément',
  'lists.item.action.save': 'Enregistrer l’élément',
  'lists.item.action.add': 'Ajouter à la liste',
  'lists.template.loadError':
    'Les modèles n’ont pas pu être chargés pour le moment.',
  'lists.template.toast.added': 'Liste ajoutée depuis un modèle',
  'lists.template.toast.addFailed': 'Le modèle n’a pas été appliqué',
  'lists.template.error.apply': 'Cela ne s’est pas appliqué',
  'lists.template.error.load': 'Les modèles ne se sont pas chargés',
  'lists.template.empty.title': 'Aucun modèle pour l’instant',
  'lists.template.empty.body':
    'Choisissez « {menu} » sur une liste et il sera ici pour chaque futur voyage.',
  'lists.template.applying': 'Application du modèle',
  'lists.template.dialogTitle': 'Partir d’un modèle',
  'lists.template.loading': 'Chargement des modèles',
  'lists.template.apply': 'Appliquer le modèle',
  'lists.template.from': 'Depuis un modèle',
  'lists.template.save.menu': 'Enregistrer comme modèle',
  'lists.template.save.title': 'Enregistrer comme modèle',
  'lists.template.save.disclosure':
    'Toutes les personnes de votre espace pourront voir ce modèle, y compris son contenu, et en créer une liste.',
  'lists.template.save.nameLabel': 'Nom du modèle',
  'lists.template.save.submit': 'Enregistrer le modèle',
  'lists.template.save.saving': 'Enregistrement du modèle',
  'lists.template.save.toast': 'Modèle enregistré',
  'lists.template.save.toastBody':
    'Enregistré sous « {name} ». Créez-en une liste avec « {from} » sur n’importe quel voyage.',
  'lists.template.save.toastFailed': 'Le modèle n’a pas été enregistré',
  'lists.template.save.failed':
    'Le modèle n’a pas été enregistré. Vérifiez votre connexion et réessayez.',
  'lists.template.save.forbidden':
    'Seuls le propriétaire et les éditeurs du voyage peuvent enregistrer ses listes comme modèles.',
  'lists.template.save.conflict.title':
    'Votre espace a déjà un modèle nommé « {name} »',
  'lists.template.save.conflict.body':
    'Choisissez un autre nom, ou gardez les deux en l’enregistrant sous « {suggested} ».',
  'lists.template.save.conflict.copy': 'Enregistrer sous « {suggested} »',
  'lists.template.save.replace.action': 'La remplacer',
  'lists.template.save.replace.title': 'Remplacer « {name} » ?',
  'lists.template.save.replace.body':
    'Le modèle est remplacé par cette liste pour tout le monde dans votre espace de travail. Les listes déjà créées à partir de lui ne changent pas. Cette action est irréversible.',
  'lists.template.save.replace.confirm': 'Remplacer le modèle',
  'lists.template.save.replace.busy': 'Remplacement du modèle',
  'lists.template.save.limit.templates':
    'Votre espace garde au plus {max} modèles. Supprimez-en un que vous n’utilisez plus, puis enregistrez celui-ci.',
  'lists.template.save.limit.items':
    'Un modèle contient au plus {max} éléments, et cette liste en a davantage.',
  'lists.template.delete.label': 'Supprimer « {name} »',
  'lists.template.delete.title': 'Supprimer « {name} » ?',
  'lists.template.delete.body': {
    one: 'Le modèle et son {value} élément sont supprimés pour tous les membres de votre espace. Les listes déjà créées à partir de lui restent intactes. Cette action est irréversible.',
    many: 'Le modèle et ses {value} éléments sont supprimés pour tous les membres de votre espace. Les listes déjà créées à partir de lui restent intactes. Cette action est irréversible.',
    other:
      'Le modèle et ses {value} éléments sont supprimés pour tous les membres de votre espace. Les listes déjà créées à partir de lui restent intactes. Cette action est irréversible.',
  },
  'lists.template.delete.confirm': 'Supprimer le modèle',
  'lists.template.delete.done': '« {name} » a été supprimé.',
  'lists.template.delete.toastFailed': 'Le modèle n’a pas été supprimé',
  'lists.template.delete.failed':
    'Ce modèle n’a pas été supprimé. Vérifiez votre connexion et réessayez.',
  'lists.template.delete.forbidden':
    'Seule la personne qui l’a enregistré, ou un administrateur de l’espace, peut supprimer ce modèle.',
  'lists.template.rename.label': 'Renommer « {name} »',
  'lists.template.rename.title': 'Renommer le modèle',
  'lists.template.rename.body':
    'Tout le monde dans votre espace verra le nouveau nom. Le contenu du modèle ne change pas.',
  'lists.template.rename.submit': 'Renommer le modèle',
  'lists.template.rename.saving': 'Renommage du modèle',
  'lists.template.rename.done': 'Renommé en « {name} ».',
  'lists.template.rename.conflict':
    'Votre espace a déjà un modèle nommé « {name} ». Choisissez un autre nom.',
  'lists.template.rename.toastFailed': 'Le modèle n’a pas été renommé',
  'lists.template.rename.failed':
    'Le modèle n’a pas été renommé. Vérifiez votre connexion et réessayez.',
  'lists.template.rename.forbidden':
    'Seule la personne qui l’a enregistré, ou un administrateur de l’espace, peut renommer ce modèle.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Non attribué',
  'lists.toast.listRemoved': 'Liste supprimée',
  'lists.toast.listRemoveFailed': 'La liste n’a pas été supprimée',
  'lists.toast.itemRemoved': 'Élément supprimé',
  'lists.toast.itemRemoveFailed': 'L’élément n’a pas été supprimé',
  'lists.toast.reset': 'Liste réinitialisée',
  'lists.toast.resetBody': 'Tout est décoché et prêt pour le prochain voyage.',
  'lists.toast.resetFailed': 'La liste n’a pas été réinitialisée',
  'lists.toast.tickFailed': 'La coche n’a pas été enregistrée',
  'lists.toast.tickFailedBody': 'L’élément est revenu tel qu’il était.',
  'lists.toast.tickPartlyFailedBody':
    'Seuls certains éléments ont été enregistrés. Les autres sont tels qu’ils étaient.',
  'lists.toast.assignFailed': 'L’attribution n’a pas été enregistrée',
  'lists.toast.orderFailed': 'Le nouvel ordre n’a pas été enregistré',
  'lists.toast.orderFailedBody': 'La liste est revenue telle qu’elle était.',
  'lists.filter.todo': 'Encore à faire',
  'lists.filter.done': 'Terminé',
  'lists.scope.all': 'Toutes les listes',
  'lists.scope.shared': 'Partagées',
  'lists.scope.mine': 'Les miennes',
  'lists.empty.mine.title': 'Aucune liste à toi pour l’instant',
  'lists.empty.shared.title': 'Aucune liste partagée pour l’instant',
  'lists.empty.mine.body':
    'Une liste à toi n’est cochée que par toi — pratique pour ce que personne d’autre n’a besoin de voir.',
  'lists.empty.shared.body':
    'Une liste partagée se coche à plusieurs, comme ça deux personnes n’emportent pas le même adaptateur.',
  'lists.remove.list': 'Supprimer la liste',
  'lists.remove.item': 'Supprimer l’élément',
  'lists.remove.itemBody': 'Il quitte cette liste. Rien d’autre ne change.',
  'lists.menu.editList': 'Modifier la liste…',
  'lists.menu.tickAll': 'Tout cocher',
  'lists.menu.untickAll': 'Tout décocher',
  'lists.menu.reset': 'Réinitialiser pour le prochain voyage',
  'lists.menu.dragOrderLong': 'Passer à un ordre que tu peux glisser',
  'lists.menu.groupAgain': 'Afficher de nouveau par groupes',
  'lists.menu.dragOrder': 'Passer à un ordre déplaçable',
  'lists.menu.groupByCategory': 'Afficher par groupes',
  'lists.weight.packed': '{weight} emballés',
  'lists.weight.packedOver': '{weight} emballés — au-delà de la limite',
  'lists.weight.packedOf': '{weight} emballés sur {limit} autorisés',
  'lists.weight.packedOfOver':
    '{weight} emballés sur {limit} autorisés — au-delà de la limite',
  'lists.progress.ticked': '{done} sur {total} cochés',
  'lists.items.empty.title': 'Cette liste est vide',
  'lists.items.empty.body':
    'Ajoute la première chose que tu ne dois pas oublier — le champ ci-dessous est le plus rapide.',
  'lists.items.doneEmpty.title': 'Rien de coché pour l’instant',
  'lists.items.doneEmpty.body': 'Coche quelque chose et ça apparaîtra ici.',
  'lists.items.todoEmpty.title': 'Tout est fait ici',
  'lists.items.todoEmpty.body':
    'Chaque élément de cette liste est coché. Passe à « {label} » pour les voir.',
  'lists.category.other': 'Tout le reste',
  'lists.group.add': 'Ajouter un groupe',
  'lists.group.addAria': 'Ajouter un groupe à {list}',
  'lists.group.dialog.addTitle': 'Ajouter un groupe',
  'lists.group.field.name': 'Nom du groupe',
  'lists.group.field.namePlaceholder': 'Vêtements',
  'lists.group.error.name': 'Un nom de groupe compte de 1 à 60 caractères.',
  'lists.group.error.duplicate': 'Cette liste a déjà un groupe portant ce nom.',
  'lists.group.error.ceiling': 'Une liste contient au plus {max} groupes.',
  'lists.item.error.ceiling': 'Une liste contient au plus {max} éléments.',
  'lists.group.toast.added': 'Groupe ajouté',
  'lists.group.toast.addFailed': 'Le groupe n’a pas été ajouté.',
  'lists.group.toast.addFailedBody': 'Réessayez dans un instant.',
  'lists.group.dialog.renameTitle': 'Renommer ce groupe',
  'lists.group.dialog.save': 'Enregistrer le nom',
  'lists.group.menu.rename': 'Renommer le groupe…',
  'lists.group.menu.delete': 'Supprimer le groupe',
  'lists.group.menu.up': 'Monter',
  'lists.group.menu.down': 'Descendre',
  'lists.group.menu.tickAll': 'Tout cocher dans ce groupe',
  'lists.group.menu.untickAll': 'Tout décocher dans ce groupe',
  'lists.group.toast.moved':
    '{name} est maintenant en position {position} sur {total}',
  'lists.group.toast.reorderFailed':
    'Cet ordre n’a pas été enregistré. Les groupes restent comme avant.',
  'lists.group.toast.reorderFailedBody': 'Réessayez dans un instant.',
  'lists.group.toggle': 'Éléments de {name}',
  'lists.starter.action': 'Ajouter le kit de départ',
  'lists.starter.preview': {
    one: 'Documents, vêtements, toilette, technologie et santé. Éléments pour démarrer : {count}.',
    many: 'Documents, vêtements, toilette, technologie et santé. Éléments pour démarrer : {count}.',
    other:
      'Documents, vêtements, toilette, technologie et santé. Éléments pour démarrer : {count}.',
  },
  'lists.starter.toast': 'Kit de départ ajouté',
  'lists.starter.failed':
    'Le kit de départ n’a pas été ajouté. Rien n’a changé.',
  'lists.starter.group.documents': 'Documents',
  'lists.starter.group.clothing': 'Vêtements',
  'lists.starter.group.toiletries': 'Toilette',
  'lists.starter.group.tech': 'Technologie',
  'lists.starter.group.health': 'Santé',
  'lists.starter.item.passport': 'Passeport ou pièce d’identité',
  'lists.starter.item.insurance': 'Assurance voyage',
  'lists.starter.item.tickets': 'Billets et réservations',
  'lists.starter.item.cards': 'Cartes bancaires et espèces',
  'lists.starter.item.tshirts': 'T-shirts',
  'lists.starter.item.underwear': 'Sous-vêtements et chaussettes',
  'lists.starter.item.jacket': 'Veste',
  'lists.starter.item.shoes': 'Chaussures confortables',
  'lists.starter.item.toothbrush': 'Brosse à dents et dentifrice',
  'lists.starter.item.shampoo': 'Shampooing et savon',
  'lists.starter.item.deodorant': 'Déodorant',
  'lists.starter.item.sunscreen': 'Crème solaire',
  'lists.starter.item.charger': 'Chargeur de téléphone',
  'lists.starter.item.powerbank': 'Batterie externe',
  'lists.starter.item.adapter': 'Adaptateur de prise',
  'lists.starter.item.headphones': 'Écouteurs',
  'lists.starter.item.medication': 'Médicaments sur ordonnance',
  'lists.starter.item.firstAid': 'Trousse de premiers secours',
  'lists.starter.item.painkillers': 'Antidouleurs',
  'lists.starter.item.sanitizer': 'Gel hydroalcoolique',
  'lists.group.remove.title': 'Supprimer « {name} » ?',
  'lists.group.remove.confirm': 'Supprimer le groupe',
  'lists.group.remove.body': {
    one: 'L’élément ({count}) qu’il contient reste dans la liste, sans groupe.',
    many: 'Les {count} éléments qu’il contient restent dans la liste, sans groupe.',
    other:
      'Les {count} éléments qu’il contient restent dans la liste, sans groupe.',
  },
  'lists.group.remove.bodyEmpty': 'Il ne contient rien.',
  'lists.group.toast.renamed': 'Groupe renommé',
  'lists.group.toast.removed': 'Groupe supprimé',
  'lists.group.toast.renameFailed':
    'Le nouveau nom n’a pas été enregistré. Le groupe garde son ancien nom.',
  'lists.group.toast.renameFailedBody': 'Réessayez dans un instant.',
  'lists.group.toast.removeFailed':
    'Le groupe n’a pas été supprimé. Ses éléments sont restés en place.',
  'lists.group.toast.removeFailedBody': 'Réessayez dans un instant.',
  'lists.group.legacy.body':
    'Ces intertitres ne peuvent pas encore être renommés ni supprimés.',
  'lists.group.legacy.action': 'En faire des groupes',
  'lists.group.legacy.actionAria':
    'Transformer en groupes les intertitres de {list}',
  'lists.group.legacy.done':
    'Vous pouvez maintenant les renommer, les supprimer, les replier, déplacer des éléments de l’un à l’autre et dire qui les prépare.',
  'lists.group.people.title': 'Qui le prépare',
  'lists.group.people.done': 'Terminé',
  'lists.group.peopleAria':
    'Choisissez qui prépare {name}, actuellement : {people}',
  'lists.group.peopleNone': 'Personne pour l’instant',
  'lists.group.toast.peopleSaved': 'Qui prépare {name} est enregistré',
  'lists.group.toast.peopleFailed':
    'Qui le prépare n’a pas été enregistré. Rien n’a changé.',
  'lists.group.toast.peopleFailedBody': 'Réessayez dans un instant.',
  'lists.group.legacy.ceiling':
    'Avec les groupes déjà présents, ils dépasseraient la limite de {max} groupes.',
  'lists.group.legacy.failed':
    'Les intertitres n’ont pas été transformés. Rien n’a changé.',
  'lists.group.legacy.failedBody': 'Réessayez dans un instant.',
  'lists.group.empty': 'Rien dans ce groupe pour l’instant',
  'lists.group.toast.itemAdded': '{name} ajouté',
  'lists.item.menu.moveTo': 'Déplacer vers…',
  'lists.item.moveTo.title': 'Déplacer « {name} » vers',
  'lists.item.toast.moved': '« {item} » déplacé vers {group}',
  'lists.item.toast.movedOut': '« {item} » déplacé vers « Tout le reste »',
  'lists.item.toast.moveFailed':
    'Le déplacement n’a pas été enregistré. L’élément est revenu à sa place.',
  'lists.item.toast.moveFailedBody': 'Réessayez dans un instant.',
  'lists.group.addItem': 'Ajouter un élément à {name}',
  'lists.item.field.group': 'Groupe',
  'lists.item.field.groupHint':
    'Facultatif. Les éléments sans groupe vont dans « Tout le reste ».',
  'lists.item.field.groupNone': 'Aucun groupe',
  'lists.item.field.groupLegacy':
    'Actuellement sous « {heading} », qui n’est pas encore un groupe.',
  'lists.items.empty.viewerBody': 'Rien n’a encore été ajouté à cette liste.',
  'lists.dnd.fallbackName': 'cet élément',
  'lists.dnd.picked': '{name} attrapé.',
  'lists.dnd.dropped':
    '{name} déposé. Le nouvel ordre est en cours d’enregistrement.',
  'lists.dnd.cancelled': 'Annulé. L’ordre est inchangé.',
  'lists.menu.editItem': 'Modifier l’élément…',
  'lists.quickAdd.placeholder': 'Saisis un élément et appuie sur Entrée',
  'lists.quickAdd.aria': 'Ajouter un élément à cette liste',
  'lists.quickAdd.detailsHint':
    'Ajouter avec un poids, un groupe ou un responsable',
  'lists.quickAdd.detailsAria': 'Ajouter un élément avec tous ses détails',
  'lists.show': 'Afficher',
  'lists.priority.high': 'Haute',
  'lists.action.add': 'Ajouter',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} élément',
    many: '{count} éléments',
    other: '{count} éléments',
  },
  'lists.template.copiedIn': {
    one: '{count} élément copié, prêt à cocher.',
    many: '{count} éléments copiés, prêts à cocher.',
    other: '{count} éléments copiés, prêts à cocher.',
  },
  'lists.remove.listBody': {
    one: 'La liste et son {count} élément quittent ce voyage. Les modèles enregistrés ne changent pas.',
    many: 'La liste et ses {count} éléments quittent ce voyage. Les modèles enregistrés ne changent pas.',
    other:
      'La liste et ses {count} éléments quittent ce voyage. Les modèles enregistrés ne changent pas.',
  },

  'lists.item.dialog.body':
    'Tout est facultatif sauf le nom : un poids rend le total des bagages réel, et un groupe place l’élément sous un titre.',
  'lists.template.dialogBody':
    'Un modèle est une liste que votre espace a gardée. L’appliquer la copie comme nouvelle liste sur ce voyage — l’original reste intact.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Supprimer « {name} » ?',
  actionsFor: 'Actions pour {name}',
  'lists.dnd.reorder': 'Réordonner {name}',
  'lists.action.untickItem': 'Décocher {name}',
  'lists.action.tickOffItem': 'Cocher {name}',
  'lists.item.assignAria': 'Attribuer {name} à quelqu’un',
  'lists.item.reassignAria': '{item} revient à {owner} — réattribuer',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Donne à cette réservation un nom que tu reconnaîtras dans une liste.',
  'error.titleLong': 'Garde le nom sous 160 caractères.',
  'book.error.required': 'Il manque à cette réservation : {field}.',
  'book.error.timeNeedsDate': 'Une heure a besoin du jour où elle tombe.',
  'book.error.endTimeNeedsDate':
    'Une heure de fin a besoin du jour où elle tombe.',
  'book.error.endsBeforeStart': 'Cela se termine avant de commencer.',
  'book.fieldName.checkInDay': 'jour d’arrivée',
  'book.fieldName.checkOutDay': 'jour de départ',
  'book.stay.pickDay': 'Choisir un jour',
  'book.stay.nights': {
    one: '{count} nuit',
    many: '{count} nuits',
    other: '{count} nuits',
  },
  'book.stay.range': 'du {from} au {to}',
  'book.stay.label': 'Séjour',
  'book.remove.keepsNights':
    'Les nuits restent dans le voyage. Seule la réservation est supprimée.',
  'book.menu.removeWithStay': 'Supprimer la réservation et le séjour',
  'book.removeStay.body':
    'La réservation et les nuits qu’elle paie sont supprimées toutes les deux.',
  'book.toast.stayRemoved': 'Réservation et séjour supprimés',
  'book.error.endTimeBeforeStart': 'L’heure de fin est avant l’heure de début.',
  'book.error.guests':
    'Le nombre de personnes doit être un entier jusqu’à 1000.',
  'error.price': 'Ce montant nous est illisible.',
  'book.error.url': 'Un lien doit commencer par http:// ou https://.',
  'book.error.confirmationLong':
    'Ce numéro de confirmation est trop long à enregistrer.',
  'book.error.stopGone': 'Cet arrêt ne fait plus partie de ce voyage.',
  'book.ledger.unlinked':
    'La ligne de coût de cette réservation restera dans les coûts du voyage, sans plus y être liée.',
  'book.ledger.updated':
    'La ligne de coût de cette réservation passera à {money}.',
  'book.ledger.needsDate':
    'Donnez une date à cette réservation et son coût rejoindra les coûts du voyage.',
  'book.ledger.added':
    'Une ligne de {money} sera ajoutée aux coûts de ce voyage.',
  'book.fieldName.provider': 'organisateur',
  'book.fieldName.location': 'lieu',
  'book.fieldName.confirmationNumber': 'numéro de confirmation',
  'book.fieldName.link': 'lien',
  'book.fieldName.date': 'jour',
  'book.fieldName.time': 'heure',
  'book.fieldName.endDate': 'date de fin',
  'book.fieldName.endTime': 'heure de fin',
  'book.fieldName.guests': 'nombre de personnes',
  'book.fieldName.price': 'prix',
  'book.fieldName.stop': 'arrêt',
  'book.field.stop': 'Arrêt lié',
  'book.field.stopHint': 'À quel arrêt du plan cette réservation correspond.',
  'book.field.stopHintEmpty':
    'Ajoutez d’abord un lieu à une journée, puis vous pourrez y rattacher cette réservation',
  'book.field.stopPlaceholder': 'Lié à aucun arrêt',
  'book.field.stopSearch': 'Rechercher parmi les arrêts et les journées',
  'book.field.stopEmpty': 'Aucun arrêt ne correspond',
  'book.ledger.splitStale.title':
    'Enregistré, mais la répartition ne tombe plus juste',
  'book.ledger.splitStale.body':
    'La réservation et son nouveau prix sont enregistrés, mais la répartition de cette dépense n’a pas pu suivre le nouveau total. Ouvrez la dépense dans Dépenses et corrigez la répartition.',
  'book.action.done': 'Terminé',
  'book.copyConfirmation': 'le numéro de confirmation de {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Vol',
  'transports.mode.train': 'Train',
  'transports.mode.bus': 'Bus',
  'transports.mode.ferry': 'Ferry',
  'transports.mode.car': 'Voiture',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Transports',
  'transports.mode.metro': 'Métro',
  'transports.mode.tram': 'Tramway',
  'transports.mode.bike': 'Vélo',
  'transports.mode.walk': 'À pied',
  'transports.mode.other': 'Autre',
  'transports.mode.fallback': 'Trajet',
  'transports.rank.earliest': 'Arrivée la plus tôt',
  'transports.rank.fewestChanges': 'Moins de correspondances',
  'transports.connection.findStop': 'Trouver un arrêt',
  'transports.connection.findStopSearch': 'CDG, Gare de Lyon, Paris…',
  'transports.connection.findStopEmpty':
    'Aucun arrêt de ce nom dans le catalogue.',
  'transports.connection.hideStops': 'Masquer les arrêts',
  'transports.connection.seeStops': 'Voir les arrêts',
  'transports.connection.saving': 'Enregistrement de la connexion',
  'transports.connection.use': 'Prendre celle-ci',
  'transports.connection.onFoot': 'À pied',
  'transports.connection.service': 'Ligne',
  'transports.connection.direct': 'sans correspondance',
  'transports.connection.changes': {
    one: '{changes} correspondance',
    many: '{changes} correspondances',
    other: '{changes} correspondances',
  },
  'transports.connection.tooLong':
    'Cette connexion compte plus de {max} tronçons, soit plus qu’un seul enregistrement de voyage ne contient. Cherchez un saut plus court et notez le reste à part.',
  'transports.connection.refusal.ceiling': 'Plus aucune recherche ce mois-ci',
  'transports.connection.refusal.unconfigured':
    'La recherche de connexions est désactivée sur ce déploiement',
  'transports.connection.refusal.provider':
    'Le service d’horaires n’a pas répondu',
  'transports.connection.refusal.plan':
    'La recherche de connexions ne fait pas partie de cette formule',
  'transports.connection.refusal.planBody':
    'Changez de formule pour interroger les horaires depuis un voyage. Un trajet peut toujours être saisi à la main.',
  'transports.connection.refusal.ceilingBody':
    'Le quota mensuel de {ceiling} est épuisé ; il se renouvelle le premier du mois prochain. Un trajet peut toujours être saisi à la main.',
  'transports.connection.refusal.unconfiguredBody':
    'Aucun service d’horaires n’est configuré ici, donc rien n’a été cherché. Saisissez le trajet à la main.',
  'transports.connection.refusal.providerBody':
    'Rien n’est revenu à afficher. Réessayez dans un instant, ou saisissez le trajet à la main.',
  'transports.connection.invitation':
    'Deux arrêts et une date, et l’horaire répond. Rien n’est enregistré tant que vous n’avez pas choisi.',
  'transports.connection.empty':
    'Aucune connexion trouvée entre ces deux arrêts à cette date. Essayez une gare voisine ou élargissez le filtre de modes.',
  'transports.connection.credit': 'Horaires fournis par',
  'transports.connection.searchFailed': 'La recherche n’a pas eu lieu',
  'transports.connection.searchFailedBody': 'Réessayez dans un instant.',
  'transports.connection.saved': 'Connexion enregistrée',
  'transports.connection.replaced': 'Itinéraire remplacé',
  'transports.connection.replacedBody':
    'Le code de réservation et le siège restent intacts.',
  'transports.connection.saveFailed': 'La connexion n’a pas été enregistrée',
  'transports.connection.saveError': 'Cela n’a pas été enregistré',
  'transports.connection.fromHint':
    'Choisissez un arrêt — on demande à un horaire où, pas comment cela s’appelle.',
  'transports.connection.toHint': 'Choisissez un arrêt dans le catalogue.',
  'transports.connection.timeHint':
    'Un horaire répond avec les prochains départs, donc ceci décide lesquels.',
  'transports.connection.onlyModes': 'Seulement ces modes',
  'transports.connection.searching': 'Recherche dans les horaires',
  'transports.connection.search': 'Rechercher des connexions',
  'transports.connection.title': 'De {from} à {to}',
  'transports.status.idea': 'Idée',
  'transports.status.pending': 'En attente',
  'transports.status.confirmed': 'Confirmé',
  'transports.status.completed': 'Terminé',
  'transports.status.cancelled': 'Annulé',
  'transports.end.fromAirport': 'Aéroport de départ',
  'transports.end.toAirport': 'Aéroport d’arrivée',
  'transports.end.fromPort': 'Port de départ',
  'transports.end.toPort': 'Port d’arrivée',
  'transports.end.fromStation': 'Gare de départ',
  'transports.end.toStation': 'Gare d’arrivée',
  'transports.end.from': 'Départ',
  'transports.end.to': 'Arrivée',
  'transports.end.pickUp': 'Prise en charge',
  'transports.end.dropOff': 'Restitution',
  'transports.end.departureDay': 'Jour de départ',
  'transports.end.arrivalDay': 'Jour d’arrivée',
  'transports.end.pickUpDay': 'Jour de prise en charge',
  'transports.end.returnDay': 'Jour de restitution',
  'transports.dayNumber': 'Jour {n}',
  'transports.error.titleEmpty':
    'Donne à ce trajet un nom que tu reconnaîtras dans une liste.',
  'transports.error.date': 'Une date s’écrit AAAA-MM-JJ.',
  'transports.error.time': 'Une heure s’écrit HH:MM sur 24 heures.',
  'transports.error.departureNeedsDate':
    'Une heure de départ a besoin du jour où elle tombe.',
  'transports.error.arrivalNeedsDate':
    'Une heure d’arrivée a besoin du jour où elle tombe.',
  'transports.error.code': 'Un code fait 2 à 8 lettres ou chiffres.',
  'transports.error.distance':
    'Une distance est un nombre de kilomètres, jusqu’à 100 000.',
  'transports.error.arrivesBeforeDeparts': 'Ce trajet arrive avant de partir.',
  'transports.error.timingHint':
    'Décale l’un des deux pour que le trajet soit réellement attrapable.',
  'transports.error.arrivalDayBeforeDeparture':
    'Le jour d’arrivée précède le jour de départ.',
  'transports.error.returnDayBeforePickUp':
    'Le jour de restitution précède le jour de prise en charge.',
  'transports.field.noDay': 'Aucun jour pour l’instant',
  'transports.fill.legend': 'Comment remplir ceci',
  'transports.fill.manual': 'Saisir vous-même',
  'transports.fill.searchAgain': 'Chercher à nouveau',
  'transports.fill.search': 'Chercher des correspondances',
  'transports.chain.unsplit': 'Refaire un seul voyage',
  'transports.field.arrivalDayHint':
    'Un voyage qui arrive le lendemain matin le dit ici.',
  'transports.chain.splitHint':
    'Changement en route ? Notez chaque partie avec son propre numéro de service, quai, siège et horaires.',
  'transports.chain.split': 'Découper en tronçons',
  'transports.chain.stopNumber': 'arrêt {n}',
  'transports.chain.change': 'Correspondance {n}',
  'transports.chain.removeStation': 'Supprimer {label}',
  'transports.chain.findStation': 'Trouver un aéroport ou une gare',
  'transports.chain.findStationFor':
    'Trouver un aéroport ou une gare pour {label}',
  'transports.chain.findPlaceholder': 'CDG, Roissy, Paris…',
  'transports.chain.findEmpty':
    'Aucun résultat — saisissez l’arrêt vous-même ci-dessous.',
  'transports.chain.stopLabel': 'Arrêt',
  'transports.chain.stopPlaceholder': 'Paris Gare de Lyon',
  'transports.chain.timezoneHint': 'Sur quelle horloge se lit cet arrêt',
  'transports.chain.timezoneAt': 'Fuseau horaire à {label}',
  'transports.chain.timezonePlaceholder': 'Non précisé',
  'transports.chain.timezoneSearch': 'Tokyo, Lisbonne, UTC…',
  'transports.chain.acrossClocks': '{gap} entre deux horloges',
  'transports.chain.addStopAfter': 'Ajouter un arrêt après {label}',
  'transports.chain.servicePlaceholder': 'TGV 6215',
  'transports.chain.leaves': 'Départ de {label}',
  'transports.chain.reaches': 'Arrivée à {label}',
  'transports.chain.dayOfLeg': '{label} du tronçon {n}',
  'transports.chain.formError': 'Cette chaîne ne peut pas être enregistrée',
  'transports.chain.atCap':
    'Une chaîne contient au plus {max} tronçons — c’est une limite de ce qu’un enregistrement transporte, pas du nombre de correspondances d’un voyage.',
  'transports.chain.hint':
    'Ajoutez un arrêt sur n’importe quel tronçon pour noter un changement de train ; chaque tronçon garde son numéro, sa voie et son siège.',
  'transports.field.timezone': 'Fuseau horaire',
  'transports.field.platform': 'Voie',
  'transports.chain.legNumber': 'Tronçon {n}',
  'transports.chain.platform': 'Voie {value}',
  'transports.chain.seat': 'Siège {value}',
  'transports.chain.error.stopName':
    'Chaque arrêt a besoin d’un nom — c’est là que vous changez.',
  'transports.chain.error.stopNameLong':
    'Le nom d’un arrêt doit rester sous 200 caractères.',
  'transports.chain.error.timezone':
    'Choisissez un fuseau horaire dans la liste.',
  'transports.chain.error.tooManyLegs':
    'Une chaîne contient au plus {max} tronçons.',
  'transports.bookingRefFor': 'la référence de réservation de {title}',
  'transports.doorToDoor': 'Cela fait {gap} de porte à porte.',
  'transports.title.fromTo': '{operator} de {from} à {to}',
  'transports.title.from': '{operator} au départ de {from}',
  'transports.title.to': '{operator} vers {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Aucune heure à comparer',
  'transports.junction.unknown.detail':
    'Renseigne la date et l’heure des deux trajets, et cette correspondance sera vérifiée pour toi.',
  'transports.junction.impossible.headline':
    'Part {gap} avant l’arrivée du trajet précédent',
  'transports.junction.impossible.detail':
    '« {to} » part avant l’arrivée de « {from} » : impossible d’avoir les deux. Décale l’un des deux.',
  'transports.junction.tight.headline': '{gap} pour la correspondance',
  'transports.junction.tight.detail':
    'Pour {mode}, il faut d’ordinaire environ {required}. Là, c’est juste.',
  'transports.junction.tight.detailAt':
    'Pour {mode}, il faut d’ordinaire environ {required} à {place}. Là, c’est juste.',
  'transports.junction.ok.headline': '{gap} d’écart',
  'transports.junction.ok.detail':
    'Arrivée à {landing} mais le trajet suivant part de {boarding} — il faudra traverser.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Note partagée',
  'collab.note.toast.sharedBody':
    'Tout le monde sur le voyage la voit désormais.',
  'collab.note.toast.shareFailed': 'La note n’a pas été partagée',
  'collab.note.toast.updated': 'Note mise à jour',
  'collab.note.toast.updateFailed': 'La note n’a pas été mise à jour',
  'collab.note.dialog.editTitle': 'Modifier cette note',
  'collab.note.dialog.addTitle': 'Nouvelle note partagée',
  'collab.note.dialog.body':
    'Des restaurants conseillés, des règles de visa, le code de la porte — tout ce que le voyage entier doit retenir, au même endroit.',
  'collab.note.field.title': 'Titre',
  'collab.note.field.titlePlaceholder': 'Code de la porte',
  'collab.note.field.body': 'Contenu',
  'collab.note.field.bodyPlaceholder':
    '4821, puis la touche dièse. La boîte à clés est à gauche de la porte.',
  'collab.note.field.categoryHint':
    'Regroupe le tableau sous un filtre. Facultatif.',
  'collab.note.field.categoryPlaceholder': 'Logistique',
  'collab.note.field.pin': 'Épingler en haut du tableau',
  'collab.note.field.pinHint':
    'Les notes épinglées passent devant, quoi qu’on ajoute ensuite.',
  'collab.note.action.saving': 'Enregistrement de la note',
  'collab.note.action.save': 'Enregistrer la note',
  'collab.note.action.share': 'Partager la note',
  'collab.poll.toast.opened': 'Sondage ouvert',
  'collab.poll.toast.openedBody': 'Tout le monde sur le voyage peut voter.',
  'collab.poll.toast.openFailed': 'Le sondage n’a pas été ouvert',
  'collab.poll.dialog.addTitle': 'Nouveau sondage',
  'collab.poll.field.question': 'Question',
  'collab.poll.field.questionPlaceholder': 'Où mange-t-on le dernier soir ?',
  'collab.poll.field.optionsLegend': 'Choix',
  'collab.poll.field.option': 'Réponse {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Une autre réponse',
  'collab.poll.action.addOption': 'Ajouter une réponse',
  'collab.poll.action.removeOption': 'Supprimer la réponse {n}',
  'collab.poll.field.multi': 'Autoriser plusieurs choix',
  'collab.poll.field.multiHint':
    'Désactivé, c’est une voix par personne, et changer d’avis la déplace.',
  'collab.poll.action.opening': 'Ouverture du sondage',
  'collab.poll.action.open': 'Ouvrir le sondage',
  'collab.poll.error.tooFew':
    'Un sondage a besoin d’au moins deux choses entre lesquelles choisir.',
  'collab.poll.error.duplicate':
    'Deux réponses disent la même chose. Donne à chacune sa propre formulation.',
  'collab.presence.viewingNow': 'regardent en ce moment',
  'collab.presence.unnamed': 'Membre sans nom',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} onglet ouvert',
    many: '{name} — {count} onglets ouverts',
    other: '{name} — {count} onglets ouverts',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'D’accord',
  'collab.reaction.love': 'J’adore',
  'collab.reaction.funny': 'Drôle',
  'collab.reaction.celebrate': 'On fête',
  'collab.reaction.thanks': 'Merci',
  'collab.reaction.looking': 'Je regarde',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, toi compris',
  'collab.thread.today': 'Aujourd’hui',
  'collab.thread.emptyBody':
    'Tout le monde partage une seule discussion pour ce voyage. Les décisions prises ici restent avec le voyage au lieu de se disperser dans les discussions de groupe.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Lance la conversation',
  'collab.thread.loadOlder': 'Charger les messages précédents',
  'collab.thread.loadingOlder': 'Chargement des messages précédents',
  'collab.thread.loadOlderFailed':
    "Les messages précédents n'ont pas pu être chargés",
  'collab.thread.retry': 'Réessayer',
  'collab.thread.start': "C'est ici que commence la conversation",
  'collab.thread.loadedEarlier': {
    one: '{earlier} message précédent chargé',
    many: '{earlier} messages précédents chargés',
    other: '{earlier} messages précédents chargés',
  },
  'collab.thread.newFrom': 'Nouveau message de {name}',
  'collab.thread.newMany': {
    one: '{new} nouveau message',
    many: '{new} nouveaux messages',
    other: '{new} nouveaux messages',
  },
  'collab.toast.reactionFailed': 'La réaction n’a pas été enregistrée',
  'collab.toast.messageDeleted': 'Message supprimé',
  'collab.toast.deleteFailed': 'Le message n’a pas été supprimé',
  'collab.toast.notSent': 'Non envoyé',
  'collab.toast.notSentBody':
    'Le message n’a pas pu être envoyé. Réessaie dans un instant.',
  'collab.toast.messageUpdated': 'Message mis à jour',
  'collab.toast.editFailed': 'La modification n’a pas été enregistrée',
  'collab.message.deleteTitle': 'Supprimer ce message ?',
  'collab.message.deleteBody':
    'Le texte disparaît du fil. Les réponses gardent leur place.',
  'collab.message.delete': 'Supprimer le message',
  'collab.message.reply': 'Répondre',
  'collab.message.menuEdit': 'Modifier le message…',
  'collab.message.react': 'Réagir à ce message',
  'collab.message.edited': 'modifié',
  'collab.message.actionsFor': 'Actions pour le message de {name}',
  'collab.compose.editingYours': 'Tu modifies ton message',
  'collab.compose.replyingTo': 'Réponse à {name}',
  'collab.compose.cancelReply': 'Annuler la réponse',
  'collab.compose.cancelEdit': 'Annuler la modification',
  'collab.compose.placeholder': 'Écris au voyage',
  'collab.compose.placeholderText': 'Dis quelque chose au groupe…',
  'collab.compose.editPlaceholder': 'Modifier ton message',
  'collab.compose.editPlaceholderText': 'Change ce que tu as dit…',
  'collab.compose.send': 'Envoyer le message',
  'collab.compose.savingEdit': 'Enregistrement de la modification',
  'collab.compose.save': 'Enregistrer',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Appuie sur Entrée pour envoyer, Maj et Entrée pour une nouvelle ligne.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Appuie sur Échap pour annuler.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Utilise le bouton d’envoi pour envoyer le message.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Réessayer',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Tes modifications sont toujours dans le champ de texte. Vérifie ta connexion, puis réessaie.',
  'collab.hint.sends': 'envoie',
  'collab.hint.addsLine': 'ajoute une ligne',
  'collab.hint.cancels': 'annule',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Note supprimée',
  'collab.toast.noteRemoveFailed': 'La note n’a pas été supprimée',
  'collab.notes.empty.title': 'Aucune note partagée',
  'collab.notes.empty.body':
    'Des restaurants conseillés, des règles de visa, le code de la porte — tout ce que le voyage entier doit retenir.',
  'collab.notes.empty.action': 'Écris la première note',
  'collab.note.menu.edit': 'Modifier la note…',
  'collab.note.menu.unpin': 'Désépingler',
  'collab.note.menu.pin': 'Épingler en haut',
  'collab.note.remove': 'Supprimer la note',
  'collab.note.removeBody':
    'La note disparaît du tableau pour tout le monde sur le voyage.',
  'collab.note.new': 'Nouvelle note',
  'collab.poll.toast.voteFailed': 'Ta voix n’a pas été enregistrée',
  'collab.poll.toast.voteFailedBody': 'Le décompte reste inchangé.',
  'collab.poll.toast.closed': 'Sondage clos',
  'collab.poll.toast.closeFailed': 'Le sondage n’a pas été clos',
  'collab.poll.toast.removed': 'Sondage supprimé',
  'collab.poll.toast.removeFailed': 'Le sondage n’a pas été supprimé',
  'collab.polls.heading': 'Sondages',
  'collab.polls.empty.title': 'Aucun sondage ouvert',
  'collab.polls.empty.body':
    "Quand le groupe n'arrive pas à se décider sur un restaurant, mettez-le au vote et laissez la réponse se trancher d'elle-même.",
  'collab.polls.empty.action': 'Demander au groupe',
  'collab.poll.menu.close': 'Clore le sondage',
  'collab.poll.remove': 'Supprimer le sondage',
  'collab.poll.removeTitle': 'Supprimer ce sondage ?',
  'collab.poll.actionsFor': 'Actions pour le sondage « {question} »',
  'collab.badge.pinned': 'Épinglée',
  'collab.badge.closed': 'Clos',
  'collab.badge.open': 'Ouvert',
  'collab.badge.multi': 'Choix multiple',
  'collab.badge.leading': 'En tête',
  'collab.poll.removeBody': {
    one: '« {question} » et sa {count} voix disparaissent pour tout le monde.',
    many: '« {question} » et ses {count} voix disparaissent pour tout le monde.',
    other:
      '« {question} » et ses {count} voix disparaissent pour tout le monde.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} sur {count} voix',
    many: '{label} — {votes} sur {count} voix',
    other: '{label} — {votes} sur {count} voix',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} sur {count} voix, la tienne comprise',
    many: '{label} — {votes} sur {count} voix, la tienne comprise',
    other: '{label} — {votes} sur {count} voix, la tienne comprise',
  },
  'collab.poll.voteCount': {
    one: '{count} voix',
    many: '{count} voix',
    other: '{count} voix',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Impossible de charger les fichiers',
  'files.page.empty': 'Aucune pièce jointe pour le moment',
  'files.page.summary': '{files} · {size} pour ce voyage',
  'files.page.thisTrip': 'Ce voyage',
  'files.page.workspaceStorage': 'Stockage de l’espace de travail',
  'files.page.photosCaption': 'Images de ce voyage',
  'files.page.documents': 'Billets et reçus',
  'files.page.documentsCaption':
    'Prêts pour le contrôle aux frontières et la comptabilité',
  'files.count.filtered': '{shown} sur {total}',
  'files.storage.meter': '{used} sur {limit}',
  'files.storage.meterUnlimited': '{used} sur un espace illimité',
  'files.storage.ofLimit': 'sur {limit}',
  'files.storage.percentUsed': '{percent} % utilisés',
  'files.storage.unlimited': 'illimité',
  'files.error.missingTripFile': 'Ce fichier ne fait pas partie de ce voyage.',
  'files.error.missingCopy':
    'La copie enregistrée de ce fichier est introuvable.',
  'files.reject.empty':
    '« {name} » est vide, il n’y a donc rien à enregistrer.',
  'files.reject.tooLarge':
    '« {name} » fait {size}. Chaque fichier est limité à {limit}.',
  'files.reject.unsupportedType':
    'Le type de fichier de « {name} » n’est pas accepté dans cet espace de travail. Essayez un PDF, une image, un document ou un fichier de calendrier.',
  'files.reject.quota':
    'Il faut {size} pour stocker « {name} », mais il ne reste que {remaining} sur les {limit} de votre forfait. Supprimez un fichier ou passez à un forfait supérieur.',
  'files.count.attached': {
    one: '{count} fichier',
    many: '{count} fichiers',
    other: '{count} fichiers',
  },
  'files.kind.document': 'Document',
  'files.kind.photo': 'Photo',
  'files.kind.ticket': 'Billet',
  'files.kind.receipt': 'Reçu',
  'files.kind.map': 'Carte',
  'files.kind.other': 'Autre',
  'files.kindChoice.ticket': 'Billet ou laissez-passer',
  'files.kindChoice.map': 'Carte ou itinéraire',
  'files.toast.removed': 'Fichier supprimé',
  'files.toast.removeFailed': 'Le fichier n’a pas été supprimé',
  'files.toast.downloadFailed': 'Le téléchargement n’a pas démarré',
  'files.toast.gone': 'Le fichier n’est plus disponible dans cet onglet.',
  'files.toast.uploadFailed': 'L’envoi a échoué. Réessaie.',
  'files.toast.updated': 'Fichier mis à jour',
  'files.toast.updateFailed': 'Le fichier n’a pas été mis à jour',
  'files.storage.full': 'Cet espace de travail n’a plus de stockage',
  'files.storage.used':
    '{used} sur {limit} sont utilisés. Supprime un fichier ci-dessous, ou passe à une formule supérieure, avant d’ajouter autre chose.',
  'files.storage.perFile': 'jusqu’à {size} chacun',
  'files.action.add': 'Ajouter des fichiers',
  'files.action.choose': 'Choisir des fichiers',
  'files.action.upload': 'Envoyer les fichiers',
  'files.places.title': 'Fichier des lieux',
  'files.places.description':
    'Téléchargez les lieux de ce voyage en GeoJSON ou GPX. Le GPX contient uniquement les lieux avec des coordonnées valides ; le GeoJSON conserve tous les lieux.',
  'files.places.action': 'Télécharger les lieux (.geojson)',
  'files.places.gpxAction': 'Télécharger les lieux (.gpx)',
  'files.places.gpxDone':
    'GPX téléchargé. Lieux omis sans coordonnées valides : {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX téléchargé sans points de passage. Tous les lieux ont été omis faute de coordonnées valides : {formattedCount}.',
  'files.places.empty': 'Ajoutez des lieux à ce voyage pour les télécharger.',
  'files.places.error':
    'Impossible de préparer le fichier des lieux. Réessayez.',
  'files.places.pending': 'Préparation du fichier des lieux…',
  'files.places.done': 'Fichier des lieux téléchargé.',
  'files.calendar.live.action': 'Lien de calendrier actualisé',
  'files.calendar.live.title': 'Lien de calendrier actualisé',
  'files.calendar.warning':
    'Toute personne disposant de ce lien peut lire les lieux, horaires, adresses et notes de ce voyage sans compte. Protégez-le comme un mot de passe.',
  'files.calendar.enable.action': 'Créer un lien',
  'files.calendar.link.once':
    'Copie-le maintenant - nous ne l’affichons qu’une fois. Si tu le perds, crée un nouveau lien ; l’ancien cessera de fonctionner.',
  'files.calendar.link.address': 'Adresse du lien',
  'files.calendar.link.copy': 'Copier le lien',
  'files.calendar.link.copied': 'Lien copié',
  'files.calendar.link.copyFailed':
    'La copie a échoué. Sélectionnez l’adresse et copiez-la vous-même.',
  'files.calendar.link.open': 'Ouvrir dans votre application de calendrier',
  'files.calendar.link.google': 'Ajouter à Google Agenda',
  'files.calendar.link.outlook': 'Ajouter à Outlook',
  'files.calendar.link.done': 'Terminé',
  'files.calendar.link.stays':
    'Les numéros de confirmation, les prix et les fichiers restent dans planned.travel.',
  'files.calendar.freshness':
    'Les applications de calendrier peuvent mettre plusieurs heures, parfois davantage, à afficher une modification.',
  'files.calendar.state.on': 'Le lien de calendrier est actif',
  'files.calendar.state.lastFetched':
    'Un calendrier a consulté ce lien pour la dernière fois {when}',
  'files.calendar.state.neverFetched': 'Pas encore consulté',
  'files.calendar.rotate.action': 'Créer un nouveau lien',
  'files.calendar.rotate.confirmTitle': 'Créer un nouveau lien ?',
  'files.calendar.rotate.confirmBody':
    'L’ancien lien cesse de fonctionner maintenant. Les calendriers qui l’utilisent ne se mettent plus à jour tant que tu ne leur fournis pas le nouveau lien.',
  'files.calendar.rotate.busy': 'Création d’un nouveau lien…',
  'files.calendar.error.rotate':
    'Nous n’avons pas pu confirmer la création d’un nouveau lien. L’état actuel est affiché ci-dessous ; réessaie si nécessaire.',
  'files.calendar.rotate.confirm': 'Créer un nouveau lien',
  'files.calendar.off.action': 'Désactiver',
  'files.calendar.off.confirmTitle': 'Désactiver ce lien de calendrier ?',
  'files.calendar.off.confirmBody':
    'Le lien cessera immédiatement de fonctionner. Les calendriers conserveront les événements déjà reçus, mais ne les actualiseront plus.',
  'files.calendar.off.confirm': 'Désactiver',
  'files.calendar.off.busy': 'Désactivation…',
  'files.calendar.closeGuard.title': 'Fermer sans copier le lien ?',
  'files.calendar.closeGuard.body':
    'Nous ne pouvons pas l’afficher à nouveau. Vous devrez en créer un autre.',
  'files.calendar.closeGuard.confirm': 'Fermer quand même',
  'files.calendar.closeGuard.cancel': 'Garder ouvert',
  'files.calendar.error.enable':
    'La création du lien n’a pas pu être confirmée. Son état actuel figure ci-dessous. S’il est actif mais que vous ne l’avez jamais vu, désactivez-le et recréez-le.',
  'files.calendar.error.off':
    'La désactivation n’a pas pu être confirmée. Son état actuel figure ci-dessous ; réessayez si nécessaire.',
  'files.calendar.error.load':
    'Impossible de vérifier le lien de calendrier de ce voyage. Réessayez.',
  'files.calendar.retry': 'Réessayer',
  'files.calendar.off.confirmBodyUnused':
    'Ce lien n’a pas encore été utilisé. Il cessera immédiatement de fonctionner.',
  'files.calendar.link.fallback':
    'Si votre téléphone ne permet pas de l’ajouter, ouvrez cette page sur un ordinateur.',
  'files.calendar.link.newTab': 's’ouvre dans un nouvel onglet',
  'files.calendar.title': 'Calendrier',
  'files.calendar.description':
    'Ajoutez ce voyage à l’application de calendrier que vous utilisez déjà.',
  'files.calendar.download.action':
    'Télécharger le fichier de calendrier (.ics)',
  'files.calendar.download.hint':
    'Un instantané du voyage tel qu’il est maintenant. Il ne se met pas à jour.',
  'files.calendar.undated':
    'Ce voyage n’a pas encore de dates : seuls les réservations et les trajets datés apparaîtront.',
  'files.calendar.download.error':
    'Nous n’avons pas pu préparer le fichier. Réessayez.',
  'files.calendar.timesNote':
    'Les trajets avec fuseau horaire s’affichent au même instant partout. Tout le reste s’affiche à l’heure prévue sur l’horloge, où que soit votre calendrier.',
  'files.drop.active': 'Lâche pour envoyer',
  'files.drop.pasteHint': 'colle une image copiée ou une capture d’écran',
  'files.reject.blockedType':
    '« {name} » n’a pas été ajouté : les fichiers XML et SVG compressés ne sont pas conservés ici, par sécurité. Enregistre-le en PDF ou en image et ajoute plutôt cela.',
  'files.drop.idle': 'Fais glisser des fichiers ici',
  'files.empty.title': 'Aucun fichier sur ce voyage',
  'files.empty.body':
    'Tout ce que tu devrais autrement déterrer d’une boîte mail au comptoir d’enregistrement est ici, rattaché au voyage concerné.',
  'files.empty.hint':
    'Cartes d’embarquement, confirmations d’hôtel, billets, documents d’assurance et les reçus qui justifient tes dépenses.',
  'files.heading': 'Pièces jointes',
  'files.tableCaption': 'Fichiers rattachés à ce voyage',
  'files.menu.download': 'Télécharger',
  'files.menu.rename': 'Renommer et décrire…',
  'files.menu.remove': 'Supprimer le fichier',
  'files.remove.body':
    'Le fichier est effacé du stockage comme du voyage, et {size} se libèrent. C’est irréversible.',
  'files.queue.clear': 'Effacer les terminés',
  'files.column.file': 'Fichier',
  'files.column.size': 'Taille',
  'files.column.addedBy': 'Ajouté par',
  'files.column.when': 'Quand',
  'files.status.uploaded': 'Envoyé',
  'files.status.failed': 'Échoué',
  'files.status.cancelled': 'Annulé',
  'files.status.uploading': 'Envoi en cours',
  'files.status.waiting': 'En attente',
  'files.error.nameEmpty':
    'Un fichier a besoin d’un nom qui te permette de le retrouver.',
  'files.field.kindHint':
    'Décide sous quel filtre il se range et quel symbole il reçoit.',
  'files.field.kindAria': 'Type de fichier',
  'files.field.description': 'Description',
  'files.field.descriptionPlaceholder':
    'Police d’assurance — couvre tout le groupe, numéro de sinistre page 2.',
  'files.dialog.title': 'Détails du fichier',
  'files.action.saving': 'Enregistrement du fichier',
  'files.action.save': 'Enregistrer les détails',
  'files.queue.someFailed': {
    one: '{count} fichier n’a pas été envoyé. La raison est sur chaque ligne — rien d’autre dans le lot n’a été touché.',
    many: '{count} fichiers n’ont pas été envoyés. La raison est sur chaque ligne — rien d’autre dans le lot n’a été touché.',
    other:
      '{count} fichiers n’ont pas été envoyés. La raison est sur chaque ligne — rien d’autre dans le lot n’a été touché.',
  },

  'files.action.cancelUploadOf': 'Annuler l’envoi de {name}',
  'files.action.dismissOf': 'Masquer {name}',
  'files.status.downloadingOf': 'Téléchargement de {name}',
  'files.status.uploadingOf': 'Envoi de {name}',
  'files.status.uploadingCount': {
    one: 'Envoi de {count} fichier',
    many: 'Envoi de {count} fichiers',
    other: 'Envoi de {count} fichiers',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - généré le {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Exportation prête : {title}',
  'files.export.email.body': {
    one: 'Votre exportation de {title} est prête. Elle est conservée pendant {count} jour.',
    many: 'Votre exportation de {title} est prête. Elle est conservée pendant {count} jours.',
    other:
      'Votre exportation de {title} est prête. Elle est conservée pendant {count} jours.',
  },
  'files.export.email.action': 'Accéder à l’exportation',
  'files.export.email.text':
    '{body}\n\n{limit}\n\nAccéder à l’exportation : {url}',
  'files.export.limit': {
    one: 'Un voyage conserve son exportation la plus récente ({count}).',
    many: 'Un voyage conserve ses {count} exportations les plus récentes.',
    other: 'Un voyage conserve ses {count} exportations les plus récentes.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Exporter le voyage',
  'files.export.description':
    'Une copie imprimable du voyage : jours, étapes, réservations, transports et hébergements. Remettez-la à quelqu’un qui n’a pas de compte.',
  'files.export.kept': {
    one: 'Chaque exportation est conservée {count} jour.',
    many: 'Chaque exportation est conservée {count} jours.',
    other: 'Chaque exportation est conservée {count} jours.',
  },
  'files.export.empty.title': 'Aucune exportation pour l’instant',
  'files.export.empty.body':
    'Faites une copie imprimable du voyage pour l’envoyer à quelqu’un qui n’a pas de compte.',
  'files.export.empty.bodyViewer':
    'Le propriétaire ou un éditeur du voyage peut en faire une.',
  'files.export.format.pdf': 'Fichier PDF',
  'files.export.format.html': 'Page imprimable',
  'files.export.artifact': 'Exportation du voyage, {date}',
  'files.export.download': 'Télécharger',
  'files.export.downloadLabelPdf': 'Télécharger le PDF créé le {date}',
  'files.export.downloadLabelHtml':
    'Télécharger la page imprimable créée le {date}',
  'files.export.error.list': 'La liste des exportations n’a pas été chargée.',
  'files.export.retry': 'Réessayer',
  'files.export.error.missing':
    'Cette exportation n’est plus conservée. Exportez de nouveau le voyage.',
  'files.export.error.missingViewer': 'Cette exportation n’est plus conservée.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Envoi annulé.',
  'files.error.badAnswer':
    'Le serveur a renvoyé une réponse que ce navigateur n’a pas su lire.',
  'files.error.connection':
    'La connexion a lâché pendant l’envoi. Vérifie ton réseau et réessaie.',
  'files.error.timeout': 'L’envoi a expiré. Réessaie.',
  'files.error.refused': 'Le serveur a refusé l’envoi ({status}).',
  'files.error.downloadShape':
    'Le téléchargement est revenu sous une forme que nous ne pouvions pas enregistrer.',
  'files.error.downloadFailed': 'Le téléchargement a échoué ({status}).',
  'files.toast.uploadedOne': 'Fichier envoyé',
  'files.toast.uploadedManyBody': '{size} ajoutés à ce voyage.',
  'files.toast.failedOne': 'Ce fichier n’a pas été envoyé',
  'files.toast.failedManyBody': 'La file ci-dessous dit pourquoi pour chacun.',
  'files.error.tooMany': {
    one: 'On ne peut ajouter que {count} fichier à la fois, donc « {name} » a été laissé de côté. Remets-le tout seul.',
    many: 'On ne peut ajouter que {count} fichiers à la fois, donc « {name} » a été laissé de côté. Remets-le tout seul.',
    other:
      'On ne peut ajouter que {count} fichiers à la fois, donc « {name} » a été laissé de côté. Remets-le tout seul.',
  },
  'files.toast.uploadedMany': {
    one: '{count} fichier envoyé',
    many: '{count} fichiers envoyés',
    other: '{count} fichiers envoyés',
  },
  'files.toast.failedMany': {
    one: '{count} fichier n’a pas été envoyé',
    many: '{count} fichiers n’ont pas été envoyés',
    other: '{count} fichiers n’ont pas été envoyés',
  },

  'files.export.request': 'Exporter le voyage',
  'files.export.includeReferences': 'Inclure les codes de confirmation',
  'files.export.includeReferencesHint':
    'Ne cochez pas cette option si vous envoyez le fichier à une personne extérieure à votre espace.',
  'files.export.pending':
    'Votre export est en préparation. Vous pouvez quitter cette page ; il apparaîtra dans cette liste une fois prêt.',
  'files.export.slow':
    'Cela prend plus de temps que prévu. Le fichier apparaîtra ici quand il sera prêt. Sinon, relancez l’export.',
  'files.export.refresh': 'Actualiser',
  'files.export.ready': 'Votre export est prêt',
  'files.export.quota': {
    one: 'Le quota mensuel de cet espace, soit {count} exports, est épuisé. Le compteur repart le {date}.',
    many: 'Le quota mensuel de cet espace, soit {count} exports, est épuisé. Le compteur repart le {date}.',
    other:
      'Le quota mensuel de cet espace, soit {count} exports, est épuisé. Le compteur repart le {date}.',
  },
  'files.export.error.request': 'L’export n’a pas démarré',
  'files.export.error.requestBody':
    'Cette tentative n’a pas été comptabilisée. Réessayez dans un instant.',
  'files.export.doc.overview': 'Vue d’ensemble',
  'files.export.doc.timezone': 'Fuseau horaire',
  'files.export.doc.days': 'Jours',
  'files.export.doc.day': {
    one: 'Jour {count} - {date}',
    many: 'Jour {count} - {date}',
    other: 'Jour {count} - {date}',
  },
  'files.export.doc.dayUndated': {
    one: 'Jour {count}',
    many: 'Jour {count}',
    other: 'Jour {count}',
  },
  'files.export.doc.dayEmpty': 'Rien de prévu pour le moment.',
  'files.export.doc.reservations': 'Réservations',
  'files.export.doc.transport': 'Transports',
  'files.export.doc.reference': 'Réf. {code}',
  'files.export.doc.route': '{from} à {to}',
  'files.export.doc.stays': 'Nos hébergements',
  'files.export.doc.nights': {
    one: 'Nuits : {count}',
    many: 'Nuits : {count}',
    other: 'Nuits : {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Tous les jours ne tiennent pas dans un document. Les {count} premiers jours sont affichés.',
    many: 'Tous les jours ne tiennent pas dans un document. Les {count} premiers jours sont affichés.',
    other:
      'Tous les jours ne tiennent pas dans un document. Les {count} premiers jours sont affichés.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Affichage des {count} premiers éléments sur {total}.',
    many: 'Affichage des {count} premiers éléments sur {total}.',
    other: 'Affichage des {count} premiers éléments sur {total}.',
  },
  'files.export.notify': 'M’envoyer un e-mail dès que l’export est prêt',
  'files.export.viewer':
    'Seuls les propriétaires et les éditeurs peuvent créer un export. Vous pouvez télécharger ceux qui existent.',
  'files.export.jump': 'Aller aux exports',
  'files.export.fromLink': 'Depuis votre lien',
  'files.export.linkGone':
    'Cet export n’est plus conservé. Créez-en un nouveau ci-dessous.',
  'files.export.allowance': {
    one: '{used} export utilisés sur {count} ce mois-ci',
    many: '{used} exports utilisés sur {count} ce mois-ci',
    other: '{used} exports utilisés sur {count} ce mois-ci',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} export ce mois-ci',
    many: '{count} exports ce mois-ci',
    other: '{count} exports ce mois-ci',
  },
  'files.export.linkGoneViewer': 'Cette exportation n’est plus conservée.',
  'files.calendar.tab.trip': 'Ce voyage',
  'files.calendar.tab.workspace': 'Mes voyages',
  'files.calendar.workspace.warning':
    'Toute personne disposant de ce lien peut consulter sans compte les voyages non archivés auxquels vous participez dans cet espace : les {count} dont les dates de début sont les plus récentes. Les nouveaux voyages apparaissent automatiquement. Protégez-le comme un mot de passe.',
  'files.calendar.workspace.nameNote':
    'Ce lien apparaît dans votre calendrier sous le nom « planned.travel ». Renommez-le si vous en avez plusieurs.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Droits {year}',
  'vacay.allowance.daysLeft': {
    one: 'Restant : {value} jour',
    many: 'Restant : {value} jours',
    other: 'Restant : {value} jours',
  },
  'vacay.allowance.daysOver': {
    one: 'Dépassement de {value} jour',
    many: 'Dépassement de {value} jours',
    other: 'Dépassement de {value} jours',
  },
  'vacay.allowance.progress': 'Jours utilisés : {used} sur {total}',
  'vacay.allowance.tile.days': 'Jours',
  'vacay.allowance.tile.used': 'Utilisés',
  'vacay.allowance.tile.carried': 'Reportés',
  'vacay.allowance.tile.edit.days': 'Modifier les jours, actuellement {value}',
  'vacay.allowance.input.days': 'Vos droits pour {year}',
  'vacay.allowance.input.invalid': 'Saisissez un nombre entier de 0 à 365.',
  'vacay.allowance.save': 'Enregistrer',
  'vacay.allowance.cancel': 'Annuler',
  'vacay.allowance.saving': 'Enregistrement…',
  'vacay.allowance.default.hint':
    'Droits par défaut. Sélectionnez pour définir les vôtres.',
  'vacay.allowance.saved': 'Droits enregistrés.',
  'vacay.allowance.error.days': {
    one: 'Impossible d’enregistrer vos droits. {year} affiche toujours {value} jour.',
    many: 'Impossible d’enregistrer vos droits. {year} affiche toujours {value} jours.',
    other:
      'Impossible d’enregistrer vos droits. {year} affiche toujours {value} jours.',
  },
  'vacay.allowance.retry': 'Réessayer',
  'vacay.allowance.tile.edit.carried':
    'Modifier les jours reportés, actuellement {value}',
  'vacay.allowance.input.carried': 'Jours reportés sur {year}',
  'vacay.allowance.carried.from': 'Reportés de {year}',
  'vacay.allowance.carried.opening':
    'Repris d’avant {year}. Sélectionnez pour modifier.',
  'vacay.allowance.carried.off': 'Le report est désactivé',
  'vacay.allowance.carried.wholeDays':
    'Seuls les jours entiers sont reportés sur l’année suivante ; le demi-jour restant ne l’est pas.',
  'vacay.allowance.error.derived':
    'Les jours reportés de {year} sont désormais calculés à partir de {previousYear} ; ils ne peuvent donc plus être modifiés.',
  'vacay.allowance.error.carried': {
    one: 'Impossible d’enregistrer vos jours reportés. {year} affiche toujours {value} jour.',
    many: 'Impossible d’enregistrer vos jours reportés. {year} affiche toujours {value} jours.',
    other:
      'Impossible d’enregistrer vos jours reportés. {year} affiche toujours {value} jours.',
  },
  'vacay.allowance.superseded': {
    one: 'Les jours reportés de {year} sont désormais calculés à partir de {previousYear}. Vous aviez saisi {value} jour.',
    many: 'Les jours reportés de {year} sont désormais calculés à partir de {previousYear}. Vous aviez saisi {value} jours.',
    other:
      'Les jours reportés de {year} sont désormais calculés à partir de {previousYear}. Vous aviez saisi {value} jours.',
  },
  'vacay.pending.loading': 'Chargement',
  'vacay.error.title': 'Le planificateur de congés n’a pas pu se charger',
  'vacay.year.previous': 'Année précédente',
  'vacay.year.next': 'Année suivante',
  'vacay.settings.open': 'Paramètres du planning de congés',
  'vacay.settings.title': 'Paramètres du planning de congés',
  'vacay.settings.description':
    'Comment les jours non utilisés sont reportés et combien de jours vous avez par défaut.',
  'vacay.settings.carryOver':
    'Reporter les jours non utilisés sur l’année suivante',
  'vacay.settings.carryOver.hint':
    'En désactivant cette option, les jours reportés sont masqués, mais pas effacés.',
  'vacay.settings.defaultAllowance': 'Droits par défaut (jours par an)',
  'vacay.settings.defaultAllowance.hint':
    'S’applique aux années pour lesquelles vous n’avez pas défini vos propres droits.',
  'vacay.settings.save': 'Enregistrer les paramètres',
  'vacay.settings.cancel': 'Annuler',
  'vacay.settings.saved':
    'Les paramètres du planning de congés ont été enregistrés.',
  'vacay.settings.error':
    'Impossible d’enregistrer les paramètres du planning de congés. Rien n’a été modifié.',
  'collections.page.eyebrow': 'Collection de lieux',
  'collections.page.all': 'Tous',
  'collections.page.back': 'Toutes les collections',
  'collections.page.savedPlaces': {
    one: 'Lieux enregistrés : {count}',
    many: 'Lieux enregistrés : {count}',
    other: 'Lieux enregistrés : {count}',
  },
  'collections.page.loadErrorTitle': 'Impossible de charger cette collection',
  'collections.index.eyebrow': 'Lieux enregistrés',
  'collections.index.title': 'Collections',
  'collections.index.intro':
    'Gardez les lieux que vous trouvez avant de savoir à quel voyage ils appartiennent',
  'collections.index.collectionCount': {
    one: '{count} collection',
    many: '{count} collections',
    other: '{count} collections',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} lieu enregistré',
    many: '{count} lieux enregistrés',
    other: '{count} lieux enregistrés',
  },
  'collections.index.placeCount': {
    one: '{count} lieu',
    many: '{count} lieux',
    other: '{count} lieux',
  },
  'collections.index.emptyTitle': 'Aucune collection pour le moment',
  'collections.index.emptyBody':
    'Un restaurant conseillé par un ami, un hôtel vu dans un magazine, une randonnée que vous ferez un jour. Les collections gardent tout cela jusqu’à ce qu’un voyage en ait besoin.',
  'collections.index.countriesTitle': 'Où ils se trouvent',
  'collections.index.noCountriesTitle': 'Aucun pays pour le moment',
  'collections.index.noCountriesBody':
    'Les lieux enregistrés qui ont un pays apparaissent ici, les pays les plus représentés en premier.',
  'collections.index.loadErrorTitle': 'Impossible de charger vos collections',
  'collections.status.idea': 'Idée',
  'collections.status.shortlisted': 'Présélectionné',
  'collections.status.planned': 'Prévu',
  'collections.status.visited': 'Visité',
  'collections.status.rejected': 'Écarté',
  'collections.sharing.everyone': 'Tout le monde dans cet espace de travail',
  'collections.sharing.onlyYou': 'Vous uniquement',
  'collections.sharing.button': 'Modifier qui peut voir cette collection',
  'collections.sharing.title': 'Qui peut voir cette collection',
  'collections.sharing.everyone.body':
    'Les membres peuvent consulter la collection et ajouter, modifier et étiqueter des lieux. Le propriétaire ou un administrateur peut les retirer.',
  'collections.sharing.onlyYou.body':
    'Personne d’autre dans cet espace de travail ne peut voir cette collection ni ses lieux.',
  'collections.sharing.removers':
    'Seul le propriétaire ou un administrateur peut retirer des lieux ou supprimer la collection.',
  'collections.sharing.warning': {
    one: '{count} lieu enregistré par quelqu’un d’autre ne sera plus visible pour cette personne. Il réapparaîtra si vous partagez à nouveau.',
    many: '{count} de lieux enregistrés par d’autres personnes ne seront plus visibles pour elles. Ils réapparaîtront si vous partagez à nouveau.',
    other:
      '{count} lieux enregistrés par d’autres personnes ne seront plus visibles pour elles. Ils réapparaîtront si vous partagez à nouveau.',
  },
  'collections.sharing.save': 'Enregistrer',
  'collections.sharing.saved': 'Partage mis à jour.',
  'collections.sharing.failed':
    'Impossible de modifier qui peut voir cette collection. Rien n’a été changé.',
  'collections.sharing.unconfirmed':
    'Impossible de confirmer l’enregistrement. Vérifiez la collection avant de réessayer.',
  'collections.sharing.loadFailed':
    'Impossible de charger les paramètres de partage.',
  'collections.page.owner': 'Propriétaire : {name}',
  'collections.page.ownerLeft': 'Propriétaire : un ancien membre',
  'collections.empty.title': 'Aucun lieu enregistré pour le moment',
  'collections.empty.body':
    'Ajoutez un lieu vous-même, ou ajoutez des lieux depuis l’un de vos voyages.',
  'collections.fromTrip.button': 'Ajouter depuis un voyage',
  'collections.fromTrip.title': 'Ajouter des lieux depuis un voyage',
  'collections.fromTrip.loading': 'Chargement',
  'collections.fromTrip.tripsLoadFailed':
    'Nous n’avons pas pu charger vos voyages.',
  'collections.fromTrip.placesLoadFailed':
    'Nous n’avons pas pu charger les lieux de ce voyage.',
  'collections.fromTrip.noTrips':
    'Vous n’avez pas encore de voyage dont ajouter des lieux.',
  'collections.fromTrip.tripEmpty':
    'Ce voyage ne contient aucun lieu à ajouter.',
  'collections.fromTrip.back': 'Retour aux voyages',
  'collections.fromTrip.placesTitle': 'Lieux dans {trip}',
  'collections.fromTrip.alreadyIn': 'Déjà dans cette collection',
  'collections.fromTrip.addNone': 'Ajouter des lieux',
  'collections.fromTrip.noneTicked': 'Cochez les lieux à ajouter.',
  'collections.fromTrip.privateNote':
    'Ce voyage n’est pas partagé avec votre espace de travail : ses notes et descriptions ne sont donc pas copiées.',
  'collections.fromTrip.addedNone': 'Aucun lieu n’a été ajouté.',
  'collections.fromTrip.failed':
    'Nous n’avons pas pu ajouter ces lieux. Rien n’a été ajouté.',
  'collections.fromTrip.unconfirmed':
    'Nous n’avons pas pu confirmer l’ajout des lieux. Vérifiez la collection avant de réessayer.',
  'collections.saveTo.button': 'Enregistrer dans d’autres collections',
  'collections.saveTo.title': 'Enregistrer dans d’autres collections',
  'collections.saveTo.loadFailed':
    'Nous n’avons pas pu charger vos collections.',
  'collections.saveTo.empty':
    'Vous n’avez aucune autre collection où enregistrer ce lieu.',
  'collections.saveTo.alreadySaved': 'Déjà enregistré',
  'collections.saveTo.saveNone': 'Enregistrer',
  'collections.saveTo.noneChecked':
    'Choisissez les collections où enregistrer.',
  'collections.saveTo.failed':
    'Nous n’avons pas pu enregistrer ce lieu. Rien n’a été enregistré.',
  'collections.saveTo.unconfirmed':
    'Nous n’avons pas pu confirmer l’enregistrement du lieu. Vérifiez vos collections avant de réessayer.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} lieu',
    many: '{count} lieux',
    other: '{count} lieux',
  },
  'collections.fromTrip.capped': {
    one: '{count} sélectionné, le maximum à ajouter en une fois',
    many: '{count} sélectionnés, le maximum à ajouter en une fois',
    other: '{count} sélectionnés, le maximum à ajouter en une fois',
  },
  'collections.fromTrip.footer': {
    one: '{count} lieu sera ajouté',
    many: '{count} lieux seront ajoutés',
    other: '{count} lieux seront ajoutés',
  },
  'collections.fromTrip.add': {
    one: 'Ajouter {count} lieu',
    many: 'Ajouter {count} lieux',
    other: 'Ajouter {count} lieux',
  },
  'collections.fromTrip.added': {
    one: '{count} lieu ajouté.',
    many: '{count} lieux ajoutés.',
    other: '{count} lieux ajoutés.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} y était déjà.',
    many: '{count} y étaient déjà.',
    other: '{count} y étaient déjà.',
  },
  'collections.saveTo.cap': {
    one: 'Un lieu peut être enregistré dans {count} collection au maximum à la fois.',
    many: 'Un lieu peut être enregistré dans {count} collections au maximum à la fois.',
    other:
      'Un lieu peut être enregistré dans {count} collections au maximum à la fois.',
  },
  'collections.saveTo.save': {
    one: 'Enregistrer dans {count} collection',
    many: 'Enregistrer dans {count} collections',
    other: 'Enregistrer dans {count} collections',
  },
  'collections.saveTo.saved': {
    one: 'Enregistré dans {count} collection.',
    many: 'Enregistré dans {count} collections.',
    other: 'Enregistré dans {count} collections.',
  },
  'collections.bulk.region': 'Lieux sélectionnés',
  'collections.bulk.selected': {
    one: '{count} sélectionné',
    many: '{count} sélectionnés',
    other: '{count} sélectionnés',
  },
  'collections.bulk.select': 'Sélectionner {name}',
  'collections.bulk.cap': {
    one: '{count} sélectionné : c’est le maximum pour une action groupée.',
    many: '{count} sélectionnés : c’est le maximum pour une action groupée.',
    other: '{count} sélectionnés : c’est le maximum pour une action groupée.',
  },
  'collections.bulk.status': 'Définir le statut',
  'collections.bulk.label': 'Ajouter une étiquette',
  'collections.bulk.noLabels': 'Aucune étiquette pour le moment',
  'collections.bulk.labelFull': {
    one: '{count} lieu a déjà le nombre maximal d’étiquettes. Rien n’a été modifié.',
    many: '{count} lieux ont déjà le nombre maximal d’étiquettes. Rien n’a été modifié.',
    other:
      '{count} lieux ont déjà le nombre maximal d’étiquettes. Rien n’a été modifié.',
  },
  'collections.bulk.copy': 'Copier dans d’autres collections',
  'collections.bulk.remove': 'Retirer',
  'collections.bulk.clear': 'Effacer la sélection',
  'collections.bulk.removeConfirm': {
    one: 'Retirer {count} lieu de cette collection ? Cette action est irréversible.',
    many: 'Retirer {count} lieux de cette collection ? Cette action est irréversible.',
    other:
      'Retirer {count} lieux de cette collection ? Cette action est irréversible.',
  },
  'collections.bulk.removeConfirmButton': 'Retirer',
  'collections.bulk.removed': {
    one: '{count} lieu retiré.',
    many: '{count} lieux retirés.',
    other: '{count} lieux retirés.',
  },
  'collections.bulk.statusSet': {
    one: 'Statut de {count} lieu défini sur {status}.',
    many: 'Statut de {count} lieux défini sur {status}.',
    other: 'Statut de {count} lieux défini sur {status}.',
  },
  'collections.bulk.labelAdded': {
    one: 'Étiquette ajoutée à {count} lieu : {label}.',
    many: 'Étiquette ajoutée à {count} lieux : {label}.',
    other: 'Étiquette ajoutée à {count} lieux : {label}.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} lieu ne correspond plus à ce filtre.',
    many: '{count} lieux ne correspondent plus à ce filtre.',
    other: '{count} lieux ne correspondent plus à ce filtre.',
  },
  'collections.bulk.removeFailed':
    'Impossible de retirer ces lieux. Rien n’a été modifié. Vous pouvez réessayer.',
  'collections.bulk.statusFailed':
    'Impossible de modifier le statut. Rien n’a été modifié. Vous pouvez réessayer.',
  'collections.bulk.labelFailed':
    'Impossible d’ajouter l’étiquette. Rien n’a été modifié. Vous pouvez réessayer.',
  'collections.bulk.unconfirmed':
    'Impossible de confirmer le résultat. Vérifiez la collection avant de réessayer.',
  'collections.filtered.title': 'Rien ne correspond à ce filtre',
  'collections.filtered.body':
    'Essayez un autre statut ou retirez les étiquettes utilisées pour filtrer.',
  'collections.filtered.reset': 'Réinitialiser les filtres',
  'collections.filtered.showing': {
    one: 'Lieux enregistrés affichés : {count}',
    many: 'Lieux enregistrés affichés : {count}',
    other: 'Lieux enregistrés affichés : {count}',
  },
  'collections.map.label': 'Carte des lieux de cette collection',
  'collections.map.toggle': 'Carte',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Ajouter une position à {name}',
  'collections.map.openFailed': 'Nous n’avons pas pu ouvrir ce lieu.',
  'collections.list.showMore': 'Afficher plus',
  'collections.list.loading': 'Chargement d’autres lieux',
  'collections.list.retry': 'Réessayer',
  'collections.list.loadFailed': 'Nous n’avons pas pu charger d’autres lieux.',
  'collections.map.empty': {
    one: 'Lieux sans position pour l’instant : {count}',
    many: 'Lieux sans position pour l’instant : {count}',
    other: 'Lieux sans position pour l’instant : {count}',
  },
  'collections.map.partial': {
    one: 'Lieux absents de la carte : {count}',
    many: 'Lieux absents de la carte : {count}',
    other: 'Lieux absents de la carte : {count}',
  },
  'collections.map.truncated': {
    one: 'Premières épingles affichées : {count}',
    many: 'Premières épingles affichées : {count}',
    other: 'Premières épingles affichées : {count}',
  },
  'collections.list.loaded': {
    one: 'Lieux supplémentaires chargés : {count}',
    many: 'Lieux supplémentaires chargés : {count}',
    other: 'Lieux supplémentaires chargés : {count}',
  },
  'collections.filters.statusGroup': 'Filtrer par statut',
  'collections.labels.filterGroup': 'Filtrer par étiquette',
  'collections.labels.panel': 'Étiquettes de cette collection',
  'collections.filtered.hidden': {
    one: 'Lieux enregistrés masqués par le filtre : {count}',
    many: 'Lieux enregistrés masqués par le filtre : {count}',
    other: 'Lieux enregistrés masqués par le filtre : {count}',
  },
  'collections.labels.manage': 'Gérer les étiquettes',
  'collections.labels.count': {
    one: '{count} étiquette',
    many: '{count} d’étiquettes',
    other: '{count} étiquettes',
  },
  'collections.manager.title': 'Étiquettes',
  'collections.manager.description': {
    one: 'Regroupez les lieux de cette collection. Nombre maximal d’étiquettes par lieu : {count}.',
    many: 'Regroupez les lieux de cette collection. Nombre maximal d’étiquettes par lieu : {count}.',
    other:
      'Regroupez les lieux de cette collection. Nombre maximal d’étiquettes par lieu : {count}.',
  },
  'collections.manager.empty.title': 'Aucune étiquette pour le moment',
  'collections.manager.empty.body':
    'Une étiquette est un mot de votre choix, comme « brunch » ou « jour de pluie », que vous pouvez ajouter à n’importe quel lieu.',
  'collections.manager.name': 'Nom de l’étiquette',
  'collections.manager.colour': 'Couleur',
  'collections.manager.add': 'Ajouter une étiquette',
  'collections.manager.rename': 'Renommer {name}',
  'collections.manager.save': 'Enregistrer',
  'collections.manager.cancel': 'Annuler',
  'collections.manager.colourOf': 'Couleur de {name}',
  'collections.manager.duplicate':
    'Une étiquette portant ce nom existe déjà dans cette collection.',
  'collections.manager.limit': {
    one: 'Cette collection a déjà atteint le nombre maximal d’étiquettes : {count}.',
    many: 'Cette collection a déjà atteint le nombre maximal d’étiquettes : {count}.',
    other:
      'Cette collection a déjà atteint le nombre maximal d’étiquettes : {count}.',
  },
  'collections.manager.deleteLabel': 'Supprimer {name}',
  'collections.manager.deleteBody': {
    one: '{name} : lieux enregistrés portant cette étiquette : {count}. La supprimer la retirera de ces lieux ; les lieux sont conservés.',
    many: '{name} : lieux enregistrés portant cette étiquette : {count}. La supprimer la retirera de ces lieux ; les lieux sont conservés.',
    other:
      '{name} : lieux enregistrés portant cette étiquette : {count}. La supprimer la retirera de ces lieux ; les lieux sont conservés.',
  },
  'collections.manager.deleteConfirm': 'Supprimer l’étiquette',
  'collections.manager.deleteCancel': 'Conserver l’étiquette',
  'collections.manager.saved': 'Étiquette enregistrée',
  'collections.manager.deleted': 'Étiquette supprimée',
  'collections.manager.error':
    'Impossible de confirmer la modification de l’étiquette. Vérifiez les étiquettes avant de réessayer.',
  'collections.manager.retry': 'Réessayer',
  'collections.manager.nameRequired': 'Donnez un nom à l’étiquette.',
  'collections.manager.nameTooLong': {
    one: 'Longueur maximale du nom d’étiquette en caractères : {count}',
    many: 'Longueur maximale du nom d’étiquette en caractères : {count}',
    other: 'Longueur maximale du nom d’étiquette en caractères : {count}',
  },
  'collections.placeLabels.button': 'Étiquettes',
  'collections.placeLabels.trigger': 'Étiquettes de {place}',
  'collections.placeLabels.hiddenNow':
    '{place} ne correspond plus au filtre d’étiquettes et est masqué',
  'collections.placeLabels.none':
    'Aucune étiquette pour le moment. Créez-en une dans « Gérer les étiquettes ».',
  'collections.placeLabels.full': {
    one: 'Nombre maximal d’étiquettes par lieu : {count}.',
    many: 'Nombre maximal d’étiquettes par lieu : {count}.',
    other: 'Nombre maximal d’étiquettes par lieu : {count}.',
  },
  'collections.placeLabels.saved': 'Étiquettes de {place} mises à jour',
  'collections.placeLabels.error':
    'Impossible de confirmer les étiquettes de {place}. Vérifiez-les avant de réessayer.',
  'collections.placeLabels.retry': 'Réessayer',
  'collections.card.noLocation': 'Emplacement non renseigné',
  'collections.card.noPrice': 'Prix non renseigné',
  'collections.card.website': 'Site web',
  'collections.actions.trigger': 'Opérations pour {name}',
  'collections.actions.edit': 'Modifier les détails',
  'collections.actions.delete': 'Supprimer la collection…',
  'collections.edit.title': 'Modifier la collection',
  'collections.edit.name': 'Nom',
  'collections.edit.description': 'Description de la collection',
  'collections.edit.colour': 'Couleur',
  'collections.edit.submit': 'Enregistrer les modifications',
  'collections.edit.saving': 'Enregistrement',
  'collections.edit.cancel': 'Annuler',
  'collections.edit.saved': 'Collection mise à jour',
  'collections.edit.errorTitle': 'Enregistrement impossible',
  'collections.edit.error':
    'Impossible de confirmer l’enregistrement. Vérifiez la collection avant de réessayer.',
  'collections.edit.nameRequired': 'Donnez un nom à la collection.',
  'collections.edit.nameTooLong': {
    one: 'Longueur maximale du nom en caractères : {count}',
    many: 'Longueur maximale du nom en caractères : {count}',
    other: 'Longueur maximale du nom en caractères : {count}',
  },
  'collections.edit.currentColour': 'Couleur actuelle',
  'collections.discard.title': 'Abandonner vos modifications ?',
  'collections.discard.confirm': 'Abandonner',
  'collections.discard.keep': 'Continuer la modification',
  'collections.add.button': 'Ajouter un lieu',
  'collections.add.title': 'Ajouter un lieu',
  'collections.add.name': 'Nom',
  'collections.add.city': 'Ville',
  'collections.add.country': 'Pays',
  'collections.add.address': 'Adresse',
  'collections.add.website': 'Site web',
  'collections.add.phone': 'Téléphone',
  'collections.add.notes': 'Notes',
  'collections.add.price': 'Prix',
  'collections.add.currency': 'Devise',
  'collections.add.position': 'Position (facultatif)',
  'collections.add.position.hint':
    'Collez une position depuis une carte : les deux champs se remplissent.',
  'collections.add.latitude': 'Latitude',
  'collections.add.longitude': 'Longitude',
  'collections.add.position.pair':
    'Saisissez la latitude et la longitude, ou laissez les deux champs vides.',
  'collections.add.name.required': 'Saisissez un nom.',
  'collections.add.name.tooLong': {
    one: 'Utilisez {count} caractères ou moins.',
    many: 'Utilisez {count} caractères ou moins.',
    other: 'Utilisez {count} caractères ou moins.',
  },
  'collections.add.price.invalid': 'Saisissez un prix valide.',
  'collections.add.currency.required': 'Choisissez une devise pour ce prix.',
  'collections.add.website.invalid':
    'Saisissez une adresse web commençant par https://.',
  'collections.add.latitude.range':
    'La latitude doit être comprise entre -90 et 90.',
  'collections.add.longitude.range':
    'La longitude doit être comprise entre -180 et 180.',
  'collections.add.save': 'Enregistrer le lieu',
  'collections.add.saved': '{name} a été ajouté à cette collection.',
  'collections.add.failed':
    'Impossible d’enregistrer ce lieu. Vos saisies sont toujours là.',
  'collections.add.unconfirmed':
    'Impossible de confirmer que ce lieu a été enregistré. Vérifiez la collection avant de l’ajouter à nouveau.',
  'collections.sheet.close': 'Fermer',
  'collections.sheet.edit': 'Modifier',
  'collections.sheet.cancelEdit': 'Annuler la modification',
  'collections.sheet.remove': 'Retirer le lieu',
  'collections.sheet.removeHint':
    'Seul {owner} ou un administrateur peut retirer des lieux.',
  'collections.sheet.removeHintAdminOnly':
    'Seul un administrateur peut retirer des lieux.',
  'collections.sheet.save': 'Enregistrer les modifications',
  'collections.sheet.notes': 'Notes',
  'collections.sheet.noNotes': 'Aucune note pour l’instant',
  'collections.sheet.phone': 'Téléphone',
  'collections.sheet.website': 'Site web',
  'collections.sheet.savedBy': 'Enregistré par {name}',
  'collections.sheet.provenance': 'Enregistré depuis {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Enregistré depuis {trip}',
  'collections.sheet.provenance.unknown': 'Enregistré depuis un voyage',
  'collections.sheet.saved': 'Modifications enregistrées.',
  'collections.sheet.failed':
    'Impossible d’enregistrer vos modifications. Vos saisies sont toujours là.',
  'collections.sheet.unconfirmed':
    'Impossible de confirmer que vos modifications ont été enregistrées. Vérifiez le lieu avant de réessayer.',
  'collections.sheet.removeConfirm':
    'Retirer {name} de cette collection ? Cette action est irréversible.',
  'collections.sheet.removeConfirmButton': 'Retirer',
  'collections.sheet.removed': '{name} a été retiré de cette collection.',
  'collections.sheet.removeFailed':
    'Impossible de retirer ce lieu. Rien n’a été modifié.',
  'collections.sheet.removeUnconfirmed':
    'Impossible de confirmer que ce lieu a été retiré. Vérifiez la collection.',
  'collections.delete.title': 'Supprimer {name} ?',
  'collections.delete.loading': 'Chargement du contenu de la collection',
  'collections.delete.loadErrorTitle': 'Impossible de vérifier la collection',
  'collections.delete.loadError':
    'Impossible de lire la collection actuelle. Réessayez.',
  'collections.delete.retry': 'Réessayer',
  'collections.delete.places': {
    one: 'Lieux enregistrés : {count}',
    many: 'Lieux enregistrés : {count}',
    other: 'Lieux enregistrés : {count}',
  },
  'collections.delete.labels': {
    one: 'Étiquettes : {count}',
    many: 'Étiquettes : {count}',
    other: 'Étiquettes : {count}',
  },
  'collections.delete.irreversible':
    'Cette action est irréversible. Les lieux enregistrés et les étiquettes seront supprimés avec la collection. Les lieux de vos voyages resteront intacts.',
  'collections.delete.typeName':
    'Saisissez le nom de la collection pour la supprimer.',
  'collections.delete.nameLabel': 'Nom de la collection',
  'collections.delete.nameNeeded':
    'Cette collection contient désormais des lieux enregistrés. Saisissez son nom pour la supprimer.',
  'collections.delete.confirm': 'Supprimer la collection',
  'collections.delete.deleting': 'Suppression en cours',
  'collections.delete.cancel': 'Annuler',
  'collections.delete.deleted': 'Collection supprimée',
  'collections.delete.error':
    'Impossible de confirmer la suppression. Vérifiez la collection et réessayez.',
  'collections.statusPicker.trigger':
    '{place} : statut {status}. Modifier le statut',
  'collections.statusPicker.legend': 'Statut de {place}',
  'collections.statusPicker.saved': '{place} : statut défini sur {status}',
  'collections.statusPicker.hiddenNow':
    '{place} a désormais le statut {status} et le filtre le masque',
  'collections.statusPicker.error':
    'Impossible de confirmer le statut de {place}. Vérifiez-le avant de réessayer.',
  'collections.statusPicker.retry': 'Réessayer',

  'collections.edit.retry': 'Réessayer',
  'files.readOnly.title': 'Fichiers en lecture seule',
  'files.readOnly.role':
    'Seuls les propriétaires et les éditeurs du voyage peuvent ajouter, renommer ou supprimer des fichiers. Vous pouvez toujours les télécharger.',
  'files.readOnly.archived':
    'Ce voyage est archivé, les fichiers sont donc en lecture seule. Vous pouvez toujours les télécharger. Restaurez le voyage pour les modifier.',
  'lists.readOnly.role':
    'Vous pouvez consulter ces listes. Seuls le propriétaire du voyage et les éditeurs peuvent les modifier.',
  'lists.readOnly.archived':
    'Ce voyage est archivé, les listes sont donc en lecture seule. Restaurez le voyage pour les modifier.',
  'vacay.kind.vacation': 'Congé',
  'vacay.kind.half_day': 'Demi-journée de congé',
  'vacay.kind.sick': 'Maladie',
  'vacay.kind.remote': 'Télétravail',
  'vacay.kind.holiday': 'Jour férié',
  'vacay.kind.other': 'Autre',
  'vacay.kind.cost.full': 'Utilise 1 jour de votre quota',
  'vacay.kind.cost.half': 'Utilise une demi-journée de votre quota',
  'vacay.kind.cost.none': "N'utilise pas votre quota",
  'vacay.day.clear': 'Effacer ce jour',
  'vacay.day.choose': "Choisir un type d'absence",
  'vacay.day.retry': 'Réessayer',
  'vacay.day.title': 'Marquer le {date}',
  'vacay.day.cleared': '{date} effacé.',
  'vacay.day.saved': '{kind} : {date}.',
  'vacay.day.blocked.weekend':
    'Mes congés : les week-ends sont bloqués dans ce planning.',
  'vacay.day.blocked.company':
    'Mes congés : les jours de fermeture sont bloqués dans ce planning.',
  'vacay.day.failed':
    "Impossible d'enregistrer le {date}. La dernière entrée enregistrée est affichée.",
  'vacay.grid.empty': 'Aucun jour marqué en {year}',
  'vacay.grid.gesture': 'Sélectionnez un jour pour indiquer une absence.',
  'vacay.grid.today': "Aller à aujourd'hui",
  'vacay.grid.start': "Aller au début de l'année",
  'vacay.grid.help':
    'Les flèches changent de jour ou de semaine, Page précédente et suivante de mois, Début et Fin atteignent les limites de la semaine. Sélectionnez un jour pour le marquer.',
  'vacay.grid.others': 'Autres voyageurs absents : {value}',
  'vacay.legend.title': 'Légende',
  'vacay.legend.company': "Fermeture de l'entreprise",
  'vacay.legend.other': 'Autre personne absente',
  'vacay.legend.weekend': 'Week-end',
  'collections.leave.title': 'Quitter sans enregistrer ?',
  'collections.leave.body':
    'Les modifications de votre collection seront perdues.',
  'collections.leave.stay': 'Rester',
  'collections.leave.discard': 'Abandonner et quitter',
  'lists.page.error': 'Impossible de charger les listes',
  'lists.page.noItems': "Aucun élément pour l'instant",
  'lists.page.packedOf': '{done} sur {total} emballés',
  'lists.stat.packed': 'Emballés',
  'lists.stat.ofTotal': 'sur {total}',
  'lists.stat.nothingYet': "Rien sur les listes pour l'instant",
  'lists.stat.percentOfEverything': '{percent} du total',
  'lists.stat.lists': 'Listes',
  'lists.stat.sharedList': {
    one: '{count} liste partagée',
    many: '{count} listes partagées',
    other: '{count} listes partagées',
  },
  'lists.stat.packWeight': 'Poids du sac',
  'lists.stat.noWeights': 'Aucun poids enregistré',
  'lists.stat.heaviest': 'la plus lourde : {name}',
  'lists.stat.stillOpen': 'Encore ouverts',
  'lists.stat.everythingPacked': 'Tout est emballé',
  'lists.stat.waitingToBeTicked': 'Éléments à cocher',
  'lists.progress.everything': 'Tout, toutes listes confondues',
} satisfies TranslationOf<typeof En>

export default messages
