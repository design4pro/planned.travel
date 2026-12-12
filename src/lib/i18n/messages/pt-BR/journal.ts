/**
 * The travel journal's copy, in pt-BR.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `many` · `other`; `many` só para números compactos grandes.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Não definido',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Não foi possível carregar esta jornada',
  'story.back': 'Todas as jornadas',
  'story.loading': 'Carregando',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Entradas',
  'figure.photos': 'Fotos',
  'figure.dates': 'Datas',
  'figure.visibility': 'Visibilidade',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Esta jornada ainda não tem entradas',
  'entries.empty.body':
    'Cada entrada é um momento: uma data, algumas linhas, um lugar e as fotos que você fez lá. Escreva a primeira enquanto ainda lembra o cheiro.',
  'entry.new': 'Nova entrada',
  'entry.edit': 'Editar {name}',
  'entry.delete': 'Excluir {name}',
  'entry.untitled': 'Entrada sem título',
  'entry.move.up': 'Mover {name} para cima',
  'entry.move.down': 'Mover {name} para baixo',
  'entry.move.done': '{name} agora é o número {position} de {total} neste dia.',
  'entry.move.failed': '{name} não foi movida. Tente novamente.',
  'entries.empty.readOnly': 'Nada foi escrito aqui ainda.',
  'composer.createTitle': 'Nova entrada',
  'composer.editTitle': 'Editar entrada',
  'composer.description': 'Só a data é obrigatória.',
  'composer.write': 'Escrever',
  'composer.preview': 'Pré-visualização',
  'composer.previewEmpty': 'Ainda não há nada para pré-visualizar.',
  'composer.save': 'Salvar entrada',
  'composer.cancel': 'Cancelar',
  'composer.saveError': 'A entrada não foi salva',
  'composer.photos': 'Fotos',
  'composer.addPhotos': 'Adicionar fotos',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC ou GIF. Um GIF é salvo como imagem estática.',
  'composer.photoUnsupported':
    'Não é possível adicionar {names}. Use JPEG, PNG, WebP, AVIF, HEIC ou GIF.',
  'composer.removePhoto': 'Remover {name}',
  'composer.photoRemoveError': 'A foto não foi removida',
  'composer.photosFailedTitle': 'A entrada foi salva, mas nem todas as fotos',
  'composer.photosFailed':
    'Não enviadas: {names}. Salve novamente para tentar outra vez.',
  'composer.photoCaption': 'Legenda da foto {position}',
  'composer.captionPlaceholder': 'Legenda (opcional)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': 'Mover {name} para antes',
  'composer.movePhotoLater': 'Mover {name} para depois',
  'composer.photoMoved': '{name} foi para a posição {position} de {total}.',
  'composer.photoCover': 'Capa',
  'composer.photosArrangeError':
    'As legendas e a ordem das fotos não foram salvas',
  'composer.photoQuota':
    'Não há mais espaço de armazenamento neste espaço de trabalho.',
  'field.date': 'Data',
  'field.time': 'Hora',
  'field.title': 'Título',
  'field.text': 'Texto',
  'field.textHint':
    'Markdown funciona: **negrito**, _itálico_, listas e links.',
  'field.mood': 'Humor',
  'mood.none': 'Sem humor',
  'mood.radiant': 'Radiante',
  'mood.calm': 'Em paz',
  'mood.awed': 'Maravilhado',
  'mood.weary': 'Cansado',
  'mood.hungry': 'Com fome',
  'discard.title': 'Descartar suas alterações?',
  'discard.body': 'O que você digitou aqui não foi salvo.',
  'discard.keep': 'Continuar editando',
  'discard.confirm': 'Descartar alterações',
  'delete.title': 'Excluir esta entrada?',
  'delete.body':
    'Ela será removida para todos que podem ler o diário. Não é possível desfazer.',
  'delete.placeBody':
    'O que foi escrito sobre este lugar, incluindo as fotos, será removido para todos. O lugar continua no diário. Não é possível desfazer.',
  'delete.confirm': 'Excluir entrada',
  'delete.error': 'A entrada não foi excluída',
  'entry.photos.count': {
    one: '{photos} foto',
    many: '{photos} fotos',
    other: '{photos} fotos',
  },
  'photo.untitled': 'Foto sem legenda',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Esta jornada',
  'side.status': 'Situação',
  'side.started': 'Início',
  'side.ended': 'Fim',
  'moods.label': 'Humores',
  'authors.label': 'Escrito por',
  'authors.count': {
    one: '{authors} autor',
    many: '{authors} autores',
    other: '{authors} autores',
  },
  'actions.trigger': 'Ações para {title}',
  'actions.archive': 'Arquivar',
  'actions.archiveHint':
    'Deixa a jornada de lado. Ela continua contando no limite de jornadas do seu plano.',
  'actions.restore': 'Restaurar',
  'status.archived': 'Arquivada',
  'status.archivedBody':
    'Ela continua contando no limite de jornadas do seu plano.',
  'status.restored': 'Restaurada como rascunho',
  'status.error': 'Não foi possível alterar. Tente novamente.',
  'index.archived': {
    one: 'Arquivadas ({count})',
    many: 'Arquivadas ({count})',
    other: 'Arquivadas ({count})',
  },
  'actions.edit': 'Editar detalhes',
  'actions.delete': 'Excluir...',
  'edit.title': 'Editar diário',
  'edit.submit': 'Salvar alterações',
  'edit.saving': 'Salvando',
  'edit.saved': 'Diário atualizado',
  'edit.errorTitle': 'Não foi possível salvar',
  'edit.error': 'Não foi salvo. Nada foi alterado.',
  'edit.retry': 'Tentar novamente',
  'edit.cancel': 'Cancelar',
  'journalDelete.title': 'Excluir {title}?',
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
    one: '{count} fotografia',
    many: '{count} fotografias',
    other: '{count} fotografias',
  },
  'journalDelete.irreversible':
    'Não é possível desfazer. Se talvez queira recuperá-lo, arquive-o.',
  'journalDelete.typeTitle': 'Digite {title} para excluí-lo.',
  'journalDelete.confirm': 'Excluir diário',
  'journalDelete.deleting': 'Excluindo',
  'journalDelete.deleted': 'Diário excluído',
  'journalDelete.error': 'O diário não foi excluído. Nada foi removido.',
  'journalDelete.cancel': 'Cancelar',
  'journalDelete.loading': 'Carregando o conteúdo do diário',
  'journalDelete.loadErrorTitle': 'Não foi possível verificar o diário',
  'journalDelete.loadError': 'Nada foi excluído. Tente novamente.',
  'journalDelete.retry': 'Tentar novamente',
  'journalDelete.titleLabel': 'Título do diário',
  'journalDelete.summary': 'Este diário contém {entries}, {places} e {photos}.',
  'figure.places': 'Lugares',
  'card.places': {
    one: '{count} lugar',
    many: '{count} lugares',
    other: '{count} lugares',
  },
  'trips.label': 'Viagens',
  'trips.empty.title': 'Este diário ainda não está ligado a uma viagem',
  'trips.empty.body':
    'Uma âncora é um lugar de uma viagem sobre o qual você pode escrever.',
  'trips.import': 'Importar lugares de uma viagem',
  'trips.dialog.title': 'Importar lugares de uma viagem',
  'trips.dialog.description':
    'Cada lugar vira uma âncora neste diário. Os que já estão aqui são ignorados.',
  'trips.pick': 'Viagem',
  'trips.pickPlaceholder': 'Escolha uma viagem',
  'trips.willAdd': {
    one: 'Adiciona {count} lugar como âncora; os que já estão aqui são ignorados.',
    many: 'Adiciona {count} lugares como âncoras; os que já estão aqui são ignorados.',
    other:
      'Adiciona {count} lugares como âncoras; os que já estão aqui são ignorados.',
  },
  'trips.audience.workspace':
    'Todas as pessoas deste espaço de trabalho verão estes lugares.',
  'trips.audience.trip':
    'Todas as pessoas que podem abrir {trip} verão estes lugares.',
  'trips.audience.owner': 'Somente você verá estes lugares.',
  'trips.audience.stays':
    'As cópias permanecem se a viagem for alterada ou excluída depois.',
  'trips.submit': 'Importar lugares',
  'trips.importing': 'Importando',
  'trips.progress': {
    one: '{count} lugar adicionado até agora',
    many: '{count} lugares adicionados até agora',
    other: '{count} lugares adicionados até agora',
  },
  'trips.added': {
    one: '{count} lugar adicionado',
    many: '{count} lugares adicionados',
    other: '{count} lugares adicionados',
  },
  'trips.partial':
    '{added} de {total} adicionados. Importe novamente para o restante.',
  'trips.none': 'Todos os lugares dessa viagem já estão aqui',
  'trips.error':
    'Os lugares não foram importados. Nada foi adicionado duas vezes.',
  'trips.cancel': 'Cancelar',
  'trips.loading': 'Carregando suas viagens',
  'trips.loadErrorTitle': 'Não foi possível carregar suas viagens',
  'trips.loadError': 'Nada foi importado. Tente novamente.',
  'trips.retry': 'Tentar novamente',
  'trips.noneToImport.title': 'Nenhuma viagem para importar',
  'trips.noneToImport.body':
    'Viagens privadas não podem ser adicionadas a um diário que outras pessoas podem ler.',
} satisfies TranslationOf<typeof En>

export default messages
