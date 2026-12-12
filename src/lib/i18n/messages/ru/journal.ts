/**
 * The travel journal's copy, in ru.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Множественное число.** `one` · `few` · `many` · `other`.
 * **Типографика.** Русский набирает кавычки «…».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Не задано',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Не удалось загрузить это путешествие',
  'story.back': 'Все путешествия',
  'story.loading': 'Загрузка',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Записи',
  'figure.photos': 'Фотографии',
  'figure.dates': 'Даты',
  'figure.visibility': 'Видимость',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'В этом путешествии пока нет записей',
  'entries.empty.body':
    'Каждая запись — это один момент: дата, несколько строк, место и снятые там фотографии. Напишите первую, пока ещё помните запах того дня.',
  'entry.new': 'Новая запись',
  'entry.edit': 'Изменить: {name}',
  'entry.delete': 'Удалить: {name}',
  'entry.untitled': 'Запись без названия',
  'entry.move.up': 'Переместить выше: {name}',
  'entry.move.down': 'Переместить ниже: {name}',
  'entry.move.done': '{name}: теперь {position}-я из {total} за этот день.',
  'entry.move.failed': '{name}: не удалось переместить. Повторите попытку.',
  'entries.empty.readOnly': 'Здесь пока ничего не написано.',
  'composer.createTitle': 'Новая запись',
  'composer.editTitle': 'Изменить запись',
  'composer.description': 'Обязательна только дата.',
  'composer.write': 'Текст',
  'composer.preview': 'Предпросмотр',
  'composer.previewEmpty': 'Пока нечего показывать.',
  'composer.save': 'Сохранить запись',
  'composer.cancel': 'Отмена',
  'composer.saveError': 'Запись не сохранена',
  'composer.photos': 'Фотографии',
  'composer.addPhotos': 'Добавить фото',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC или GIF. GIF сохраняется как неподвижное изображение.',
  'composer.photoUnsupported':
    'Нельзя добавить: {names}. Используйте JPEG, PNG, WebP, AVIF, HEIC или GIF.',
  'composer.removePhoto': 'Удалить {name}',
  'composer.photoRemoveError': 'Фотография не удалена',
  'composer.photosFailedTitle': 'Запись сохранена, но не все фотографии',
  'composer.photosFailed':
    'Не загружены: {names}. Сохраните ещё раз, чтобы повторить.',
  'composer.photoCaption': 'Подпись к фото {position}',
  'composer.captionPlaceholder': 'Подпись (необязательно)',
  'composer.photoAt': 'Фото {position}',
  'composer.movePhotoEarlier': 'Переместить «{name}» раньше',
  'composer.movePhotoLater': 'Переместить «{name}» позже',
  'composer.photoMoved': '«{name}»: новая позиция {position} из {total}.',
  'composer.photoCover': 'Обложка',
  'composer.photosArrangeError': 'Подписи и порядок фото не сохранены',
  'composer.photoQuota': 'В этом рабочем пространстве не осталось места.',
  'field.date': 'Дата',
  'field.time': 'Время',
  'field.title': 'Заголовок',
  'field.text': 'Текст записи',
  'field.textHint':
    'Поддерживается Markdown: **жирный**, _курсив_, списки и ссылки.',
  'field.mood': 'Настроение',
  'mood.none': 'Без настроения',
  'mood.radiant': 'Сияющее',
  'mood.calm': 'Спокойное',
  'mood.awed': 'Восхищённое',
  'mood.weary': 'Усталое',
  'mood.hungry': 'Голодное',
  'discard.title': 'Отменить изменения?',
  'discard.body': 'То, что вы здесь набрали, не сохранено.',
  'discard.keep': 'Продолжить редактирование',
  'discard.confirm': 'Отменить изменения',
  'delete.title': 'Удалить эту запись?',
  'delete.body':
    'Она исчезнет для всех, кто может читать дневник. Это действие нельзя отменить.',
  'delete.placeBody':
    'Всё, что написано об этом месте, включая фотографии, исчезнет для всех. Само место останется в дневнике. Это действие нельзя отменить.',
  'delete.confirm': 'Удалить запись',
  'delete.error': 'Запись не удалена',
  'entry.photos.count': {
    one: '{photos} фотография',
    few: '{photos} фотографии',
    many: '{photos} фотографий',
    other: '{photos} фотографии',
  },
  'photo.untitled': 'Фотография без подписи',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Это путешествие',
  'side.status': 'Статус',
  'side.started': 'Начало',
  'side.ended': 'Окончание',
  'moods.label': 'Настроения',
  'authors.label': 'Авторы',
  'authors.count': {
    one: '{authors} автор',
    few: '{authors} автора',
    many: '{authors} авторов',
    other: '{authors} автора',
  },
  'actions.trigger': 'Действия: {title}',
  'actions.archive': 'Архивировать',
  'actions.archiveHint':
    'Убирает в сторону. Оно по-прежнему учитывается в лимите путешествий вашего тарифа.',
  'actions.restore': 'Восстановить',
  'status.archived': 'В архиве',
  'status.archivedBody':
    'Оно по-прежнему учитывается в лимите путешествий вашего тарифа.',
  'status.restored': 'Восстановлено как черновик',
  'status.error': 'Изменить не удалось. Попробуйте ещё раз.',
  'index.archived': {
    one: 'В архиве ({count})',
    few: 'В архиве ({count})',
    many: 'В архиве ({count})',
    other: 'В архиве ({count})',
  },
  'actions.edit': 'Изменить данные',
  'actions.delete': 'Удалить...',
  'edit.title': 'Изменить дневник',
  'edit.submit': 'Сохранить изменения',
  'edit.saving': 'Сохранение',
  'edit.saved': 'Дневник обновлён',
  'edit.errorTitle': 'Не удалось сохранить',
  'edit.error': 'Сохранить не удалось. Ничего не изменено.',
  'edit.retry': 'Повторить',
  'edit.cancel': 'Отмена',
  'journalDelete.title': 'Удалить {title}?',
  'journalDelete.entries': {
    one: '{count} запись',
    few: '{count} записи',
    many: '{count} записей',
    other: '{count} записи',
  },
  'journalDelete.places': {
    one: '{count} место',
    few: '{count} места',
    many: '{count} мест',
    other: '{count} места',
  },
  'journalDelete.photos': {
    one: '{count} фотография',
    few: '{count} фотографии',
    many: '{count} фотографий',
    other: '{count} фотографии',
  },
  'journalDelete.irreversible':
    'Это действие нельзя отменить. Если дневник ещё может понадобиться, отправьте его в архив.',
  'journalDelete.typeTitle': 'Чтобы удалить, введите {title}.',
  'journalDelete.confirm': 'Удалить дневник',
  'journalDelete.deleting': 'Удаление',
  'journalDelete.deleted': 'Дневник удалён',
  'journalDelete.error': 'Дневник не удалён. Ничего не было удалено.',
  'journalDelete.cancel': 'Отмена',
  'journalDelete.loading': 'Загрузка содержимого дневника',
  'journalDelete.loadErrorTitle': 'Не удалось проверить дневник',
  'journalDelete.loadError': 'Ничего не удалено. Попробуйте ещё раз.',
  'journalDelete.retry': 'Повторить',
  'journalDelete.titleLabel': 'Название дневника',
  'journalDelete.summary':
    'Содержимое дневника: {entries}, {places} и {photos}.',
  'figure.places': 'Места',
  'card.places': {
    one: '{count} место',
    few: '{count} места',
    many: '{count} мест',
    other: '{count} места',
  },
  'trips.label': 'Путешествия',
  'trips.empty.title': 'Этот дневник ещё не связан с путешествием',
  'trips.empty.body':
    'Якорь — это место из путешествия, о котором можно написать.',
  'trips.import': 'Импортировать места из путешествия',
  'trips.dialog.title': 'Импортировать места из путешествия',
  'trips.dialog.description':
    'Каждое место станет якорем в этом дневнике. Уже добавленные будут пропущены.',
  'trips.pick': 'Путешествие',
  'trips.pickPlaceholder': 'Выберите путешествие',
  'trips.willAdd': {
    one: 'Добавит {count} место как якорь; уже добавленные будут пропущены.',
    few: 'Добавит {count} места как якоря; уже добавленные будут пропущены.',
    many: 'Добавит {count} мест как якоря; уже добавленные будут пропущены.',
    other: 'Добавит {count} места как якоря; уже добавленные будут пропущены.',
  },
  'trips.audience.workspace':
    'Эти места увидят все в этом рабочем пространстве.',
  'trips.audience.trip': 'Эти места увидят все, кто может открыть {trip}.',
  'trips.audience.owner': 'Эти места увидите только вы.',
  'trips.audience.stays':
    'Копии останутся, даже если путешествие позже изменят или удалят.',
  'trips.submit': 'Импортировать места',
  'trips.importing': 'Импорт',
  'trips.progress': {
    one: 'Пока добавлено {count} место',
    few: 'Пока добавлено {count} места',
    many: 'Пока добавлено {count} мест',
    other: 'Пока добавлено {count} места',
  },
  'trips.added': {
    one: 'Добавлено {count} место',
    few: 'Добавлено {count} места',
    many: 'Добавлено {count} мест',
    other: 'Добавлено {count} места',
  },
  'trips.partial':
    'Добавлено {added} из {total}. Повторите импорт, чтобы добавить остальные.',
  'trips.none': 'Все места этого путешествия уже здесь',
  'trips.error': 'Места не импортированы. Ничего не добавлено дважды.',
  'trips.cancel': 'Отмена',
  'trips.loading': 'Загрузка ваших путешествий',
  'trips.loadErrorTitle': 'Не удалось загрузить путешествия',
  'trips.loadError': 'Ничего не импортировано. Попробуйте ещё раз.',
  'trips.retry': 'Повторить',
  'trips.noneToImport.title': 'Нет путешествий для импорта',
  'trips.noneToImport.body':
    'Закрытые путешествия нельзя добавить в дневник, который могут читать другие.',
} satisfies TranslationOf<typeof En>

export default messages
