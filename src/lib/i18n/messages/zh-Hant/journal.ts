/**
 * The travel journal's copy, in zh-Hant.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **複數.** 繁體中文只有 `other` 一個分支；照片用「張」，人用「位」。
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': '未設定',
  /* -------------------------------------------------- the journey page */
  'story.error': '無法載入這段旅程',
  'story.back': '所有旅程',
  'story.loading': '載入中',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': '記錄',
  'figure.photos': '照片',
  'figure.dates': '日期',
  'figure.visibility': '可見範圍',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': '這段旅程還沒有記錄',
  'entries.empty.body':
    '每則記錄都是一個瞬間：一個日期、幾行字、一個地點，以及你在那裡拍下的照片。趁還記得那股氣味，寫下第一則。',
  'entry.new': '新增紀錄',
  'entry.edit': '編輯{name}',
  'entry.delete': '刪除{name}',
  'entry.untitled': '無標題紀錄',
  'entry.move.up': '上移{name}',
  'entry.move.down': '下移{name}',
  'entry.move.done': '{name}現在是當天 {total} 則中的第 {position} 則。',
  'entry.move.failed': '無法移動{name}，請再試一次。',
  'entries.empty.readOnly': '這裡還沒有任何內容。',
  'composer.createTitle': '新增紀錄',
  'composer.editTitle': '編輯紀錄',
  'composer.description': '只有日期是必填欄位。',
  'composer.write': '撰寫',
  'composer.preview': '預覽',
  'composer.previewEmpty': '還沒有可預覽的內容。',
  'composer.save': '儲存紀錄',
  'composer.cancel': '取消',
  'composer.saveError': '紀錄未能儲存',
  'composer.photos': '相片',
  'composer.addPhotos': '新增相片',
  'composer.photoFormats':
    '支援 JPEG、PNG、WebP、AVIF、HEIC 或 GIF。GIF 會儲存為靜態圖片。',
  'composer.photoUnsupported':
    '無法新增 {names}。請使用 JPEG、PNG、WebP、AVIF、HEIC 或 GIF。',
  'composer.removePhoto': '移除 {name}',
  'composer.photoRemoveError': '相片未移除',
  'composer.photosFailedTitle': '記錄已儲存，但部分相片未儲存',
  'composer.photosFailed': '未上傳：{names}。再次儲存即可重試。',
  'composer.photoCaption': '照片 {position} 的說明',
  'composer.captionPlaceholder': '說明（選填）',
  'composer.photoAt': '照片 {position}',
  'composer.movePhotoEarlier': '將{name}前移',
  'composer.movePhotoLater': '將{name}後移',
  'composer.photoMoved': '已將{name}移到第 {position} 位（共 {total} 張）。',
  'composer.photoCover': '封面',
  'composer.photosArrangeError': '說明和照片順序未儲存',
  'composer.photoQuota': '此工作區已沒有儲存空間。',
  'field.date': '日期',
  'field.time': '時間',
  'field.title': '標題',
  'field.text': '內文',
  'field.textHint': '支援 Markdown：**粗體**、_斜體_、清單和連結。',
  'field.mood': '心情',
  'mood.none': '不選心情',
  'mood.radiant': '神采奕奕',
  'mood.calm': '平靜',
  'mood.awed': '驚嘆',
  'mood.weary': '疲憊',
  'mood.hungry': '飢餓',
  'discard.title': '要捨棄變更嗎？',
  'discard.body': '你在這裡輸入的內容尚未儲存。',
  'discard.keep': '繼續編輯',
  'discard.confirm': '捨棄變更',
  'delete.title': '要刪除這則紀錄嗎？',
  'delete.body': '所有能閱讀這本日記的人都將看不到它。此操作無法復原。',
  'delete.placeBody':
    '關於此地點所寫的內容（包括照片）將對所有人刪除。地點仍保留在日記中。此操作無法復原。',
  'delete.confirm': '刪除紀錄',
  'delete.error': '紀錄未能刪除',
  'entry.photos.count': {
    other: '{photos} 張照片',
  },
  'photo.untitled': '沒有說明的照片',
  /* ---------------------------------------------------- the side panel */
  'side.label': '這段旅程',
  'side.status': '狀態',
  'side.started': '開始',
  'side.ended': '結束',
  'moods.label': '心情',
  'authors.label': '記錄者',
  'authors.count': {
    other: '{authors} 位',
  },
  'actions.trigger': '「{title}」的操作',
  'actions.archive': '封存',
  'actions.archiveHint': '將其收起。它仍計入你方案的旅程上限。',
  'actions.restore': '還原',
  'status.archived': '已封存',
  'status.archivedBody': '它仍計入你方案的旅程上限。',
  'status.restored': '已還原為草稿',
  'status.error': '無法變更。請再試一次。',
  'index.archived': {
    other: '已封存（{count}）',
  },
  'actions.edit': '編輯詳細資料',
  'actions.delete': '刪除...',
  'edit.title': '編輯日記',
  'edit.submit': '儲存變更',
  'edit.saving': '正在儲存',
  'edit.saved': '日記已更新',
  'edit.errorTitle': '無法儲存',
  'edit.error': '未能儲存。內容沒有任何變更。',
  'edit.retry': '再試一次',
  'edit.cancel': '取消',
  'journalDelete.title': '刪除{title}？',
  'journalDelete.entries': {
    other: '{count}則紀錄',
  },
  'journalDelete.places': {
    other: '{count}個地點',
  },
  'journalDelete.photos': {
    other: '{count}張照片',
  },
  'journalDelete.irreversible':
    '此操作無法復原。如果日後可能還需要，請改為封存。',
  'journalDelete.typeTitle': '輸入 {title} 以刪除。',
  'journalDelete.confirm': '刪除日記',
  'journalDelete.deleting': '正在刪除',
  'journalDelete.deleted': '日記已刪除',
  'journalDelete.error': '日記未能刪除。沒有移除任何內容。',
  'journalDelete.cancel': '取消',
  'journalDelete.loading': '正在載入日記內容',
  'journalDelete.loadErrorTitle': '無法檢查日記',
  'journalDelete.loadError': '沒有刪除任何內容。請再試一次。',
  'journalDelete.retry': '再試一次',
  'journalDelete.titleLabel': '日記標題',
  'journalDelete.summary': '這本日記包含{entries}、{places}和{photos}。',
  'figure.places': '地點',
  'card.places': {
    other: '{count}個地點',
  },
  'trips.label': '旅程',
  'trips.empty.title': '這本日記尚未連結任何旅程',
  'trips.empty.body': '錨點是旅程中的一個地點，你可以圍繞它寫作。',
  'trips.import': '匯入旅程中的地點',
  'trips.dialog.title': '匯入旅程中的地點',
  'trips.dialog.description':
    '每個地點都會成為這本日記中的錨點。已在此處的地點會略過。',
  'trips.pick': '旅程',
  'trips.pickPlaceholder': '選擇旅程',
  'trips.willAdd': {
    other: '將新增{count}個地點作為錨點；已在此處的會略過。',
  },
  'trips.audience.workspace': '此工作區中的所有人都能看到這些地點。',
  'trips.audience.trip': '所有能開啟 {trip} 的人都能看到這些地點。',
  'trips.audience.owner': '只有你能看到這些地點。',
  'trips.audience.stays': '即使日後旅程被變更或刪除，副本仍會保留。',
  'trips.submit': '匯入地點',
  'trips.importing': '正在匯入',
  'trips.progress': {
    other: '目前已新增{count}個地點',
  },
  'trips.added': {
    other: '已新增{count}個地點',
  },
  'trips.partial': '已新增 {added}/{total}。請再次匯入其餘地點。',
  'trips.none': '該旅程的所有地點都已在此',
  'trips.error': '地點未匯入。沒有任何內容重複新增。',
  'trips.cancel': '取消',
  'trips.loading': '正在載入你的旅程',
  'trips.loadErrorTitle': '無法載入你的旅程',
  'trips.loadError': '沒有匯入任何內容。請再試一次。',
  'trips.retry': '再試一次',
  'trips.noneToImport.title': '沒有可匯入的旅程',
  'trips.noneToImport.body': '私人旅程無法新增到他人可以閱讀的日記中。',
} satisfies TranslationOf<typeof En>

export default messages
