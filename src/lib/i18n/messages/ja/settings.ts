/**
 * The settings screens — profile, language, appearance, security,
 * notifications, workspace and billing, in Japanese.
 *
 * Authored from `../en/settings`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Japanese has no plural inflection, so `Intl.PluralRules` reports the
 * single category `other` and every `one`/`other` pair English writes collapses
 * to one branch. The number still arrives already grouped by the formatter, and
 * the counter that follows it (泊, 日, 件, 名) is chosen per message rather than
 * bolted on, because Japanese picks a different counter for nights, days,
 * records and people.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'リリース履歴',
  'nav.releases.hint': '改善内容を見る',
  'releases.title': 'リリース履歴',
  'releases.description': 'planned.travelで公開された改善と修正。',
  'releases.version': 'バージョン {version}',
  'releases.shipped': '公開日 {date}',
  'releases.updated': '更新日 {date}',
  'releases.features': '改善',
  'releases.fixes': '修正',
  'releases.empty.title': 'リリースノートはまだありません',
  'releases.empty.body': '公開された改善と修正がここに表示されます。',
  'releases.error':
    'リリース履歴を読み込めませんでした。もう一度お試しください。',
  'releases.olderError':
    '過去のリリースを読み込めませんでした。現在の一覧は引き続き表示されています。',
  'releases.retry': '再試行',
  'releases.loading': 'リリース履歴を読み込み中…',
  'releases.older': '過去のリリースを表示',
  'releases.fallback': 'これらのノートは英語でご覧いただけます。',
  'releases.loaded': { other: '過去のリリースを{value}件読み込みました。' },

  'workspace.invite.invite': '招待',
  'workspace.invite.resend': '再送信',
  'workspace.invite.revoke': '取り消す',
  'workspace.invite.confirm': '招待を取り消す',
  'workspace.invite.expired': '期限切れ',
  'workspace.invite.by': '招待者: {name}',
  'workspace.invite.sent': '招待を送信しました',
  'workspace.invite.revoked': '招待を取り消しました',
  'workspace.invite.delivery':
    '招待は保存されましたが、メールを送信できませんでした。再送信してください。',
  'workspace.invite.duplicate':
    '保留中の招待が既にあります。再送信してください。',
  'workspace.invite.existing':
    'このユーザーは既にワークスペースのメンバーです。',
  'workspace.invite.failed':
    '招待を利用できません。一覧を更新して再試行してください。',
  'workspace.invite.reload': '招待を更新',

  'page.eyebrow': 'アカウント',
  'page.title': '設定',
  'page.description':
    'あなた自身、ワークスペース、そして planned.travel のふるまいに関するすべて',
  'page.error': '設定を読み込めませんでした',
  'nav.label': '設定のセクション',
  'nav.profile': 'プロフィール',
  'nav.profile.hint': 'あなた、そして日付とお金の読み方',
  'nav.language': '言語',
  'nav.language.hint': 'すべての画面が話す言語',
  'nav.appearance': '表示',
  'nav.appearance.hint': 'テーマ、モーション、地図',
  'nav.security': 'セキュリティ',
  'nav.security.hint': 'パスワード、二段階認証、パスキー',
  'nav.notifications': '通知',
  'nav.notifications.hint': '受信箱、メール、プッシュ',
  'nav.workspace': 'ワークスペース',
  'nav.workspace.hint': 'メンバーと共有の初期値',
  'nav.admin': 'ワークスペースコンソール',
  'nav.admin.hint': 'メンバー、招待、最近のアクティビティ',
  'nav.billing': '請求',
  'nav.billing.hint': 'プラン、席数、請求書',
  'action.save': '変更を保存',
  'error.retryBody':
    '何も失われていません。通信状況を確認して、もう一度お試しください。',
  'role.owner': 'オーナー',
  'role.admin': '管理者',
  'role.member': 'メンバー',
  /**
   * Not「ワークスペースの初期値」, which is the phrase this catalogue uses
   * everywhere else for the same idea. This one string is the label of a
   * `.truncate` Select trigger with a 206px budget, and eleven full-width
   * glyphs plus a formatted value measured 235px there — the only place any
   * of the four CJK catalogues clipped. 共有の初期値 keeps the meaning that
   * matters (a default inherited rather than chosen here) in six glyphs and
   * lands at ~172px. Do not restore the longer form without re-measuring.
   */
  'regional.workspaceDefault': '共有の初期値 — {value}',
  'regional.currency.AUD': 'オーストラリアドル',
  'regional.currency.CAD': 'カナダドル',
  'regional.currency.CHF': 'スイスフラン',
  'regional.currency.EUR': 'ユーロ',
  'regional.currency.GBP': '英ポンド',
  'regional.currency.JPY': '日本円',
  'regional.currency.PLN': 'ポーランドズウォティ',
  'regional.currency.SEK': 'スウェーデンクローナ',
  'regional.currency.USD': '米ドル',
  'regional.distance.metric': 'キロメートル',
  'regional.distance.imperial': 'マイル',
  'profile.error': 'プロフィールを読み込めませんでした',
  'profile.account.title': 'あなたのアカウント',
  'profile.account.description':
    'お名前とメールアドレスは、サインインに使うアカウントから取り込まれます。',
  'profile.email.verified': 'メールアドレス確認済み',
  'profile.email.unverified': 'メールアドレス未確認',
  'profile.twoFactor.on': '二段階認証オン',
  'profile.figure.workspace': 'ワークスペース',
  'profile.figure.role': '役割',
  'profile.figure.joined': '参加した日',
  'profile.figure.joinedUnknown': '記録なし',
  'profile.regional.title': '日付、お金、単位',
  'profile.regional.description':
    'ここでの設定は、あなただけワークスペースの初期値より優先されます。初期値のままにしておけば、ワークスペースに従います。',
  'profile.regional.saving': '設定を保存しています',
  'profile.regional.saved': '設定を保存しました',
  'profile.regional.saveFailed': '設定を保存できませんでした',
  'profile.language.label': '言語',
  'profile.language.hint':
    '専用の画面で選びます。どの言語も、その言語自身の文字で書かれています。',
  'profile.language.action': '変更',
  'profile.timezone.label': 'タイムゾーン',
  'profile.timezone.hint': '出発と到着の時刻は、これを基準に表示します。',
  'profile.currency.label': '通貨',
  'profile.currency.hint':
    '新しい旅はこの通貨で始まります。旅ごとに変えられます。',
  'profile.dateFormat.label': '日付の形式',
  'profile.weekStart.label': '週の始まり',
  'profile.weekStart.hint':
    '休暇の年間カレンダーを含め、すべてのカレンダーに適用されます。',
  'profile.distance.label': '距離',
  'language.error': '言語の設定を読み込めませんでした',
  'language.section.title': '言語',
  'language.section.description':
    'すべての画面、すべてのボタン、すべての日付が、ここで選んだ言語で読めます。23の言語が、それぞれの文字で並んでいます。',
  'language.label': '言語を選ぶ',
  'language.followWorkspace': 'ワークスペースに従う',
  'language.state.yours': 'あなたの言語',
  'language.state.workspace': 'ワークスペースから',
  'language.state.hint.override':
    'あなた自身の選択です。サインインするどのデバイスでも、あなたにだけ適用されます。',
  'language.state.hint.workspace':
    'あなた専用の言語はないので、ワークスペースの設定で読むことになります。オーナーか管理者が「ワークスペース」から変えられます。',
  /**
   * Spoken in the language just chosen — this is the one message a
   * traveller reads immediately after switching, so it has to sound native
   * rather than translated.
   */
  'language.saved': 'planned.travel は{language}で話します',
  'language.saveFailed': '言語を変更できませんでした',
  'language.saveFailedBody':
    '何も失われておらず、いまも{language}で表示しています。通信状況を確認して、もう一度選んでください。',
  'language.reload.title': '言語を保存しました',
  'language.reload.body':
    'このページは{language}への切り替えを終えられませんでした。再読み込みすると、新しい言語で読めます。',
  'language.sample.title': '日付と数字の見え方',
  'language.sample.description':
    '同じ3つの値を、この言語の書き方で並べています。',
  'language.sample.date': '日付',
  'language.sample.number': '数字',
  'language.sample.money': '金額',
  'language.legal':
    '利用規約とプライバシーに関するお知らせは英語のみで公開しています。ほかはすべて翻訳されています。',
  'appearance.layout.title': 'レイアウト',
  'appearance.layout.label': 'ワイドレイアウト',
  'appearance.layout.hint':
    'アプリの幅全体を使い、ダッシュボードのウィジェットを次の旅行と上揃えにします。このブラウザーにのみ保存されます。',
  'appearance.error': '表示の設定を読み込めませんでした',
  'appearance.theme.title': 'テーマ',
  'appearance.theme.description':
    'どちらのテーマも反転ではなく、それぞれ設計しています。読みやすいほうを選んでください。',
  'appearance.theme.light': 'ライト',
  'appearance.theme.lightHint': '一日じゅう、温かみのある紙',
  'appearance.theme.dark': 'ダーク',
  'appearance.theme.darkHint': '黒ではなく、温かみのある炭',
  'appearance.theme.system': 'システム',
  'appearance.theme.systemHint': 'デバイスに従う',
  'appearance.theme.showing': 'いまは{palette}のパレットを表示しています。',
  'appearance.theme.showingSystem':
    'いまはデバイスに従って、{palette}のパレットを表示しています。',
  'appearance.palette.light': 'ライト',
  'appearance.palette.dark': 'ダーク',
  'appearance.motion.title': 'モーションと地図',
  'appearance.motion.label': 'モーションを減らす',
  'appearance.motion.hint':
    '表示のアニメーションを控えめなフェードにします。OS 側のモーション低減設定も、常に尊重します。',
  'appearance.map.label': '地図のスタイル',
  'appearance.map.hint': 'プランナーとアトラスで使う地図です。',
  'appearance.map.workspace': 'ワークスペースに従う',
  'appearance.map.workspaceHint':
    'ワークスペースの所有者が選んだスタイルです。',
  'appearance.map.auto': '自動',
  'appearance.map.autoHint': 'ライトテーマかダークテーマに合わせます。',
  'appearance.map.paper': '紙',
  'appearance.map.paperHint': 'どのテーマでも、温かく明るいままです。',
  'appearance.map.charcoal': '炭',
  'appearance.map.charcoalHint': 'どのテーマでも、温かく暗いままです。',
  'appearance.map.quiet': '静か',
  'appearance.map.quietHint': '道路名を出さないので、ピンが先に目に入ります。',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': '共有している画面では',
  'appearance.privacy.codesLabel': '確認コードは求めるまで隠す',
  'appearance.privacy.codesHint':
    '予約番号と確認コードは、予約デスクと移動の画面では伏せたままにし、クリックかタップしたときだけ表示して、ほかの操作に移ると再び伏せます。金額が伏せられることはありません。',
  'appearance.saveFailed': 'その変更は保存されませんでした',
  'appearance.saveFailedBody':
    'ここには反映されていますが、次に別のデバイスでサインインすると元に戻ります。',
  'security.error': 'セキュリティ設定を読み込めませんでした',
  'security.unverified.title': 'メールアドレスはまだ確認されていません',
  'security.unverified.body':
    'パスワードの再設定や旅への招待は{email}に届きます。確認することが、そのアドレスがあなたのものだという証明になります。',
  'security.unverified.action': 'リンクをもう一度送る',
  'security.signin.title': 'サインイン',
  'security.signin.description':
    '本人であることの確かめ方です。二段階認証もパスキーも、パスワードだけより強力です。',
  'security.email.label': 'メールアドレス',
  'security.email.verified': '確認済み',
  'security.email.unverified': '未確認',
  'security.password.label': 'パスワード',
  'security.password.hint':
    'いつでも変えられます。古いパスワードを尋ねる代わりに、一度だけ使えるリンクをお送りします。',
  'security.password.action': 'パスワードを変更',
  'security.twoFactor.label': '二段階認証',
  'security.twoFactor.onHint':
    'メールアドレスとパスワードでログインする際、信頼済みブラウザを除き認証アプリのコードが必要です。',
  'security.twoFactor.offHint':
    'パスワードに加えて、認証アプリの6桁のコードを足せます。',
  'security.twoFactor.on': 'オン',
  'security.twoFactor.off': 'オフ',
  'security.twoFactor.manage': '管理',
  'security.twoFactor.enable': 'オンにする',
  'security.passkeys.label': 'パスキー',
  'security.passkeys.hint':
    '何も入力せず、指紋認証や顔認証、セキュリティキーでサインインできます。',
  'security.passkeys.action': 'パスキーを管理',
  'security.session.title': 'このセッション',
  'security.session.description': 'いまこれを読んでいるブラウザです。',
  'security.session.label': 'サインイン中',
  'security.session.expires': '有効期限 {date}',
  'security.session.expiresSoon': 'まもなく',
  'security.session.noExpiry': '有効期限の記録なし',
  'security.signOut.label': 'サインアウト',
  'security.signOut.hint':
    'このセッションを終えて、サインイン画面に戻ります。ほかのデバイスはサインインしたままです。',
  'security.signOut.pending': 'サインアウト中',
  'security.signOut.failed': 'サインアウトできませんでした',
  'security.signOut.failedBody': '通信状況を確認して、もう一度お試しください。',
  'notifications.error': '通知の設定を読み込めませんでした',
  'notifications.title': '通知',
  'notifications.description':
    'どのスイッチも、あなただけに適用されます。オフにしても出来事そのものは止まりません。お知らせしなくなるだけです。',
  'notifications.caption': 'どの通知を、どの経路で受け取るか',
  'notifications.event': 'イベント',
  'notifications.switch': '{event}の{channel}通知',
  'notifications.saveFailed': 'その設定は保存されませんでした',
  'notifications.saveFailedBody':
    'スイッチは元に戻しました。通信状況を確認して、もう一度お試しください。',
  'notifications.channel.in_app': 'アプリ内',
  'notifications.channel.in_app.hint': '上部バーのベル',
  'notifications.channel.email': 'メール',
  'notifications.channel.email.hint': 'サインインに使うアドレスへ',
  'notifications.channel.push': 'プッシュ',
  'notifications.channel.push.hint': '許可したデバイスへ',
  'notifications.event.trip.invited': '旅への招待',
  'notifications.event.trip.invited.hint':
    '誰かが計画中の旅に、あなたを追加したとき。',
  'notifications.event.trip.updated': '計画の変更',
  'notifications.event.trip.updated.hint':
    '参加している旅で、日や立ち寄り先、日程が動いたとき。',
  'notifications.event.trip.starting_soon': '出発のリマインダー',
  'notifications.event.trip.starting_soon.hint': '旅が始まる数日前のひと声。',
  'notifications.event.reservation.reminder': '予約のリマインダー',
  'notifications.event.reservation.reminder.hint':
    '宿、席、チケットの日が近づいたとき。',
  'notifications.event.expense.added': '新しい費用',
  'notifications.event.expense.added.hint':
    '共有している旅で、誰かが使ったお金を記録したとき。',
  'notifications.event.expense.settled': '精算した残高',
  'notifications.event.expense.settled.hint':
    'あなたが関わっていた残高が支払われたとき。',
  'notifications.event.list.assigned': '割り当てられた項目',
  'notifications.event.list.assigned.hint':
    '持ち物リストやToDoの項目が、あなたの担当になったとき。',
  'notifications.event.collab.message': '旅の会話',
  'notifications.event.collab.message.hint':
    '出かける旅に、新しいメッセージが届いたとき。',
  'notifications.event.organization.invited': 'ワークスペースへの招待',
  'notifications.event.organization.invited.hint':
    'ワークスペースに招待されたとき。',
  'notifications.event.billing.plan_changed': 'プランの変更',
  'notifications.event.billing.plan_changed.hint':
    'ワークスペースのプランが変わったとき。',
  'notifications.event.billing.invoice_paid': '支払いの領収',
  'notifications.event.billing.invoice_paid.hint':
    'ワークスペースの請求書が支払われたとき。',
  'notifications.event.billing.payment_failed': '支払いの問題',
  'notifications.event.billing.payment_failed.hint':
    'ワークスペースの請求が失敗したとき。',
  'workspace.error': 'ワークスペースを読み込めませんでした',
  'workspace.summary.description': '{plan}プラン · {date}作成',
  'workspace.summary.createdRecently': '最近',
  'workspace.summary.billingAction': 'プランと請求',
  'workspace.seats.label': '使用中の席',
  /**
   * Japanese counts the whole before the part, so the limit leads and each
   * figure keeps its 席 counter.
   */
  'workspace.seats.value': '{limit}席中{used}席',
  'workspace.seats.note':
    '未処理の招待も席を使うので、ワークスペースが支払っている以上の人数にはなりません。',
  'workspace.seatsFull.title': 'このプランの席はすべて埋まっています',
  'workspace.seatsFull.body':
    '{members}と{invitations}で、{limit}席すべてが埋まっています。',
  'workspace.seatsFull.action': '席を増やす',
  'workspace.members.count': { other: 'メンバー{value}人' },
  'workspace.invitations.count': { other: '保留中の招待{value}件' },
  'workspace.members.title': 'メンバー',
  'workspace.members.description':
    'このワークスペースの旅、お金、ファイルを見られる全員です。',
  'workspace.members.tableLabel': 'このワークスペースのメンバー',
  'workspace.members.person': '人',
  'workspace.members.role': '役割',
  'workspace.members.joined': '参加',
  'workspace.invitations.title': '招待',
  'workspace.invitations.description':
    '招待したけれど、まだ参加していない人です。',
  'workspace.invitations.emptyTitle': '未処理の招待はありません',
  'workspace.invitations.emptyBody':
    'このワークスペースに招待した人は、全員すでに参加しています。',
  'workspace.invitations.expires': '有効期限 {date}',
  'workspace.invitations.expiresSoon': 'まもなく',
  'workspace.defaults.title': '共有の初期値',
  'workspace.defaults.description':
    '新しい旅と新しいメンバーが最初に使う設定です。各自プロフィールで自分用に変えられます。',
  'workspace.defaults.readOnly': '閲覧のみ',
  'workspace.defaults.saving': 'ワークスペースの初期値を保存しています',
  'workspace.defaults.saved': 'ワークスペースの初期値を保存しました',
  'workspace.defaults.saveFailed':
    'ワークスペースの初期値を保存できませんでした',
  'workspace.defaults.saveFailedBody':
    '変えられるのはオーナーか管理者だけです。通信状況を確認して、もう一度お試しください。',
  'workspace.currency.label': '初期の通貨',
  'workspace.currency.hint': '新しい旅の予算は、この通貨で立てます。',
  'workspace.language.label': '言語',
  'workspace.language.hint': '自分の言語を選んでいないメンバーが読む言語です。',
  'workspace.timezone.label': 'タイムゾーン',
  'workspace.dateFormat.label': '日付の形式',
  'workspace.weekStart.label': '週の始まり',
  'workspace.distance.label': '距離',
  'billing.error': '請求を読み込めませんでした',
  'billing.loading': 'プランと領収書を読み込んでいます',
  'billing.status.none': 'サブスクリプションなし',
  'billing.status.trialing': '試用中',
  'billing.status.active': '有効',
  'billing.status.past_due': '支払い失敗',
  'billing.status.unpaid': '未払い',
  'billing.status.paused': '一時停止',
  'billing.status.canceled': '解約済み',
  'billing.status.incomplete': '未完了',
  'billing.status.incomplete_expired': '期限切れ',
  'billing.return.pending': 'プラン変更を確認中',
  'billing.return.checking': '請求状況を確認中',
  'billing.return.confirmed': 'プランを確認しました',
  'billing.return.scheduled': 'プラン変更を予約しました',
  'billing.return.delayed': '確認に時間がかかっています',
  'billing.return.body':
    '更新して再度ご確認ください。変更が確認されない場合は、サポートにお問い合わせください。',
  'billing.return.scheduledBody':
    '変更は{date}に適用されます。それまでは現在のプランが有効です。 利用人数の変更を確認するものではありません。',

  'billing.checkout.cancelledTitle': '支払いを中止しました',
  'billing.checkout.cancelledBody':
    '請求は発生しておらず、プランも変わっていません。',
  'billing.portal.backTitle': 'Polar から戻りました',
  'billing.portal.backBody':
    'あちらで変えた内容は、Polar が確認するとすぐここに反映されます。',
  'billing.refresh': '更新',
  'billing.readOnly.title': 'あなたはこのワークスペースのメンバーです',
  'billing.readOnly.body':
    'サブスクリプションを変えられるのはオーナーか管理者だけです。以下はすべて閲覧のみです。',
  'billing.hero.label': '現在のプラン',
  'billing.hero.endsAtPeriod': '期間の終わりで終了',
  /**
   * The full-width solidus is the form Japanese sets between a price and
   * its period; the half-width one reads as a fraction bar next to kanji.
   */
  'billing.hero.perYear': '／年',
  'billing.hero.perMonth': '／月',
  'billing.hero.freeAllowance': '旅{trips}件、ひとり旅',
  'billing.hero.perSeatLine': 'メンバー{seats}人 × {price}',
  'billing.hero.singleTraveller': '旅行者ひとり',
  'billing.price.free': '無料',
  'billing.provider.opening': 'Polar を開いています',
  'billing.renewal.trialEndsToday':
    '無料期間は今日で終わります。その前に解約しない限り、最初の請求が発生します。',
  'billing.renewal.trialEndsIn': {
    other:
      '無料期間はあと{value}日で終わります。その前に解約しない限り、最初の請求が発生します。',
  },
  'billing.renewal.trialEnded': '試用期間は終わりました。',
  'billing.renewal.endsNoDate': 'このプランは終了予定で、更新されません。',
  'billing.renewal.endsOn':
    'このプランは{date}に終わります。何も削除されず、有料のモジュールが使えなくなるだけです。',
  'billing.renewal.pastDue':
    '前回の支払いが通りませんでした。有料モジュールを失う前に、カードを更新してください。',
  'billing.renewal.unpaid':
    'このサブスクリプションは未払いで、有料モジュールは使えません。',
  'billing.renewal.paused':
    'このサブスクリプションは一時停止中です。また旅に出る気になったら再開してください。',
  'billing.renewal.lapsed':
    '予約と旅の記録をまた使うには、下からプランを選んでください。',
  'billing.renewal.incomplete':
    'Polar はまだ、この支払いの確認を待っています。',
  'billing.renewal.free':
    '同時に2件までの旅を、無料で。物足りなくなったらいつでもアップグレードできます。',
  'billing.renewal.auto': '自動で更新されます。',
  'billing.renewal.renewsOn': '{date}に更新されます。',
  'billing.usage.title': '使用状況',
  'billing.usage.description':
    'つねに実測なので、数字が古いことはありません。上限は、いま有効なプランに従います。',
  'billing.quota.seats': 'メンバー',
  'billing.quota.trips': '旅',
  'billing.quota.storageBytes': 'ストレージ',
  'billing.quota.unlimited': '無制限',
  'billing.quota.places': '場所',
  'billing.quota.placesHint': 'このワークスペースのすべての旅行が対象です',
  'billing.quota.exhausted.places': '場所の上限に達しました',
  'billing.quota.over.places': '場所の上限を{value}件超えています',
  'billing.quota.noLimit': 'このプランに上限はありません',
  'billing.quota.used': '{quota}を使用',
  'billing.quota.value': '上限 {limit} のうち {used} を使用',
  'billing.quota.over.seats': {
    other: 'このプランの上限を{value}席超えています',
  },
  'billing.quota.over.trips': {
    other: 'このプランの上限を旅{value}件分超えています',
  },
  'billing.quota.over.storage': 'このプランの上限を{value}超えています',
  'billing.quota.exhausted.seats': 'このプランの席はすべて埋まっています',
  'billing.quota.exhausted.trips': 'このプランの旅の枠はすべて使われています',
  'billing.quota.exhausted.storage': 'このプランのストレージは満杯です',
  'billing.quota.left': '残り{value}',
  'billing.plans.title': 'プラン',
  'billing.plans.description':
    'プランはいつでも変えられます。アップグレードは日割りで、ダウングレードは支払い済みの期間が終わってから切り替わります。',
  'billing.interval.label': '請求の間隔',
  'billing.interval.monthly': '月ごと',
  'billing.interval.yearly': '年ごと',
  'billing.plan.free.name': 'フリー',
  'billing.plan.free.tagline': '次の2つの旅を計画する',
  'billing.plan.free.feature.trips': '同時に2件の旅と最大150件の場所',
  'billing.plan.free.feature.itinerary': '日ごとの旅程と地図',
  'billing.plan.free.feature.lists': '持ち物リストとかんたんな予算',
  'billing.plan.free.feature.atlas': '行った場所を記録する世界地図',
  'billing.plan.solo.name': 'ソロ',
  'billing.plan.solo.tagline': 'すべて自分で計画する旅行者に',
  'billing.plan.solo.feature.trips': '旅と場所は無制限',
  'billing.plan.solo.feature.modules':
    '予約、旅の記録、予算、持ち物 — 全モジュール',
  'billing.plan.solo.feature.storage': '写真と書類に5 GB',
  'billing.plan.solo.feature.export': 'PDF とカレンダーへの書き出し',
  'billing.plan.crew.name': 'クルー',
  'billing.plan.crew.tagline': '家族、友人、少人数のチームに',
  'billing.plan.crew.feature.members': '最大10人、1人あたりで課金',
  'billing.plan.crew.feature.realtime':
    'カーソルまで見えるリアルタイム共同編集',
  'billing.plan.crew.feature.everything': '無制限の旅と場所、全モジュール',
  'billing.plan.crew.feature.storage': '全員の写真や書類を置ける共有スペース',
  'billing.plan.current': '現在のプラン',
  'billing.plan.currentBadge': '現在',
  'billing.plan.popular': '人気',
  'billing.plan.switchYearly': '年ごとに切り替える',
  'billing.plan.switchMonthly': '月ごとに切り替える',
  'billing.plan.upgradeTo': '{plan}にアップグレード',
  'billing.plan.changeTo': '{plan}に変更',
  'billing.plan.perMemberMonth': '／1人／月',
  'billing.plan.perMonth': '／月',
  'billing.plan.alwaysFree': 'ずっと無料、カード不要',
  'billing.plan.billedYearly': '年に{amount}の請求',
  'billing.plan.billedMonthly': '月に{amount}の請求',
  'billing.plan.members': 'メンバー',
  'billing.plan.membersHint': 'いつでも変えられます。請求もそれに従います。',
  'billing.plan.seatOption': { other: 'メンバー{value}人' },
  'billing.invoices.number': '請求書',
  'billing.invoices.date': '日付',
  'billing.invoices.amount': '金額',
  'billing.invoices.status': '状態',
  'billing.invoice.paid': '支払済',
  'billing.invoice.draft': '下書き',
  'billing.invoice.void': '無効',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    '決済プロバイダがそのリクエストを拒否しました。少し経ってからもう一度お試しください。',
  'billing.failure.reference': 'サポートへの参照番号: {reference}',
  'billing.failure.forbidden':
    'このワークスペースの請求については、あなたのロールでは実行できません。オーナーまたは管理者に依頼してください。',
  'billing.failure.providerRefused':
    'Polar がその変更を受け付けませんでした。席数とメンバー数を確認してから、もう一度お試しいただくか、請求ポータルをご利用ください。',
  'billing.failure.rateLimited':
    'Polar は現在混み合っています。何も変更されていません。1 分後にもう一度お試しください。',
  'billing.failure.notConnected':
    'この環境ではまだ請求が接続されていないため、何も変更されていません。サポートにお問い合わせください。',
  'billing.failure.orderNotInvoiceable':
    'Polar はこの注文の請求書を発行できません。請求先の名前や住所が未入力の場合は、請求ポータルで追加してからもう一度お試しください。それ以外の場合はサポートにお問い合わせください。',
  'billing.discount.toggle': 'プロモーションコードをお持ちですか？',
  'billing.discount.label': 'プロモーションコード',
  'billing.discount.hint': '次に選ぶプランに適用されます。',
  'billing.discount.hintCurrent':
    '現在のプランに適用するか、下からプランを選んでください。',
  'billing.discount.applyCurrent': '現在のプランに適用',
  'billing.discount.applying': 'コードを適用しています…',
  'billing.discount.invalidFormat': 'コードは3〜64文字の英数字です。',
  'billing.discount.rejected.invalid':
    'このコードは無効です。確認してもう一度お試しください。',
  'billing.discount.rejected.rateLimited':
    '試行回数が多すぎます。1時間後にもう一度お試しください。',
  'billing.discount.rejected.notApplicable':
    'このコードはこのプランには使えません。',
  'billing.discount.rejected.busy':
    '現在コードを確認できません。1分後にもう一度お試しください。',
  'billing.discount.nextRenewal':
    'プロモーションコードは次回の更新から適用されます。',
  'billing.discount.appliedTitle': 'プロモーションコードを適用しました',
  'billing.hero.manage': '請求を管理',
  'billing.hero.manageHint':
    'カード、請求先住所、税番号、領収書、解約は、請求書を発行する Polar 側にあります。',
  'billing.hero.manageHintNone':
    'まだ請求プロフィールがありません。下の有料プランを選ぶと作成され、それ以降はポータルが開きます。',
  'billing.portal.opening': '請求ポータルを開いています',
  'billing.plan.notApplied': 'その変更は適用されませんでした',
  'billing.plan.cancelInPortal': 'ポータルで解約',
  'billing.plan.seatsOverMax': {
    other:
      'このワークスペースのメンバーは {members} 人で、{plan} の請求上限は {max} 人です。切り替える前に {value} 人を外してください。',
  },
  'billing.plan.seatsBelowMembers':
    'メンバーは {members} 人です。少なくともその数の席を選んでください。Polar は割り当てより席が少ない購読を拒否します。',
  'billing.orders.title': '注文',
  'billing.orders.description':
    'このワークスペースのすべての注文を、新しい順に。',
  'billing.orders.receipts': 'すべての領収書',
  'billing.orders.unavailableTitle': '注文を読み込めません',
  'billing.orders.unavailableBody':
    'Polar が履歴について時間内に応答しませんでした。上の内容はすべて最新です。少し経ってからお試しか、請求ポータルで全記録をご確認ください。',
  'billing.orders.emptyTitle': 'まだ注文はありません',
  'billing.orders.emptyCustomer':
    '請求期間が締まると、最初の請求書がここに表示されます。',
  'billing.orders.emptyNoCustomer':
    'このワークスペースに請求されたことはありません。有料プランを選ぶと、請求書がここに集まります。',
  'billing.orders.tableLabel': '注文履歴',
  'billing.orders.document': '書類',
  'billing.orders.dateUnknown': '日付不明',
  'billing.order.pending': '保留中',
  'billing.order.refunded': '返金済み',
  'billing.order.partiallyRefunded': '一部返金',
  'billing.order.noInvoiceDraft': '注文が下書きのあいだは請求書がありません',
  'billing.order.preparing': '準備中',
  'billing.order.renderingHint':
    'Polar は請求書 {number} をまだ作成しています。ダウンロードは数秒で戻ります。',
  'billing.order.fetching': '請求書を取得しています',
  'billing.order.generating': 'Polar が請求書を準備しています',
  'billing.order.pdfLabel': '請求書 {number} を PDF で',
  'billing.order.stillWritingTitle': 'Polar はその請求書をまだ作成中です',
  'billing.order.stillWritingBody':
    '請求書 {number} を作成しています。ダウンロードは数秒で自動的に戻ります。',
  'billing.order.openFailed': 'その請求書は開けませんでした',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'アカウント',
  'passkeys.page.title': 'パスキー',
  'passkeys.page.description':
    'パスキーを使うと、何も入力せず、指紋認証や顔認証、セキュリティキーでサインインできます。',
  'passkeys.page.back': 'セキュリティに戻る',
  'passkeys.list.label': 'あなたのパスキー',
  'passkeys.add.action': 'パスキーを追加',
  'passkeys.add.loading': 'お使いのデバイスを待っています',
  'passkeys.add.added': 'パスキーを追加しました',
  'passkeys.add.dismissed': 'パスキーは追加されませんでした',
  'passkeys.add.exists':
    'このデバイスには、あなたのアカウントのパスキーがすでにあります',
  'passkeys.add.failed':
    'パスキーを追加できませんでした。もう一度お試しください。',
  'passkeys.add.stale':
    '安全のため、パスキーの管理には最近のサインインが必要です。「もう一度サインイン」を選ぶと、先にサインアウトされ、その後サインインページに移動します。',
  'passkeys.error.sessionEnded':
    'セッションが終了しました。パスキーの管理を続けるには、もう一度サインインしてください。',
  'passkeys.signInAgain': 'もう一度サインイン',
  'passkeys.add.limit':
    'パスキーの上限（{value} 件）に達しました。別のパスキーを追加するには、どれかを削除してください。',
  'passkeys.add.unsupported':
    'このブラウザーではパスキーを作成できません。別のブラウザーかデバイスをお試しください。',
  'passkeys.empty.title': 'パスキーはまだありません',
  'passkeys.empty.body':
    '追加すると、何も入力せず、指紋認証や顔認証、セキュリティキーでサインインできます。',
  'passkeys.row.fallbackName': 'パスキー · {date} に追加',
  'passkeys.row.added': '{date} に追加',
  'passkeys.row.lastUsed': '最終使用: {date}',
  'passkeys.row.neverUsed': 'サインインにはまだ使われていません',
  'passkeys.badge.synced': '同期済み',
  'passkeys.badge.singleDevice': '1 台のデバイスのみ',
  'passkeys.error.title': 'パスキーを読み込めませんでした',
  'passkeys.error.retry': 'もう一度試す',
  'passkeys.error.rateLimited':
    '試行回数が多すぎます。数分後にもう一度お試しください。',
  'passkeys.error.generic': '接続を確認して、もう一度お試しください。',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '{name} の名前を変更',
  'passkeys.rename.fieldLabel': 'このパスキーに名前を付ける',
  'passkeys.rename.placeholder': '名前を入力（例: 仕事用スマホ）',
  'passkeys.rename.saving': '名前を保存しています',
  'passkeys.rename.saved': '名前を保存しました',
  'passkeys.rename.cancel': 'キャンセル',
  'passkeys.rename.save': '保存',
  'passkeys.rename.failed':
    '名前を保存できませんでした。もう一度お試しください。',
  'passkeys.rename.missing':
    '名前を保存できませんでした。ページを再読み込みしてパスキーの一覧を確認してください。',
  'passkeys.rename.unknown':
    '保存できたか確認できませんでした。ページを再読み込みしてパスキーの一覧を確認してください。',
  'passkeys.rename.failedFor': '{name}：{detail}',
  'passkeys.delete.action': '{name} を削除',
  'passkeys.delete.title': 'このパスキーを削除しますか？',
  'passkeys.delete.body':
    'このアカウントに {name} でログインできなくなります。',
  'passkeys.delete.password': 'パスワード',
  'passkeys.delete.passwordHint': '確認のため、パスワードを入力してください。',
  'passkeys.delete.unnamed': 'この名前のないパスキー',
  'passkeys.delete.savedEntry':
    '端末やパスワードマネージャーに保存された項目が残ることがあります。',
  'passkeys.delete.confirmOnly':
    '設定済みの他のログイン方法は引き続き使用できます。パスキーを削除するには、最近ログインしている必要があります。ログインから時間が経っている場合は、再度ログインしてください。',
  'passkeys.delete.impersonated':
    '別のアカウントとして操作している間は、パスキーを削除できません。',
  'passkeys.delete.refreshed':
    'このパスキーは利用できませんでした。一覧を更新しました。',
  'passkeys.delete.unknown':
    '削除を確認できませんでした。パスキーの一覧を更新しました。',
  'passkeys.delete.confirm': 'パスキーを削除',
  'passkeys.delete.cancel': 'キャンセル',
  'passkeys.delete.wrongPassword': 'パスワードが正しくありません。',
  'passkeys.delete.stale':
    '安全のため、パスキーの削除には最近のサインインが必要です。「もう一度サインイン」を選ぶと、先にサインアウトされ、その後サインインページに移動します。',
  'passkeys.delete.removed': 'パスキーを削除しました',
  'passkeys.delete.failed':
    'パスキーを削除できませんでした。もう一度お試しください。',
  'passkeys.delete.removing': 'パスキーを削除しています',
  'passkeys.delete.passwordRequired':
    'このパスキーを削除するには、パスワードを入力してください。',
  'workspace.departure.leave': 'ワークスペースから退出',
  'workspace.departure.remove': 'メンバーを削除',
  'workspace.departure.title': '{workspace} のメンバーシップを終了しますか？',
  'workspace.departure.body':
    '{name} は {workspace} にアクセスできなくなります。アカウントと保存されている旅行や費用の記録は残ります。',
  'workspace.departure.cancel': 'キャンセル',
  'workspace.departure.pending': 'メンバーシップを終了中…',
  'workspace.departure.lastOwner':
    '退出する前、またはこのオーナーを削除する前に、別のメンバーをオーナーにしてください。',
  'workspace.departure.notPermitted':
    '現在の役割ではこのメンバーを削除できません。メンバー一覧を更新してから、もう一度お試しください。',
  'workspace.departure.notFound':
    'このユーザーはすでにこのワークスペースのメンバーではありません。',
  'workspace.departure.impersonated':
    'ワークスペースのメンバーシップを変更する前に、代理操作を終了してください。',
  'workspace.departure.failed':
    '結果を確認できませんでした。ワークスペースを再読み込みしてから、もう一度お試しください。',
  'workspace.departure.removed': 'メンバーを削除しました',
  'workspace.departure.reload': 'ワークスペースを再読み込み',
  'workspace.departure.activationFailed':
    'このワークスペースから退出しました。次のワークスペースを開いて続行してください。',
  'workspace.departure.recover': '次のワークスペースを開く',
  'twoFactor.back': 'セキュリティに戻る',
  'twoFactor.title': '二要素認証',
  'twoFactor.description':
    'メールアドレスとパスワードでのログインに確認手順を追加します。',
  'twoFactor.error': '二要素認証の設定を読み込めませんでした。',
  'twoFactor.steps.label': '二要素認証を設定',
  'twoFactor.steps.password': '本人確認',
  'twoFactor.steps.key': '認証アプリに追加',
  'twoFactor.steps.confirm': 'コードを入力',
  'twoFactor.steps.state.done': '完了済み',
  'twoFactor.steps.state.current': '現在の手順',
  'twoFactor.steps.state.todo': '未開始',
  'twoFactor.password.label': 'パスワード',
  'twoFactor.password.hint': 'ログイン方法を変更する前に、もう一度確認します。',
  'twoFactor.password.submit': '続ける',
  'twoFactor.password.pending': '設定中',
  'twoFactor.password.invalid': 'パスワードが正しくありません。',
  'twoFactor.key.intro':
    'この新しいキーを認証アプリに追加し、コードを確認してください。確認が完了するまで、現在のログイン方法は変更されません。',
  'twoFactor.key.matrixLabel': '設定コード。同じキーをテキストでも確認できます',
  'twoFactor.key.matrixFailed':
    'このキーのコードを生成できませんでした。アプリに設定キーを入力してください。',
  'twoFactor.key.label': '設定キー',
  'twoFactor.key.copy': 'キーをコピー',
  'twoFactor.key.copied': 'キーをコピーしました',
  'twoFactor.key.copyFailed':
    'ブラウザでキーをコピーできませんでした。選択して手動でコピーしてください。',
  'twoFactor.key.open': '認証アプリで開く',
  'twoFactor.key.startOver': '最初からやり直す',
  'twoFactor.key.startOverHint':
    'この設定を破棄しても、現在のログイン方法は変わりません。',
  'twoFactor.key.next': '追加しました',
  'twoFactor.code.label': 'アプリのコード',
  'twoFactor.code.submit': '二要素認証を有効にする',
  'twoFactor.code.pending': '確認中',
  'twoFactor.code.invalid':
    'コードが一致しません。スマートフォンの時刻を確認し、アプリの最新コードを入力してください。',
  'twoFactor.rateLimited.title': '短時間に試行が集中しています',
  'twoFactor.rateLimited.password':
    'この操作が再び利用可能になるまで待ってから、もう一度お試しください。入力内容は保持されています。',
  'twoFactor.rateLimited.code':
    'この操作が再び利用可能になるまで待ってから、もう一度お試しください。入力内容は保持されています。',
  'twoFactor.codes.title': 'バックアップコード',
  'twoFactor.codes.body':
    'スマートフォンを紛失した場合、各コードを一度だけ使用できます。表示は今だけなので、安全な場所に保管してください。',
  'twoFactor.codes.copyAll': 'すべてコピー',
  'twoFactor.codes.copied': 'バックアップコードをコピーしました',
  'twoFactor.codes.download': 'テキストファイルでダウンロード',
  'twoFactor.codes.copyFailed':
    'ブラウザでコードをコピーできませんでした。選択して手動でコピーしてください。',
  'twoFactor.codes.stored': 'バックアップコードを保管しました',
  'twoFactor.codes.done': '完了',
  'twoFactor.codes.gate': 'チェックを入れて続けてください。',
  'twoFactor.codes.lost':
    '先にこのページを離れた場合、ここで新しいコード一式を作成できます。古いコードは使えなくなります。',
  'twoFactor.codes.leave.title': 'コードを保管せずに離れますか？',
  'twoFactor.codes.leave.body':
    'バックアップコードは一度しか表示されません。今離れた場合、ここで新しいコード一式を作成できます。古いコードは使えなくなります。',
  'twoFactor.codes.leave.stay': 'このページに留まる',
  'twoFactor.codes.leave.go': '離れる',
  'twoFactor.on.title': '二要素認証は有効です',
  'twoFactor.codes.remaining': {
    other: 'バックアップコードの残り：{value}個',
  },
  'twoFactor.codes.none':
    'バックアップコードが残っていません。認証アプリを使えるうちに、新しいコードを作成してください。',
  'twoFactor.codes.failed':
    'バックアップコードを確認できませんでした。もう一度お試しください。',
  'twoFactor.codes.checking': 'バックアップコードを確認しています',
  'twoFactor.codes.generate': '新しいバックアップコードを作成',
  'twoFactor.codes.stale':
    'バックアップコードの残り数を見るには、もう一度ログインしてください。',
  'twoFactor.on.badge': '有効',
  'twoFactor.on.body':
    'メールアドレスとパスワードでログインする際、信頼済みブラウザを除き認証アプリのコードが必要です。Google、Apple、パスキーでのログインでは不要です。',
  'twoFactor.replace.action': 'バックアップコードを置き換える',
  'twoFactor.replace.title': 'バックアップコードを置き換えますか？',
  'twoFactor.replace.body':
    '新しいコード一式を発行します。続けると、現在のコードはすぐに使えなくなります。',
  'twoFactor.replace.confirm': '置き換える',
  'twoFactor.replace.pending': '置き換え中',
  'twoFactor.nopassword.title': '先にパスワードを設定してください',
  'twoFactor.nopassword.body':
    '二要素認証にはアカウントのパスワードが必要です。次のページでメールアドレスを入力すると、設定リンクが届きます。設定するとすべての端末でログアウトします。再度ログインしてここに戻ってください。',
  'twoFactor.nopassword.action': 'パスワードを設定',
  'twoFactor.setup.pending': '確認中',
  'twoFactor.off.action': '二要素認証をオフにする',
  'twoFactor.off.title': '二要素認証をオフにしますか？',
  'twoFactor.off.body':
    'パスワードを知っている人はコードなしでログインできるようになります。',
  'twoFactor.off.confirm': 'オフにする',
  'twoFactor.off.pending': 'オフにしています',
  'twoFactor.off.cancel': 'オンのままにする',
  'security.other.label': '他のデバイスからログアウト',
  'security.other.description':
    '他のデバイスでは再ログインが必要です。接続は順次閉じられます。信頼済みブラウザー、Google、Apple、パスキーは引き続き利用できます。',
  'security.other.committed':
    '他のデバイスはログアウトしました。このデバイスはログインしたままです。',
  'security.other.refused':
    'この操作では変更されませんでした。再ログインし、5分以内に確認してください。',
  'security.other.unknown':
    '結果を確認できません。別の操作を始める前に状態を確認してください。',
  'security.other.pending':
    '他のセッションは無効になりました。接続が閉じるまで時間がかかる場合があります。',
  'security.other.check': '状態を確認',
  'twoFactor.security.effect':
    'この変更により他の端末がログアウトし、以前のブラウザーの信頼が解除されます。この端末には新しいセッションが発行されます。',
  'twoFactor.security.currentStep':
    '認証アプリの現在のコードを使用してください。セキュリティの変更に使用済みの場合は、新しいコードを待ってください。',
  'twoFactor.security.invalidProof':
    'このコードは無効か使用済みです。新しい認証コードまたは未使用のバックアップコードを入力してください。',
  'twoFactor.security.replace': '認証アプリを変更',
  'twoFactor.security.codesLost':
    '変更は完了しましたが、新しいバックアップコードは再表示できません。再ログインして設定を確認してください。',
  'twoFactor.security.changed': 'セキュリティ設定が変更されました。',
  'twoFactor.security.fresh':
    '再ログインしてから5分以内にこのセキュリティ変更を確認してください。',
  'twoFactor.security.expired':
    'この設定の有効期限が切れました。最初からやり直してください。現在の認証アプリは変更されていません。',
  'twoFactor.security.stale':
    'セキュリティの状態が変わりました。次の変更の前に再読み込みしてください。',
  'twoFactor.security.upgrade':
    'ページを更新して新しいセキュリティ確認を使用してください。',
  'twoFactor.security.unavailable':
    'セキュリティの変更は利用できません。再読み込みして確認してください。',
  'workspace.delete.email.deleted': 'ワークスペースを削除しました',
  'workspace.delete.email.receipt':
    '{name}を完全に削除しました。アカウントは引き続き有効です。',
  'workspace.delete.email.refused': 'ワークスペースの削除を拒否しました',
  'workspace.delete.email.refusal': '{name}を削除できませんでした。{reason}',
  'workspace.delete.email.billing-unavailable':
    '請求情報を確認できませんでした。もう一度お試しください。',
  'workspace.delete.email.live-subscription':
    '有効なサブスクリプションがあるため削除できません。',
  'workspace.delete.email.has-other-members':
    'このワークスペースには他のメンバーがいます。',
  'workspace.delete.email.footer':
    'このワークスペースの削除をリクエストしました。',

  'taxonomy.title': '場所のカテゴリ',
  'taxonomy.description': 'このワークスペースの場所を整理します。',
  'taxonomy.addCategory': 'カテゴリを追加',
  'taxonomy.readOnly':
    'ワークスペースのオーナーと管理者はカテゴリを管理できます。',
  'taxonomy.empty':
    'カテゴリはまだありません。場所は未分類のままでも利用できます。',
  'taxonomy.placeCount': '場所数：{count}',
  'taxonomy.moveUp': '{name}を上へ移動',
  'taxonomy.moveDown': '{name}を下へ移動',
  'taxonomy.rename': '{name}の名前を変更',
  'taxonomy.delete': '{name}を削除',
  'taxonomy.deleteTitle': 'カテゴリ「{name}」を削除しますか？',
  'taxonomy.deleteImpact': '未分類になる場所数：{count}。',
  'taxonomy.deletePreserves':
    '場所は保持されます。他のメンバーの編集により件数が変わることがあります。このカテゴリを使う保存済みの場所も未分類になります。',
  'taxonomy.loadFailed':
    'カテゴリを読み込めませんでした。もう一度お試しください。',
  'taxonomy.unknownOutcome': '変更が保存されたか確認しています。',
  'taxonomy.reconcileFailed':
    '保存状態を確認できませんでした。再試行する前に再読み込みしてください。',
  'taxonomy.stale':
    '編集中にカテゴリが変更されました。最新の一覧を確認してください。',
  'taxonomy.permissionChanged':
    'ワークスペースの権限が変更されました。カテゴリの閲覧は引き続き可能です。',
  'taxonomy.usage': 'カテゴリとタグの使用枠：{used}／{limit}',
  'taxonomy.unlimited': 'カテゴリとタグの使用枠：{used}。上限なし。',
  'taxonomy.limitReached':
    'カテゴリとタグの上限に達しました。不要な項目を削除してから追加してください。',
  'taxonomy.moved': '{name}を移動しました。',
  'taxonomy.saved': 'カテゴリを保存しました。',
  'taxonomy.deleted': 'カテゴリを削除しました。場所は保持されました。',
  'taxonomy.reload': '再読み込み',
  'taxonomy.review':
    '再試行する前に最新の一覧を確認してください。下書きは保持されています。',
  'taxonomy.colourInvalid': '#3b82f6のような16進数の色を入力してください。',
  'taxonomy.categoryRemoved':
    'このカテゴリは削除されました。別のカテゴリを選ぶか、場所を未分類のままにしてください。',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'ハンドブック',
  'help.eyebrow': 'ハンドブック',
  'help.title': 'planned.travelの使い方',
  'help.description': '各画面のつながりを、わかりやすい言葉で説明します。',
  'help.search.label': 'タイトルで記事を探す',
  'help.search.placeholder': 'タイトルで検索',
  'help.search.count': {
    other: '{count}件の記事',
  },
  'help.search.clear': '検索をクリア',
  'help.empty.title': '一致する記事はありません',
  'help.empty.body':
    '短い言葉で試すか、検索をクリアしてすべての記事を表示してください。',
  'help.contents': '目次',
  'help.contents.label': 'ハンドブックの目次',
  'help.next': '次へ: {title}',
  'help.anchor.copy': '「{section}」へのリンクをコピー',
  'help.anchor.copied': 'リンクをコピーしました',
  'help.anchor.failed':
    'リンクをコピーできませんでした。アドレスバーはこのセクションを指すようになりました。',
  'help.notFound.title': 'その記事は存在しません',
  'help.notFound.body':
    'リンクが古いか、入力に誤りがある可能性があります。最新の一覧はハンドブックにあります。',
  'help.notFound.back': 'ハンドブックに戻る',
  'help.error': 'ハンドブックを読み込めませんでした',
  'help.article.getting-started.title': 'はじめに',
  'help.article.getting-started.summary':
    'ワークスペース、最初の旅行、そしてどこに何があるか。',
  'help.article.getting-started.intro':
    'planned.travelは、日程、予約、荷造り、お金といった旅のすべてを一か所にまとめます。',
  'help.article.getting-started.workspace.heading': 'ワークスペースと旅行',
  'help.article.getting-started.workspace.body':
    '計画するものはすべてワークスペースにあり、どの旅行も必ず1つのワークスペースに属します。新しい旅行は、公開範囲を変更するまで、その旅行のメンバーだけが見られます。',
  'help.article.getting-started.workspace.switch':
    '作業できるワークスペースは一度に1つです。アカウントメニューに参加中のワークスペースが並ぶので、切り替えたり、新しく作成したりできます。',
  'help.article.getting-started.trip.heading': '旅行を始める',
  'help.article.getting-started.trip.open.title': '旅行の一覧を開く',
  'help.article.getting-started.trip.open.detail':
    'ナビゲーションで「マイ旅行」を選び、次に「すべての旅」を選びます。まだ旅行がなければ、最初の画面から始められます。',
  'help.article.getting-started.trip.new.title': '「新しい旅」を選ぶ',
  'help.article.getting-started.trip.new.detail':
    '旅行に名前を付けます。必要なのはそれだけです。行き先、日付、予算の通貨はあとで決められます。',
  'help.article.getting-started.trip.create.title': '旅行を作成する',
  'help.article.getting-started.trip.create.detail':
    '「旅行を作成」を選びます。日付を入力した場合は、それをもとに日ごとのプランが作られます。',
  'help.article.getting-started.trip.undated.title':
    '日付がまだ決まっていない場合',
  'help.article.getting-started.trip.undated.body':
    '日付のない旅行にも番号付きの日があるので、何かを予約する前から計画を始められます。',
  'help.article.getting-started.around.heading': '画面の見かた',
  'help.article.getting-started.around.body':
    'ナビゲーションには常に4つのセクションがあります。広い画面では上部、スマートフォンでは下部に表示されます。',
  'help.article.getting-started.around.trips':
    'マイ旅行: これからの予定と、計画中のすべての旅行。',
  'help.article.getting-started.around.vacay':
    '休暇: あなたが不在の日を、ほかの人の予定と並べて確認できます。',
  'help.article.getting-started.around.atlas':
    'アトラス: これまでに訪れた国の地図。',
  'help.article.getting-started.around.journey':
    '旅の記録: あなたの旅行から作られる旅日記。',
  'help.article.getting-started.around.tabs':
    '旅行の中のタブは、「プラン」「移動」「予約」「リスト」「費用」「ファイル」「コラボ」です。',
  'help.article.getting-started.around.menu':
    'プロフィール画像から開くアカウントメニューには、「設定」「プランと請求」、そしてこのハンドブックがあります。',
  'help.article.getting-started.next.heading': '次に見る場所',
  'help.article.getting-started.next.trips.label': 'あなたの旅行',
  'help.article.getting-started.next.trips.description':
    'すべての旅行を見たり、新しく始めたりできます。',
  'help.article.getting-started.next.settings.label': '設定',
  'help.article.getting-started.next.settings.description':
    'プロフィール、言語、表示、通知。',
  'help.article.planning-a-trip-day-by-day.title': '旅行を1日ずつ計画する',
  'help.article.planning-a-trip-day-by-day.summary':
    '場所を追加して日を割り当て、メモや移動もあわせて管理します。',
  'help.article.planning-a-trip-day-by-day.intro':
    '旅行の「プラン」タブでは、地図と集めた場所のパネルの横に、旅程が1日ずつ表示されます。',
  'help.article.planning-a-trip-day-by-day.days.heading': '日と立ち寄り先',
  'help.article.planning-a-trip-day-by-day.days.body':
    '各日には、立ち寄り先、メモ、移動が、たどる順に1つの一覧で並びます。立ち寄り先とは、ある日に入れた場所のことです。',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    '日が決まっていない場所は、日を割り当てるまで「場所」パネルに残ります。',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'プランを変更できる人',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    '旅行のオーナーと編集者が変更できます。ほかの人は閲覧のみで、アーカイブした旅行は読み取り専用です。',
  'help.article.planning-a-trip-day-by-day.add.heading': '場所を追加する',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    '「場所を追加」を選ぶ',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    '新しい場所の入力フォームが開きます。',
  'help.article.planning-a-trip-day-by-day.add.name.title': '名前を付ける',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    '最初は名前だけで十分です。位置はあとで設定できます。',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    '日を選ぶか、未計画のままにする',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    '日を選ぶと、その日の立ち寄り先になります。選ばなければ「場所」パネルに残ります。',
  'help.article.planning-a-trip-day-by-day.add.map':
    '地図から始めるには、「場所を追加」の横のメニューを開き、「地図上に配置」を選んで地点を指定します。',
  'help.article.planning-a-trip-day-by-day.move.heading':
    '日をまたいで移動する',
  'help.article.planning-a-trip-day-by-day.move.drag':
    '立ち寄り先やメモは、ハンドルをドラッグして並べ替えたり、別の日へ移したりできます。立ち寄り先のメニューには「別の日へ移動」と「未計画に戻す」もあります。',
  'help.article.planning-a-trip-day-by-day.move.once':
    '同じ場所は1日に1回だけ登録できます。メモは必ずいずれかの日に属します。',
  'help.article.planning-a-trip-day-by-day.move.keys':
    '並べ替えハンドルにフォーカスがある状態で、項目を持ち上げ、矢印キーで動かし、もう一度押すと確定します。Escapeキーで元の位置に戻ります。',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    '時刻のある立ち寄り先',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    '新しい位置が項目の時刻と矛盾する場合は、先に確認します。移動すると時刻は消えます。',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'メモ',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'チケットの受け取りのリマインダーなど、場所ではないものは、その日の「メモを追加」で登録します。',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    '日の一覧に表示されるのは、メモの1行目の短い文です。詳しい内容、時刻、アイコンも追加できます。',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    '1日の中の予約と移動',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    '日を選ぶと、その日の宿泊、メモ、予約をまとめて確認できます。そこから宿泊を追加することもできます。',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    '「移動」タブで追加した移動は、実際に行う日に表示されます。移動の日は日付で決まるため、変更はそのタブで行ってください。',
  'help.article.getting-started.next.planning.label': '旅行を1日ずつ計画する',
  'help.article.getting-started.next.planning.description':
    '場所を追加し、日ごとの順番を整え、メモを残します。',
  'help.article.money-and-who-owes-what.title': 'お金と、誰が誰にいくら払うか',
  'help.article.money-and-who-owes-what.summary':
    '旅行の費用を記録して分担し、誰が誰に払うかを確認します。',
  'help.article.money-and-who-owes-what.intro':
    '旅行を開いて「費用」を選びます。旅行の支出と、各自が支払う額と受け取る額が表示されます。',
  'help.article.money-and-who-owes-what.expense.heading': '支出を記録する',
  'help.article.money-and-who-owes-what.expense.add.title':
    '「支出を追加」を選ぶ',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'ボタンは「費用」タブの上部にあります。',
  'help.article.money-and-who-owes-what.expense.what.title':
    '何の支出かを入力する',
  'help.article.money-and-who-owes-what.expense.what.detail':
    '名前と金額を入力します。カテゴリと日付の指定や、メモの追加もできます。',
  'help.article.money-and-who-owes-what.expense.payer.title':
    '支払った人を選ぶ',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    '「支払った人」は最初「まだ誰もいません」になっています。ほかの人がその人に返せるように支払った人を選び、「支出を追加」を選びます。',
  'help.article.money-and-who-owes-what.expense.change':
    '支出は各行から編集や削除ができます。削除は元に戻せません。',
  'help.article.money-and-who-owes-what.split.heading': '分担する',
  'help.article.money-and-who-owes-what.split.body':
    '新しい支出は旅行の全員で均等に分けられます。関係のない人のチェックを外すか、別の分け方を選びます。',
  'help.article.money-and-who-owes-what.split.equal':
    '均等：対象の全員が同じ額を払います。',
  'help.article.money-and-who-owes-what.split.exact':
    '金額指定：各自の負担額を入力します。合計が総額と一致する必要があります。',
  'help.article.money-and-who-owes-what.split.shares':
    '比率：分担に重みを付けます。たとえばカップルは2、ほかの人は1にします。',
  'help.article.money-and-who-owes-what.split.percent':
    'パーセント：各自の割合を指定します。合計は100にします。',
  'help.article.money-and-who-owes-what.currency.heading': '通貨',
  'help.article.money-and-who-owes-what.currency.budget':
    'どの旅行にも、作成時に選ぶ予算の通貨があります。合計と残高はこの通貨で表示されます。',
  'help.article.money-and-who-owes-what.currency.receipt':
    '別の通貨で支払った場合は、支出でその通貨を選び、明細に記載された予算の通貨での金額を入力します。両方の金額が保存され、その間のレートは為替相場が変わっても変わりません。旅行にその通貨のレートがすでにある場合は、変更できる金額の候補が表示されます。',
  'help.article.money-and-who-owes-what.currency.display':
    '「表示通貨」を使うと、選んだ通貨でのおおよその金額があなたにだけ追加表示されます。記録されたレートがない金額には「未換算」と表示されます。',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    '予算の通貨を変更する',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    '変更できるのは旅行のオーナーだけで、「費用」タブから行います。オーナーが1つの為替レートを確認すると、合計と残高がそのレートで換算されます。',
  'help.article.money-and-who-owes-what.settle.heading': '精算する',
  'help.article.money-and-who-owes-what.settle.body':
    '「精算」には、全員の貸し借りがなくなるように誰が誰に払うかの提案が表示されます。「残高」では各自の状況を確認できます。',
  'help.article.money-and-who-owes-what.settle.record':
    '支払いが済んだら、提案の横の「精算する」を選び、内容を確認して支払いを記録します。それ以外の支払いは「支払いを記録」を選びます。',
  'help.article.money-and-who-owes-what.settle.fix':
    '支払いは編集できません。間違っている場合は削除して記録し直してください。',
  'help.article.money-and-who-owes-what.settle.money.title':
    'お金は移動しません',
  'help.article.money-and-who-owes-what.settle.money.body':
    '支払いを記録しても残高が更新されるだけです。送金は銀行振込や現金などで自分で行います。',
  'help.article.money-and-who-owes-what.roles.heading': '費用を変更できる人',
  'help.article.money-and-who-owes-what.roles.write':
    '旅行のオーナーと編集者は、支出の追加・編集・削除と支払いの記録ができます。',
  'help.article.money-and-who-owes-what.roles.read':
    '閲覧者と、旅行に参加せずに閲覧できるワークスペースのメンバーは、費用を見られますが変更はできません。アーカイブした旅行は、復元するまで誰も変更できません。',
  'help.article.getting-started.next.money.label':
    'お金と、誰が誰にいくら払うか',
  'help.article.getting-started.next.money.description':
    '費用を記録して分担し、精算します。',
  'help.article.packing-lists.title': '持ち物リスト',
  'help.article.packing-lists.summary':
    '持ち物ややることのリストを作り、チェックを付け、旅行を複製します。',
  'help.article.packing-lists.intro':
    '旅行を開いて「リスト」を選びます。旅行の持ち物リストややることリストがあります。',
  'help.article.packing-lists.packs.heading': '持ち物とやること',
  'help.article.packing-lists.packs.add.title': '「新しいリスト」を選ぶ',
  'help.article.packing-lists.packs.add.detail':
    'ボタンは「リスト」タブの上部にあります。',
  'help.article.packing-lists.packs.shape.title': 'リストの用途を決める',
  'help.article.packing-lists.packs.shape.detail':
    '名前を付けて、種類を「荷造り」「やること」「買い物」「書類」から選びます。「所属」は「旅行の全員」のままにするか、一人を選びます。',
  'help.article.packing-lists.packs.items.title': '項目を追加する',
  'help.article.packing-lists.packs.items.detail':
    'リストの下の欄に項目を入力して Enter を押します。欄の横のボタンから詳しい入力画面を開くと、重さ、グループ、担当者を設定できます。',
  'help.article.packing-lists.packs.groups':
    '「グループを追加」を選ぶと、「衣類」などの見出しごとに項目をまとめられます。空の持ち物リストには「スターターセットを追加」もあり、よく使う持ち物から始められます。',
  'help.article.packing-lists.packs.templates':
    'リストを再利用するには、メニューから「テンプレートとして保存」を選びます。テンプレートはワークスペースの全員に表示され、「テンプレートから」でそこから新しいリストを旅行に追加できます。',
  'help.article.packing-lists.packs.roles.title': 'リストを変更できる人',
  'help.article.packing-lists.packs.roles.body':
    'リストを変更できるのは旅行のオーナーと編集者です。旅行を閲覧できるほかの人は読むことができます。アーカイブした旅行は、復元するまで誰も変更できません。',
  'help.article.packing-lists.ticking.heading': 'チェックを付ける',
  'help.article.packing-lists.ticking.body':
    '荷物を詰めたり用事が済んだりしたら、項目の横の欄にチェックを付けます。リストを開いた全員に同じチェックが表示され、進捗バーも進みます。',
  'help.article.packing-lists.ticking.filters':
    '「まだやること」と「完了」は、チェックの有無で項目を絞り込みます。「共有」は全員向けのリスト、「自分の」は自分のリストを表示します。',
  'help.article.packing-lists.ticking.all':
    'リストのメニューには「すべてチェック」「すべてのチェックを外す」「次の旅行に向けてリセット」があります。リセットは項目を残してチェックを外します。',
  'help.article.packing-lists.copy.heading': '旅行を複製する',
  'help.article.packing-lists.copy.body':
    '「マイ旅行」で旅行のメニューを開き、「複製」を選びます。複製に名前を付け、日程を設定するか「日程なしで複製」を選んでから、「旅行を複製」を選びます。旅行を閲覧できる人は誰でも複製でき、複製はその人のものになります。',
  'help.article.packing-lists.copy.carries':
    '日、場所、メモ、リストは引き継がれますが、やることリストは除きます。複製されたリストは、チェックも担当者もない状態です。',
  'help.article.packing-lists.copy.stays.title': '引き継がれないもの',
  'help.article.packing-lists.copy.stays.body':
    '予約、交通、宿泊、支出、ファイル、旅行のメンバーは複製されません。',
  'help.article.getting-started.next.packing.label': '持ち物リスト',
  'help.article.getting-started.next.packing.description':
    '荷造りしてチェックを付け、旅行を複製します。',
  'help.article.sharing-a-trip.title': '旅行を共有する',
  'help.article.sharing-a-trip.summary':
    '旅行にメンバーを追加し、できることと、旅行を見られる人を決めます。',
  'help.article.sharing-a-trip.intro':
    '旅行の上部にある「共有」を押すと「メンバー」画面が開きます。参加している人と、旅行を見つけられる人がわかります。',
  'help.article.sharing-a-trip.members.heading': '旅行メンバーと役割',
  'help.article.sharing-a-trip.members.body':
    '旅行メンバーは、アカウントを持っていて旅行に参加している人です。メンバーにはそれぞれ役割が 1 つあります。',
  'help.article.sharing-a-trip.members.owner':
    'オーナー：編集者にできることはすべてできるうえ、旅行の詳細の変更、アーカイブや削除、メンバーの管理ができます。',
  'help.article.sharing-a-trip.members.editor':
    '編集者：プランと費用を変更でき、旅行の会話、メモ、投票に参加できます。',
  'help.article.sharing-a-trip.members.viewer':
    '閲覧者：費用や会話を含めて旅行を読めますが、何も変更できません。',
  'help.article.sharing-a-trip.members.add':
    '追加するには、オーナーが「メンバーを追加」でワークスペースの人を探し、「参加時の役割」で役割を選んで「旅行に追加」を押します。',
  'help.article.sharing-a-trip.members.change':
    'オーナーはメンバーの役割を変更したり、一覧から削除したりできます。オーナーは複数人にできます。',
  'help.article.sharing-a-trip.members.link':
    'オーナーは招待リンクを作ることもできます。リンクを開いたワークスペースの人は、閲覧者か編集者として参加できます。オーナーとして参加することはできません。リンクを置き換えるかオフにすると、送信済みのリンクは使えなくなります。',
  'help.article.sharing-a-trip.members.workspace.title': 'ワークスペース外の人',
  'help.article.sharing-a-trip.members.workspace.body':
    '旅行メンバーになれるのはワークスペースの人だけです。新しい人は、先にワークスペースのオーナーか管理者が「設定」から招待します。',
  'help.article.sharing-a-trip.guests.heading': 'ゲスト',
  'help.article.sharing-a-trip.guests.body':
    'ゲストは、一緒に旅するけれどアカウントを持たない人です。ゲストは名前だけの存在で、ログインできず、通知も届きません。',
  'help.article.sharing-a-trip.guests.add':
    '追加するには、オーナーが「一緒に旅する人」に名前を入力して「ゲストを追加」を押します。同じ旅行で同じ名前のゲストは登録できません。ゲストは 50 人までです。',
  'help.article.sharing-a-trip.guests.manage':
    'オーナーはゲストの名前を変更したり、削除したりできます。その人があとでメンバーとして参加した場合、オーナーはゲストをそのメンバーに統合できます。この操作は取り消せません。',
  'help.article.sharing-a-trip.visibility.heading': '旅行を見られる人',
  'help.article.sharing-a-trip.visibility.private':
    '新しい旅行は非公開で、メンバーだけが見られます。',
  'help.article.sharing-a-trip.visibility.workspace':
    'オーナーは「この旅行を見つけられる人」で「ワークスペースの全員に表示する」をオンにできます。するとワークスペースの全員が旅行を開いて読めますが、プランを変更できるのはオーナーと編集者だけです。',
  'help.article.sharing-a-trip.leaving.heading': '旅行から抜ける',
  'help.article.sharing-a-trip.leaving.body':
    'どのメンバーも抜けられます。「メンバー」画面で自分の名前の横の「この旅行から抜ける」を選んで確定します。',
  'help.article.sharing-a-trip.leaving.private':
    '追加した内容は旅行に残ります。非公開の旅行は、もう一度追加されないかぎり開けません。ワークスペースに表示されている旅行なら、引き続き読めます。',
  'help.article.sharing-a-trip.leaving.costs':
    '抜けても費用の記録は消えません。あなたの負担分は残り、未精算の金額も残高に残ります。',
  'help.article.sharing-a-trip.leaving.owner.title': '最後のオーナー',
  'help.article.sharing-a-trip.leaving.owner.body':
    '旅行には常に少なくとも 1 人のオーナーが必要です。オーナーが自分だけの場合は、先に別の人をオーナーにしてください。',
  'help.article.getting-started.next.sharing.label': '旅行を共有する',
  'help.article.getting-started.next.sharing.description':
    'メンバーを追加して役割を決め、誰が見られるかを選びます。',
  'help.article.your-account-and-security.title': 'アカウントとセキュリティ',
  'help.article.your-account-and-security.summary':
    'プロフィール、表示と通知、サインイン、ワークスペースについて。',
  'help.article.your-account-and-security.intro':
    'アカウントメニューの「設定」には、アカウントとワークスペースの設定がまとまっています。',
  'help.article.your-account-and-security.profile.heading': 'プロフィール',
  'help.article.your-account-and-security.profile.body':
    '「プロフィール」には名前、メールアドレス、ワークスペースでの役割が表示されます。名前とメールアドレスは、サインインに使うアカウントのものです。',
  'help.article.your-account-and-security.profile.regional':
    '「日付、お金、単位」では、タイムゾーン、通貨、日付の形式、週の開始日、距離の単位を自分用に選べます。既定のままの項目はワークスペースに従います。「変更を保存」を押すと選択が保存されます。',
  'help.article.your-account-and-security.preferences.heading':
    '言語、表示、通知',
  'help.article.your-account-and-security.preferences.language':
    '「言語」で、製品を読む言語を選びます。この選択は自分だけに適用され、サインインするすべての端末で有効です。「ワークスペースに従う」を選ぶとワークスペースの言語に戻ります。',
  'help.article.your-account-and-security.preferences.appearance':
    '「表示」では次のことができます。',
  'help.article.your-account-and-security.preferences.theme':
    'テーマを「ライト」「ダーク」「システム」から選ぶ。「システム」は端末の設定に従います。',
  'help.article.your-account-and-security.preferences.layout':
    '「ワイドレイアウト」をオンにして、アプリの幅いっぱいを使う。この設定はこのブラウザーにのみ保存されます。',
  'help.article.your-account-and-security.preferences.motion':
    '「モーションを減らす」をオンにしてアニメーションを控えめにする。',
  'help.article.your-account-and-security.preferences.map':
    '「地図のスタイル」でプランナーと地図帳の地図を選ぶ。',
  'help.article.your-account-and-security.preferences.codes':
    '「確認コードは求めるまで隠す」をオンにして、予約と移動の確認コードをクリックまたはタップするまで隠す。',
  'help.article.your-account-and-security.preferences.notifications':
    '「通知」では、出来事の種類ごとに「アプリ内」や「メール」などのスイッチがあります。自分だけに適用され、オフにしても変わるのは届く知らせで、出来事そのものではありません。',
  'help.article.your-account-and-security.security.heading':
    'サインインとセキュリティ',
  'help.article.your-account-and-security.security.body':
    '「セキュリティ」には、メールアドレスが確認済みかどうかと、サインインの方法が表示されます。',
  'help.article.your-account-and-security.security.password':
    '新しいパスワードを設定するには、「パスワードを変更」を選び、続けて「新しいリンクを申し込む」を選びます。一度だけ使えて1時間で期限が切れるリンクがメールで届きます。',
  'help.article.your-account-and-security.security.two-factor':
    '「二段階認証」を使うと、メールアドレスとパスワードでサインインするときに認証アプリのコードが求められます。「オンにする」を選び、パスワードを確認して、セットアップキーをアプリに追加し、表示されたコードを入力します。',
  'help.article.your-account-and-security.security.passkeys':
    '「パスキーを管理」ではパスキーの追加、名前の変更、削除ができます。パスキーがあれば指紋、顔、セキュリティキーでサインインできます。',
  'help.article.your-account-and-security.security.backup.title':
    'バックアップコードを保管する',
  'help.article.your-account-and-security.security.backup.body':
    '二要素認証をオンにするとバックアップコードが発行され、その時にだけ表示されます。認証アプリが使えないとき、各コードを1回だけ使えます。',
  'help.article.your-account-and-security.security.sessions':
    '「サインアウト」は今使っているブラウザーのセッションを終了します。他の端末はサインインしたままです。それらを終了するには、表示されている場合に「他のデバイスからログアウト」を選びます。',
  'help.article.your-account-and-security.workspace.heading': 'ワークスペース',
  'help.article.your-account-and-security.workspace.body':
    'ワークスペースごとに旅行、場所、メンバーがあります。複数に参加している場合は、アカウントメニューで切り替えます。',
  'help.article.your-account-and-security.workspace.settings':
    '「設定」の「ワークスペース」には、メンバーと役割、使用中の席数、保留中の招待が表示されます。「共有の初期値」では、ワークスペースのオーナーか管理者が、メンバーの初期値となる通貨、言語、タイムゾーン、日付の形式、週の開始日、距離の単位を設定します。',
  'help.article.your-account-and-security.workspace.invite':
    '招待するには、オーナーか管理者がアカウントメニューの「管理」を開き、「メンバー」を選びます。',
  'help.article.your-account-and-security.workspace.leave':
    '退出するには、メンバー一覧の自分の名前の横にある「ワークスペースから退出」を選んで確定します。ワークスペースにはアクセスできなくなります。アカウントは残り、ワークスペースの旅行と費用の記録も残ります。',
  'help.article.your-account-and-security.workspace.owner.title':
    '最後のオーナー',
  'help.article.your-account-and-security.workspace.owner.body':
    'ワークスペースには常に少なくとも1人のオーナーが必要です。オーナーが自分だけの場合は退出できません。',
  'help.article.getting-started.next.account.label': 'アカウントとセキュリティ',
  'help.article.getting-started.next.account.description':
    '言語とテーマの設定、サインイン方法の管理、ワークスペースの確認。',
  'help.article.keyboard-shortcuts.title': 'キーボードショートカット',
  'help.article.keyboard-shortcuts.summary':
    '会話での入力、プランナーでの項目の移動、地図とそのリストの操作で使えるキーです。',
  'help.article.keyboard-shortcuts.intro':
    'ここにあるのが、このプロダクトのキーボードショートカットのすべてです。どこでも使えるものはなく、それぞれ説明された場所でだけ働きます。',
  'help.article.keyboard-shortcuts.conv.heading': '会話に書き込む',
  'help.article.keyboard-shortcuts.conv.body':
    'マウスまたはトラックパッドのある端末で、会話のメッセージ欄にいるとき:',
  'help.article.keyboard-shortcuts.conv.send': 'メッセージを送信します。',
  'help.article.keyboard-shortcuts.conv.line': '改行します。',
  'help.article.keyboard-shortcuts.conv.cancel':
    'メッセージの編集中や返信中に、それを取り消します。',
  'help.article.keyboard-shortcuts.conv.touch':
    'タッチスクリーンでは Enter で改行します。送信するには送信ボタンを使います。',
  'help.article.keyboard-shortcuts.planner.heading': 'プランナーで項目を動かす',
  'help.article.keyboard-shortcuts.planner.body':
    '1日の各スポット、メモ、移動手段には並べ替えのハンドルがあります。ハンドルにフォーカスがあるとき:',
  'help.article.keyboard-shortcuts.planner.lift':
    '項目を持ち上げ、持っている間は、重なっている日にそれを置きます。Enter でも同じです。',
  'help.article.keyboard-shortcuts.planner.move':
    '持っている項目を、旅程の上下や日をまたいで動かします。',
  'help.article.keyboard-shortcuts.planner.putback':
    '持っている項目を元の場所に戻します。',
  'help.article.keyboard-shortcuts.planner.escape':
    '何も持っていないときは、まず地図へのピンの配置をやめ、次に選択を解除します。',
  'help.article.keyboard-shortcuts.map.heading': '地図とそのリスト',
  'help.article.keyboard-shortcuts.map.list':
    'アトラスでは、国のリストは Tab キーの止まる場所が1つです。リスト内の国にフォーカスがあるとき:',
  'help.article.keyboard-shortcuts.map.arrows':
    'リストを1か国ずつ上下に移動します。',
  'help.article.keyboard-shortcuts.map.page':
    '5か国上に移動します。Page Down は5か国下に移動します。',
  'help.article.keyboard-shortcuts.map.home':
    '最初の国に移動します。End は最後の国に移動します。',
  'help.article.keyboard-shortcuts.map.type':
    '国名の最初の文字を入力すると、その国に移動します。',
  'help.article.keyboard-shortcuts.map.bars':
    '地図の上のカテゴリフィルターと地図のコントロールはツールバーです。そのいずれかのボタンにフォーカスがあるとき:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'ボタン間を移動します。フィルターでは横方向に、コントロールでは上下に動きます。',
  'help.article.keyboard-shortcuts.map.bars.ends':
    '最初のボタンに移動します。End は最後のボタンに移動します。',
  'help.article.getting-started.next.shortcuts.label':
    'キーボードショートカット',
  'help.article.getting-started.next.shortcuts.description':
    '入力、移動、閲覧を代わりにしてくれるキーを確認できます。',
  'help.article.plans-and-billing.title': 'プランと請求',
  'help.article.plans-and-billing.summary':
    'ワークスペースのプランと上限を確認し、プランを変更し、支払いを管理します。',
  'help.article.plans-and-billing.intro':
    'プランは個人ではなくワークスペースに属します。すべて設定の「請求」画面にあります。',
  'help.article.plans-and-billing.read.heading': 'プランと上限を読む',
  'help.article.plans-and-billing.read.body':
    '画面の上部に現在のプランと、更新されるか終了するかが表示されます。その下の使用状況に、メンバー、旅行、ストレージ、場所のそれぞれの上限のうち、ワークスペースがどれだけ使ったかが出ます。',
  'help.article.plans-and-billing.read.live':
    '使用状況はリアルタイムで数えられ、今有効なプランに従います。メーターは、上限を使い切ったときと、プランに上限がないときに知らせます。',
  'help.article.plans-and-billing.read.role.title':
    '変更できるのはオーナーと管理者だけ',
  'help.article.plans-and-billing.read.role.body':
    'ワークスペースのメンバーは「請求」画面を読めますが、変更はできません。',
  'help.article.plans-and-billing.change.heading': 'プランを変更する',
  'help.article.plans-and-billing.change.interval.title':
    '月払いか年払いを選ぶ',
  'help.article.plans-and-billing.change.interval.detail':
    'プランの上にある「請求の間隔」スイッチを使います。',
  'help.article.plans-and-billing.change.members.title': 'メンバー数を決める',
  'help.article.plans-and-billing.change.members.detail':
    'メンバー数に応じて請求されるプランでは、先にメンバー数を選びます。ワークスペースに既にいる人数より少なくはできません。',
  'help.article.plans-and-billing.change.choose.title': 'プランを選ぶ',
  'help.article.plans-and-billing.change.choose.detail':
    '希望のプランのボタンを押します。変更によっては、支払いのためPolarに移動するか、変更がそのまま適用されてここに戻ります。',
  'help.article.plans-and-billing.change.confirm':
    'その後、画面が新しいプランを確認するか、変更が予約済みであることと有効になる日を知らせます。まだ待っている場合は「更新」を使います。',
  'help.article.plans-and-billing.change.code':
    'プロモーションコードをお持ちですか？プランの上で「プロモーションコードをお持ちですか？」を開いて入力します。次の更新から適用されます。',
  'help.article.plans-and-billing.pay.heading': '支払いを管理する',
  'help.article.plans-and-billing.pay.body':
    '「請求を管理」は、決済サービスであるPolarの請求ポータルを開きます。カード、請求先住所、領収書はそこで管理し、解約もそこで行います。',
  'help.article.plans-and-billing.pay.none':
    'ワークスペースが有料プランを選ぶまで請求プロフィールはなく、「請求を管理」は無効です。有料プランを選ぶと作成されます。',
  'help.article.plans-and-billing.pay.orders':
    '画面のさらに下にある「注文」には、ワークスペースの注文が新しい順に並びます。',
  'help.article.plans-and-billing.pay.failed':
    '直近の支払いが通らなかった場合は、上部のプランのブロックに表示されます。ポータルでカードを更新してください。',
  'help.article.getting-started.next.billing.label': 'プランと請求',
  'help.article.getting-started.next.billing.description':
    'プランと上限を確認し、プランを変更し、支払いを管理します。',
} satisfies TranslationOf<typeof En>

export default messages
