/**
 * The travel journal's copy, in ja.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **複数形.** 日本語は `other` の一分岐のみ。枚数と人数は助数詞を伴う。
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': '未設定',
  /* -------------------------------------------------- the journey page */
  'story.error': 'この旅を読み込めませんでした',
  'story.back': 'すべての旅',
  'story.loading': '読み込み中',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': '記録',
  'figure.photos': '写真',
  'figure.dates': '日付',
  'figure.visibility': '公開範囲',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'この旅にはまだ記録がありません',
  'entries.empty.body':
    '記録はひとつの瞬間です。日付、数行の言葉、場所、そこで撮った写真。匂いを覚えているうちに、最初の一つを書いてください。',
  'entry.new': '新しい記録',
  'entry.edit': '{name}を編集',
  'entry.delete': '{name}を削除',
  'entry.untitled': '無題の記録',
  'entry.move.up': '{name}を上へ移動',
  'entry.move.down': '{name}を下へ移動',
  'entry.move.done': '{name}はこの日の{total}件中{position}番目になりました。',
  'entry.move.failed': '{name}を移動できませんでした。もう一度お試しください。',
  'entries.empty.readOnly': 'ここにはまだ何も書かれていません。',
  'composer.createTitle': '新しい記録',
  'composer.editTitle': '記録を編集',
  'composer.description': '必須なのは日付だけです。',
  'composer.write': '入力',
  'composer.preview': 'プレビュー',
  'composer.previewEmpty': 'プレビューする内容はまだありません。',
  'composer.save': '記録を保存',
  'composer.cancel': 'キャンセル',
  'composer.saveError': '記録を保存できませんでした',
  'composer.photos': '写真',
  'composer.addPhotos': '写真を追加',
  'composer.photoFormats':
    'JPEG、PNG、WebP、AVIF、HEIC、GIF に対応しています。GIF は静止画として保存されます。',
  'composer.photoUnsupported':
    '{names} は追加できません。JPEG、PNG、WebP、AVIF、HEIC、GIF を使ってください。',
  'composer.removePhoto': '{name} を削除',
  'composer.photoRemoveError': '写真は削除されませんでした',
  'composer.photosFailedTitle':
    '記録は保存されましたが、一部の写真は保存されていません',
  'composer.photosFailed':
    'アップロードできませんでした: {names}。もう一度保存すると再試行します。',
  'composer.photoCaption': '写真{position}のキャプション',
  'composer.captionPlaceholder': 'キャプション（任意）',
  'composer.photoAt': '写真{position}',
  'composer.movePhotoEarlier': '{name}を前へ移動',
  'composer.movePhotoLater': '{name}を後ろへ移動',
  'composer.photoMoved': '{name}を{total}件中{position}番目に移動しました。',
  'composer.photoCover': 'カバー',
  'composer.photosArrangeError':
    'キャプションと写真の順序は保存されませんでした',
  'composer.photoQuota': 'このワークスペースには空き容量がありません。',
  'field.date': '日付',
  'field.time': '時刻',
  'field.title': 'タイトル',
  'field.text': '本文',
  'field.textHint': 'Markdownが使えます：**太字**、_斜体_、リスト、リンク。',
  'field.mood': '気分',
  'mood.none': '気分なし',
  'mood.radiant': '晴れやか',
  'mood.calm': '穏やか',
  'mood.awed': '感動',
  'mood.weary': 'くたくた',
  'mood.hungry': 'はらぺこ',
  'discard.title': '変更を破棄しますか？',
  'discard.body': '入力した内容は保存されていません。',
  'discard.keep': '編集を続ける',
  'discard.confirm': '変更を破棄',
  'delete.title': 'この記録を削除しますか？',
  'delete.body':
    '日記を読めるすべての人から削除されます。元に戻すことはできません。',
  'delete.placeBody':
    'この場所について書かれた内容は、写真も含めてすべての人から削除されます。場所は日記に残ります。元に戻すことはできません。',
  'delete.confirm': '記録を削除',
  'delete.error': '記録を削除できませんでした',
  'entry.photos.count': {
    other: '写真{photos}枚',
  },
  'photo.untitled': 'キャプションのない写真',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'この旅',
  'side.status': '状態',
  'side.started': '開始',
  'side.ended': '終了',
  'moods.label': '気分',
  'authors.label': '書いた人',
  'authors.count': {
    other: '{authors}人',
  },
  'actions.trigger': '「{title}」の操作',
  'actions.archive': 'アーカイブ',
  'actions.archiveHint':
    'しまっておきます。プランの旅の上限には引き続き数えられます。',
  'actions.restore': '復元',
  'status.archived': 'アーカイブしました',
  'status.archivedBody': 'プランの旅の上限には引き続き数えられます。',
  'status.restored': '下書きとして復元しました',
  'status.error': '変更できませんでした。もう一度お試しください。',
  'index.archived': {
    other: 'アーカイブ済み（{count}）',
  },
  'actions.edit': '詳細を編集',
  'actions.delete': '削除...',
  'edit.title': '日記を編集',
  'edit.submit': '変更を保存',
  'edit.saving': '保存中',
  'edit.saved': '日記を更新しました',
  'edit.errorTitle': '保存できませんでした',
  'edit.error': '保存できませんでした。何も変更されていません。',
  'edit.retry': 'もう一度試す',
  'edit.cancel': 'キャンセル',
  'journalDelete.title': '{title}を削除しますか？',
  'journalDelete.entries': {
    other: '記録{count}件',
  },
  'journalDelete.places': {
    other: '場所{count}件',
  },
  'journalDelete.photos': {
    other: '写真{count}枚',
  },
  'journalDelete.irreversible':
    '元に戻すことはできません。後で必要になる可能性があれば、アーカイブしてください。',
  'journalDelete.typeTitle': '削除するには {title} と入力してください。',
  'journalDelete.confirm': '日記を削除',
  'journalDelete.deleting': '削除中',
  'journalDelete.deleted': '日記を削除しました',
  'journalDelete.error': '日記を削除できませんでした。何も削除されていません。',
  'journalDelete.cancel': 'キャンセル',
  'journalDelete.loading': '日記の内容を読み込み中',
  'journalDelete.loadErrorTitle': '日記を確認できませんでした',
  'journalDelete.loadError': '何も削除されていません。もう一度お試しください。',
  'journalDelete.retry': 'もう一度試す',
  'journalDelete.titleLabel': '日記のタイトル',
  'journalDelete.summary': 'この日記の内容：{entries}、{places}、{photos}。',
  'figure.places': '場所',
  'card.places': {
    other: '場所{count}件',
  },
  'trips.label': '旅',
  'trips.empty.title': 'この日記はまだ旅に結び付いていません',
  'trips.empty.body': 'アンカーは、文章を書き添えられる旅の場所です。',
  'trips.import': '旅の場所を取り込む',
  'trips.dialog.title': '旅の場所を取り込む',
  'trips.dialog.description':
    '各場所はこの日記のアンカーになります。すでにある場所はスキップされます。',
  'trips.pick': '旅',
  'trips.pickPlaceholder': '旅を選択',
  'trips.willAdd': {
    other:
      '場所{count}件をアンカーとして追加します。すでにある場所はスキップされます。',
  },
  'trips.audience.workspace':
    'このワークスペースの全員にこれらの場所が表示されます。',
  'trips.audience.trip':
    '{trip}を開けるすべての人にこれらの場所が表示されます。',
  'trips.audience.owner': 'これらの場所が表示されるのはあなただけです。',
  'trips.audience.stays': '後で旅が変更または削除されても、コピーは残ります。',
  'trips.submit': '場所を取り込む',
  'trips.importing': '取り込み中',
  'trips.progress': {
    other: 'これまでに場所{count}件を追加',
  },
  'trips.added': {
    other: '場所{count}件を追加しました',
  },
  'trips.partial':
    '{total}件中{added}件を追加しました。残りはもう一度取り込んでください。',
  'trips.none': 'その旅の場所はすべて追加済みです',
  'trips.error':
    '場所を取り込めませんでした。重複して追加されたものはありません。',
  'trips.cancel': 'キャンセル',
  'trips.loading': '旅を読み込み中',
  'trips.loadErrorTitle': '旅を読み込めませんでした',
  'trips.loadError': '何も取り込まれていません。もう一度お試しください。',
  'trips.retry': 'もう一度試す',
  'trips.noneToImport.title': '取り込める旅がありません',
  'trips.noneToImport.body':
    '非公開の旅は、他の人が読める日記には追加できません。',
} satisfies TranslationOf<typeof En>

export default messages
