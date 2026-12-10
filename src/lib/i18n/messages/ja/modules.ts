/**
 * The trip modules' own copy, in ja.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **複数形.** 日本語は `other` の一分岐のみ。
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{total}件中{current}件目',
  'files.preview.download': '{name}をダウンロード',
  'files.preview.loading': 'プレビューを読み込み中',
  'files.preview.missing': '保存されたコピーが見つかりません。',
  'files.preview.failed':
    'プレビューを読み込めませんでした。再試行するか、ファイルをダウンロードしてください。',
  'files.preview.previous': '前の画像',
  'files.preview.next': '次の画像',
  'vacay.page.eyebrow': '休暇',
  'vacay.page.title': '休暇プラン',
  'vacay.page.description':
    '不在の日を計画し、他のメンバーの予定と比較しましょう',
  'vacay.people.title': '旅行者',
  'vacay.people.you': '{name}（あなた）',

  /* -------------------------------------------- shared by every module */
  'value.notSet': '未設定',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': '接続中',
  'presence.connecting.body': 'この旅行のライブルームに入っています。',
  'presence.live.title': 'ライブ',
  'presence.live.body': 'メッセージ、メモ、投票がその場で届きます。',
  'presence.reconnecting.title': '再接続中',
  'presence.reconnecting.body':
    '接続が切れました。再試行しています。送った内容はいずれにせよ保存されます。',
  'presence.offline.title': 'ライブ停止',
  'presence.offline.body':
    'ライブ更新は止まっています。保存は続きます。再読み込みか再試行で追いつけます。',
  'presence.reconnect': '再接続',
  'presence.workspaceChanged.title': 'ライブ更新が止まりました',
  'presence.workspaceChanged.body':
    'このタブは、別のタブまたはウィンドウで切り替えられたワークスペースに属しています。ここでの変更は保存されません。',
  'presence.workspaceChanged.discard':
    'このタブで送信していない文字は失われます。',
  'presence.workspaceChanged.confirm': 'このまま開く',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'すべての移動',
  'transports.empty.title': 'まだ移動がありません',
  'transports.empty.body':
    '飛行機、列車、フェリー、空港からの移動はすべてここに。予約番号と座席番号を当日すぐ出せる形で持ち、乗り継ぎは一つ前と照らし合わせて確認します。',
  'transports.empty.action': '最初の移動を追加',
  'transports.filtered.title': 'その種類の移動はありません',
  'transports.filtered.body':
    'この旅行の移動はそれぞれ手段が違います。「{label}」に戻すとすべて表示されます。',
  'transports.filtered.action': 'すべての移動を表示',
  'transports.alert.impossible.title': {
    other: '乗り継ぎ{value}件が成立しません',
  },
  'transports.alert.impossible.body':
    'ある移動が、その前の移動の到着より先に出発します。下の接続点がどれをどれだけ超えているかを示します。',
  'transports.alert.tight.title': {
    other: '乗り継ぎ{value}件が余裕不足です',
  },
  'transports.alert.tight.body':
    '時間はありますが、乗る手段には余裕が足りません。下の接続点が、それぞれどれだけ残すかを示します。',
  'transports.badge.impossible': {
    other: '成立しない乗り継ぎ{value}件',
  },
  'transports.badge.tight': {
    other: '余裕のない乗り継ぎ{value}件',
  },
  'transports.badge.ok': 'すべての乗り継ぎが成立',
  'transports.remove.body':
    'この移動は予約番号と座席ごと、この旅行から完全に外れます。欠航・運休だけなら、状態を「キャンセル」にしてください。',
  'transports.remove.confirm': '移動を削除',
  'transports.menu.edit': '移動を編集…',
  'transports.field.service': '便名',
  'transports.field.bookingRef': '予約番号',
  'transports.field.seat': '座席',
  'transports.field.distance': '距離',
  'transports.noTime': '時刻は未設定',
  'transports.toast.statusFailed.title': '状態を変更できませんでした',
  'transports.toast.statusFailed.body': '移動は元の状態のままです。',
  'transports.refusal.gone':
    'このウィンドウを開いている間に削除されました。下書きを新しい移動として保存するか、ウィンドウを閉じて最新の一覧を確認してください。',
  'transports.action.saveAsNew': '新しい移動として保存',
  'transports.refusal.goneTitle': 'この移動はもう存在しません',
  'transports.error.saveFallback': '少ししてからもう一度お試しください。',
  'transports.toast.removed': '移動を削除しました',
  'transports.toast.removeFailed': '移動を削除できませんでした',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': '移動を追加',
  'transports.dialog.editTitle': 'この移動を編集',
  'transports.dialog.description':
    '飛行機、列車、フェリー、空港からの移動。時刻は切符に印字された現地時間です。',
  'transports.form.modeLegend': '移動手段',
  'transports.form.timingError': '時刻を確認してください',
  'transports.field.namePlaceholder': 'JAL HND発 CDG着',
  'transports.field.place': '場所',
  'transports.field.code': 'コード',
  'transports.field.date': '日付',
  'transports.field.time': '出発時刻以降',
  'transports.field.departurePlaceholder': '東京 羽田',
  'transports.field.arrivalPlaceholder': 'パリ シャルル・ド・ゴール',
  'transports.field.carrier': '運行会社',
  'transports.field.serviceNumber': '便名・列車番号',
  'transports.field.bookingRefHint': 'カウンターで読み上げる番号です。',
  'transports.field.notesPlaceholder':
    '通路側を希望。荷物は京都まで通しで預託。',
  'transports.action.add': '移動を追加',
  'transports.action.save': '移動を保存',
  'transports.action.saving': '移動を保存中',
  'transports.toast.added': '移動を追加しました',
  'transports.toast.addedBody': '移動の順番に入りました。',
  'transports.toast.addFailed': '移動を追加できませんでした',
  'transports.toast.updated': '移動を更新しました',
  'transports.toast.updateFailed': '移動を更新できませんでした',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': '名称',
  'field.time': '時刻',
  'field.price': '料金',
  'field.notes': 'メモ',
  'field.status': '状態',
  'form.saveError': '保存できませんでした',
  'action.cancel': 'キャンセル',
  'action.showCode': '{label} を表示',
  'book.status.none': '状態なし',
  'book.status.pending': '確認待ち',
  'book.status.confirmed': '確定',
  'book.status.completed': '完了',
  'book.status.cancelled': 'キャンセル済み',
  'book.toast.statusFailed': '状態を変更できませんでした',
  'book.toast.statusFailedBody': '予約は元の状態のままです。',
  'book.toast.removed': '予約を削除しました',
  'book.toast.removeFailed': '予約を削除できませんでした',
  'book.empty.title': 'まだ予約はありません',
  'book.empty.body':
    '宿、席、ツアー、チケットはここに。入口で必要になる確認番号を控え、日付を入れれば旅程の時間軸に並びます。',
  'book.empty.action': '最初の予約を追加',
  'book.filtered.title': 'その種類はまだありません',
  'book.filtered.body':
    '選んだ種類の予約はここにはありません。フィルターを解除すると残りが表示されます。',
  'book.filtered.action': 'フィルターを解除',
  'book.panel.outstanding': 'まだ片づいていない',
  'book.panel.outstandingEmpty':
    '未処理はありません — ここはすべて片づいています。',
  'book.panel.settled': '片づいた',
  'book.panel.settledEmpty':
    'まだ何も片づいていません — すべてこれから追いかけます。',
  'book.import.badge': '未確認のインポート',
  'book.import.hint':
    '確認メールから取り込みました。開いて保存すると確認済みになります。',
  'book.import.action': 'インポート',
  'book.import.title': 'ファイルから予約をインポート',
  'book.import.description':
    '確認書をここに置けば読み取ります。目で見るまで、旅行には何も追加されません。',
  'book.import.drop.idle': 'ここにファイルを置く、または選ぶ',
  'book.import.drop.active': '離すと追加されます',
  'book.import.drop.formats':
    'PDF、保存したメール、ウェブページ、写真、Word、Excel、カレンダーファイル、JSON エクスポート。',
  'book.import.drop.limits': '一度に {files} 件まで、1 件 {size} まで。',
  'book.import.drop.browse': 'ファイルを選ぶ',
  'book.import.refused.format':
    '「{filename}」はこのインポートが読めるファイルではありません。読めるのは PDF、保存したメール、ウェブページ、写真、Word や Excel の書類、カレンダーファイル、JSON エクスポートです。',
  'book.import.refused.tooMany':
    '一度に {files} 件までです。残りは追加していません。',
  'book.import.refused.tooLarge':
    '「{filename}」は {size} です。インポートが読めるのは {limit} までです。',
  'book.import.refused.empty':
    '「{filename}」は空なので、読むものがありません。',
  'book.import.ceiling.title':
    'このワークスペースは今月の確認書をすべて読み終えました',
  'book.import.ceiling.body':
    'プランには月 {ceiling} 件のファイル読み取りが含まれ、枠は 1 日に戻ります。予約は手入力でいつでも追加できます。',
  'book.import.ceiling.none':
    '確認書ファイルの読み取りは、このワークスペースのプランに含まれていません',
  'book.import.ceiling.noneBody':
    'プランを上げると確認書を読み取ってもらえます。手入力での追加はいつでもできます。',
  'book.import.widget.title': '確認書を読んでいます',
  'book.import.widget.working': '{total} 件中 {done} 件を読み取り',
  'book.import.widget.file': '「{filename}」を読んでいます',
  'book.import.widget.done': {
    other: '{count} 件の予約を確認できます',
  },
  'book.import.widget.review': '確認する',
  'book.import.widget.failed': '「{filename}」は読めませんでした',
  'book.import.widget.stalled': '思ったより時間がかかっています',
  'book.import.widget.check': 'もう一度確認',
  'book.import.widget.dismiss': '閉じる',
  'book.import.review.dismissWarning':
    '「{filename}」を閉じますか？未確定の行はこの一覧からアクセスできなくなります。確認画面を閉じるだけなら処理は保持されます。行が表示されなくなった場合、一時データの有効期限が切れた可能性があります。処理を一覧から削除するか、再確認できます。',
  'book.import.review.title': '読み取った内容',
  'book.import.review.from': '「{filename}」より',
  'book.import.review.selectAll': 'すべて選ぶ',
  'book.import.review.selectNone': '選択を解除',
  'book.import.review.confirm': {
    other: '{count} 件の予約を追加',
  },
  'book.import.review.confirmNone': '追加する予約を選んでください',
  'book.import.review.cancel': 'キャンセル',
  'book.import.review.needsReview': '確認が必要',
  'book.import.review.needsReviewHint':
    '一部の項目は書類にありませんでした。追加したあとに予約を開いてください。',
  'book.import.review.noPrice': '金額は読み取れず',
  'book.import.review.noPriceHint':
    '書類にはっきり書かれていなかったので、推測せず空のままにしました。',
  'book.import.review.untitled': '名称のない予約',
  'book.import.empty.title': 'そのファイルから予約は見つかりませんでした',
  'book.import.empty.body':
    '「{filename}」には確認書らしいものがありませんでした。別のファイルを試すか、手入力で追加してください。',
  'book.import.failed.title': '「{filename}」は読めませんでした',
  'book.import.failed.body':
    'ファイルは開きましたが、中身を読み取れませんでした。別のファイルを試すか、手入力で追加してください。',
  'book.import.failed.retry': '別のファイルを試す',
  'book.import.uploadFailed': '「{filename}」はアップロードされませんでした',
  'book.import.uploadRetry': 'もう一度試す',
  'book.import.actionFailed': 'しばらくしてからもう一度お試しください。',
  'book.import.toast.added': {
    other: '{count} 件の予約を追加しました',
  },
  'book.import.partial.title':
    '{total} 件のうち {written} 件の予約を追加しました',
  'book.import.partial.body':
    '残りは選んだままです。もう一度追加すると、その分だけ書き込みます。',
  'book.import.partial.retry': '残りを追加',
  'book.journeyLink': '移動タブで見る',
  'filter.all': 'すべて',
  'book.remove.body':
    '時間軸から完全に消えます。取消だけなら、記録を残すために状態を「キャンセル済み」にしてください。',
  'book.remove.confirm': '予約を削除',
  'book.menu.edit': '予約を編集…',
  'book.menu.open': '予約を開く',
  'book.noDate': '日付は未設定',
  'book.until': 'まで',
  'book.provider': '提供元',
  'book.where': '場所',
  'book.guests': '人数',
  'book.confirmation': '確認番号',
  'book.undated': '日付を入れると時間軸に並びます',
  statusOf: '{title} の状態',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'まだ状態なし',
  'book.statusChoice.pending': '確認待ち — 相手の返事を待っています',
  'book.dialog.addTitle': '予約を追加',
  'book.dialog.editTitle': 'この予約を編集',
  'book.dialog.typeLegend': 'どんな予約ですか',
  'book.field.namePlaceholder': '西新宿1-19-3',
  'book.field.priceHint': 'まだ精算していなければ空のままで。',
  'book.field.confirmation': '確認番号',
  'book.field.confirmationHint': '受付で尋ねられる番号です。',
  'book.field.day': '日程に紐づける',
  'book.field.dayHint': '旅程に固定して、計画に表示させます。',
  'book.field.noDay': '旅程に入れない',
  'book.field.link': 'リンク',
  'book.field.notesPlaceholder':
    '遅いチェックインを手配済み。エレベーターから離れた部屋を希望。',
  'book.action.add': '予約を追加',
  'book.action.save': '予約を保存',
  'book.action.saving': '予約を保存中',
  'book.toast.added': '予約を追加しました',
  'book.toast.addedBody': '時間軸に並びました。',
  'book.toast.addFailed': '予約を追加できませんでした',
  'book.toast.updated': '予約を更新しました',
  'book.toast.updateFailed': '予約を更新できませんでした',
  'book.toast.ledgerRefused': '保存しましたが、費用には入れられませんでした',
  'book.toast.ledgerRefusedBody':
    '予約を開いてもう一度保存すると、費用の行が追加されます。',

  'book.emptyFacts':
    '名前以外はまだ何も入っていません。開いて時刻・料金・確認番号を足してください。',
  'book.onItinerary': '旅程に登録: {day}',
  'book.dayNumber': '{n} 日目',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'その他',
  'book.field.host': 'ホテルまたはホスト',
  'book.field.restaurant': '店名',
  'book.field.operator': '主催',
  'book.field.issuer': '発行元',
  'book.field.carrier': '運行会社',
  'book.field.address': '住所',
  'book.field.meetingPoint': '集合場所',
  'book.field.venue': '会場',
  'book.field.fromTo': '区間',
  'book.field.checkIn': 'チェックイン',
  'book.field.date': '日付',
  'book.field.validOn': '有効日',
  'book.field.departs': '出発',
  'book.field.checkOut': 'チェックアウト',
  'book.field.ends': '終了',
  'book.field.arrives': '到着',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'ジブリ美術館',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': '誰が取ってくれているか',
  'book.example.accommodationTitle': 'ホテルグレイスリー新宿 · ツイン2室',
  'book.example.restaurantTitle': '傳での夕食',
  'book.example.activityTitle': 'teamLab Planets、チケット4枚',
  'book.example.tourTitle': '嵐山の竹林散策',
  'book.example.ticketTitle': 'ジブリ美術館、10:00入館',
  'book.example.transportTitle': 'のぞみ21号 京都行き',
  'book.example.otherTitle': '何を予約したか',
  'book.hint.accommodation':
    'ホテル、旅館、アパート — 泊まる場所ならどこでも。',
  'book.hint.restaurant': '予約した席。守るべきは時間です。',
  'book.hint.activity': '教室、銭湯、予約した体験。',
  'book.hint.tour': '場所と時間、そして待っているガイド。',
  'book.hint.ticket': '時間指定の入場、美術館パス、試合。番号は手元に。',
  'book.hint.transport': '予約した座席。移動まるごと・番号付きは{module}へ。',
  'book.hint.other': 'あなたの名前で押さえてあって、他に当てはまらないもの。',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': '荷造り',
  'lists.kind.todo': 'やること',
  'lists.kind.shopping': '買い物',
  'lists.kind.documents': '書類',
  'lists.kind.fallback': 'リスト',
  'colour.none': '色なし',
  'colour.pine': '松',
  'colour.inkBlue': 'インクブルー',
  'colour.amber': '琥珀',
  'colour.green': '緑',
  'colour.red': '赤',
  'colour.slate': 'スレート',
  'lists.toast.created': 'リストを作成しました',
  'lists.toast.createdBody': '忘れてはいけないものを最初に入れましょう。',
  'lists.toast.createFailed': 'リストを作成できませんでした',
  'lists.toast.updated': 'リストを更新しました',
  'lists.toast.updateFailed': 'リストを更新できませんでした',
  'lists.error.weightLimit': '重量上限はグラム単位の整数です。',
  'lists.dialog.editTitle': 'このリストを編集',
  'lists.dialog.editBody': '名前を変える、種類を変える、あるいは一人に任せる。',
  'lists.dialog.addBody':
    '荷造り、やること、買い物、忘れてはいけない書類 — それぞれに専用のリストを。',
  'lists.action.new': '新しいリスト',
  'lists.field.namePlaceholder': '機内持ち込み',
  'lists.field.kind': '種類',
  'lists.field.kindAria': 'リストの種類',
  'lists.field.owner': '所属',
  'lists.field.ownerHint': '共有リストは誰でもチェックできます。',
  'lists.field.everyone': '旅行の全員',
  'lists.field.weightLimit': '重量上限',
  'lists.field.weightLimitHint': 'グラム。守るべき上限がなければ空のままで。',
  'colour.legend': '色',
  'lists.action.saving': 'リストを保存中',
  'lists.action.save': 'リストを保存',
  'lists.action.create': 'リストを作成',
  'lists.item.toast.added': '項目を追加しました',
  'lists.item.toast.addFailed': '項目を追加できませんでした',
  'lists.item.toast.updated': '項目を更新しました',
  'lists.item.toast.updateFailed': '項目を更新できませんでした',
  'lists.item.error.quantity': '数量は1から999までの整数です。',
  'lists.item.error.weight': '重さはグラム単位の整数です。',
  'lists.item.dialog.editTitle': 'この項目を編集',
  'lists.item.dialog.addTitle': '項目を追加する',
  'lists.item.field.label': '項目',
  'lists.item.field.placeholder': 'パスポート',
  'field.category': 'カテゴリ',
  'lists.item.field.priority': '優先度',
  'lists.priorityChoice.high': '高 — 忘れない',
  'lists.priorityChoice.low': '低 — 余裕があれば',
  'lists.priorityChoice.normal': '普通',
  'lists.item.field.quantity': '数量',
  'lists.item.field.weight': '重さ',
  'lists.item.field.weightHint': 'グラム、1個あたり。',
  'lists.item.field.owner': '誰の担当か',
  'lists.item.owner.nobody': '特に誰でもない',
  'lists.item.action.saving': '項目を保存中',
  'lists.item.action.save': '項目を保存',
  'lists.item.action.add': 'リストに追加',
  'lists.template.loadError': '今はテンプレートを読み込めませんでした。',
  'lists.template.toast.added': 'テンプレートからリストを追加しました',
  'lists.template.toast.addFailed': 'テンプレートは適用されませんでした',
  'lists.template.error.apply': 'それは適用できませんでした',
  'lists.template.error.load': 'テンプレートを読み込めませんでした',
  'lists.template.empty.title': 'テンプレートはまだありません',
  'lists.template.empty.body':
    'リストの「{menu}」を選ぶと、今後のどの旅行でもここに表示されます。',
  'lists.template.applying': 'テンプレートを適用中',
  'lists.template.dialogTitle': 'テンプレートから始める',
  'lists.template.loading': 'テンプレートを読み込み中',
  'lists.template.apply': 'テンプレートを適用',
  'lists.template.from': 'テンプレートから',
  'lists.template.save.menu': 'テンプレートとして保存',
  'lists.template.save.title': 'テンプレートとして保存',
  'lists.template.save.disclosure':
    'ワークスペースの全員が、このテンプレートと中身を見て、そこからリストを作成できます。',
  'lists.template.save.nameLabel': 'テンプレート名',
  'lists.template.save.submit': 'テンプレートを保存',
  'lists.template.save.saving': 'テンプレートを保存しています',
  'lists.template.save.toast': 'テンプレートを保存しました',
  'lists.template.save.toastBody':
    '「{name}」として保存しました。どの旅行でも「{from}」からリストを作成できます。',
  'lists.template.save.toastFailed': 'テンプレートを保存できませんでした',
  'lists.template.save.failed':
    'テンプレートを保存できませんでした。接続を確認して、もう一度お試しください。',
  'lists.template.save.forbidden':
    '旅行のリストをテンプレートとして保存できるのは、その旅行のオーナーと編集者だけです。',
  'lists.template.save.conflict.title':
    'ワークスペースには「{name}」という名前のテンプレートがすでにあります',
  'lists.template.save.conflict.body':
    '別の名前を選ぶか、「{suggested}」として保存して両方を残してください。',
  'lists.template.save.conflict.copy': '「{suggested}」として保存',
  'lists.template.save.replace.action': '置き換える',
  'lists.template.save.replace.title': '「{name}」を置き換えますか？',
  'lists.template.save.replace.body':
    'ワークスペースの全員にとって、このテンプレートがこのリストに置き換わります。すでにこのテンプレートから作成したリストは変わりません。この操作は元に戻せません。',
  'lists.template.save.replace.confirm': 'テンプレートを置き換える',
  'lists.template.save.replace.busy': 'テンプレートを置き換え中',
  'lists.template.save.limit.templates':
    'ワークスペースに保存できるテンプレートは最大{max}件です。使わないテンプレートを1つ削除してから、これを保存してください。',
  'lists.template.save.limit.items':
    'テンプレートに入れられる項目は最大{max}件で、このリストはそれを超えています。',
  'lists.template.delete.label': '「{name}」を削除',
  'lists.template.delete.title': '「{name}」を削除しますか？',
  'lists.template.delete.body':
    'このテンプレートと{value}件の項目は、ワークスペースの全員から削除されます。このテンプレートから作成済みのリストは変更されません。この操作は元に戻せません。',
  'lists.template.delete.confirm': 'テンプレートを削除',
  'lists.template.delete.done': '「{name}」を削除しました。',
  'lists.template.delete.toastFailed': 'テンプレートを削除できませんでした',
  'lists.template.delete.failed':
    'このテンプレートを削除できませんでした。接続を確認して、もう一度お試しください。',
  'lists.template.delete.forbidden':
    'このテンプレートを削除できるのは、保存した本人かワークスペースの管理者だけです。',
  'lists.template.rename.label': '「{name}」の名前を変更',
  'lists.template.rename.title': 'テンプレートの名前を変更',
  'lists.template.rename.body':
    '新しい名前はワークスペースの全員に表示されます。テンプレートの内容は変わりません。',
  'lists.template.rename.submit': '名前を変更',
  'lists.template.rename.saving': 'テンプレートの名前を変更しています',
  'lists.template.rename.done': '名前を「{name}」に変更しました。',
  'lists.template.rename.conflict':
    'ワークスペースには「{name}」という名前のテンプレートがすでにあります。別の名前を選んでください。',
  'lists.template.rename.toastFailed':
    'テンプレートの名前を変更できませんでした',
  'lists.template.rename.failed':
    'テンプレートの名前を変更できませんでした。接続を確認して、もう一度お試しください。',
  'lists.template.rename.forbidden':
    'このテンプレートの名前を変更できるのは、保存した本人かワークスペースの管理者だけです。',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': '担当なし',
  'lists.toast.listRemoved': 'リストを削除しました',
  'lists.toast.listRemoveFailed': 'リストを削除できませんでした',
  'lists.toast.itemRemoved': '項目を削除しました',
  'lists.toast.itemRemoveFailed': '項目を削除できませんでした',
  'lists.toast.reset': 'リストをリセットしました',
  'lists.toast.resetBody': 'すべてのチェックを外し、次の旅行に備えました。',
  'lists.toast.resetFailed': 'リストをリセットできませんでした',
  'lists.toast.tickFailed': 'チェックを保存できませんでした',
  'lists.toast.tickFailedBody': '項目は元の状態に戻りました。',
  'lists.toast.tickPartlyFailedBody':
    '一部の項目だけが保存されました。残りは元のままです。',
  'lists.toast.assignFailed': '担当の割り当てを保存できませんでした',
  'lists.toast.orderFailed': '新しい並び順を保存できませんでした',
  'lists.toast.orderFailedBody': 'リストは元の状態に戻りました。',
  'lists.filter.todo': 'まだやること',
  'lists.filter.done': '完了',
  'lists.scope.all': 'すべてのリスト',
  'lists.scope.shared': '共有',
  'lists.scope.mine': '自分の',
  'lists.empty.mine.title': '自分のリストはまだありません',
  'lists.empty.shared.title': '共有リストはまだありません',
  'lists.empty.mine.body':
    '自分のリストはあなただけがチェックします — 他の人が見る必要のないものに。',
  'lists.empty.shared.body':
    '共有リストは誰でもチェックできるので、二人が同じ変換プラグを持っていくことがありません。',
  'lists.remove.list': 'リストを削除',
  'lists.remove.item': '項目を削除',
  'lists.remove.itemBody': 'このリストから外れます。ほかは変わりません。',
  'lists.menu.editList': 'リストを編集…',
  'lists.menu.tickAll': 'すべてチェック',
  'lists.menu.untickAll': 'すべてのチェックを外す',
  'lists.menu.reset': '次の旅行に向けてリセット',
  'lists.menu.dragOrderLong': 'ドラッグできる並び順に切り替える',
  'lists.menu.groupAgain': 'グループ表示に戻す',
  'lists.menu.dragOrder': 'ドラッグ可能な並び順に切り替える',
  'lists.menu.groupByCategory': 'グループ表示にする',
  'lists.weight.packed': '{weight} 分を荷造り済み',
  'lists.weight.packedOver': '{weight} 分を荷造り済み — 上限超え',
  'lists.weight.packedOf': '{weight} 分を荷造り済み（上限 {limit}）',
  'lists.weight.packedOfOver':
    '{weight} 分を荷造り済み（上限 {limit}）— 上限超え',
  'lists.progress.ticked': '{total} 件のうち {done} 件をチェック',
  'lists.items.empty.title': 'このリストは空です',
  'lists.items.empty.body':
    '忘れてはいけないものを最初に入れましょう — 下の入力欄がいちばん早いです。',
  'lists.items.doneEmpty.title': 'まだ何もチェックしていません',
  'lists.items.doneEmpty.body': '何かにチェックを入れると、ここに並びます。',
  'lists.items.todoEmpty.title': 'ここはすべて完了しています',
  'lists.items.todoEmpty.body':
    'このリストの項目はすべてチェック済みです。「{label}」に切り替えると表示されます。',
  'lists.category.other': 'その他すべて',
  'lists.group.add': 'グループを追加',
  'lists.group.addAria': '{list}にグループを追加',
  'lists.group.dialog.addTitle': 'グループを追加',
  'lists.group.field.name': 'グループ名',
  'lists.group.field.namePlaceholder': '衣類',
  'lists.group.error.name': 'グループ名は1〜60文字です。',
  'lists.group.error.duplicate':
    'このリストには同じ名前のグループがすでにあります。',
  'lists.group.error.ceiling': '1つのリストに作れるグループは{max}個までです。',
  'lists.item.error.ceiling': '1つのリストに入る項目は{max}件までです。',
  'lists.group.toast.added': 'グループを追加しました',
  'lists.group.toast.addFailed': 'グループを追加できませんでした。',
  'lists.group.toast.addFailedBody': '少し待ってからもう一度お試しください。',
  'lists.group.dialog.renameTitle': 'このグループの名前を変更',
  'lists.group.dialog.save': '名前を保存',
  'lists.group.menu.rename': 'グループ名を変更…',
  'lists.group.menu.delete': 'グループを削除',
  'lists.group.menu.up': '上へ移動',
  'lists.group.menu.down': '下へ移動',
  'lists.group.menu.tickAll': 'このグループをすべてチェック',
  'lists.group.menu.untickAll': 'このグループのチェックをすべて外す',
  'lists.group.toast.moved': '{name}は{total}件中{position}番目になりました',
  'lists.group.toast.reorderFailed':
    '並び順を保存できませんでした。グループは元のままです。',
  'lists.group.toast.reorderFailedBody':
    '少し待ってからもう一度お試しください。',
  'lists.group.toggle': '{name}の項目',
  'lists.starter.action': 'スターターセットを追加',
  'lists.starter.preview': {
    other:
      '書類、衣類、洗面用具、ガジェット、健康。まず使える項目数：{count}。',
  },
  'lists.starter.toast': 'スターターセットを追加しました',
  'lists.starter.failed':
    'スターターセットを追加できませんでした。何も変更されていません。',
  'lists.starter.group.documents': '書類',
  'lists.starter.group.clothing': '衣類',
  'lists.starter.group.toiletries': '洗面用具',
  'lists.starter.group.tech': 'ガジェット',
  'lists.starter.group.health': '健康',
  'lists.starter.item.passport': 'パスポートまたは身分証',
  'lists.starter.item.insurance': '旅行保険',
  'lists.starter.item.tickets': 'チケットと予約',
  'lists.starter.item.cards': '銀行カードと現金',
  'lists.starter.item.tshirts': 'Tシャツ',
  'lists.starter.item.underwear': '下着と靴下',
  'lists.starter.item.jacket': '上着',
  'lists.starter.item.shoes': '歩きやすい靴',
  'lists.starter.item.toothbrush': '歯ブラシと歯磨き粉',
  'lists.starter.item.shampoo': 'シャンプーと石けん',
  'lists.starter.item.deodorant': '制汗剤',
  'lists.starter.item.sunscreen': '日焼け止め',
  'lists.starter.item.charger': 'スマホの充電器',
  'lists.starter.item.powerbank': 'モバイルバッテリー',
  'lists.starter.item.adapter': '変換プラグ',
  'lists.starter.item.headphones': 'ヘッドホン',
  'lists.starter.item.medication': '処方薬',
  'lists.starter.item.firstAid': '救急セット',
  'lists.starter.item.painkillers': '鎮痛剤',
  'lists.starter.item.sanitizer': '手指消毒液',
  'lists.group.remove.title': '「{name}」を削除しますか？',
  'lists.group.remove.confirm': 'グループを削除',
  'lists.group.remove.body': {
    other: '中の項目{count}件は、グループなしでリストに残ります。',
  },
  'lists.group.remove.bodyEmpty': '中には何もありません。',
  'lists.group.toast.renamed': 'グループ名を変更しました',
  'lists.group.toast.removed': 'グループを削除しました',
  'lists.group.toast.renameFailed':
    '新しい名前を保存できませんでした。グループは元の名前のままです。',
  'lists.group.toast.renameFailedBody':
    '少し待ってからもう一度お試しください。',
  'lists.group.toast.removeFailed':
    'グループを削除できませんでした。項目は元のままです。',
  'lists.group.toast.removeFailedBody':
    '少し待ってからもう一度お試しください。',
  'lists.group.legacy.body':
    'これらの見出しはまだ名前の変更も削除もできません。',
  'lists.group.legacy.action': 'グループにする',
  'lists.group.legacy.actionAria': '{list}の見出しをグループにする',
  'lists.group.legacy.done':
    '名前の変更や削除、折りたたみ、グループ間の項目の移動、担当者の指定ができるようになりました。',
  'lists.group.people.title': '担当する人',
  'lists.group.people.done': '完了',
  'lists.group.peopleAria': '{name}の担当を選択（現在：{people}）',
  'lists.group.peopleNone': 'まだ誰もいません',
  'lists.group.toast.peopleSaved': '{name}の担当を保存しました',
  'lists.group.toast.peopleFailed':
    '担当を保存できませんでした。変更はありません。',
  'lists.group.toast.peopleFailedBody':
    '少し待ってからもう一度お試しください。',
  'lists.group.legacy.ceiling':
    'すでにあるグループと合わせると、上限の{max}個を超えます。',
  'lists.group.legacy.failed':
    '見出しを変換できませんでした。何も変わっていません。',
  'lists.group.legacy.failedBody': '少し待ってからもう一度お試しください。',
  'lists.group.empty': 'このグループにはまだ何もありません',
  'lists.group.toast.itemAdded': '{name}を追加しました',
  'lists.item.menu.moveTo': '移動…',
  'lists.item.moveTo.title': '「{name}」の移動先',
  'lists.item.toast.moved': '「{item}」を{group}に移動しました',
  'lists.item.toast.movedOut': '「{item}」を「その他すべて」に移動しました',
  'lists.item.toast.moveFailed':
    '移動を保存できませんでした。項目は元の場所に戻りました。',
  'lists.item.toast.moveFailedBody': '少し待ってからもう一度お試しください。',
  'lists.group.addItem': '{name}に項目を追加',
  'lists.item.field.group': 'グループ',
  'lists.item.field.groupHint':
    '任意です。グループのない項目は「そのほか」に入ります。',
  'lists.item.field.groupNone': 'グループなし',
  'lists.item.field.groupLegacy':
    '今は「{heading}」の下にありますが、まだグループではありません。',
  'lists.items.empty.viewerBody': 'このリストにはまだ何も追加されていません。',
  'lists.dnd.fallbackName': 'この項目',
  'lists.dnd.picked': '{name} をつかみました。',
  'lists.dnd.dropped': '{name} を置きました。新しい並び順を保存しています。',
  'lists.dnd.cancelled': 'キャンセルしました。並び順は変わりません。',
  'lists.menu.editItem': '項目を編集…',
  'lists.quickAdd.placeholder': '項目を入力して Enter',
  'lists.quickAdd.aria': 'このリストに項目を追加',
  'lists.quickAdd.detailsHint': '重さ・グループ・担当者を指定して追加',
  'lists.quickAdd.detailsAria': 'すべての詳細を付けて項目を追加',
  'lists.show': '表示',
  'lists.priority.high': '高',
  'lists.action.add': '追加',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    other: '{count} 件',
  },
  'lists.template.copiedIn': {
    other: '{count} 件を取り込みました。チェックの準備ができています。',
  },
  'lists.remove.listBody': {
    other:
      'このリストと {count} 件の項目がこの旅行から外れます。保存したテンプレートはそのままです。',
  },

  'lists.item.dialog.body':
    '名前以外は任意です。重さを入れると荷物の合計が正確になり、グループを選ぶと見出しの下にまとまります。',
  'lists.template.dialogBody':
    'テンプレートは、ワークスペースが保存しているリストです。適用すると、この旅行に新しいリストとしてコピーされます。元のテンプレートは変わりません。',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': '「{name}」を削除しますか？',
  actionsFor: '{name} の操作',
  'lists.dnd.reorder': '{name} を並べ替え',
  'lists.action.untickItem': '{name} のチェックを外す',
  'lists.action.tickOffItem': '{name} をチェック',
  'lists.item.assignAria': '{name} を誰かに割り当てる',
  'lists.item.reassignAria': '{item} は {owner} の担当 — 割り当て直す',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty': 'この予約に、一覧で見て分かる名前を付けてください。',
  'error.titleLong': '名前は160文字までにしてください。',
  'book.error.required': 'この予約には {field} が足りません。',
  'book.error.timeNeedsDate': '時刻には、その日付が必要です。',
  'book.error.endTimeNeedsDate': '終了時刻には、その日付が必要です。',
  'book.error.endsBeforeStart': 'これは始まる前に終わっています。',
  'book.fieldName.checkInDay': 'チェックイン日',
  'book.fieldName.checkOutDay': 'チェックアウト日',
  'book.stay.pickDay': '日を選ぶ',
  'book.stay.nights': {
    other: '{count} 泊',
  },
  'book.stay.range': '{from} から {to}',
  'book.stay.label': '宿泊',
  'book.remove.keepsNights':
    '宿泊した夜は旅程に残ります。削除されるのは予約だけです。',
  'book.menu.removeWithStay': '予約と宿泊を削除',
  'book.removeStay.body': '予約と、それが支払う夜の両方が削除されます。',
  'book.toast.stayRemoved': '予約と宿泊を削除しました',
  'book.error.endTimeBeforeStart': '終了時刻が開始時刻より前です。',
  'book.error.guests': '人数は1000までの整数で入れてください。',
  'error.price': 'この金額は読み取れません。',
  'book.error.url': 'リンクは http:// か https:// で始めてください。',
  'book.error.confirmationLong': 'この確認番号は長すぎて保存できません。',
  'book.error.stopGone': 'その停車地はこの旅程にもうありません。',
  'book.ledger.unlinked':
    'この予約の費用行は旅の費用に残りますが、予約とのひも付けは解除されます。',
  'book.ledger.updated': 'この予約の費用行は{money}に更新されます。',
  'book.ledger.needsDate':
    'この予約に日付を入れると、費用が旅の費用に追加されます。',
  'book.ledger.added': 'この旅の費用に{money}の行が追加されます。',
  'book.fieldName.provider': '運行会社',
  'book.fieldName.location': '場所',
  'book.fieldName.confirmationNumber': '確認番号',
  'book.fieldName.link': 'リンク',
  'book.fieldName.date': '日付',
  'book.fieldName.time': '時刻',
  'book.fieldName.endDate': '終了日',
  'book.fieldName.endTime': '終了時刻',
  'book.fieldName.guests': '人数',
  'book.fieldName.price': '料金',
  'book.fieldName.stop': '停車地',
  'book.field.stop': '紐づける立ち寄り先',
  'book.field.stopHint': 'この予約が予定のどの立ち寄り先のものか。',
  'book.field.stopHintEmpty':
    'まず日程に場所を追加すると、この予約を紐づけられます',
  'book.field.stopPlaceholder': '立ち寄り先なし',
  'book.field.stopSearch': '立ち寄り先と日を検索',
  'book.field.stopEmpty': '該当する立ち寄り先はありません',
  'book.ledger.splitStale.title':
    '保存しましたが、割り勘の合計が合わなくなりました',
  'book.ledger.splitStale.body':
    '予約と新しい料金は保存しましたが、この費用の分担は新しい合計に合わせられませんでした。「費用」でこの項目を開いて、分担を直してください。',
  'book.action.done': '完了',
  'book.copyConfirmation': '{title} の確認番号',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': '飛行機',
  'transports.mode.train': '列車',
  'transports.mode.bus': 'バス',
  'transports.mode.ferry': 'フェリー',
  'transports.mode.car': '車',
  'transports.mode.taxi': 'タクシー',
  'transports.mode.transit': '公共交通',
  'transports.mode.metro': '地下鉄',
  'transports.mode.tram': '路面電車',
  'transports.mode.bike': '自転車',
  'transports.mode.walk': '徒歩',
  'transports.mode.other': 'その他',
  'transports.mode.fallback': '移動',
  'transports.rank.earliest': '到着が早い順',
  'transports.rank.fewestChanges': '乗り換えが少ない順',
  'transports.connection.findStop': '停留所を探す',
  'transports.connection.findStopSearch': 'HND、東京、羽田…',
  'transports.connection.findStopEmpty': 'その名前の停留所は目録にありません。',
  'transports.connection.hideStops': '停車地を隠す',
  'transports.connection.seeStops': '停車地を見る',
  'transports.connection.saving': '接続を保存しています',
  'transports.connection.use': 'これにする',
  'transports.connection.onFoot': '徒歩',
  'transports.connection.service': '便',
  'transports.connection.direct': '直通',
  'transports.connection.changes': {
    other: '乗り換え {changes} 回',
  },
  'transports.connection.tooLong':
    'この接続は区間が {max} を超えていて、旅程の記録一つには収まりません。短い区間で探し、残りは別に記録してください。',
  'transports.connection.refusal.ceiling': '今月の検索回数は残っていません',
  'transports.connection.refusal.unconfigured':
    'この配備では接続検索が無効です',
  'transports.connection.refusal.provider':
    '時刻表サービスから応答がありません',
  'transports.connection.refusal.plan':
    '接続検索はこのプランに含まれていません',
  'transports.connection.refusal.planBody':
    '旅程の中から時刻表を検索するにはプランを変更してください。移動は手入力でも記録できます。',
  'transports.connection.refusal.ceilingBody':
    '今月分の{ceiling}回を使い切りました。翌月1日に戻ります。移動は手入力でも記録できます。',
  'transports.connection.refusal.unconfiguredBody':
    'ここには時刻表サービスが設定されていないため、検索は行われていません。移動は手入力で記録してください。',
  'transports.connection.refusal.providerBody':
    '表示できるものが返ってきませんでした。少し待って再試行するか、移動を手入力で記録してください。',
  'transports.connection.invitation':
    '停留所を二つと日付を、時刻表が答えます。選ぶまで何も保存されません。',
  'transports.connection.empty':
    'その日、その二つの停留所を結ぶ接続は見つかりませんでした。隣の駅を試すか、交通手段の絞り込みを広げてください。',
  'transports.connection.credit': '時刻表データ提供:',
  'transports.connection.searchFailed': '検索は実行されませんでした',
  'transports.connection.searchFailedBody':
    '少ししてからもう一度お試しください。',
  'transports.connection.saved': '接続を保存しました',
  'transports.connection.replaced': '経路を差し替えました',
  'transports.connection.replacedBody': '予約番号と座席はそのままです。',
  'transports.connection.saveFailed': '接続は保存されませんでした',
  'transports.connection.saveError': '保存できませんでした',
  'transports.connection.fromHint':
    '停留所を選んでください — 時刻表が尋ねるのは場所で、名前ではありません。',
  'transports.connection.toHint': '目録から停留所を選んでください。',
  'transports.connection.timeHint':
    '時刻表は直後の数便を返すため、ここでどの便かが決まります。',
  'transports.connection.onlyModes': 'この手段だけ',
  'transports.connection.searching': '時刻表を検索しています',
  'transports.connection.search': '接続を検索',
  'transports.connection.title': '{from} から {to} へ',
  'transports.status.idea': '検討中',
  'transports.status.pending': '確認待ち',
  'transports.status.confirmed': '確定',
  'transports.status.completed': '完了',
  'transports.status.cancelled': '取消',
  'transports.end.fromAirport': '出発空港',
  'transports.end.toAirport': '到着空港',
  'transports.end.fromPort': '出発港',
  'transports.end.toPort': '到着港',
  'transports.end.fromStation': '出発駅',
  'transports.end.toStation': '到着駅',
  'transports.end.from': '出発',
  'transports.end.to': '到着',
  'transports.end.pickUp': '受取',
  'transports.end.dropOff': '返却',
  'transports.end.departureDay': '出発日',
  'transports.end.arrivalDay': '到着日',
  'transports.end.pickUpDay': '受取日',
  'transports.end.returnDay': '返却日',
  'transports.dayNumber': '{n}日目',
  'transports.error.titleEmpty':
    'この移動に、一覧で見て分かる名前を付けてください。',
  'transports.error.date': '日付は YYYY-MM-DD の形で書きます。',
  'transports.error.time': '時刻は 24 時間制の HH:MM で書きます。',
  'transports.error.departureNeedsDate': '出発時刻には、その日付が必要です。',
  'transports.error.arrivalNeedsDate': '到着時刻には、その日付が必要です。',
  'transports.error.code': 'コードは 2〜8 文字の英数字です。',
  'transports.error.distance': '距離はキロメートル単位の数値で、100,000 まで。',
  'transports.error.arrivesBeforeDeparts':
    'この移動は出発より前に到着しています。',
  'transports.error.timingHint':
    'どちらかをずらして、この移動に実際に間に合うようにしてください。',
  'transports.error.arrivalDayBeforeDeparture':
    '到着日が出発日より前になっています。',
  'transports.error.returnDayBeforePickUp':
    '返却日が受取日より前になっています。',
  'transports.field.noDay': '日付はまだ未定',
  'transports.fill.legend': '入力のしかた',
  'transports.fill.manual': '自分で入力する',
  'transports.fill.searchAgain': 'もう一度検索',
  'transports.fill.search': '接続を検索',
  'transports.chain.unsplit': 'ひとつの旅程に戻す',
  'transports.field.arrivalDayHint': '翌朝に到着する旅程はここでそう伝えます。',
  'transports.chain.splitHint':
    '途中で乗り換えますか。各区間を便名・のりば・座席・時刻ごとに記録します。',
  'transports.chain.split': '区間に分ける',
  'transports.chain.stopNumber': '停車地{n}',
  'transports.chain.change': '乗り換え {n}',
  'transports.chain.removeStation': '{label} を削除',
  'transports.chain.findStation': '空港や駅を探す',
  'transports.chain.findStationFor': '{label} の空港や駅を探す',
  'transports.chain.findPlaceholder': 'HND、羽田、東京…',
  'transports.chain.findEmpty': '該当なし — 下に自分で入力してください。',
  'transports.chain.stopLabel': '停車地',
  'transports.chain.stopPlaceholder': '新大阪',
  'transports.chain.timezoneHint': 'この停車地の時計',
  'transports.chain.timezoneAt': '{label} のタイムゾーン',
  'transports.chain.timezonePlaceholder': '未指定',
  'transports.chain.timezoneSearch': '東京、リスボン、UTC…',
  'transports.chain.acrossClocks': '{gap}（時計は二つ）',
  'transports.chain.addStopAfter': '{label} の後に停車地を追加',
  'transports.chain.servicePlaceholder': 'ひかり500号',
  'transports.chain.leaves': '{label} 発',
  'transports.chain.reaches': '{label} 着',
  'transports.chain.dayOfLeg': '区間 {n} の{label}',
  'transports.chain.formError': 'この連続は保存できません',
  'transports.chain.atCap':
    '一つの連続に入る区間は最大 {max} — 一度の保存が運べる量の上限であって、乗り換えの回数の上限ではありません。',
  'transports.chain.hint':
    'どの区間にも停車地を足せば乗り換えを記録できます。区間ごとに列車番号・番線・座席を持ちます。',
  'transports.field.timezone': 'タイムゾーン',
  'transports.field.platform': '番線',
  'transports.chain.legNumber': '区間 {n}',
  'transports.chain.platform': '{value} 番線',
  'transports.chain.seat': '座席 {value}',
  'transports.chain.error.stopName':
    'すべての停車地に名前が必要です — ここで乗り換えます。',
  'transports.chain.error.stopNameLong':
    '停車地の名前は200文字未満にしてください。',
  'transports.chain.error.timezone': 'リストからタイムゾーンを選んでください。',
  'transports.chain.error.tooManyLegs':
    '1つの経路に含められる区間は最大{max}件です。',
  'transports.bookingRefFor': '{title} の予約番号',
  'transports.doorToDoor': 'ドアツードアで {gap} です。',
  'transports.title.fromTo': '{operator} {from}発 {to}行き',
  'transports.title.from': '{operator} {from}発',
  'transports.title.to': '{operator} {to}行き',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': '比べる時刻がありません',
  'transports.junction.unknown.detail':
    '両方の移動に日付と時刻を入れると、この乗り換えを確認します。',
  'transports.junction.impossible.headline':
    '前の移動の到着より {gap} 早く出発します',
  'transports.junction.impossible.detail':
    '「{to}」が「{from}」の到着より先に出発するため、両方には乗れません。どちらかをずらしてください。',
  'transports.junction.tight.headline': '乗り換え {gap}',
  'transports.junction.tight.detail':
    '{mode} はふつう {required} ほど必要です。これはぎりぎりです。',
  'transports.junction.tight.detailAt':
    '{place} での {mode} はふつう {required} ほど必要です。これはぎりぎりです。',
  'transports.junction.ok.headline': '{gap} の間隔',
  'transports.junction.ok.detail':
    '{landing} に到着しますが、次の移動は {boarding} 発です — そこまで行く必要があります。',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'メモを共有しました',
  'collab.note.toast.sharedBody': '旅行の全員がもう見られます。',
  'collab.note.toast.shareFailed': 'メモを共有できませんでした',
  'collab.note.toast.updated': 'メモを更新しました',
  'collab.note.toast.updateFailed': 'メモを更新できませんでした',
  'collab.note.dialog.editTitle': 'このメモを編集',
  'collab.note.dialog.addTitle': '新しい共有メモ',
  'collab.note.dialog.body':
    'おすすめの店、ビザの条件、玄関の暗証番号 — 旅行の全員が覚えておくべきことを一か所に。',
  'collab.note.field.title': 'タイトル',
  'collab.note.field.titlePlaceholder': '玄関の暗証番号',
  'collab.note.field.body': 'メモ',
  'collab.note.field.bodyPlaceholder':
    '4821 のあとに # キー。キーボックスはドアの左側です。',
  'collab.note.field.categoryHint': 'ボードをフィルターでまとめます。任意。',
  'collab.note.field.categoryPlaceholder': '手配',
  'collab.note.field.pin': 'ボードの上部に固定',
  'collab.note.field.pinHint':
    '固定したメモは、あとから何が増えても先頭に並びます。',
  'collab.note.action.saving': 'メモを保存中',
  'collab.note.action.save': 'メモを保存',
  'collab.note.action.share': 'メモを共有',
  'collab.poll.toast.opened': '投票を開始しました',
  'collab.poll.toast.openedBody': '旅行の全員がもう投票できます。',
  'collab.poll.toast.openFailed': '投票を開始できませんでした',
  'collab.poll.dialog.addTitle': '新しい投票',
  'collab.poll.field.question': '質問',
  'collab.poll.field.questionPlaceholder': '最後の夜はどこで食べますか？',
  'collab.poll.field.optionsLegend': '選択肢',
  'collab.poll.field.option': '項目 {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'もう一つの項目',
  'collab.poll.action.addOption': '項目を追加',
  'collab.poll.action.removeOption': '項目を削除 {n}',
  'collab.poll.field.multi': '複数選べるようにする',
  'collab.poll.field.multiHint':
    'オフなら一人一票で、考えが変われば票が移ります。',
  'collab.poll.action.opening': '投票を開始中',
  'collab.poll.action.open': '投票を開始',
  'collab.poll.error.tooFew': '投票には選ぶものが少なくとも二つ必要です。',
  'collab.poll.error.duplicate':
    '二つの項目が同じことを言っています。それぞれ別の言い方にしてください。',
  'collab.presence.viewingNow': 'が閲覧中',
  'collab.presence.unnamed': '名前のないメンバー',
  'collab.presence.tabsOpen': {
    other: '{name} — タブ {count} 個を開いています',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': '同意',
  'collab.reaction.love': 'いいね',
  'collab.reaction.funny': '笑える',
  'collab.reaction.celebrate': 'おめでとう',
  'collab.reaction.thanks': 'ありがとう',
  'collab.reaction.looking': '見てます',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}（あなたを含む）',
  'collab.thread.today': '今日',
  'collab.thread.emptyBody':
    'この旅行の参加者全員でひとつのスレッドを共有します。ここで決めたことはグループチャットに散らばらず、旅行と一緒に残ります。',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': '最初のメッセージを書こう',
  'collab.thread.loadOlder': '以前のメッセージを読み込む',
  'collab.thread.loadingOlder': '以前のメッセージを読み込み中',
  'collab.thread.loadOlderFailed': '以前のメッセージを読み込めませんでした',
  'collab.thread.retry': '再試行',
  'collab.thread.start': 'ここから会話が始まります',
  'collab.thread.loadedEarlier': {
    other: '以前のメッセージを{earlier}件読み込みました',
  },
  'collab.thread.newFrom': '{name}さんからの新着メッセージ',
  'collab.thread.newMany': {
    other: '新着メッセージ{new}件',
  },
  'collab.toast.reactionFailed': 'リアクションを保存できませんでした',
  'collab.toast.messageDeleted': 'メッセージを削除しました',
  'collab.toast.deleteFailed': 'メッセージを削除できませんでした',
  'collab.toast.notSent': '未送信',
  'collab.toast.notSentBody':
    'メッセージを送信できませんでした。少ししてからもう一度どうぞ。',
  'collab.toast.messageUpdated': 'メッセージを更新しました',
  'collab.toast.editFailed': '編集を保存できませんでした',
  'collab.message.deleteTitle': 'このメッセージを削除しますか？',
  'collab.message.deleteBody':
    '本文がスレッドから消えます。返信はその場に残ります。',
  'collab.message.delete': 'メッセージを削除',
  'collab.message.reply': '返信',
  'collab.message.menuEdit': 'メッセージを編集…',
  'collab.message.react': 'このメッセージにリアクション',
  'collab.message.edited': '編集済み',
  'collab.message.actionsFor': '{name} のメッセージの操作',
  'collab.compose.editingYours': '自分のメッセージを編集中',
  'collab.compose.replyingTo': '{name} に返信中',
  'collab.compose.cancelReply': '返信をやめる',
  'collab.compose.cancelEdit': '編集をやめる',
  'collab.compose.placeholder': '旅行のみんなへ',
  'collab.compose.placeholderText': 'グループに何か書く…',
  'collab.compose.editPlaceholder': '自分のメッセージを編集',
  'collab.compose.editPlaceholderText': '書いた内容を変える…',
  'collab.compose.send': 'メッセージを送信',
  'collab.compose.savingEdit': '編集を保存中',
  'collab.compose.save': '保存',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint': 'Enterで送信、ShiftとEnterで改行します。',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Escapeでキャンセルします。',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch': '送信ボタンでメッセージを送信します。',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': '再試行',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    '変更内容は入力欄に残っています。接続を確認してから、もう一度お試しください。',
  'collab.hint.sends': 'で送信',
  'collab.hint.addsLine': 'で改行',
  'collab.hint.cancels': 'で取り消し',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'メモを削除しました',
  'collab.toast.noteRemoveFailed': 'メモを削除できませんでした',
  'collab.notes.empty.title': '共有メモはありません',
  'collab.notes.empty.body':
    'おすすめの店、ビザの条件、玄関の暗証番号 — 旅行の全員が覚えておくべきこと。',
  'collab.notes.empty.action': '最初のメモを書く',
  'collab.note.menu.edit': 'メモを編集…',
  'collab.note.menu.unpin': '固定を解除',
  'collab.note.menu.pin': '上部に固定',
  'collab.note.remove': 'メモを削除',
  'collab.note.removeBody': 'メモは旅行の全員のボードから消えます。',
  'collab.note.new': '新しいメモ',
  'collab.poll.toast.voteFailed': 'あなたの票を保存できませんでした',
  'collab.poll.toast.voteFailedBody': '集計は変わっていません。',
  'collab.poll.toast.closed': '投票を締め切りました',
  'collab.poll.toast.closeFailed': '投票を締め切れませんでした',
  'collab.poll.toast.removed': '投票を削除しました',
  'collab.poll.toast.removeFailed': '投票を削除できませんでした',
  'collab.polls.heading': '投票一覧',
  'collab.polls.empty.title': '開いている投票はありません',
  'collab.polls.empty.body':
    'レストランで意見がまとまらないときは、投票にかけて答えが自然に決まるのを待ちましょう。',
  'collab.polls.empty.action': 'みんなに聞く',
  'collab.poll.menu.close': '投票を締め切る',
  'collab.poll.remove': '投票を削除',
  'collab.poll.removeTitle': 'この投票を削除しますか？',
  'collab.poll.actionsFor': '投票「{question}」の操作',
  'collab.badge.pinned': '固定中',
  'collab.badge.closed': '締切',
  'collab.badge.open': '受付中',
  'collab.badge.multi': '複数選択可',
  'collab.badge.leading': '首位',
  'collab.poll.removeBody': {
    other: '「{question}」と、その {count} 票が全員から消えます。',
  },
  'collab.poll.result': {
    other: '{label} — {count} 票中 {votes} 票',
  },
  'collab.poll.resultMine': {
    other: '{label} — {count} 票中 {votes} 票（あなたの票を含む）',
  },
  'collab.poll.voteCount': {
    other: '{count} 票',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'ファイルを読み込めませんでした',
  'files.page.empty': '添付ファイルはまだありません',
  'files.page.summary': '{files} · この旅行で {size}',
  'files.page.thisTrip': 'この旅行',
  'files.page.workspaceStorage': 'ワークスペースのストレージ',
  'files.page.photosCaption': 'この旅行の画像',
  'files.page.documents': 'チケットと領収書',
  'files.page.documentsCaption': '入国審査や経費精算にすぐ使えます',
  'files.count.filtered': '{total} 件中 {shown} 件',
  'files.storage.meter': '{limit} 中 {used}',
  'files.storage.meterUnlimited': '無制限のうち {used}',
  'files.storage.ofLimit': '/ {limit}',
  'files.storage.percentUsed': '{percent}% 使用済み',
  'files.storage.unlimited': '無制限',
  'files.error.missingTripFile': 'そのファイルはこの旅行に含まれていません。',
  'files.error.missingCopy': 'このファイルの保存済みコピーが見つかりません。',
  'files.reject.empty': '「{name}」は空なので、保存する内容がありません。',
  'files.reject.tooLarge':
    '「{name}」のサイズは {size} です。ファイルごとの上限は {limit} です。',
  'files.reject.unsupportedType':
    '「{name}」のファイル形式はこのワークスペースでサポートされていません。PDF、画像、文書、またはカレンダーファイルをお試しください。',
  'files.reject.quota':
    '「{name}」の保存には {size} が必要ですが、プランの容量 {limit} のうち空きは {remaining} しかありません。ファイルを削除するか、プランをアップグレードしてください。',
  'files.count.attached': { other: 'ファイル {count} 件' },
  'files.kind.document': '書類',
  'files.kind.photo': '写真',
  'files.kind.ticket': 'チケット',
  'files.kind.receipt': '領収書',
  'files.kind.map': '地図',
  'files.kind.other': 'その他',
  'files.kindChoice.ticket': 'チケットまたはパス',
  'files.kindChoice.map': '地図または経路',
  'files.toast.removed': 'ファイルを削除しました',
  'files.toast.removeFailed': 'ファイルを削除できませんでした',
  'files.toast.downloadFailed': 'ダウンロードが始まりませんでした',
  'files.toast.gone': 'このファイルはこのタブではもう利用できません。',
  'files.toast.uploadFailed': 'アップロードに失敗しました。もう一度どうぞ。',
  'files.toast.updated': 'ファイルを更新しました',
  'files.toast.updateFailed': 'ファイルを更新できませんでした',
  'files.storage.full': 'このワークスペースの保存容量が足りません',
  'files.storage.used':
    '{limit} 中 {used} を使用中です。下のファイルを削除するか、上位プランに移ってから追加してください。',
  'files.storage.perFile': '1件あたり {size} まで',
  'files.action.add': 'ファイルを追加',
  'files.action.choose': 'ファイルを選ぶ',
  'files.action.upload': 'ファイルをアップロード',
  'files.places.title': '場所のファイル',
  'files.places.description':
    'この旅行の場所をGeoJSONまたはGPXでダウンロードします。GPXには有効な座標のある場所のみが含まれ、GeoJSONにはすべての場所が保持されます。',
  'files.places.action': '場所をダウンロード (.geojson)',
  'files.places.gpxAction': '場所をダウンロード (.gpx)',
  'files.places.gpxDone':
    'GPXをダウンロードしました。有効な座標がなく除外された場所：{formattedCount}。',
  'files.places.gpxAllOmitted':
    '地点のないGPXをダウンロードしました。有効な座標がないため、すべての場所が除外されました：{formattedCount}。',
  'files.places.empty':
    'ダウンロードするには、この旅行に場所を追加してください。',
  'files.places.error':
    '場所のファイルを準備できませんでした。もう一度お試しください。',
  'files.places.pending': '場所のファイルを準備中…',
  'files.places.done': '場所のファイルをダウンロードしました。',
  'files.calendar.live.action': '自動更新されるカレンダーリンク',
  'files.calendar.live.title': '自動更新されるカレンダーリンク',
  'files.calendar.warning':
    'このリンクを持つ人は、アカウントなしで旅行の場所、時刻、住所、メモを読めます。パスワードと同様に保護してください。',
  'files.calendar.enable.action': 'リンクを作成',
  'files.calendar.link.once':
    '今すぐコピーしてください。表示は一度だけです。紛失した場合は新しいリンクを作成してください。古いリンクは使えなくなります。',
  'files.calendar.link.address': 'リンクのアドレス',
  'files.calendar.link.copy': 'リンクをコピー',
  'files.calendar.link.copied': 'リンクをコピーしました',
  'files.calendar.link.copyFailed':
    'コピーできませんでした。アドレスを選択して手動でコピーしてください。',
  'files.calendar.link.open': 'カレンダーアプリで開く',
  'files.calendar.link.google': 'Google カレンダーに追加',
  'files.calendar.link.outlook': 'Outlook に追加',
  'files.calendar.link.done': '完了',
  'files.calendar.link.stays':
    '確認番号、料金、ファイルは planned.travel 内に保管されます。',
  'files.calendar.freshness':
    'カレンダーアプリに変更が表示されるまで、数時間またはそれ以上かかることがあります。',
  'files.calendar.state.on': 'カレンダーリンクは有効です',
  'files.calendar.state.lastFetched':
    'カレンダーがこのリンクを最後に確認したのは{when}です',
  'files.calendar.state.neverFetched': 'まだ取得されていません',
  'files.calendar.rotate.action': '新しいリンクを作成',
  'files.calendar.rotate.confirmTitle': '新しいリンクを作成しますか？',
  'files.calendar.rotate.confirmBody':
    '古いリンクはすぐに使えなくなります。そのリンクを使っているカレンダーは、新しいリンクを設定するまで更新されなくなります。',
  'files.calendar.rotate.busy': '新しいリンクを作成中…',
  'files.calendar.error.rotate':
    '新しいリンクが作成されたか確認できませんでした。現在の状態は以下に表示されています。必要に応じてもう一度お試しください。',
  'files.calendar.rotate.confirm': '新しいリンクを作成',
  'files.calendar.off.action': '無効にする',
  'files.calendar.off.confirmTitle': 'このカレンダーリンクを無効にしますか？',
  'files.calendar.off.confirmBody':
    'リンクはすぐに使えなくなります。取得済みの予定はカレンダーに残りますが、更新されなくなります。',
  'files.calendar.off.confirm': '無効にする',
  'files.calendar.off.busy': '無効にしています…',
  'files.calendar.closeGuard.title': 'リンクをコピーせずに閉じますか？',
  'files.calendar.closeGuard.body':
    '再表示はできません。新しいリンクを作成する必要があります。',
  'files.calendar.closeGuard.confirm': 'そのまま閉じる',
  'files.calendar.closeGuard.cancel': '開いたままにする',
  'files.calendar.error.enable':
    'リンクの作成を確認できませんでした。現在の状態は以下のとおりです。有効なのにリンクを見ていない場合は、無効にして作成し直してください。',
  'files.calendar.error.off':
    'リンクの無効化を確認できませんでした。現在の状態は以下のとおりです。必要に応じて再試行してください。',
  'files.calendar.error.load':
    'この旅行のカレンダーリンクを確認できませんでした。再試行してください。',
  'files.calendar.retry': '再試行',
  'files.calendar.off.confirmBodyUnused':
    'このリンクはまだ使われていません。すぐに使えなくなります。',
  'files.calendar.link.fallback':
    'スマートフォンで追加できない場合は、パソコンでこのページを開いてください。',
  'files.calendar.link.newTab': '新しいタブで開きます',
  'files.calendar.title': 'カレンダー',
  'files.calendar.description':
    'この旅行を、いつも使っているカレンダーアプリに取り込めます。',
  'files.calendar.download.action': 'カレンダーファイルをダウンロード (.ics)',
  'files.calendar.download.hint':
    '現時点の旅行のスナップショットです。自動では更新されません。',
  'files.calendar.undated':
    'この旅行にはまだ日付がないため、日付のある予約と移動だけが表示されます。',
  'files.calendar.download.error':
    'ファイルを準備できませんでした。もう一度お試しください。',
  'files.calendar.timesNote':
    'タイムゾーンのある移動は、世界中どこでも同じ瞬間に表示されます。それ以外は、カレンダーがどこにあっても予定した時刻のまま表示されます。',
  'files.drop.active': 'ドロップしてアップロード',
  'files.drop.pasteHint': 'コピーした画像やスクリーンショットを貼り付けます',
  'files.reject.blockedType':
    '「{name}」は追加されませんでした。XML ファイルと圧縮された SVG ファイルは、安全のためここには保存されません。PDF か画像として保存し、そちらを追加してください。',
  'files.drop.idle': 'ここにファイルをドラッグ',
  'files.empty.title': 'この旅行にファイルはありません',
  'files.empty.body':
    'チェックインカウンターでメールを掘り返す羽目になるものは、すべてここに、その旅行に付けて置けます。',
  'files.empty.hint':
    '搭乗券、ホテルの確認書、チケット、保険書類、そして支出の裏づけになる領収書。',
  'files.heading': '添付',
  'files.tableCaption': 'この旅行に付いているファイル',
  'files.menu.download': 'ダウンロード',
  'files.menu.rename': '名前と説明を変更…',
  'files.menu.remove': 'ファイルを削除',
  'files.remove.body':
    'ファイルは旅行からだけでなく保存領域からも消え、{size} が空きます。取り消せません。',
  'files.queue.clear': '完了分を片付ける',
  'files.column.file': 'ファイル',
  'files.column.size': 'サイズ',
  'files.column.addedBy': '追加者',
  'files.column.when': '日時',
  'files.status.uploaded': 'アップロード済み',
  'files.status.failed': '失敗',
  'files.status.cancelled': '中止',
  'files.status.uploading': 'アップロード中',
  'files.status.waiting': '待機中',
  'files.error.nameEmpty': 'ファイルには、あとで見つけられる名前が必要です。',
  'files.field.kindHint': 'どのフィルターに入り、どの記号が付くかを決めます。',
  'files.field.kindAria': 'ファイルの種類',
  'files.field.description': '説明',
  'files.field.descriptionPlaceholder':
    '保険証券 — 同行者全員が対象、請求窓口は2ページ目。',
  'files.dialog.title': 'ファイルの詳細',
  'files.action.saving': 'ファイルを保存中',
  'files.action.save': '詳細を保存',
  'files.queue.someFailed': {
    other:
      '{count} 件のファイルがアップロードされませんでした。理由は各行に出ています。ほかの分には影響ありません。',
  },

  'files.action.cancelUploadOf': '{name} のアップロードを中止',
  'files.action.dismissOf': '{name} を閉じる',
  'files.status.downloadingOf': '{name} をダウンロード中',
  'files.status.uploadingOf': '{name} をアップロード中',
  'files.status.uploadingCount': {
    other: '{count} 件のファイルをアップロード中',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - 作成: {when}',
  'files.export.madeAt': '{date} {time}',
  'files.export.email.subject': 'エクスポートの準備完了: {title}',
  'files.export.email.body': {
    other: '{title}のエクスポートができました。{count}日間保存されます。',
  },
  'files.export.email.action': 'エクスポートへ移動',
  'files.export.email.text': '{body}\n\n{limit}\n\nエクスポートへ移動: {url}',
  'files.export.limit': {
    other: '各旅行では最新の{count}件のエクスポートが保存されます。',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': '旅行をエクスポート',
  'files.export.description':
    '旅行の印刷用コピーです。日程、立ち寄り先、予約、移動、宿泊が含まれます。アカウントを持っていない人に渡せます。',
  'files.export.kept': {
    other: '各エクスポートは{count}日間保存されます。',
  },
  'files.export.empty.title': 'エクスポートはまだありません',
  'files.export.empty.body':
    '旅行の印刷用コピーを作って、アカウントのない人に送りましょう。',
  'files.export.empty.bodyViewer': '旅行のオーナーまたは編集者が作成できます。',
  'files.export.format.pdf': 'PDFファイル',
  'files.export.format.html': '印刷用ページ',
  'files.export.artifact': '旅行のエクスポート、{date}',
  'files.export.download': 'ダウンロード',
  'files.export.downloadLabelPdf': '{date} に作成された PDF をダウンロード',
  'files.export.downloadLabelHtml':
    '{date} に作成された印刷用ページをダウンロード',
  'files.export.error.list': 'エクスポートの一覧を読み込めませんでした。',
  'files.export.retry': 'もう一度試す',
  'files.export.error.missing':
    'このエクスポートはすでに保存されていません。もう一度旅行をエクスポートしてください。',
  'files.export.error.missingViewer':
    'このエクスポートはすでに保存されていません。',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'アップロードを中止しました。',
  'files.error.badAnswer':
    'サーバーの返答をこのブラウザーが読み取れませんでした。',
  'files.error.connection':
    'アップロード中に接続が切れました。ネットワークを確認して、もう一度どうぞ。',
  'files.error.timeout': 'アップロードが時間切れになりました。もう一度どうぞ。',
  'files.error.refused': 'サーバーがアップロードを拒否しました（{status}）。',
  'files.error.downloadShape': 'ダウンロードが保存できない形で返ってきました。',
  'files.error.downloadFailed': 'ダウンロードに失敗しました（{status}）。',
  'files.toast.uploadedOne': 'ファイルをアップロードしました',
  'files.toast.uploadedManyBody': 'この旅行に {size} 追加しました。',
  'files.toast.failedOne': 'そのファイルはアップロードされませんでした',
  'files.toast.failedManyBody': '下の一覧に、それぞれの理由が出ています。',
  'files.error.tooMany': {
    other:
      '一度に追加できるのは {count} 件までなので、「{name}」は外れました。単独でもう一度入れてください。',
  },
  'files.toast.uploadedMany': {
    other: '{count} 件のファイルをアップロードしました',
  },
  'files.toast.failedMany': {
    other: '{count} 件のファイルがアップロードされませんでした',
  },

  'files.export.request': '旅行をエクスポート',
  'files.export.includeReferences': '確認コードを含める',
  'files.export.includeReferencesHint':
    'ワークスペース外の人に送る場合は選択しないでください。',
  'files.export.pending':
    'エクスポートを準備しています。このページを離れても、準備ができると一覧に表示されます。',
  'files.export.slow':
    '通常より時間がかかっています。準備ができるとここに表示されます。表示されない場合は再度エクスポートしてください。',
  'files.export.refresh': '更新',
  'files.export.ready': 'エクスポートの準備ができました',
  'files.export.quota': {
    other:
      'このワークスペースの月間上限{count}回を使い切りました。{date}にカウントが再開します。',
  },
  'files.export.error.request': 'エクスポートを開始できませんでした',
  'files.export.error.requestBody':
    'この試行はカウントされていません。しばらくして再度お試しください。',
  'files.export.doc.overview': '概要',
  'files.export.doc.timezone': 'タイムゾーン',
  'files.export.doc.days': '日数',
  'files.export.doc.day': { other: '{count}日目 - {date}' },
  'files.export.doc.dayUndated': { other: '{count}日目' },
  'files.export.doc.dayEmpty': 'まだ予定はありません。',
  'files.export.doc.reservations': '予約',
  'files.export.doc.transport': '交通',
  'files.export.doc.reference': '確認コード {code}',
  'files.export.doc.route': '{from}から{to}へ',
  'files.export.doc.stays': '宿泊先',
  'files.export.doc.nights': { other: '泊数：{count}' },
  'files.export.doc.truncatedDays': {
    other: 'すべての日程が収まらないため、最初の{count}日間を表示しています。',
  },
  'files.export.doc.truncatedRows': {
    other: '全{total}件のうち最初の{count}件を表示。',
  },
  'files.export.notify': '準備ができたらメールで通知する',
  'files.export.viewer':
    'エクスポートを作成できるのは所有者と編集者のみです。既存のファイルはダウンロードできます。',
  'files.export.jump': 'エクスポートへ移動',
  'files.export.fromLink': 'リンクからのエクスポート',
  'files.export.linkGone':
    'このエクスポートは保存されていません。下で新しく作成してください。',
  'files.export.allowance': {
    other: '今月のエクスポート使用数：{used} / {count}',
  },
  'files.export.allowanceUnlimited': {
    other: '今月のエクスポート：{count} 件',
  },
  'files.export.linkGoneViewer': 'このエクスポートはすでに保存されていません。',
  'files.calendar.tab.trip': 'この旅行',
  'files.calendar.tab.workspace': '自分の旅行',
  'files.calendar.workspace.warning':
    'このリンクを持つ人は誰でも、アカウントなしで、このワークスペース内であなたが参加するアーカイブされていない旅行を閲覧できます。開始日が最も新しい{count}件が対象で、新しい旅行は自動的に表示されます。パスワードと同じように保護してください。',
  'files.calendar.workspace.nameNote':
    'このリンクはカレンダーに「planned.travel」と表示されます。複数ある場合は名前を変更してください。',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': '休暇日数 {year}',
  'vacay.allowance.daysLeft': {
    other: '残り{value}日',
  },
  'vacay.allowance.daysOver': {
    other: '{value}日超過',
  },
  'vacay.allowance.progress': '使用日数: {used} / {total}',
  'vacay.allowance.tile.days': '日数',
  'vacay.allowance.tile.used': '使用済み',
  'vacay.allowance.tile.carried': '繰り越し',
  'vacay.allowance.tile.edit.days': '日数を編集、現在 {value}',
  'vacay.allowance.input.days': '{year}年の休暇日数',
  'vacay.allowance.input.invalid': '0〜365の整数を入力してください。',
  'vacay.allowance.save': '保存',
  'vacay.allowance.cancel': 'キャンセル',
  'vacay.allowance.saving': '保存中…',
  'vacay.allowance.default.hint':
    '既定の日数です。選択して自分の日数を設定できます。',
  'vacay.allowance.saved': '休暇日数を保存しました。',
  'vacay.allowance.error.days': {
    other:
      '休暇日数を保存できませんでした。{year}年の表示は{value}日のままです。',
  },
  'vacay.allowance.retry': '再試行',
  'vacay.allowance.tile.edit.carried': '繰り越し日数を編集、現在 {value}',
  'vacay.allowance.input.carried': '{year}年に繰り越す日数',
  'vacay.allowance.carried.from': '{year}年からの繰り越し',
  'vacay.allowance.carried.opening':
    '{year}年より前から持ち越し。選択して編集できます。',
  'vacay.allowance.carried.off': '繰り越しはオフです',
  'vacay.allowance.carried.wholeDays':
    '翌年に繰り越せるのは丸1日単位のみです。端数の半日は繰り越されません。',
  'vacay.allowance.error.derived':
    '{year}年の繰り越し日数は{previousYear}年から自動計算されるため、編集できません。',
  'vacay.allowance.error.carried': {
    other:
      '繰り越し日数を保存できませんでした。{year}年の表示は{value}日のままです。',
  },
  'vacay.allowance.superseded': {
    other:
      '{year}年の繰り越し日数は{previousYear}年から自動計算されるようになりました。入力済みの値は{value}日でした。',
  },
  'vacay.pending.loading': '読み込み中',
  'vacay.error.title': '休暇プランナーを読み込めませんでした',
  'vacay.year.previous': '前の年',
  'vacay.year.next': '次の年',
  'vacay.settings.open': '休暇プランの設定',
  'vacay.settings.title': '休暇プランの設定',
  'vacay.settings.description':
    '使わなかった日数の繰り越し方法と、既定の日数を設定します。',
  'vacay.settings.carryOver': '使わなかった日数を翌年に繰り越す',
  'vacay.settings.carryOver.hint':
    'オフにすると繰り越し日数は非表示になりますが、削除はされません。',
  'vacay.settings.defaultAllowance': '既定の日数（年あたり）',
  'vacay.settings.defaultAllowance.hint':
    '自分の日数を設定していない年に適用されます。',
  'vacay.settings.save': '設定を保存',
  'vacay.settings.cancel': 'キャンセル',
  'vacay.settings.saved': '休暇プランの設定を保存しました。',
  'vacay.settings.error':
    '休暇プランの設定を保存できませんでした。変更は反映されていません。',
  'collections.page.eyebrow': 'コレクション',
  'collections.page.all': 'すべて',
  'collections.page.back': 'すべてのコレクション',
  'collections.page.savedPlaces': { other: '保存した場所：{count}件' },
  'collections.page.loadErrorTitle': 'このコレクションを読み込めませんでした',
  'collections.index.eyebrow': '保存した場所',
  'collections.index.title': 'コレクション',
  'collections.index.intro':
    'どの旅行のものか決まる前に、見つけた場所をとっておきましょう',
  'collections.index.collectionCount': {
    other: 'コレクション{count}件',
  },
  'collections.index.savedPlaceCount': {
    other: '保存した場所{count}件',
  },
  'collections.index.placeCount': {
    other: '{count}か所',
  },
  'collections.index.emptyTitle': 'コレクションはまだありません',
  'collections.index.emptyBody':
    '友人がすすめてくれたレストラン、雑誌で見たホテル、いつか歩きたいハイキングコース。旅行で必要になるまで、コレクションがすべて預かります。',
  'collections.index.countriesTitle': '場所の分布',
  'collections.index.noCountriesTitle': '国はまだありません',
  'collections.index.noCountriesBody':
    '国が設定された保存済みの場所が、件数の多い順にここに表示されます。',
  'collections.index.loadErrorTitle': 'コレクションを読み込めませんでした',
  'collections.status.idea': '検討中',
  'collections.status.shortlisted': '候補',
  'collections.status.planned': '計画済み',
  'collections.status.visited': '訪問済み',
  'collections.status.rejected': '見送り',
  'collections.sharing.everyone': 'このワークスペースの全員',
  'collections.sharing.onlyYou': '自分のみ',
  'collections.sharing.button': 'このコレクションを閲覧できる人を変更',
  'collections.sharing.title': 'このコレクションを閲覧できる人',
  'collections.sharing.everyone.body':
    'メンバーはコレクションの閲覧と、スポットの追加・編集・ラベル付けができます。削除できるのは所有者または管理者です。',
  'collections.sharing.onlyYou.body':
    'このワークスペースの他の人には、このコレクションもその中のスポットも表示されません。',
  'collections.sharing.removers':
    'スポットの削除やコレクションの削除ができるのは所有者または管理者のみです。',
  'collections.sharing.warning': {
    other:
      '他のメンバーが保存した{count}件のスポットは、そのメンバーに表示されなくなります。共有に戻すと再び表示されます。',
  },
  'collections.sharing.save': '保存',
  'collections.sharing.saved': '共有設定を更新しました。',
  'collections.sharing.failed':
    '閲覧できる人を変更できませんでした。何も変更されていません。',
  'collections.sharing.unconfirmed':
    '保存されたか確認できませんでした。再試行する前にコレクションを確認してください。',
  'collections.sharing.loadFailed': '共有設定を読み込めませんでした。',
  'collections.page.owner': '所有者：{name}',
  'collections.page.ownerLeft': '所有者：元メンバー',
  'collections.empty.title': 'まだ場所が保存されていません',
  'collections.empty.body':
    '自分で場所を追加するか、旅行から場所を追加してください。',
  'collections.fromTrip.button': '旅行から追加',
  'collections.fromTrip.title': '旅行から場所を追加',
  'collections.fromTrip.loading': '読み込み中',
  'collections.fromTrip.tripsLoadFailed': '旅行を読み込めませんでした。',
  'collections.fromTrip.placesLoadFailed':
    'この旅行の場所を読み込めませんでした。',
  'collections.fromTrip.noTrips': '場所を追加できる旅行がまだありません。',
  'collections.fromTrip.tripEmpty': 'この旅行には追加できる場所がありません。',
  'collections.fromTrip.back': '旅行に戻る',
  'collections.fromTrip.placesTitle': '{trip}の場所',
  'collections.fromTrip.alreadyIn': 'すでにこのコレクションにあります',
  'collections.fromTrip.addNone': '場所を追加',
  'collections.fromTrip.noneTicked': '追加する場所にチェックを入れてください。',
  'collections.fromTrip.privateNote':
    'この旅行はワークスペースと共有されていないため、メモと説明はコピーされません。',
  'collections.fromTrip.addedNone': '追加された場所はありません。',
  'collections.fromTrip.failed':
    'これらの場所を追加できませんでした。何も追加されていません。',
  'collections.fromTrip.unconfirmed':
    '場所が追加されたか確認できませんでした。もう一度試す前に、コレクションを確認してください。',
  'collections.saveTo.button': 'ほかのコレクションに保存',
  'collections.saveTo.title': 'ほかのコレクションに保存',
  'collections.saveTo.loadFailed': 'コレクションを読み込めませんでした。',
  'collections.saveTo.empty':
    'この場所を保存できるほかのコレクションがありません。',
  'collections.saveTo.alreadySaved': '保存済み',
  'collections.saveTo.saveNone': '保存',
  'collections.saveTo.noneChecked': '保存先のコレクションを選んでください。',
  'collections.saveTo.failed':
    'この場所を保存できませんでした。何も保存されていません。',
  'collections.saveTo.unconfirmed':
    '場所が保存されたか確認できませんでした。もう一度試す前に、コレクションを確認してください。',
  'collections.fromTrip.tripPlaces': {
    other: '{count}か所',
  },
  'collections.fromTrip.capped': {
    other: '{count}か所を選択中です。一度に追加できるのはここまでです',
  },
  'collections.fromTrip.footer': {
    other: '{count}か所が追加されます',
  },
  'collections.fromTrip.add': {
    other: '{count}か所を追加',
  },
  'collections.fromTrip.added': {
    other: '{count}か所を追加しました。',
  },
  'collections.fromTrip.alreadyThere': {
    other: '{count}か所はすでにありました。',
  },
  'collections.saveTo.cap': {
    other: '1つの場所を一度に保存できるのは、最大{count}件のコレクションです。',
  },
  'collections.saveTo.save': {
    other: '{count}件のコレクションに保存',
  },
  'collections.saveTo.saved': {
    other: '{count}件のコレクションに保存しました。',
  },
  'collections.bulk.region': '選択した場所',
  'collections.bulk.selected': {
    other: '{count}件選択中',
  },
  'collections.bulk.select': '{name}を選択',
  'collections.bulk.cap': {
    other: '{count}件選択中：一度に操作できる上限です。',
  },
  'collections.bulk.status': 'ステータスを設定',
  'collections.bulk.label': 'ラベルを追加',
  'collections.bulk.noLabels': 'ラベルはまだありません',
  'collections.bulk.labelFull': {
    other:
      '{count}件の場所はすでにラベルの上限に達しています。何も変更されていません。',
  },
  'collections.bulk.copy': '他のコレクションにコピー',
  'collections.bulk.remove': '削除',
  'collections.bulk.clear': '選択を解除',
  'collections.bulk.removeConfirm': {
    other:
      '{count}件の場所をこのコレクションから削除しますか？この操作は元に戻せません。',
  },
  'collections.bulk.removeConfirmButton': '削除',
  'collections.bulk.removed': {
    other: '{count}件の場所を削除しました。',
  },
  'collections.bulk.statusSet': {
    other: '{count}件の場所のステータスを{status}に設定しました。',
  },
  'collections.bulk.labelAdded': {
    other: '{count}件の場所に{label}を追加しました。',
  },
  'collections.bulk.hiddenNow': {
    other: '{count}件の場所がこのフィルターに一致しなくなりました。',
  },
  'collections.bulk.removeFailed':
    'これらの場所を削除できませんでした。何も変更されていません。もう一度お試しください。',
  'collections.bulk.statusFailed':
    'ステータスを変更できませんでした。何も変更されていません。もう一度お試しください。',
  'collections.bulk.labelFailed':
    'ラベルを追加できませんでした。何も変更されていません。もう一度お試しください。',
  'collections.bulk.unconfirmed':
    '結果を確認できませんでした。もう一度試す前にコレクションを確認してください。',
  'collections.filtered.title': 'このフィルターに合うものはありません',
  'collections.filtered.body':
    '別のステータスを選ぶか、絞り込みに使っているラベルを解除してください。',
  'collections.filtered.reset': 'フィルターをリセット',
  'collections.filtered.showing': { other: '表示中の保存した場所：{count}件' },
  'collections.map.label': 'このコレクションの場所の地図',
  'collections.map.toggle': '地図',
  'collections.map.pin': '{name}、{status}',
  'collections.map.fixFirst': '{name}に位置を追加',
  'collections.map.openFailed': 'この場所を開けませんでした。',
  'collections.list.showMore': 'さらに表示',
  'collections.list.loading': '場所をさらに読み込み中',
  'collections.list.retry': 'もう一度試す',
  'collections.list.loadFailed': '場所をさらに読み込めませんでした。',
  'collections.map.empty': {
    other: 'まだ位置のない場所：{count}件',
  },
  'collections.map.partial': {
    other: '地図にない場所：{count}件',
  },
  'collections.map.truncated': {
    other: '表示中の最初のピン：{count}件',
  },
  'collections.list.loaded': {
    other: '追加で読み込んだ場所：{count}件',
  },
  'collections.filters.statusGroup': 'ステータスで絞り込む',
  'collections.labels.filterGroup': 'ラベルで絞り込む',
  'collections.labels.panel': 'このコレクションのラベル',
  'collections.filtered.hidden': {
    other: '絞り込みで非表示の保存した場所：{count}件',
  },
  'collections.labels.manage': 'ラベルを管理',
  'collections.labels.count': {
    other: 'ラベル{count}件',
  },
  'collections.manager.title': 'ラベル',
  'collections.manager.description': {
    other:
      'このコレクションの場所をグループ分けできます。1つの場所に付けられるラベルは{count}個までです。',
  },
  'collections.manager.empty.title': 'ラベルはまだありません',
  'collections.manager.empty.body':
    'ラベルは「ブランチ」や「雨の日」のように自分で決める言葉で、どの場所にも付けられます。',
  'collections.manager.name': 'ラベル名',
  'collections.manager.colour': '色',
  'collections.manager.add': 'ラベルを追加',
  'collections.manager.rename': '{name}の名前を変更',
  'collections.manager.save': '保存',
  'collections.manager.cancel': 'キャンセル',
  'collections.manager.colourOf': '{name}の色',
  'collections.manager.duplicate':
    'このコレクションには同じ名前のラベルがすでにあります。',
  'collections.manager.limit': {
    other: 'このコレクションのラベルは上限の{count}個に達しています。',
  },
  'collections.manager.deleteLabel': '{name}を削除',
  'collections.manager.deleteBody': {
    other:
      '{name}は保存した場所{count}件に付いています。削除するとそれらの場所から外れますが、場所は残ります。',
  },
  'collections.manager.deleteConfirm': 'ラベルを削除',
  'collections.manager.deleteCancel': 'ラベルを残す',
  'collections.manager.saved': 'ラベルを保存しました',
  'collections.manager.deleted': 'ラベルを削除しました',
  'collections.manager.error':
    'ラベルの変更を確認できませんでした。再試行する前にラベルを確認してください。',
  'collections.manager.retry': 'もう一度試す',
  'collections.manager.nameRequired': 'ラベルに名前を付けてください。',
  'collections.manager.nameTooLong': {
    other: 'ラベル名の最大文字数：{count}',
  },
  'collections.placeLabels.button': 'ラベル',
  'collections.placeLabels.trigger': '{place}のラベル',
  'collections.placeLabels.hiddenNow':
    '{place}はラベルの絞り込みに一致しなくなったため、非表示になりました',
  'collections.placeLabels.none':
    'ラベルはまだありません。「ラベルを管理」で作成してください。',
  'collections.placeLabels.full': {
    other: '1つの場所に付けられるラベルは{count}個までです。',
  },
  'collections.placeLabels.saved': '{place}のラベルを更新しました',
  'collections.placeLabels.error':
    '{place}のラベルを確認できませんでした。再試行する前に確認してください。',
  'collections.placeLabels.retry': 'もう一度試す',
  'collections.card.noLocation': '場所の情報なし',
  'collections.card.noPrice': '価格の記録なし',
  'collections.card.website': 'ウェブサイト',
  'collections.actions.trigger': '{name} への操作',
  'collections.actions.edit': '詳細を編集',
  'collections.actions.delete': 'コレクションを削除…',
  'collections.edit.title': 'コレクションを編集',
  'collections.edit.name': '名前',
  'collections.edit.description': '説明',
  'collections.edit.colour': '色',
  'collections.edit.submit': '変更を保存',
  'collections.edit.saving': '保存中',
  'collections.edit.cancel': 'キャンセル',
  'collections.edit.saved': 'コレクションを更新しました',
  'collections.edit.errorTitle': '保存できませんでした',
  'collections.edit.error':
    '保存を確認できませんでした。再試行する前にコレクションを確認してください。',
  'collections.edit.nameRequired': 'コレクションに名前を付けてください。',
  'collections.edit.nameTooLong': { other: '名前の最大文字数：{count}' },
  'collections.edit.currentColour': '現在の色',
  'collections.discard.title': '変更を破棄しますか？',
  'collections.discard.confirm': '破棄',
  'collections.discard.keep': '編集を続ける',
  'collections.add.button': '場所を追加',
  'collections.add.title': '場所を追加',
  'collections.add.name': '名前',
  'collections.add.city': '市区町村',
  'collections.add.country': '国',
  'collections.add.address': '住所',
  'collections.add.website': 'ウェブサイト',
  'collections.add.phone': '電話',
  'collections.add.notes': 'メモ',
  'collections.add.price': '価格',
  'collections.add.currency': '通貨',
  'collections.add.position': '位置（任意）',
  'collections.add.position.hint':
    '地図から位置を貼り付けると、両方の欄に入力されます。',
  'collections.add.latitude': '緯度',
  'collections.add.longitude': '経度',
  'collections.add.position.pair':
    '緯度と経度の両方を入力するか、両方とも空にしてください。',
  'collections.add.name.required': '名前を入力してください。',
  'collections.add.name.tooLong': {
    other: '{count}文字以内で入力してください。',
  },
  'collections.add.price.invalid': '有効な価格を入力してください。',
  'collections.add.currency.required': 'この価格の通貨を選んでください。',
  'collections.add.website.invalid':
    'https://で始まるウェブアドレスを入力してください。',
  'collections.add.latitude.range': '緯度は-90から90の間で入力してください。',
  'collections.add.longitude.range':
    '経度は-180から180の間で入力してください。',
  'collections.add.save': '場所を保存',
  'collections.add.saved': '{name}をこのコレクションに追加しました。',
  'collections.add.failed':
    'この場所を保存できませんでした。入力内容はそのまま残っています。',
  'collections.add.unconfirmed':
    'この場所が保存されたか確認できませんでした。もう一度追加する前にコレクションを確認してください。',
  'collections.sheet.close': '閉じる',
  'collections.sheet.edit': '編集',
  'collections.sheet.cancelEdit': '編集をキャンセル',
  'collections.sheet.remove': '場所を削除',
  'collections.sheet.removeHint':
    '場所を削除できるのは{owner}または管理者だけです。',
  'collections.sheet.removeHintAdminOnly':
    '場所を削除できるのは管理者だけです。',
  'collections.sheet.save': '変更を保存',
  'collections.sheet.notes': 'メモ',
  'collections.sheet.noNotes': 'メモはまだありません',
  'collections.sheet.phone': '電話',
  'collections.sheet.website': 'ウェブサイト',
  'collections.sheet.savedBy': '{name}が保存',
  'collections.sheet.provenance': '{trip}（{month}）から保存',
  'collections.sheet.provenance.noDate': '{trip}から保存',
  'collections.sheet.provenance.unknown': '旅行から保存',
  'collections.sheet.saved': '変更を保存しました。',
  'collections.sheet.failed':
    '変更を保存できませんでした。入力内容はそのまま残っています。',
  'collections.sheet.unconfirmed':
    '変更が保存されたか確認できませんでした。もう一度試す前に場所を確認してください。',
  'collections.sheet.removeConfirm':
    '{name}をこのコレクションから削除しますか？この操作は元に戻せません。',
  'collections.sheet.removeConfirmButton': '削除',
  'collections.sheet.removed': '{name}をこのコレクションから削除しました。',
  'collections.sheet.removeFailed':
    'この場所を削除できませんでした。何も変更されていません。',
  'collections.sheet.removeUnconfirmed':
    'この場所が削除されたか確認できませんでした。コレクションを確認してください。',
  'collections.delete.title': '{name}を削除しますか？',
  'collections.delete.loading': 'コレクションの内容を読み込み中',
  'collections.delete.loadErrorTitle': 'コレクションを確認できませんでした',
  'collections.delete.loadError':
    '現在のコレクションを読み取れませんでした。もう一度お試しください。',
  'collections.delete.retry': 'もう一度試す',
  'collections.delete.places': { other: '保存した場所：{count}件' },
  'collections.delete.labels': { other: 'ラベル：{count}件' },
  'collections.delete.irreversible':
    'この操作は取り消せません。保存した場所とラベルはコレクションとともに削除されます。旅行内の場所には影響しません。',
  'collections.delete.typeName':
    '削除するにはコレクションの名前を入力してください。',
  'collections.delete.nameLabel': 'コレクション名',
  'collections.delete.nameNeeded':
    'このコレクションに保存した場所が追加されました。削除するには名前を入力してください。',
  'collections.delete.confirm': 'コレクションを削除',
  'collections.delete.deleting': '削除中',
  'collections.delete.cancel': 'キャンセル',
  'collections.delete.deleted': 'コレクションを削除しました',
  'collections.delete.error':
    '削除を確認できませんでした。コレクションを確認して再試行してください。',
  'collections.statusPicker.trigger':
    '{place}：ステータスは{status}。ステータスを変更',
  'collections.statusPicker.legend': '{place}のステータス',
  'collections.statusPicker.saved':
    '{place}：ステータスを{status}に変更しました',
  'collections.statusPicker.hiddenNow':
    '{place}は{status}になり、絞り込みにより非表示になりました',
  'collections.statusPicker.error':
    '{place}のステータスを確認できませんでした。再試行する前に現在のステータスを確認してください。',
  'collections.statusPicker.retry': 'もう一度試す',

  'collections.edit.retry': 'もう一度試す',
  'files.readOnly.title': '読み取り専用のファイル',
  'files.readOnly.role':
    'ファイルのアップロード、名前の変更、削除ができるのは旅行のオーナーと編集者のみです。ダウンロードは引き続き利用できます。',
  'files.readOnly.archived':
    'この旅行はアーカイブ済みのため、ファイルは閲覧専用です。ダウンロードは引き続き利用できます。変更するには旅行を元に戻してください。',
  'lists.readOnly.role':
    'このリストは閲覧のみできます。変更できるのは旅行のオーナーと編集者だけです。',
  'lists.readOnly.archived':
    'この旅行はアーカイブ済みのため、リストは閲覧専用です。変更するには旅行を元に戻してください。',
  'vacay.kind.vacation': '休暇',
  'vacay.kind.half_day': '半日休暇',
  'vacay.kind.sick': '病気休暇',
  'vacay.kind.remote': 'リモート勤務',
  'vacay.kind.holiday': '祝日',
  'vacay.kind.other': 'その他',
  'vacay.kind.cost.full': '休暇残日数を1日使用',
  'vacay.kind.cost.half': '休暇残日数を半日使用',
  'vacay.kind.cost.none': '休暇残日数を使用しません',
  'vacay.day.clear': 'この日をクリア',
  'vacay.day.choose': '不在の種類を選択',
  'vacay.day.retry': '再試行',
  'vacay.day.title': '{date}を記録',
  'vacay.day.cleared': '{date}をクリアしました。',
  'vacay.day.saved': '{date}：{kind}。',
  'vacay.day.blocked.weekend':
    '自分の休暇：このプランでは週末は記録できません。',
  'vacay.day.blocked.company':
    '自分の休暇：このプランでは会社休日は記録できません。',
  'vacay.day.failed':
    '{date}を保存できませんでした。最後に保存した記録を表示しています。',
  'vacay.grid.empty': '{year}年の記録はありません',
  'vacay.grid.gesture': '日付を選択して不在を記録してください。',
  'vacay.grid.today': '今日へ移動',
  'vacay.grid.start': '年の初めへ移動',
  'vacay.grid.help':
    '矢印で日または週、Page UpとPage Downで月、HomeとEndで週の端へ移動します。日付を選択して記録します。',
  'vacay.grid.others': '他の不在の旅行者：{value}',
  'vacay.legend.title': '凡例',
  'vacay.legend.company': '会社休日',
  'vacay.legend.other': '他の人が不在',
  'vacay.legend.weekend': '週末',
  'collections.leave.title': '保存せずに移動しますか？',
  'collections.leave.body': 'コレクションへの変更は失われます。',
  'collections.leave.stay': 'ここに留まる',
  'collections.leave.discard': '変更を破棄して移動',
  'lists.page.error': 'リストを読み込めませんでした',
  'lists.page.noItems': 'まだ項目がありません',
  'lists.page.packedOf': '{done} / {total} 梱包済み',
  'lists.stat.packed': '梱包済み',
  'lists.stat.ofTotal': '全{total}件',
  'lists.stat.nothingYet': 'リストにはまだ何もありません',
  'lists.stat.percentOfEverything': '全体の{percent}',
  'lists.stat.lists': 'リスト',
  'lists.stat.sharedList': { other: '共有リスト {count} 件' },
  'lists.stat.packWeight': '荷物の重さ',
  'lists.stat.noWeights': '重さの記録がありません',
  'lists.stat.heaviest': '最も重い: {name}',
  'lists.stat.stillOpen': '未完了',
  'lists.stat.everythingPacked': 'すべて梱包済み',
  'lists.stat.waitingToBeTicked': 'チェック待ちの項目',
  'lists.progress.everything': 'すべてのリストの合計',
} satisfies TranslationOf<typeof En>

export default messages
