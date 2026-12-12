/**
 * The travel journal's copy, in es.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `many` · `other`; `many` solo para números compactos grandes.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Sin definir',
  /* -------------------------------------------------- the journey page */
  'story.error': 'No se pudo cargar este viaje',
  'story.back': 'Todos los viajes',
  'story.loading': 'Cargando',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Entradas',
  'figure.photos': 'Fotos',
  'figure.dates': 'Fechas',
  'figure.visibility': 'Visibilidad',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Este viaje aún no tiene entradas',
  'entries.empty.body':
    'Cada entrada es un momento: una fecha, unas líneas, un lugar y las fotos que hiciste allí. Escribe la primera mientras todavía recuerdas su olor.',
  'entry.new': 'Nueva entrada',
  'entry.edit': 'Editar {name}',
  'entry.delete': 'Eliminar {name}',
  'entry.untitled': 'Entrada sin título',
  'entry.move.up': 'Subir {name}',
  'entry.move.down': 'Bajar {name}',
  'entry.move.done':
    '{name} ahora es el número {position} de {total} de este día.',
  'entry.move.failed': 'No se ha movido {name}. Inténtalo de nuevo.',
  'entries.empty.readOnly': 'Aquí todavía no se ha escrito nada.',
  'composer.createTitle': 'Nueva entrada',
  'composer.editTitle': 'Editar entrada',
  'composer.description': 'Solo la fecha es obligatoria.',
  'composer.write': 'Escribir',
  'composer.preview': 'Vista previa',
  'composer.previewEmpty': 'Todavía no hay nada que previsualizar.',
  'composer.save': 'Guardar entrada',
  'composer.cancel': 'Cancelar',
  'composer.saveError': 'No se ha guardado la entrada',
  'composer.photos': 'Fotos',
  'composer.addPhotos': 'Añadir fotos',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC o GIF. Un GIF se guarda como imagen fija.',
  'composer.photoUnsupported':
    'No se puede añadir {names}. Usa JPEG, PNG, WebP, AVIF, HEIC o GIF.',
  'composer.removePhoto': 'Quitar {name}',
  'composer.photoRemoveError': 'No se ha quitado la foto',
  'composer.photosFailedTitle':
    'La entrada se ha guardado, pero no todas las fotos',
  'composer.photosFailed':
    'Sin subir: {names}. Guarda de nuevo para reintentarlo.',
  'composer.photoCaption': 'Pie de la foto {position}',
  'composer.captionPlaceholder': 'Pie de foto (opcional)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': 'Mover {name} antes',
  'composer.movePhotoLater': 'Mover {name} después',
  'composer.photoMoved':
    '{name} se ha movido a la posición {position} de {total}.',
  'composer.photoCover': 'Portada',
  'composer.photosArrangeError':
    'No se han guardado los pies ni el orden de las fotos',
  'composer.photoQuota':
    'No queda espacio de almacenamiento en este espacio de trabajo.',
  'field.date': 'Fecha',
  'field.time': 'Hora',
  'field.title': 'Título',
  'field.text': 'Texto',
  'field.textHint':
    'Puedes usar Markdown: **negrita**, _cursiva_, listas y enlaces.',
  'field.mood': 'Estado de ánimo',
  'mood.none': 'Sin estado de ánimo',
  'mood.radiant': 'Radiante',
  'mood.calm': 'En calma',
  'mood.awed': 'Maravillado',
  'mood.weary': 'Cansado',
  'mood.hungry': 'Con hambre',
  'discard.title': '¿Descartar los cambios?',
  'discard.body': 'Lo que has escrito aquí no se ha guardado.',
  'discard.keep': 'Seguir editando',
  'discard.confirm': 'Descartar cambios',
  'delete.title': '¿Eliminar esta entrada?',
  'delete.body':
    'Se eliminará para todas las personas que puedan leer el diario. No se puede deshacer.',
  'delete.placeBody':
    'Lo escrito sobre este lugar, fotos incluidas, se eliminará para todas las personas. El lugar se queda en el diario. No se puede deshacer.',
  'delete.confirm': 'Eliminar entrada',
  'delete.error': 'No se ha eliminado la entrada',
  'entry.photos.count': {
    one: '{photos} foto',
    many: '{photos} fotos',
    other: '{photos} fotos',
  },
  'photo.untitled': 'Foto sin pie',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Este viaje',
  'side.status': 'Estado',
  'side.started': 'Inicio',
  'side.ended': 'Fin',
  'moods.label': 'Estados de ánimo',
  'authors.label': 'Escrito por',
  'authors.count': {
    one: '{authors} autor',
    many: '{authors} autores',
    other: '{authors} autores',
  },
  'actions.trigger': 'Acciones para {title}',
  'actions.archive': 'Archivar',
  'actions.archiveHint':
    'Lo aparta. Sigue contando para el límite de viajes de tu plan.',
  'actions.restore': 'Restaurar',
  'status.archived': 'Archivado',
  'status.archivedBody': 'Sigue contando para el límite de viajes de tu plan.',
  'status.restored': 'Restaurado como borrador',
  'status.error': 'No se pudo cambiar. Inténtalo de nuevo.',
  'index.archived': {
    one: 'Archivados ({count})',
    many: 'Archivados ({count})',
    other: 'Archivados ({count})',
  },
  'actions.edit': 'Editar detalles',
  'actions.delete': 'Eliminar...',
  'edit.title': 'Editar diario',
  'edit.submit': 'Guardar cambios',
  'edit.saving': 'Guardando',
  'edit.saved': 'Diario actualizado',
  'edit.errorTitle': 'No se pudo guardar',
  'edit.error': 'No se guardó. No se ha cambiado nada.',
  'edit.retry': 'Intentar de nuevo',
  'edit.cancel': 'Cancelar',
  'journalDelete.title': '¿Eliminar {title}?',
  'journalDelete.entries': {
    one: '{count} entrada',
    many: '{count} entradas',
    other: '{count} entradas',
  },
  'journalDelete.places': {
    one: '{count} lugar',
    many: '{count} lugares',
    other: '{count} lugares',
  },
  'journalDelete.photos': {
    one: '{count} fotografía',
    many: '{count} fotografías',
    other: '{count} fotografías',
  },
  'journalDelete.irreversible':
    'No se puede deshacer. Si quizá quieras recuperarlo, archívalo.',
  'journalDelete.typeTitle': 'Escribe {title} para eliminarlo.',
  'journalDelete.confirm': 'Eliminar diario',
  'journalDelete.deleting': 'Eliminando',
  'journalDelete.deleted': 'Diario eliminado',
  'journalDelete.error': 'No se ha eliminado el diario. No se ha quitado nada.',
  'journalDelete.cancel': 'Cancelar',
  'journalDelete.loading': 'Cargando el contenido del diario',
  'journalDelete.loadErrorTitle': 'No se pudo comprobar el diario',
  'journalDelete.loadError': 'No se ha eliminado nada. Inténtalo de nuevo.',
  'journalDelete.retry': 'Intentar de nuevo',
  'journalDelete.titleLabel': 'Título del diario',
  'journalDelete.summary':
    'Este diario contiene {entries}, {places} y {photos}.',
  'figure.places': 'Lugares',
  'card.places': {
    one: '{count} lugar',
    many: '{count} lugares',
    other: '{count} lugares',
  },
  'trips.label': 'Viajes',
  'trips.empty.title': 'Este diario aún no está vinculado a ningún viaje',
  'trips.empty.body':
    'Un ancla es un lugar de un viaje sobre el que puedes escribir.',
  'trips.import': 'Importar lugares de un viaje',
  'trips.dialog.title': 'Importar lugares de un viaje',
  'trips.dialog.description':
    'Cada lugar se convierte en un ancla de este diario. Los que ya están se omiten.',
  'trips.pick': 'Viaje',
  'trips.pickPlaceholder': 'Elige un viaje',
  'trips.willAdd': {
    one: 'Añade {count} lugar como ancla; los que ya están se omiten.',
    many: 'Añade {count} lugares como anclas; los que ya están se omiten.',
    other: 'Añade {count} lugares como anclas; los que ya están se omiten.',
  },
  'trips.audience.workspace':
    'Todas las personas de este espacio de trabajo verán estos lugares.',
  'trips.audience.trip':
    'Todas las personas que puedan abrir {trip} verán estos lugares.',
  'trips.audience.owner': 'Solo tú verás estos lugares.',
  'trips.audience.stays':
    'Las copias se conservan si el viaje cambia o se elimina más adelante.',
  'trips.submit': 'Importar lugares',
  'trips.importing': 'Importando',
  'trips.progress': {
    one: '{count} lugar añadido hasta ahora',
    many: '{count} lugares añadidos hasta ahora',
    other: '{count} lugares añadidos hasta ahora',
  },
  'trips.added': {
    one: 'Se ha añadido {count} lugar',
    many: 'Se han añadido {count} lugares',
    other: 'Se han añadido {count} lugares',
  },
  'trips.partial':
    'Se han añadido {added} de {total}. Vuelve a importar para añadir el resto.',
  'trips.none': 'Todos los lugares de ese viaje ya están aquí',
  'trips.error':
    'No se han importado los lugares. No se ha añadido nada dos veces.',
  'trips.cancel': 'Cancelar',
  'trips.loading': 'Cargando tus viajes',
  'trips.loadErrorTitle': 'No se han podido cargar tus viajes',
  'trips.loadError': 'No se ha importado nada. Inténtalo de nuevo.',
  'trips.retry': 'Intentar de nuevo',
  'trips.noneToImport.title': 'No hay viajes que importar',
  'trips.noneToImport.body':
    'Los viajes privados no se pueden añadir a un diario que otras personas pueden leer.',
} satisfies TranslationOf<typeof En>

export default messages
