/**
 * The trip tabs' own copy, in ja.
 *
 * Authored from `../en/trips.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **複数形.** 日本語は `other` の一分岐のみ。数詞は助数詞を伴う。
 */

import type { TranslationOf } from '../../types'
import type En from '../en/trips'

const messages = {
  'plan.placeDetail.unscheduled': 'まだ予定されていません',
  'gallery.publish.submit': '審査に送信',
  'gallery.publish.loadFailed': '公開情報を読み込めませんでした。',
  'gallery.publish.dialogTitle': 'この旅行をコミュニティと共有',
  'gallery.publish.neverShared': '未共有',
  'gallery.publish.inReview': '審査中',
  'gallery.publish.preparing': '審査の準備中',
  'gallery.publish.preparationFailed': '準備に失敗しました',
  'gallery.publish.preparingUpdate':
    'バージョン{live}は公開中、バージョン{pending}は審査の準備中です。',
  'gallery.publish.failedUpdate':
    'バージョン{live}は公開中です。バージョン{pending}の準備に失敗しました。',
  'gallery.publish.changesRequested': '変更が必要です',
  'gallery.publish.published': '公開済み',
  'gallery.publish.withdrawn': '取り下げ済み',
  'gallery.publish.liveAndPending':
    'バージョン{live}は公開中、バージョン{pending}は審査中です。',
  'gallery.publish.stalePreview':
    '旅行が変更されたか、プレビューの有効期限が切れました。送信前に新しいプレビューを確認してください。',
  'gallery.publish.quotaExceeded':
    '公開数の上限に達しました。他の公開を取り下げて枠を空けてください。',
  'gallery.publish.storageFull':
    '公開の準備に必要なワークスペースのストレージが不足しています。',
  'gallery.publish.submitFailed':
    '旅行を送信できませんでした。もう一度お試しください。',
  'gallery.publish.saved': '公開情報を更新しました。',
  'gallery.publish.retry': '再試行',
  'gallery.publish.submitted': '送信日',
  'gallery.publish.curatorNote': '編集者からのメモ',
  'gallery.publish.copyLink': 'リンクをコピー',
  'gallery.publish.linkCopied': 'リンクをコピーしました',
  'gallery.publish.copyFailed':
    'リンクをコピーできませんでした。もう一度お試しください。',
  'gallery.publish.adminOnly': 'ワークスペースの管理者が旅行を送信できます。',
  'gallery.publish.update': '更新を公開',
  'gallery.publish.withdraw': '取り下げる',
  'gallery.publish.withdrawConfirm':
    '取り下げると新しい閲覧者はアクセスできなくなります。保存、ダウンロード、キャッシュされたコピーは回収できません。',
  'gallery.publish.confirmWithdrawal': '取り下げを確認',
  'gallery.publish.cancel': 'キャンセル',
  'gallery.publish.saving': '保存中…',

  'gallery.publish.expired':
    'このプレビューの有効期限が切れました。確認する前に新しいプレビューを作成してください。',
  'gallery.publish.title': 'ギャラリーのプレビュー',
  'gallery.publish.publicTitle': '公開タイトル',
  'gallery.publish.attribution': '表示名',
  /** `{value}` is the inclusive maximum; `count` picks the branch. */
  'gallery.publish.maxLength': {
    other: '{value}文字まで。',
  },
  'gallery.publish.showDates': '旅行の日付を含める',
  'gallery.publish.preview': '共有する内容を確認',
  'gallery.publish.confirm': 'このプレビューを確認',
  'gallery.publish.captureFailed':
    'プレビューを準備できませんでした。入力内容を確認して再試行してください。',
  'gallery.publish.tooLarge': 'この旅行は大きすぎるためプレビューできません。',
  'gallery.publish.empty': '空欄',
  'gallery.publish.version': 'バージョン',
  'gallery.publish.countries': '国コード',
  'gallery.publish.days': '日程',
  'gallery.publish.places': '場所',
  'gallery.publish.order': '順序',
  'gallery.publish.yes': 'はい',
  'gallery.publish.no': 'いいえ',
  'gallery.publish.publicFields':
    'タイトル、概要、表示名、国コード、日程のタイトル、場所の名前とカテゴリ、および座標が公開される場合があります。日付は選択した場合のみ含まれます。',
  'gallery.publish.privateFields':
    '旅行者、メモ、ファイル、費用、予約は含まれません。',
  'gallery.publish.freeTextWarning':
    '確認する前に、タイトル、概要、表示名、日程のタイトル、場所の名前に個人情報が含まれていないか確認してください。',

  'plan.photo.edit': '画像を編集',
  'plan.photo.unavailable':
    '画像のアップロードと編集は利用できません。現在の画像は保持されます。',
  'collab.readOnly.archived':
    'この旅行はアーカイブされています。共同作業は閲覧のみ可能です。',
  'collab.readOnly.role':
    '会話、メモ、投票を変更できるのは、旅行のオーナーと編集者のみです。',
  'notFound.title': 'この旅行が見つかりません',
  'notFound.body':
    '現在のワークスペースで開ける旅行には含まれていません。削除されたか、アクセス権がない可能性があります。',
  // Coordinate examples keep decimal points because the inputs accept that notation.
  'plan.editor.latitudeExample': '34.9671',
  'plan.editor.longitudeExample': '135.7727',
  /* Place and timing editors; option labels are resolved at render time. */
  'plan.editor.createTitle': 'この旅行に場所を追加',
  'plan.editor.editTitle': 'この場所を編集',
  'plan.editor.createDescription':
    'まず名前を付け、位置は後で設定できます。未計画の場所は、日程に追加するまで場所パネルに残ります。',
  'plan.editor.editDescription':
    '変更は地図、割り当てたすべての日、旅行の場所一覧に反映されます。',
  'plan.editor.nameRequired': '場所の名前を入力してください',
  'plan.editor.nameExample': '例：伏見稲荷大社',
  'plan.editor.city': '都市',
  'plan.editor.cityExample': '例：京都',
  'plan.editor.addressExample': '例：伏見区深草藪之内町68',
  'plan.editor.duration': '滞在時間',
  'plan.editor.rating': 'おすすめ度',
  'plan.editor.latitude': '緯度',
  'plan.editor.longitude': '経度',
  'plan.editor.positionHint': 'または閉じて地図上で場所を選んでください。',
  'plan.editor.latitudeError': '-90から90まで',
  'plan.editor.longitudeError': '-180から180まで',
  'plan.editor.positionError': '位置には両方の数値が必要です',
  'plan.editor.day': '日程に追加',
  'plan.editor.dayHint': '空欄のままにすると場所パネルに残ります。',
  'plan.editor.unplanned': '未計画のままにする',
  'plan.editor.dayNamed': '{day}日目 · {title}',
  'plan.editor.stopFallback': 'この立ち寄り先',
  'plan.editor.dayNumber': '{day}日目',
  'plan.editor.visited': '訪問済み',
  'plan.editor.visitedHint': 'ピンにチェックを付けます。',
  'plan.editor.saving': '場所を保存中',
  'plan.editor.save': '変更を保存',
  'plan.editor.noCategory': 'カテゴリーなし',
  'plan.editor.arrive': '到着',
  'plan.editor.leave': '出発',
  'plan.editor.timeError': '出発時刻は到着時刻より後にしてください',
  'plan.editor.booking': '予約',
  'plan.editor.note': 'この立ち寄り先のメモ',
  'plan.editor.noteExample':
    '早めの訪問がおすすめ。午前9時を過ぎると1時間待ちです。',
  'plan.editor.savingTimes': '時刻を保存中',
  'plan.editor.saveTimes': '保存',
  'plan.editor.duration0': '時間指定なし',
  'plan.editor.duration30': '30分',
  'plan.editor.duration45': '45分',
  'plan.editor.duration60': '1時間',
  'plan.editor.duration90': '1時間半',
  'plan.editor.duration120': '2時間',
  'plan.editor.duration180': '3時間',
  'plan.editor.duration240': '半日',
  'plan.editor.duration480': '終日',
  'plan.editor.rating0': '未評価',
  'plan.editor.rating1': '★ 1 - 見送り',
  'plan.editor.rating2': '★ 2 - 時間があれば',
  'plan.editor.rating3': '★ 3 - 行く価値あり',
  'plan.editor.rating4': '★ 4 - とても良い',
  'plan.editor.rating5': '★ 5 - 必見',
  'plan.editor.bookingNone': '予約不要',
  'plan.editor.bookingPending': '未予約',
  'plan.editor.bookingConfirmed': '予約・確認済み',
  'plan.editor.bookingCompleted': '訪問完了',
  'plan.editor.bookingCancelled': 'キャンセル済み',
  /* ------------------------------------------ when a tab fails to load */
  'error.trip': 'この旅行を読み込めませんでした',
  'error.plan': '旅程を読み込めませんでした',
  'error.costs': '費用を読み込めませんでした',
  'error.collab': '会話を読み込めませんでした',
  'error.book': '予約を読み込めませんでした',
  'error.transports': '移動を読み込めませんでした',
  'error.people': 'メンバーを読み込めませんでした',
  'header.length': {
    other: '{days}日間',
  },
  'header.planned': {
    other: '{days}日分を計画済み',
  },
  /* ------------------------------------------------- the itinerary tab */
  'plan.title': '旅程',
  'plan.places': '場所',
  'plan.readOnly.archived':
    'この旅行はアーカイブ済みのため、プランは閲覧専用です。',
  'plan.readOnly.role':
    'このプランは閲覧のみできます。変更できるのは旅行のオーナーと編集者だけです。',
  'plan.day.empty':
    'まだ予定がありません。場所かメモをここにドラッグしてください',
  'plan.move.refused.duplicate': '{name} はその日にすでにあります',
  'plan.move.refused.duplicateBody':
    '同じ場所は1日に1回までです。別の日に移動してください。',
  'plan.move.refused.notInIdeas': 'メモは日の中にとどまります',
  'plan.move.refused.notInIdeasBody':
    'アイデアは日付を待っている場所です。メモは必ずいずれかの日に属します。',
  'plan.move.refused.journeyNotInIdeas': '移動は日の中にとどまります',
  'plan.move.refused.journeyNotInIdeasBody':
    'アイデアは日付を待っている場所です。移動はそれが起こる日に属します。',
  'plan.move.refused.journeyNotInAnotherDay': '移動は自分の日にとどまります',
  'plan.move.refused.journeyNotInAnotherDayBody':
    '移動の日はその日付から決まります。「移動」タブで変更してください。',
  'plan.move.refused.journeyTimed': '{name} は {time} に出発します',
  'plan.move.refused.journeyTimedBody':
    '出発時刻は時刻表のもので、プランのものではありません。時計が示す位置に移動を置いてください。',
  'plan.move.spoken.duplicate':
    '{name} は移動しませんでした。その日にはすでにあります。',
  'plan.move.spoken.notInIdeas':
    '{name} は移動しませんでした。メモは日の中にとどまります。',
  'plan.move.spoken.timed':
    '{name} には {time} が設定されています。時刻を外すか確認します。',
  'plan.move.spoken.journeyNotInIdeas':
    '{name} は移動しませんでした。移動は日の中にとどまります。',
  'plan.move.spoken.journeyNotInAnotherDay':
    '{name} は移動しませんでした。移動は自分の日にとどまります。',
  'plan.move.spoken.journeyTimed':
    '{name} は移動しませんでした。出発は {time} です。',
  'plan.move.spoken.accepted': '{name}を{destination}に移動しました。保存中。',
  'plan.move.error.save': '移動を保存できませんでした',
  'plan.move.error.retry': '少し時間をおいてもう一度お試しください。',
  'plan.move.dropTime.title': '{name} を移動して {time} を外しますか？',
  'plan.move.dropTime.body':
    'この位置は設定された時刻と矛盾します。ここへ移動すると時刻が消え、新しい順序と消えた時刻はまとめて保存されます。',
  'plan.move.dropTime.confirm': '移動して時刻を外す',
  'plan.move.dropTime.cancel': 'そのままにする',
  /* ------------------------------------------- a stop's menu and its delete */
  'plan.stop.menu.editPlace': '場所を編集',
  'plan.stop.menu.setTime': '時刻を設定',
  'plan.stop.menu.placeOnMap': '地図に配置',
  'plan.stop.menu.movePin': 'ピンを移動',
  'plan.stop.menu.moveToDay': '別の日へ移動',
  'plan.stop.menu.backToUnplanned': '未計画に戻す',
  'plan.stop.menu.delete': '旅行から削除',
  'plan.stop.visited': '訪問済み',
  'plan.delete.title': '{name} を削除しますか？',
  'plan.delete.titleUnnamed': 'この場所を削除しますか？',
  'plan.delete.bodyUnplanned':
    'この旅行の場所から完全に削除されます。この操作は元に戻せません。',
  'plan.delete.bodyOnDays': {
    other:
      'この旅行の {count} 日に入っており、それらの日からも削除されます。この操作は元に戻せません。',
  },
  'plan.delete.error': '削除できませんでした',
  'plan.delete.confirm': '場所を削除',
  'plan.delete.deleting': '場所を削除しています',
  /* --------------------------------------------------- a day's own notes */
  'plan.note.add': 'メモを追加',
  'plan.note.addForDay': 'メモを追加 — {day}',
  'plan.addPlace.label': '場所を追加',
  'plan.addPlace.more': '場所を追加するほかの方法',
  'plan.addPlace.option.map': '地図上に配置',
  'plan.addPlace.forDayNamed': '場所を追加 — {day}',
  'plan.addPlace.quota':
    'ご利用のプランの場所の上限に達しました。さらに追加するにはプランをアップグレードしてください。',
  'plan.addPlace.quotaAction': 'プランを見る（新しいタブで開きます）',
  'plan.stay.checkIn': 'チェックイン',
  'plan.stay.checkOut': 'チェックアウト',
  'plan.day.addStay': '宿泊を追加 — {day}',
  'plan.day.addStayShort': '宿泊を追加',
  'plan.handoff.stop': '{place}を{service}で開く（新しいタブで開きます）',
  'plan.handoff.day.directions': '{service}でルートを見る',
  'plan.handoff.day.directionsName':
    '{service}でルートを見る：{day}（新しいタブで開きます）',
  'plan.handoff.day.directionsPartial':
    '立ち寄り先：最初の{carried}件／全{total}件',
  'plan.handoff.day.directionsPartialName':
    '{service}でルートを見る：{day}、立ち寄り先：最初の{carried}件／全{total}件（新しいタブで開きます）',
  'plan.handoff.day.point': '{service}で表示',
  'plan.handoff.day.pointName':
    '{service}で表示：{day}で位置が分かる唯一の立ち寄り先（新しいタブで開きます）',
  'plan.handoff.day.part': 'パート{n}／全{count}',
  'plan.handoff.day.directionsPartName':
    '{service}でルートを見る、パート{n}／全{count}、{day}（新しいタブで開きます）',
  'plan.handoff.day.directionsPartialPartName':
    '{service}でルートを見る、パート{n}／全{count}、立ち寄り先：最初の{carried}件／全{total}件、{day}（新しいタブで開きます）',
  'plan.handoff.day.pointPartName':
    '{service}で表示、パート{n}／全{count}、{day}（新しいタブで開きます）',
  'plan.drop.hint':
    '地図を右クリックするか長押しすると、その地点に場所を追加できます。',
  'plan.drop.armed':
    '置きたい地点で地図をクリックするか、地図を動かして Enter キーを押すと中央に配置されます。',
  'plan.drop.stop': '新しいピンの配置をやめる',
  'plan.drop.pin': '新しい場所',
  'plan.drop.lookingUp': '住所を検索しています…',
  'plan.drop.error':
    'ピンを置けませんでした。少し待ってからもう一度お試しください。',
  'plan.place.pastedPosition': '緯度 {lat}、経度 {lng} として読み取りました',
  'plan.note.showMore': 'もっと見る',
  'plan.note.showLess': '折りたたむ',
  'plan.note.moveUp': '上へ移動',
  'plan.note.moveDown': '下へ移動',
  'plan.note.moveToDay': '別の日へ移動',
  'plan.note.drag': 'メモを並べ替える',
  'plan.note.edit': 'メモを編集',
  'plan.note.delete': 'メモを削除',
  /* ----------------------------------------------------- the note editor */
  'plan.note.dialog.createTitle': 'メモを追加',
  'plan.note.dialog.editTitle': 'メモを編集',
  'plan.note.field.body': 'メモ',
  'plan.note.field.bodyHint': '1行だけ。日程に表示される内容です。',
  'plan.note.field.detail': '詳細',
  'plan.note.field.detailHint':
    '見出し、リスト、リンク、引用、コード、表が使えます。',
  'plan.note.field.time': '時刻',
  'plan.note.field.timeHint': '任意、24時間表記。',
  'plan.note.field.icon': 'アイコン',
  'plan.note.tab.write': '入力',
  'plan.note.tab.preview': 'プレビュー',
  'plan.note.previewEmpty': 'プレビューする内容がまだありません',
  'plan.note.save': 'メモを保存',
  'plan.note.cancel': 'キャンセル',
  'plan.note.confirmDelete': 'このメモを削除しますか？',
  'plan.note.confirmDeleteBody': 'メモと詳細がこの日から削除されます。',
  /* --------------------------------------------- what happened to a note */
  'plan.note.toast.created': 'メモを追加しました',
  'plan.note.toast.updated': 'メモを保存しました',
  'plan.note.toast.deleted': 'メモを削除しました',
  'plan.note.error.save': 'メモを保存できませんでした',
  'plan.note.error.delete': 'メモを削除できませんでした',
  'plan.note.error.retry': '少し時間をおいてもう一度お試しください。',
  /* ------------------------------------------------- the icon vocabulary */
  'plan.note.icon.alarmClock': 'リマインダー',
  'plan.note.icon.clock': '時刻',
  'plan.note.icon.flashlight': '懐中電灯',
  'plan.note.icon.footprints': '徒歩',
  'plan.note.icon.info': '案内',
  'plan.note.icon.luggage': '荷物',
  'plan.note.icon.package': '小包',
  'plan.note.icon.ticket': 'チケット',
  'plan.note.icon.trainFront': '電車',
  'plan.note.icon.wifi': 'インターネット',
  'plan.note.icon.stickyNote': 'メモ',
  'plan.note.icon.utensils': '食事',
  'plan.note.icon.bus': '移動',
  'plan.note.icon.bedDouble': '宿泊',
  'plan.note.icon.camera': '写真',
  'plan.note.icon.mapPin': '場所',
  'plan.note.icon.wallet': 'お金',
  'plan.note.icon.umbrella': '雨',
  'plan.note.icon.triangleAlert': '注意',
  'plan.transport.phase.flight.departing': '出発',
  'plan.transport.phase.flight.travelling': '飛行中',
  'plan.transport.phase.flight.arriving': '到着',
  'plan.transport.phase.hire.departing': '受け取り',
  'plan.transport.phase.hire.travelling': 'レンタル中',
  'plan.transport.phase.hire.arriving': '返却',
  'plan.transport.phase.journey.departing': '開始',
  'plan.transport.phase.journey.travelling': '移動中',
  'plan.transport.phase.journey.arriving': '終了',
  'plan.transport.label': '{from} から {to} へ',
  'plan.transport.drag': '並べ替え — {journey}',
  /* ---------------------------------------------------- the collab tab */
  'collab.title': 'みんなで',
  'collab.empty': 'まだ何も共有されていません',
  'collab.conversation': '会話',
  'collab.count.messages': {
    other: 'メッセージ{messages}件',
  },
  'collab.count.notes': {
    other: 'メモ{notes}件',
  },
  'collab.count.polls': {
    other: 'アンケート{polls}件',
  },
  /* -------------------------------------------------- the bookings tab */
  'book.title': '予約',
  'book.empty': 'まだ予約はありません',
  'book.count.bookings': {
    other: '予約{bookings}件',
  },
  'book.count.confirmed': {
    other: '{confirmed}件確定',
  },
  'book.progressLabel': {
    other: '{total}件中{confirmed}件の予約が確定',
  },
  'book.ofTotal': '/ {total}',
  'book.confirmed': '確定',
  'book.awaiting': '確認待ち',
  'book.nothingHanging': '保留なし',
  'book.chase': '出発前に確認しましょう',
  'book.committed': '確定額',
  'book.committedCaption': 'この旅行のすべての予約',
  'book.onItinerary': '旅程に登録',
  'book.pinnedCaption': '旅程の日に紐づけ済み',
  'book.readOnly.archived':
    'この旅行はアーカイブ済みのため、予約と宿泊は閲覧専用です。変更するには旅行を元に戻してください。',
  'book.readOnly.role':
    'この予約と宿泊は閲覧のみできます。変更できるのは旅行のオーナーと編集者だけです。',
  /* ---------------------------------------------- the transports tab */
  'transports.recovery.refused':
    'この変更は拒否されました。さらに変更する前に、旅行の現在の状態を確認してください。',
  'transports.recovery.failed':
    '旅行を再読み込みできませんでした。変更する前にもう一度お試しください。',
  'transports.readOnly.archived':
    'この旅行はアーカイブされています。移動手段を変更するには復元してください。',
  'transports.readOnly.role':
    'この移動手段は閲覧のみできます。変更できるのは旅行のオーナーと編集者だけです。',
  'transports.title': '移動',
  'transports.empty': 'まだ何も記録されていません',
  'transports.count.transports': {
    other: '移動 {transports} 件',
  },
  'transports.distance': '移動距離',
  'transports.equator': '≈ 赤道 {times} 周分',
  'transports.noGrouping': 'まだ集計されていません',
  'transports.mostly': '主に{mode}',
  'transports.confirmed': '確定',
  'transports.stillPending': {
    other: '{pending} 件が保留中',
  },
  'transports.spent': '移動にかけた費用',
  'transports.noPrices': '価格の記録はありません',
  'transports.priced': {
    other: '価格のある移動 {priced} 件',
  },
  'people.title': 'メンバー',
  'people.description': 'この旅行に誰がいて、誰が見つけられるか',
  'people.members.title': 'この旅行のメンバー',
  'people.members.empty':
    'この旅行のメンバーは、もうこのワークスペースにいません',
  'people.role.label': '役割',
  'people.role.owner': 'オーナー',
  'people.role.editor': '編集者',
  'people.role.viewer': '閲覧者',
  'people.you': 'あなた',
  'people.owner.hint': '旅行にはオーナーが少なくとも1人必要です',
  'people.remove.action': '{name} をこの旅行から外す',
  'people.remove.title': '{name} をこの旅行から外しますか？',
  'people.remove.body':
    'すぐに旅程を見られなくなります。追加した内容は旅行に残ります。',
  'people.remove.confirm': '外す',
  'people.leave.action': 'この旅行から抜ける',
  'people.leave.title': 'この旅行から抜けますか？',
  'people.leave.body':
    '旅行にいる誰かが再び追加するまで、旅程を見られなくなります。',
  'people.leave.confirm': '抜ける',
  'people.cancel': 'キャンセル',
  'people.invite.title': 'メンバーを追加',
  'people.invite.placeholder': 'このワークスペースの人を検索',
  'people.invite.action': '旅行に追加',
  'people.invite.role': '参加時の役割',
  'people.invite.empty': 'このワークスペースの全員がすでにこの旅行にいます',
  'people.invite.emptyHint': 'まず設定から、新しい人をワークスペースに迎えます',
  'people.visibility.title': 'この旅行を見つけられる人',
  'people.visibility.switch': 'ワークスペースの全員に表示する',
  'people.visibility.private':
    'ここに表示されている人だけがこの旅行を見られます',
  'people.visibility.organization':
    'このワークスペースの誰でもこの旅行を開けます',
  'people.visibility.public': 'この旅行は公開リンクで共有されています',
  'people.error.lastOwner':
    '旅行にはオーナーが少なくとも1人必要です。先に別の人をオーナーにしてください。',
  'people.error.notInWorkspace': 'その人はこのワークスペースにいません',
  'people.error.alreadyOnTrip': 'その人はすでにこの旅行に参加しています',
  'people.guests.title': '一緒に旅する人',
  'people.guests.description': 'この旅行でアカウントを持たない人',
  'people.guests.empty': 'まだいません',
  'people.guests.emptyHint':
    'ゲストとは、アカウントがなくても一緒に旅する人のことです。名前で追加しましょう。',
  'people.guest.badge': 'ゲスト',
  'people.guest.add.label': '名前',
  'people.guest.add.placeholder': '花子',
  'people.guest.add.action': 'ゲストを追加',
  'people.guest.rename.action': '{name} の名前を変更',
  'people.guest.rename.title': '{name} の名前を変更',
  'people.guest.rename.confirm': '名前を変更',
  'people.guest.remove.action': '{name} をこの旅行から外す',
  'people.guest.remove.title': '{name} をこの旅行から外しますか？',
  'people.guest.remove.body':
    'ゲストが外れます。旅行のほかの内容は変わりません。',
  'people.guest.remove.confirm': '外す',
  'people.guest.merge.action': '{name} は…',
  'people.guest.merge.title': '{name} をこの旅行のメンバーにする',
  'people.guest.merge.body':
    '{name} に割り当てられたものはすべて選んだ人に移り、ゲストは外れます。元に戻せません。',
  'people.guest.merge.inherits':
    '{name}に割り当てられたものはすべて{member}に引き継がれます。',
  'people.guest.merge.placeholder': 'この旅行の人を選ぶ',
  'people.guest.merge.confirm': '統合',
  'people.guest.merge.done': '{name} は {member} になりました',
  'people.guest.merge.nothingMoved': 'まだ何も割り当てられていませんでした',
  'people.error.guestNameTaken':
    '{name} という名前のゲストはすでにこの旅行にいます',
  'people.error.guestLimit':
    '旅行に追加できるゲストは最大 {limit} 人です。それ以上になると参加者の選択や費用の分担が読みにくくなるためです',
  'people.error.guestMergeTarget': 'すでにこの旅行にいる人を選んでください',
  'plan.weather.badge.forecast':
    '予報: {figures}、{condition}（最高 {max}、最低 {min}）',
  'plan.weather.badge.forecastNoCondition':
    '予報: {figures}（最高 {max}、最低 {min}）',
  'plan.weather.badge.unavailable': 'この日の天気は取得できません',
  'plan.weather.badge.loading': '天気を読み込み中',
  'plan.weather.badge.recordedLabel': '観測値',
  'plan.weather.badge.recorded': '観測値: 最高 {max}、 最低 {min}',
  'plan.weather.badge.recordedHigh': '観測値: 最高 {max}',
  'plan.weather.badge.recordedLow': '観測値: 最低 {min}',
  'plan.weather.badge.estimate': '推定: 平年の最高 {max}、最低 {min}',
  'plan.weather.badge.estimateHigh': '推定: 平年の最高 {max}',
  'plan.weather.badge.estimateLow': '推定: 平年の最低 {min}',
  'plan.weather.badge.notYetRecorded': 'まだ観測されていません',
  'plan.weather.condition.clear': '快晴',
  'plan.weather.condition.fair': '晴れ',
  'plan.weather.condition.partlyCloudy': '一部曇り',
  'plan.weather.condition.cloudy': '曇り',
  'plan.weather.condition.fog': '霧',
  'plan.weather.condition.rain': '雨',
  'plan.weather.condition.heavyRain': '大雨',
  'plan.weather.condition.sleet': 'みぞれ',
  'plan.weather.condition.snow': '雪',
  'plan.weather.condition.thunder': '雷雨',
  'plan.weather.panel.title': '{date}の天気',
  'plan.weather.panel.temperature': '最高 / 最低',
  'plan.weather.panel.precipitation': '降水量',
  'plan.weather.panel.precipitationTypical': '平年の1日あたり降水量',
  'plan.weather.panel.probability': '降水確率 {percent}',
  'plan.weather.panel.maximumWind': '最大風速',
  'plan.weather.panel.meanWind': '平均風速',
  'plan.weather.panel.sunrise': '日の出',
  'plan.weather.panel.sunset': '日の入り',
  'plan.weather.panel.noSunrise': '日の出なし',
  'plan.weather.panel.noSunset': '日の入りなし',
  'plan.weather.panel.sunsetNextDay': '（翌日）',
  'plan.weather.panel.slots': '時間帯別',
  'plan.weather.panel.slot.night': '深夜',
  'plan.weather.panel.slot.morning': '午前',
  'plan.weather.panel.slot.afternoon': '午後',
  'plan.weather.panel.slot.evening': '夜',
  'plan.weather.panel.high': '最高',
  'plan.weather.panel.low': '最低',
  'plan.weather.panel.recordedNote': 'この日の観測値です。',
  'plan.weather.panel.temperatureTypical': '平年の最高 / 最低',
  'plan.weather.panel.typicalHigh': '平年の最高',
  'plan.weather.panel.typicalLow': '平年の最低',
  'plan.weather.panel.estimateNote':
    'この月の長期平均であり、予報ではありません。',
  'plan.weather.attribution.metNorway': '予報データ: MET Norway、CC BY 4.0',
  'plan.weather.attribution.nasaPower':
    'データ: NASA Langley Research Center POWER Project',
  'plan.emptyDays.title': 'まだ日程がありません',
  'plan.emptyDays.body':
    '{trip} の出発日と帰着日を入力すると、集めた場所に合わせて、日ごとの列がここに表示されます。',
  'plan.picking.lead': '地図をタップしてピンを置く',
  'plan.picking.stop': 'このピンの配置を終了',
  'plan.pinsHint':
    'ピンは所属する日に紐づきます。行をドラッグして移動できます。',
  'plan.route.direct': '直線距離 {distance}',
  'plan.route.road': '{time}、道のり {distance}',
  'plan.mapLabel': '{trip} の地図',
  'plan.workspace.resizeItinerary': '旅程の幅を変更',
  'plan.workspace.resizePlaces': '場所パネルの幅を変更',
  'plan.workspace.toggleDay': '{day}を展開または折りたたむ',
  'plan.workspace.days': '日程',
  'plan.workspace.showPanel': '{label}パネルを表示',
  'plan.workspace.hidePanel': '{label}パネルを非表示',
  'plan.workspace.narrowPanel': '{label}を狭める',
  'plan.workspace.widenPanel': '{label}を広げる',
  'collab.sections.tabsLabel': '共同作業のセクション',
  'collab.sections.trigger': 'セクションを選択',
  'collab.sections.menuLabel': 'この旅行の全員に表示',
  'collab.sections.keepOne': '少なくとも1つのセクションは有効にしてください。',
  'collab.sections.failed': '変更を保存できませんでした',
  'collab.sections.failedBody':
    'メニューには現在保存されている状態が表示されています。',
  'collab.sections.someHidden': 'この旅行では一部のセクションが非表示です。',
  'collab.sections.turnedOff':
    'このセクションは旅行全体で無効になりました。入力中の内容を送信または消去すると閉じます。',
  'collab.sections.changed': 'この旅行のセクションが変更されました。',
  'collab.sections.savedHidden':
    '保存しました。このセクションは旅行全体で非表示のため、閉じます。',
  'plan.place.error.save':
    '場所を保存できませんでした。少し時間をおいてもう一度お試しください。',
  'plan.stop.error.saveTimes':
    '立ち寄り先の時刻を保存できませんでした。少し時間をおいてもう一度お試しください。',
  'plan.place.error.delete':
    '場所を削除できませんでした。少し時間をおいてもう一度お試しください。',
  'plan.pin.error.move':
    'ピンを移動できませんでした。少し時間をおいてもう一度お試しください。',
  'plan.place.toast.created': '場所を追加しました',
  'plan.place.toast.updated': '場所を更新しました',
  'plan.stop.toast.timesSaved': '立ち寄り先の時刻を保存しました',
  'plan.place.toast.deleted': '場所を削除しました',
  'plan.pin.toast.moved': '{name}にピンを置きました',
  'join.page.title': '旅行の招待リンク',
  'join.page.description':
    'このリンクを開いて、planned.travel の共有された旅行に参加しましょう。',
  'join.title.invited': '{inviter}さんがあなたを旅行に招待しました',
  'join.requirement':
    'このリンクは、すでに{inviter}さんのワークスペースにいる人のためのものです。',
  'join.newHere':
    '初めての方は、まず{inviter}さんにワークスペースへの追加を依頼してください。',
  'join.trip.label': '旅行',
  'join.role.label': '参加時の役割',
  'join.dates.label': '日程',
  'join.destination.label': '目的地',
  'join.action.signIn': 'サインイン',
  'join.action.join': '旅行に参加する',
  'join.action.joining': '旅行に参加しています',
  'join.action.open': '旅行を開く',
  'join.action.openIn': '旅行を開いてワークスペースを切り替える',
  'join.action.openIn.pending': 'ワークスペースを切り替えています',
  'join.loading': '招待を読み込んでいます',
  'join.joined.title': '旅行に参加しました',
  'join.joined.body': '開いて計画を確認しましょう。',
  'join.member.title': 'すでにこの旅行に参加しています',
  'join.needsWorkspace.title':
    'この旅行は、あなたが参加していないワークスペースにあります',
  'join.needsWorkspace.body':
    'まず{inviter}さんにワークスペースへの追加を依頼し、そのあとでこのリンクをもう一度開いてください。',
  'join.needsWorkspace.signedInAs':
    '{email}でサインインしています。このアドレスを使うよう{inviter}さんに伝えてください。',
  'join.needsWorkspace.acceptFirst':
    'ワークスペースへの招待メールをすでに受け取っている場合は、先にそれを承諾してから、このリンクをもう一度開いてください。',
  'join.needsWorkspace.otherAccount': '別のアカウントでサインイン',
  'join.unavailable.title': 'この招待リンクは利用できません',
  'join.unavailable.body':
    'リンクが差し替えられたか、無効になっている可能性があります。送ってくれた人に新しいリンクを頼んでください。',
  'join.unavailable.signIn': 'サインイン',
  'join.unavailable.trips': '自分の旅行へ移動',
  'join.error.title': 'この招待リンクを読み込めませんでした',
  'join.error.retry': 'もう一度試す',
  'join.error.busy':
    'このページは混み合っています。1分ほど待ってからもう一度お試しください。',
  'join.error.join':
    '参加できませんでした。リンクはまだ使えます。もう一度お試しください。',
  'join.error.switch':
    'ワークスペースを切り替えられませんでした。もう一度お試しください。',

  'invite.title': '招待リンク',
  'invite.description':
    'このワークスペースのメンバーがリンクを開くと旅行に参加します。',
  'invite.empty.title': '招待リンクはまだありません',
  'invite.empty.body':
    'リンクを作成してグループチャットで共有すると、このワークスペースのメンバーが参加できます。',
  'invite.action.create': 'リンクを作成',
  'invite.link.label': '招待リンク',
  'invite.copy': 'リンクをコピー',
  'invite.copied': 'リンクをコピーしました',
  'invite.copyFailed':
    'コピーできませんでした。リンクを選択して手動でコピーしてください。',
  'invite.switch.label':
    'リンクを持つこのワークスペースのメンバーは誰でも参加できます',
  'invite.switch.onHint':
    '無効にすると、送信済みのコピーを含め、全員がリンクを使えなくなります。',
  'invite.switch.offHint':
    '再度有効にすると新しいリンクが作成されます。以前のリンクは無効のままです。',
  'invite.off.body': 'リンクは無効です。このリンクからは参加できません。',
  'invite.uses': { other: 'このリンクからの参加者数：{count}' },
  'invite.uses.never': 'このリンクからの参加者はまだいません。',
  'invite.lastUsed': '最後の参加：{when}',
  'invite.role.upgrade.title': '編集権限を付与しますか？',
  'invite.role.upgrade.body':
    '送信済みのすべてのコピーと、今後参加する人に適用されます。',
  'invite.role.upgrade.confirm': '編集権限を付与',
  'invite.replace.action': 'リンクを置き換え',
  'invite.replace.title': 'このリンクを置き換えますか？',
  'invite.replace.body':
    '古いリンクは直ちに全員が使えなくなります。参加済みのメンバーは旅行に残ります。必要であれば下の一覧から削除してください。',
  'invite.replace.deadBody':
    '古いリンクは使えなくなりました。参加済みのメンバーは旅行に残ります。',
  'invite.replace.confirm': 'リンクを置き換え',
  'invite.replace.pending': 'リンクを置き換え中',
  'invite.stale': 'このリンクは使えなくなりました。置き換えてください。',
  'invite.creatorGone':
    '作成者が所有者ではなくなったため、このリンクは使えません。置き換えてください。',
  'invite.archived':
    'この旅行はアーカイブされています。旅行を復元するとリンクは再び使えるようになります。',
  'invite.announce.created': '招待リンクを作成しました',
  'invite.announce.roleEditor': '今後の参加者には編集権限が付与されます',
  'invite.announce.off': '招待リンクを無効にしました',
  'invite.announce.newLink':
    '新しい招待リンクができました。コピーして再送してください。',
  'invite.announce.roleViewer': '今後の参加者には閲覧権限が付与されます',
  'invite.error.title': '招待リンクを読み込めませんでした',
  'invite.error.retry': '再試行',
  'invite.refusal.archived': 'この旅行はアーカイブされています。',
  'invite.refusal.notOwner': '招待リンクを変更できるのは旅行の所有者のみです。',
  'invite.refusal.changed':
    '別の人がリンクを変更しました。現在のリンクを表示しています。',
  'invite.announce.recovered':
    '現在のリンク設定を表示しています。次の変更を行う前に確認してください。',
  'plan.dayDetail.label': '{day}の詳細',
  'plan.dayDetail.minimise': '日の詳細を最小化',
  'plan.dayDetail.expand': '日の詳細を展開',
  'plan.dayDetail.close': '日の詳細を閉じる',
  'plan.dayDetail.undated': '日付未設定',
  'plan.dayDetail.stays': '宿泊',
  'plan.dayDetail.addStay': '宿泊を追加',
  'plan.dayDetail.noStay': 'この日の宿泊はありません',
  'plan.dayDetail.noConfirmation': '確認番号はありません',
  'plan.dayDetail.notes': 'メモ',
  'plan.dayDetail.noNotes': 'この日のメモはありません',
  'plan.dayDetail.reservations': '予約',
  'plan.dayDetail.noReservations': 'この日の予約はありません',
  'plan.dayDetail.readError': '予約の詳細を読み込めませんでした。',
  'plan.dayDetail.retry': '再試行',
  'plan.dayDetail.gone': 'この日は利用できなくなりました。',
} satisfies TranslationOf<typeof En>

export default messages
