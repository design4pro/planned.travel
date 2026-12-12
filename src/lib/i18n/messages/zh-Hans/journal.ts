/**
 * The travel journal's copy, in zh-Hans.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **复数.** 简体中文只有 `other` 一个分支；照片用“张”，人用“位”。
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': '未设置',
  /* -------------------------------------------------- the journey page */
  'story.error': '无法加载这段旅程',
  'story.back': '所有旅程',
  'story.loading': '加载中',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': '记录',
  'figure.photos': '照片',
  'figure.dates': '日期',
  'figure.visibility': '可见范围',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': '这段旅程还没有记录',
  'entries.empty.body':
    '每条记录都是一个瞬间：一个日期、几行字、一个地点，以及你在那里拍下的照片。趁还记得那股气味，写下第一条。',
  'entry.new': '新建记录',
  'entry.edit': '编辑{name}',
  'entry.delete': '删除{name}',
  'entry.untitled': '无标题记录',
  'entry.move.up': '上移{name}',
  'entry.move.down': '下移{name}',
  'entry.move.done': '{name}现在是当天 {total} 条中的第 {position} 条。',
  'entry.move.failed': '未能移动{name}，请重试。',
  'entries.empty.readOnly': '这里还没有任何内容。',
  'composer.createTitle': '新建记录',
  'composer.editTitle': '编辑记录',
  'composer.description': '只有日期是必填项。',
  'composer.write': '撰写',
  'composer.preview': '预览',
  'composer.previewEmpty': '还没有可预览的内容。',
  'composer.save': '保存记录',
  'composer.cancel': '取消',
  'composer.saveError': '记录未能保存',
  'composer.photos': '照片',
  'composer.addPhotos': '添加照片',
  'composer.photoFormats':
    '支持 JPEG、PNG、WebP、AVIF、HEIC 或 GIF。GIF 会保存为静态图片。',
  'composer.photoUnsupported':
    '无法添加 {names}。请使用 JPEG、PNG、WebP、AVIF、HEIC 或 GIF。',
  'composer.removePhoto': '移除 {name}',
  'composer.photoRemoveError': '照片未移除',
  'composer.photosFailedTitle': '条目已保存，但部分照片未保存',
  'composer.photosFailed': '未上传：{names}。再次保存即可重试。',
  'composer.photoCaption': '照片 {position} 的说明',
  'composer.captionPlaceholder': '说明（可选）',
  'composer.photoAt': '照片 {position}',
  'composer.movePhotoEarlier': '将{name}前移',
  'composer.movePhotoLater': '将{name}后移',
  'composer.photoMoved': '已将{name}移到第 {position} 位（共 {total} 张）。',
  'composer.photoCover': '封面',
  'composer.photosArrangeError': '说明和照片顺序未保存',
  'composer.photoQuota': '此工作区已没有存储空间。',
  'field.date': '日期',
  'field.time': '时间',
  'field.title': '标题',
  'field.text': '正文',
  'field.textHint': '支持 Markdown：**粗体**、_斜体_、列表和链接。',
  'field.mood': '心情',
  'mood.none': '不选心情',
  'mood.radiant': '神采奕奕',
  'mood.calm': '平静',
  'mood.awed': '惊叹',
  'mood.weary': '疲惫',
  'mood.hungry': '饥饿',
  'discard.title': '要放弃更改吗？',
  'discard.body': '你在这里输入的内容尚未保存。',
  'discard.keep': '继续编辑',
  'discard.confirm': '放弃更改',
  'delete.title': '要删除这条记录吗？',
  'delete.body': '所有能阅读这本日记的人都将看不到它。此操作无法撤销。',
  'delete.placeBody':
    '关于此地点所写的内容（包括照片）将对所有人删除。地点仍保留在日记中。此操作无法撤销。',
  'delete.confirm': '删除记录',
  'delete.error': '记录未能删除',
  'entry.photos.count': {
    other: '{photos} 张照片',
  },
  'photo.untitled': '没有说明的照片',
  /* ---------------------------------------------------- the side panel */
  'side.label': '这段旅程',
  'side.status': '状态',
  'side.started': '开始',
  'side.ended': '结束',
  'moods.label': '心情',
  'authors.label': '记录者',
  'authors.count': {
    other: '{authors} 位',
  },
  'actions.trigger': '“{title}”的操作',
  'actions.archive': '归档',
  'actions.archiveHint': '将其收起。它仍计入你套餐的旅程上限。',
  'actions.restore': '恢复',
  'status.archived': '已归档',
  'status.archivedBody': '它仍计入你套餐的旅程上限。',
  'status.restored': '已恢复为草稿',
  'status.error': '未能更改。请重试。',
  'index.archived': {
    other: '已归档（{count}）',
  },
  'actions.edit': '编辑详情',
  'actions.delete': '删除...',
  'edit.title': '编辑日记',
  'edit.submit': '保存更改',
  'edit.saving': '正在保存',
  'edit.saved': '日记已更新',
  'edit.errorTitle': '无法保存',
  'edit.error': '未能保存。内容没有任何更改。',
  'edit.retry': '重试',
  'edit.cancel': '取消',
  'journalDelete.title': '删除{title}？',
  'journalDelete.entries': {
    other: '{count}条记录',
  },
  'journalDelete.places': {
    other: '{count}个地点',
  },
  'journalDelete.photos': {
    other: '{count}张照片',
  },
  'journalDelete.irreversible':
    '此操作无法撤销。如果以后可能还需要，请改为归档。',
  'journalDelete.typeTitle': '输入 {title} 以删除。',
  'journalDelete.confirm': '删除日记',
  'journalDelete.deleting': '正在删除',
  'journalDelete.deleted': '日记已删除',
  'journalDelete.error': '日记未能删除。没有移除任何内容。',
  'journalDelete.cancel': '取消',
  'journalDelete.loading': '正在加载日记内容',
  'journalDelete.loadErrorTitle': '无法检查日记',
  'journalDelete.loadError': '没有删除任何内容。请重试。',
  'journalDelete.retry': '重试',
  'journalDelete.titleLabel': '日记标题',
  'journalDelete.summary': '这本日记包含{entries}、{places}和{photos}。',
  'figure.places': '地点',
  'card.places': {
    other: '{count}个地点',
  },
  'trips.label': '旅程',
  'trips.empty.title': '这本日记尚未关联任何旅程',
  'trips.empty.body': '锚点是旅程中的一个地点，你可以围绕它写作。',
  'trips.import': '导入旅程中的地点',
  'trips.dialog.title': '导入旅程中的地点',
  'trips.dialog.description':
    '每个地点都会成为这本日记中的锚点。已在此处的地点会被跳过。',
  'trips.pick': '旅程',
  'trips.pickPlaceholder': '选择旅程',
  'trips.willAdd': {
    other: '将添加{count}个地点作为锚点；已在此处的会被跳过。',
  },
  'trips.audience.workspace': '此工作区中的所有人都能看到这些地点。',
  'trips.audience.trip': '所有能打开 {trip} 的人都能看到这些地点。',
  'trips.audience.owner': '只有你能看到这些地点。',
  'trips.audience.stays': '即使以后旅程被更改或删除，副本也会保留。',
  'trips.submit': '导入地点',
  'trips.importing': '正在导入',
  'trips.progress': {
    other: '目前已添加{count}个地点',
  },
  'trips.added': {
    other: '已添加{count}个地点',
  },
  'trips.partial': '已添加 {added}/{total}。请再次导入其余地点。',
  'trips.none': '该旅程的所有地点都已在此',
  'trips.error': '地点未导入。没有任何内容被重复添加。',
  'trips.cancel': '取消',
  'trips.loading': '正在加载你的旅程',
  'trips.loadErrorTitle': '无法加载你的旅程',
  'trips.loadError': '没有导入任何内容。请重试。',
  'trips.retry': '重试',
  'trips.noneToImport.title': '没有可导入的旅程',
  'trips.noneToImport.body': '私密旅程无法添加到他人可以阅读的日记中。',
} satisfies TranslationOf<typeof En>

export default messages
