/**
 * The settings screens — profile, language, appearance, security,
 * notifications, workspace and billing, in Traditional Chinese.
 *
 * Authored from `../en/settings`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Chinese has no plural inflection, so `Intl.PluralRules` reports the
 * single category `other` and every `one`/`other` pair English writes collapses
 * to one branch. This is Taiwan usage rather than a character conversion of
 * `../zh-Hans`: 設定 not 设置, 登入 not 登录, 檔案 not 文件, 預設 not 默认, and the
 * corner brackets 「」 where the mainland catalogue quotes with “”.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': '版本歷史',
  'nav.releases.hint': '查看改進內容',
  'releases.title': '版本歷史',
  'releases.description': 'planned.travel 已發佈的改進和修正。',
  'releases.version': '版本 {version}',
  'releases.shipped': '發佈於 {date}',
  'releases.updated': '說明更新於 {date}',
  'releases.features': '改進',
  'releases.fixes': '修正',
  'releases.empty.title': '尚無版本說明',
  'releases.empty.body': '已發佈的改進和修正將顯示於此處。',
  'releases.error': '無法載入版本歷史。請重試。',
  'releases.olderError': '無法載入更早的版本。目前清單仍然保留。',
  'releases.retry': '重試',
  'releases.loading': '正在載入版本歷史…',
  'releases.older': '顯示更早的版本',
  'releases.fallback': '這些說明提供英文版本。',
  'releases.loaded': { other: '已載入 {value} 個更早的版本。' },

  'workspace.invite.invite': '邀請',
  'workspace.invite.resend': '重新傳送',
  'workspace.invite.revoke': '撤銷',
  'workspace.invite.confirm': '撤銷邀請',
  'workspace.invite.expired': '已過期',
  'workspace.invite.by': '邀請人：{name}',
  'workspace.invite.sent': '邀請已傳送',
  'workspace.invite.revoked': '邀請已撤銷',
  'workspace.invite.delivery': '邀請已儲存，但郵件傳送失敗。請重新傳送。',
  'workspace.invite.duplicate': '已有待處理的邀請。請重新傳送。',
  'workspace.invite.existing': '此人已是工作空間成員。',
  'workspace.invite.failed': '邀請無法使用。請重新整理清單後重試。',
  'workspace.invite.reload': '重新整理邀請',

  'page.eyebrow': '帳號',
  'page.title': '設定',
  'page.description':
    '關於你、你的工作區，以及 planned.travel 該怎麼運作的一切',
  'page.error': '設定沒能載入',
  'nav.label': '設定區塊',
  'nav.profile': '個人資料',
  'nav.profile.hint': '你，以及日期和金額怎麼讀',
  'nav.language': '語言',
  'nav.language.hint': '每個畫面說的那一種語言',
  'nav.appearance': '外觀',
  'nav.appearance.hint': '主題、動態效果和地圖',
  'nav.security': '安全性',
  'nav.security.hint': '密碼、兩步驗證、密碼金鑰',
  'nav.notifications': '通知',
  'nav.notifications.hint': '收件匣、電子郵件和推播',
  'nav.workspace': '工作區',
  'nav.workspace.hint': '成員與共用的預設值',
  'nav.admin': '工作區主控台',
  'nav.admin.hint': '成員、邀請和近期活動',
  'nav.billing': '帳務',
  'nav.billing.hint': '方案、席次和帳單',
  'action.save': '儲存變更',
  'error.retryBody': '什麼都沒丟。請檢查網路後再試一次。',
  'role.owner': '擁有者',
  'role.admin': '管理員',
  'role.member': '成員',
  'regional.workspaceDefault': '工作區預設值 — {value}',
  'regional.currency.AUD': '澳幣',
  'regional.currency.CAD': '加幣',
  'regional.currency.CHF': '瑞士法郎',
  'regional.currency.EUR': '歐元',
  'regional.currency.GBP': '英鎊',
  'regional.currency.JPY': '日圓',
  'regional.currency.PLN': '波蘭茲羅提',
  'regional.currency.SEK': '瑞典克朗',
  'regional.currency.USD': '美元',
  'regional.distance.metric': '公里',
  'regional.distance.imperial': '英里',
  'profile.error': '個人資料沒能載入',
  'profile.account.title': '你的帳號',
  'profile.account.description': '名字和電子郵件來自你登入時用的那個帳號。',
  'profile.email.verified': '電子郵件已驗證',
  'profile.email.unverified': '電子郵件未驗證',
  'profile.twoFactor.on': '兩步驗證已開',
  'profile.figure.workspace': '工作區',
  'profile.figure.role': '角色',
  'profile.figure.joined': '加入於',
  'profile.figure.joinedUnknown': '沒有紀錄',
  'profile.regional.title': '日期、金額和單位',
  'profile.regional.description':
    '這幾項只對你生效，會蓋過工作區的預設值。保持預設，就跟著工作區走。',
  'profile.regional.saving': '正在儲存你的偏好設定',
  'profile.regional.saved': '你的偏好設定已儲存',
  'profile.regional.saveFailed': '你的偏好設定沒能儲存',
  'profile.language.label': '語言',
  'profile.language.hint':
    '在專門的畫面上挑選，每一種語言都用它自己的文字寫著。',
  'profile.language.action': '變更',
  'profile.timezone.label': '時區',
  'profile.timezone.hint': '出發和抵達的時間都照這個顯示。',
  'profile.currency.label': '貨幣',
  'profile.currency.hint': '新行程都從這個貨幣開始，每一趟可以自己改。',
  'profile.dateFormat.label': '日期格式',
  'profile.weekStart.label': '一週從哪天開始',
  'profile.weekStart.hint': '對每一份日曆都生效，包含休假的年曆。',
  'profile.distance.label': '距離',
  'language.error': '語言設定沒能載入',
  'language.section.title': '語言',
  'language.section.description':
    '每個畫面、每個按鈕、每個日期，都會用你在這裡挑的語言來讀——一共二十三種，每一種都寫著自己的文字。',
  'language.label': '挑一種語言',
  'language.followWorkspace': '跟隨工作區',
  'language.state.yours': '你的語言',
  'language.state.workspace': '來自工作區',
  'language.state.hint.override':
    '這是你自己的選擇，只對你生效，在你登入的每一台裝置上都一樣。',
  'language.state.hint.workspace':
    '你沒有挑過自己的語言，所以讀到的是工作區設定的那一種。擁有者或管理員可以在「工作區」裡改。',
  /**
   * Read in the language just chosen, so it has to sound like Taiwan
   * Mandarin rather than like English wearing Chinese words.
   */
  'language.saved': 'planned.travel 現在說{language}',
  'language.saveFailed': '語言沒有換過來',
  'language.saveFailedBody':
    '什麼都沒丟，你現在讀的還是{language}。請檢查網路，然後再挑一次。',
  'language.reload.title': '語言已經存好',
  'language.reload.body':
    '這個頁面沒能把畫面全部換成{language}。重新整理一下，就能用新語言讀了。',
  'language.sample.title': '日期和數字會怎麼寫',
  'language.sample.description': '同樣三個值，照這種語言的寫法排給你看。',
  'language.sample.date': '一個日期',
  'language.sample.number': '一個數字',
  'language.sample.money': '一筆金額',
  'language.legal':
    '服務條款與隱私權聲明只以英文發佈，產品裡其他內容都已翻譯。',
  'appearance.layout.title': '版面配置',
  'appearance.layout.label': '寬螢幕版面配置',
  'appearance.layout.hint':
    '使用應用程式的完整寬度，並將儀表板小工具與即將開始的旅行頂端對齊。僅儲存在此瀏覽器中。',
  'appearance.error': '外觀設定沒能載入',
  'appearance.theme.title': '主題',
  'appearance.theme.description':
    '兩套主題都是各自設計的，不是把顏色反過來。挑你讀起來最舒服的那一套。',
  'appearance.theme.light': '淺色',
  'appearance.theme.lightHint': '一整天都像暖調的紙',
  'appearance.theme.dark': '深色',
  'appearance.theme.darkHint': '暖調的炭色，不是純黑',
  'appearance.theme.system': '系統',
  'appearance.theme.systemHint': '跟著裝置走',
  'appearance.theme.showing': '目前顯示的是{palette}配色。',
  'appearance.theme.showingSystem': '目前跟著你的裝置，顯示{palette}配色。',
  'appearance.palette.light': '淺色',
  'appearance.palette.dark': '深色',
  'appearance.motion.title': '動態效果與地圖',
  'appearance.motion.label': '減少動態效果',
  'appearance.motion.hint':
    '把進場動畫收成一次單純的淡入。系統本身的減少動態效果設定，我們也一直照著做。',
  'appearance.map.label': '地圖樣式',
  'appearance.map.hint': '規劃畫面和世界地圖用的底圖。',
  'appearance.map.workspace': '跟隨工作區',
  'appearance.map.workspaceHint': '跟隨工作區擁有者的選擇。',
  'appearance.map.auto': '自動',
  'appearance.map.autoHint': '跟隨你的淺色或深色主題。',
  'appearance.map.paper': '紙',
  'appearance.map.paperHint': '不論哪種主題，都是溫暖的淺色。',
  'appearance.map.charcoal': '炭',
  'appearance.map.charcoalHint': '不論哪種主題，都是溫暖的深色。',
  'appearance.map.quiet': '安靜',
  'appearance.map.quietHint': '不顯示道路名稱，讓你的圖釘先被看到。',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': '在共用的螢幕上',
  'appearance.privacy.codesLabel': '在我需要之前隱藏確認碼',
  'appearance.privacy.codesHint':
    '訂位編號與確認碼在訂位檯與交通頁面中一律以遮罩顯示，只有在你點擊或點按時才會顯示，離開後會重新遮住。價格永遠不會被隱藏。',
  'appearance.saveFailed': '這項變更沒有存下來',
  'appearance.saveFailedBody':
    '這裡已經生效了，但你下次換裝置登入時不會帶著它。',
  'security.error': '安全性設定沒能載入',
  'security.unverified.title': '你的電子郵件地址還沒有驗證',
  'security.unverified.body':
    '重設密碼和行程邀請都會寄到 {email}。驗證它，就是在證明這個地址是你的。',
  'security.unverified.action': '再寄一次連結',
  'security.signin.title': '登入方式',
  'security.signin.description':
    '你用什麼證明是自己。兩步驗證和密碼金鑰都比單靠密碼更牢。',
  'security.email.label': '電子郵件地址',
  'security.email.verified': '已驗證',
  'security.email.unverified': '未驗證',
  'security.password.label': '密碼',
  'security.password.hint':
    '隨時都能改——我們會寄一個一次性的連結給你，而不是問你舊密碼。',
  'security.password.action': '變更密碼',
  'security.twoFactor.label': '兩步驗證',
  'security.twoFactor.onHint':
    '使用電子郵件和密碼登入時，需要身分驗證應用程式的驗證碼，除非你選擇信任此瀏覽器。',
  'security.twoFactor.offHint':
    '在密碼之外，再加上驗證器應用程式的六位數驗證碼。',
  'security.twoFactor.on': '已開啟',
  'security.twoFactor.off': '已關閉',
  'security.twoFactor.manage': '管理',
  'security.twoFactor.enable': '開啟',
  'security.passkeys.label': '密碼金鑰',
  'security.passkeys.hint': '什麼都不用打，用指紋、臉部或安全金鑰就能登入。',
  'security.passkeys.action': '管理密碼金鑰',
  'security.session.title': '這個工作階段',
  'security.session.description': '你正在讀這段字的這個瀏覽器。',
  'security.session.label': '登入身分',
  'security.session.expires': '{date}到期',
  'security.session.expiresSoon': '很快',
  'security.session.noExpiry': '沒有記到期時間',
  'security.signOut.label': '登出',
  'security.signOut.hint':
    '結束這個工作階段並回到登入頁。其他裝置仍然保持登入。',
  'security.signOut.pending': '正在登出',
  'security.signOut.failed': '沒能把你登出',
  'security.signOut.failedBody': '請檢查網路後再試一次。',
  'notifications.error': '通知設定沒能載入',
  'notifications.title': '通知',
  'notifications.description':
    '每一個開關都只對你生效。關掉它並不會讓那件事不發生，只是我們不再告訴你。',
  'notifications.caption': '哪些通知走哪一條路',
  'notifications.event': '事件',
  'notifications.switch': '{event}的{channel}通知',
  'notifications.saveFailed': '這項偏好設定沒有存下來',
  'notifications.saveFailedBody': '開關已經撥回原樣。請檢查網路後再試一次。',
  'notifications.channel.in_app': '應用程式內',
  'notifications.channel.in_app.hint': '頂端列上的鈴鐺',
  'notifications.channel.email': '電子郵件',
  'notifications.channel.email.hint': '寄到你登入用的地址',
  'notifications.channel.push': '推播',
  'notifications.channel.push.hint': '送到你允許過的裝置',
  'notifications.event.trip.invited': '行程邀請',
  'notifications.event.trip.invited.hint': '有人把你加進他正在規劃的行程。',
  'notifications.event.trip.updated': '計劃變動',
  'notifications.event.trip.updated.hint':
    '你參與的行程裡，某一天、某個停留點或日期動了。',
  'notifications.event.trip.starting_soon': '出發提醒',
  'notifications.event.trip.starting_soon.hint': '行程開始前幾天的一聲招呼。',
  'notifications.event.reservation.reminder': '訂位提醒',
  'notifications.event.reservation.reminder.hint': '住宿、餐廳或票券快到了。',
  'notifications.event.expense.added': '新的支出',
  'notifications.event.expense.added.hint': '有人在共用的行程裡記了一筆花費。',
  'notifications.event.expense.settled': '結清的帳目',
  'notifications.event.expense.settled.hint': '你參與的一筆帳已經付清。',
  'notifications.event.list.assigned': '指派給你的項目',
  'notifications.event.list.assigned.hint':
    '行李清單或待辦清單上的某一項歸到你名下。',
  'notifications.event.collab.message': '行程裡的對話',
  'notifications.event.collab.message.hint': '你要出發的行程裡有了新訊息。',
  'notifications.event.organization.invited': '工作區邀請',
  'notifications.event.organization.invited.hint': '有人邀請你加入某個工作區。',
  'notifications.event.billing.plan_changed': '訂閱變更',
  'notifications.event.billing.plan_changed.hint': '工作區換到另一個方案。',
  'notifications.event.billing.invoice_paid': '付款憑證',
  'notifications.event.billing.invoice_paid.hint': '工作區的帳單已付清。',
  'notifications.event.billing.payment_failed': '付款問題',
  'notifications.event.billing.payment_failed.hint': '工作區的扣款沒有成功。',
  'workspace.error': '工作區沒能載入',
  'workspace.summary.description': '{plan}方案 · {date}建立',
  'workspace.summary.createdRecently': '最近',
  'workspace.summary.billingAction': '方案與帳務',
  'workspace.seats.label': '已用席次',
  'workspace.seats.value': '已用 {used}，共 {limit}',
  'workspace.seats.note':
    '還沒落定的邀請也佔席次，所以一個工作區永遠不會超出它付錢的人數。',
  'workspace.seatsFull.title': '這個方案的席次全滿了',
  'workspace.seatsFull.body':
    '{members}加上{invitations}，把 {limit} 個席次佔滿了。',
  'workspace.seatsFull.action': '增加席次',
  'workspace.members.count': { other: '{value} 位成員' },
  'workspace.invitations.count': { other: '{value} 封待處理的邀請' },
  'workspace.members.title': '成員',
  'workspace.members.description':
    '看得到這個工作區裡行程、帳目和檔案的每一個人。',
  'workspace.members.tableLabel': '這個工作區的成員',
  'workspace.members.person': '人',
  'workspace.members.role': '角色',
  'workspace.members.joined': '加入時間',
  'workspace.invitations.title': '邀請',
  'workspace.invitations.description': '已經受邀，但還沒加入的人。',
  'workspace.invitations.emptyTitle': '沒有待處理的邀請',
  'workspace.invitations.emptyBody': '受邀到這個工作區的人都已經加入了。',
  'workspace.invitations.expires': '{date}到期',
  'workspace.invitations.expiresSoon': '很快',
  'workspace.defaults.title': '共用的預設值',
  'workspace.defaults.description':
    '一趟新行程、一位新成員從什麼開始。每個人都可以在自己的資料裡改成別的。',
  'workspace.defaults.readOnly': '唯讀',
  'workspace.defaults.saving': '正在儲存工作區預設值',
  'workspace.defaults.saved': '工作區預設值已儲存',
  'workspace.defaults.saveFailed': '工作區預設值沒能儲存',
  'workspace.defaults.saveFailedBody':
    '只有擁有者或管理員能改。請檢查網路後再試一次。',
  'workspace.currency.label': '預設貨幣',
  'workspace.currency.hint': '新行程的預算照這個貨幣算。',
  'workspace.language.label': '語言',
  'workspace.language.hint': '沒有挑過自己語言的成員，讀到的就是這一種。',
  'workspace.timezone.label': '時區',
  'workspace.dateFormat.label': '日期格式',
  'workspace.weekStart.label': '一週從哪天開始',
  'workspace.distance.label': '距離',
  'billing.error': '帳務沒能載入',
  'billing.loading': '正在載入方案和收據',
  'billing.status.none': '沒有訂閱',
  'billing.status.trialing': '試用中',
  'billing.status.active': '生效中',
  'billing.status.past_due': '付款失敗',
  'billing.status.unpaid': '未付款',
  'billing.status.paused': '已暫停',
  'billing.status.canceled': '已取消',
  'billing.status.incomplete': '未完成',
  'billing.status.incomplete_expired': '已過期',
  'billing.return.pending': '正在檢查方案變更',
  'billing.return.checking': '正在檢查帳單狀態',
  'billing.return.confirmed': '方案已確認',
  'billing.return.scheduled': '方案變更已排定',
  'billing.return.delayed': '確認所需時間較長',
  'billing.return.body':
    '請重新整理以再次檢查。如果變更仍未確認，請聯絡支援團隊。',
  'billing.return.scheduledBody':
    '變更將於{date}生效。在此之前，目前方案保持有效。 這並不確認席位數量的變更。',

  'billing.checkout.cancelledTitle': '結帳已取消',
  'billing.checkout.cancelledBody': '沒有扣款，方案也沒有變。',
  'billing.portal.backTitle': '從 Polar 回來了',
  'billing.portal.backBody': '你在那邊改的內容，Polar 一確認就會到這裡。',
  'billing.refresh': '重新整理',
  'billing.readOnly.title': '你是這個工作區的成員',
  'billing.readOnly.body':
    '只有擁有者或管理員能改訂閱。下面的內容對你都是唯讀的。',
  'billing.hero.label': '目前方案',
  'billing.hero.endsAtPeriod': '本期結束後終止',
  /**
   * The full-width solidus is what Chinese sets between a price and its
   * period; the half-width one crowds the Han characters beside it.
   */
  'billing.hero.perYear': '／年',
  'billing.hero.perMonth': '／月',
  'billing.hero.freeAllowance': '{trips} 趟行程，一個人',
  'billing.hero.perSeatLine': '{seats} 位成員 × {price}',
  'billing.hero.singleTraveller': '一位旅人',
  'billing.price.free': '免費',
  'billing.provider.opening': '正在開啟 Polar',
  'billing.renewal.trialEndsToday':
    '試用期今天結束。除非你在此之前取消，否則將進行首次扣款。',
  'billing.renewal.trialEndsIn': {
    other:
      '試用期將在 {value} 天後結束。除非你在此之前取消，否則將進行首次扣款。',
  },
  'billing.renewal.trialEnded': '試用已經結束。',
  'billing.renewal.endsNoDate': '這個方案將會終止，不再續訂。',
  'billing.renewal.endsOn':
    '這個方案在{date}結束。什麼都不會刪掉，只是付費模組會鎖上。',
  'billing.renewal.pastDue':
    '上一次付款沒有成功。更新信用卡，免得付費模組被鎖。',
  'billing.renewal.unpaid': '這個訂閱尚未付款，付費模組已經鎖上。',
  'billing.renewal.paused': '這個訂閱暫停了。等你準備再出發，隨時可以恢復。',
  'billing.renewal.lapsed': '想重新用上訂位、旅行日誌，就從下面挑一個方案。',
  'billing.renewal.incomplete': 'Polar 還在等這筆付款被確認。',
  'billing.renewal.free': '同時兩趟行程，我們請。等你覺得不夠了再升。',
  'billing.renewal.auto': '會自動續訂。',
  'billing.renewal.renewsOn': '{date}續訂。',
  'billing.usage.title': '使用情形',
  'billing.usage.description':
    '即時計算，數字不會是舊的。上限跟著現在生效的方案。',
  'billing.quota.seats': '成員',
  'billing.quota.trips': '行程',
  'billing.quota.storageBytes': '儲存空間',
  'billing.quota.unlimited': '無上限',
  'billing.quota.places': '地點',
  'billing.quota.placesHint': '此工作空間中所有旅行的總計',
  'billing.quota.exhausted.places': '地點配額已用完',
  'billing.quota.over.places': '超出地點上限 {value} 個',
  'billing.quota.noLimit': '這個方案在這一項上沒有上限',
  'billing.quota.used': '已用 {quota}',
  'billing.quota.value': '已用 {used}，上限 {limit}',
  'billing.quota.over.seats': { other: '比這個方案的上限多了 {value} 個席次' },
  'billing.quota.over.trips': {
    other: '比這個方案的上限多了 {value} 個行程位',
  },
  'billing.quota.over.storage': '比這個方案的上限多了 {value}',
  'billing.quota.exhausted.seats': '這個方案的席次全滿了',
  'billing.quota.exhausted.trips': '這個方案的行程位全用上了',
  'billing.quota.exhausted.storage': '這個方案的儲存空間滿了',
  'billing.quota.left': '還剩 {value}',
  'billing.plans.title': '方案',
  'billing.plans.description':
    '方案隨時可以換。升級按天折算，降級會等你已經付過的這一期結束。',
  'billing.interval.label': '計費週期',
  'billing.interval.monthly': '按月',
  'billing.interval.yearly': '按年',
  'billing.plan.free.name': '免費版',
  'billing.plan.free.tagline': '把接下來兩趟行程規劃好',
  'billing.plan.free.feature.trips': '同時兩趟行程，最多150個地點',
  'billing.plan.free.feature.itinerary': '一天一天的行程和地圖',
  'billing.plan.free.feature.lists': '行李清單和簡單預算',
  'billing.plan.free.feature.atlas': '記下你去過哪裡的世界地圖',
  'billing.plan.solo.name': '單人版',
  'billing.plan.solo.tagline': '給什麼都自己安排的旅人',
  'billing.plan.solo.feature.trips': '行程和地點不限數量',
  'billing.plan.solo.feature.modules': '全部規劃模組——訂位、日誌、預算、行李',
  'billing.plan.solo.feature.storage': '5 GB 相片與文件空間',
  'billing.plan.solo.feature.export': '匯出 PDF 和行事曆',
  'billing.plan.crew.name': '同行版',
  'billing.plan.crew.tagline': '給家人、朋友和小團隊',
  'billing.plan.crew.feature.members': '最多十位成員，按人計費',
  'billing.plan.crew.feature.realtime': '看得見游標的即時協作',
  'billing.plan.crew.feature.everything': '行程和地點不限，模組全開',
  'billing.plan.crew.feature.storage': '放得下所有人照片和文件的共用空間',
  'billing.plan.current': '目前方案',
  'billing.plan.currentBadge': '目前',
  'billing.plan.popular': '熱門',
  'billing.plan.switchYearly': '改成按年',
  'billing.plan.switchMonthly': '改成按月',
  'billing.plan.upgradeTo': '升級到{plan}',
  'billing.plan.changeTo': '改用{plan}',
  'billing.plan.perMemberMonth': '／人／月',
  'billing.plan.perMonth': '／月',
  'billing.plan.alwaysFree': '一直免費，不用綁卡',
  'billing.plan.billedYearly': '每年收 {amount}',
  'billing.plan.billedMonthly': '每月收 {amount}',
  'billing.plan.members': '成員',
  'billing.plan.membersHint': '隨時可以改，帳單跟著變。',
  'billing.plan.seatOption': { other: '{value} 位成員' },
  'billing.invoices.number': '帳單',
  'billing.invoices.date': '日期',
  'billing.invoices.amount': '金額',
  'billing.invoices.status': '狀態',
  'billing.invoice.paid': '已付款',
  'billing.invoice.draft': '草稿',
  'billing.invoice.void': '已作廢',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected': '支付服務商拒絕了該請求。請稍後再試。',
  'billing.failure.reference': '提供給支援團隊的參考編號：{reference}',
  'billing.failure.forbidden':
    '你的角色無法對此工作區的帳單執行該操作。請聯絡擁有者或管理員。',
  'billing.failure.providerRefused':
    'Polar 未接受該變更。請對照成員數檢查席位數，然後重試，或使用帳單入口網站。',
  'billing.failure.rateLimited':
    'Polar 目前忙碌，未做任何變更。請一分鐘後重試。',
  'billing.failure.notConnected':
    '此部署尚未連接帳單服務，因此未做任何變更。請聯絡支援團隊。',
  'billing.failure.orderNotInvoiceable':
    'Polar 無法為此訂單開立發票。如果缺少帳單姓名或地址，請在帳單入口網站補上後重試；否則請聯絡支援團隊。',
  'billing.discount.toggle': '有促銷碼嗎？',
  'billing.discount.label': '促銷碼',
  'billing.discount.hint': '將套用於你接下來選擇的方案。',
  'billing.discount.hintCurrent': '套用於你目前的方案，或在下方選擇方案。',
  'billing.discount.applyCurrent': '套用至目前方案',
  'billing.discount.applying': '正在套用促銷碼…',
  'billing.discount.invalidFormat': '促銷碼由 3 到 64 個字母和數字組成。',
  'billing.discount.rejected.invalid': '此促銷碼無效。請檢查後再試一次。',
  'billing.discount.rejected.rateLimited': '嘗試的促銷碼過多。請一小時後再試。',
  'billing.discount.rejected.notApplicable': '此促銷碼不適用於此方案。',
  'billing.discount.rejected.busy': '目前無法驗證促銷碼。請一分鐘後再試。',
  'billing.discount.nextRenewal': '你的促銷碼將從下次續訂起生效。',
  'billing.discount.appliedTitle': '已套用促銷碼',
  'billing.hero.manage': '管理帳單',
  'billing.hero.manageHint':
    '信用卡、帳單地址、稅籍編號、收據和取消都在開立發票的 Polar 那邊。',
  'billing.hero.manageHintNone':
    '還沒有帳單資料。在下面選擇付費方案即會建立，之後入口就能開啟。',
  'billing.portal.opening': '正在開啟帳單入口',
  'billing.plan.notApplied': '該變更未生效',
  'billing.plan.cancelInPortal': '在入口中取消',
  'billing.plan.seatsOverMax': {
    other:
      '此工作區有 {members} 位成員，而 {plan} 最多只按 {max} 位計費。請在切換前移出 {value} 位成員。',
  },
  'billing.plan.seatsBelowMembers':
    '你有 {members} 位成員。請至少選擇同樣多的席次，Polar 會拒絕席次少於指派數的訂閱。',
  'billing.orders.title': '訂單',
  'billing.orders.description': '此工作區的每一筆訂單，最新的在前。',
  'billing.orders.receipts': '所有收據',
  'billing.orders.unavailableTitle': '訂單載入不了',
  'billing.orders.unavailableBody':
    'Polar 未能及時回覆歷史紀錄。上面的內容都是即時的，請稍後再試，或在帳單入口查看完整紀錄。',
  'billing.orders.emptyTitle': '還沒有訂單',
  'billing.orders.emptyCustomer':
    '一個帳單週期結束後，第一張發票就會出現在這裡。',
  'billing.orders.emptyNoCustomer':
    '此工作區從未被收費。選擇付費方案，發票就會匯集在這裡。',
  'billing.orders.tableLabel': '訂單紀錄',
  'billing.orders.document': '文件',
  'billing.orders.dateUnknown': '日期不明',
  'billing.order.pending': '處理中',
  'billing.order.refunded': '已退款',
  'billing.order.partiallyRefunded': '已部分退款',
  'billing.order.noInvoiceDraft': '訂單還是草稿時沒有發票',
  'billing.order.preparing': '正在準備',
  'billing.order.renderingHint':
    'Polar 仍在產生發票 {number}。下載會在幾秒後恢復。',
  'billing.order.fetching': '正在取得發票',
  'billing.order.generating': 'Polar 正在準備發票',
  'billing.order.pdfLabel': '發票 {number}，PDF 格式',
  'billing.order.stillWritingTitle': 'Polar 仍在開立那張發票',
  'billing.order.stillWritingBody':
    '發票 {number} 正在產生。下載會在幾秒後自動恢復。',
  'billing.order.openFailed': '那張發票沒有開啟',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': '帳號',
  'passkeys.page.title': '密碼金鑰',
  'passkeys.page.description':
    '有了密碼金鑰，什麼都不用打，用指紋、臉部或安全金鑰就能登入。',
  'passkeys.page.back': '返回安全性',
  'passkeys.list.label': '你的密碼金鑰',
  'passkeys.add.action': '新增密碼金鑰',
  'passkeys.add.loading': '正在等待你的裝置',
  'passkeys.add.added': '已新增密碼金鑰',
  'passkeys.add.dismissed': '沒有新增密碼金鑰',
  'passkeys.add.exists': '這個裝置已經有你帳號的密碼金鑰',
  'passkeys.add.failed': '沒有新增成功。請再試一次。',
  'passkeys.add.stale':
    '為了你的安全，管理密碼金鑰需要最近登入過。選擇「重新登入」會先登出，然後帶你前往登入頁面。',
  'passkeys.error.sessionEnded':
    '你的工作階段已結束。請重新登入以繼續管理密碼金鑰。',
  'passkeys.signInAgain': '重新登入',
  'passkeys.add.limit':
    '你已達到 {value} 個密碼金鑰的上限。請先移除一個，再新增新的。',
  'passkeys.add.unsupported':
    '這個瀏覽器無法建立密碼金鑰。請換個瀏覽器或裝置試試。',
  'passkeys.empty.title': '還沒有密碼金鑰',
  'passkeys.empty.body':
    '新增一個，就能用指紋、臉部或安全金鑰登入，什麼都不用打。',
  'passkeys.row.fallbackName': '密碼金鑰 · 新增於 {date}',
  'passkeys.row.added': '新增於 {date}',
  'passkeys.row.lastUsed': '上次使用：{date}',
  'passkeys.row.neverUsed': '還沒有用來登入過',
  'passkeys.badge.synced': '已同步',
  'passkeys.badge.singleDevice': '僅在一個裝置上',
  'passkeys.error.title': '沒能載入你的密碼金鑰',
  'passkeys.error.retry': '重試',
  'passkeys.error.rateLimited': '嘗試次數過多。請幾分鐘後再試。',
  'passkeys.error.generic': '請檢查網路連線後再試。',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '重新命名 {name}',
  'passkeys.rename.fieldLabel': '為這個密碼金鑰命名',
  'passkeys.rename.placeholder': '取個名稱，例如「工作手機」',
  'passkeys.rename.saving': '正在儲存名稱',
  'passkeys.rename.saved': '名稱已儲存',
  'passkeys.rename.cancel': '取消',
  'passkeys.rename.save': '儲存',
  'passkeys.rename.failed': '未能儲存名稱。請再試一次。',
  'passkeys.rename.missing': '未能儲存名稱。請重新載入頁面並檢查通行密鑰清單。',
  'passkeys.rename.unknown':
    '無法確認是否已儲存。請重新載入頁面並檢查通行密鑰清單。',
  'passkeys.rename.failedFor': '{name}：{detail}',
  'passkeys.delete.action': '移除 {name}',
  'passkeys.delete.title': '移除這個密碼金鑰？',
  'passkeys.delete.body': '你將無法再使用 {name} 登入此帳號。',
  'passkeys.delete.password': '密碼',
  'passkeys.delete.passwordHint': '請輸入你的密碼以確認。',
  'passkeys.delete.unnamed': '此未命名的通行密鑰',
  'passkeys.delete.savedEntry': '已儲存的項目可能仍留在裝置或密碼管理器中。',
  'passkeys.delete.confirmOnly':
    '你仍可使用已設定的其他登入方式。移除通行密鑰需要你最近登入過。如果本次工作階段已持續一段時間，你需要重新登入。',
  'passkeys.delete.impersonated': '以其他帳號身分操作時，無法移除通行密鑰。',
  'passkeys.delete.refreshed': '該通行密鑰無法使用。清單已重新整理。',
  'passkeys.delete.unknown': '無法確認是否已移除。通行密鑰清單已重新整理。',
  'passkeys.delete.confirm': '移除密碼金鑰',
  'passkeys.delete.cancel': '取消',
  'passkeys.delete.wrongPassword': '這個密碼不正確。',
  'passkeys.delete.stale':
    '為了你的安全，移除密碼金鑰需要最近登入過。選擇「重新登入」會先登出，然後帶你前往登入頁面。',
  'passkeys.delete.removed': '密碼金鑰已移除',
  'passkeys.delete.failed': '密碼金鑰未能移除。請再試一次。',
  'passkeys.delete.removing': '正在移除密碼金鑰',
  'passkeys.delete.passwordRequired': '請輸入你的密碼以移除這個密碼金鑰。',
  'workspace.departure.leave': '退出工作區',
  'workspace.departure.remove': '移除成員',
  'workspace.departure.title': '結束在 {workspace} 的成員資格？',
  'workspace.departure.body':
    '{name} 將失去對 {workspace} 的存取權。其帳戶以及保留的行程和費用記錄將繼續保留。',
  'workspace.departure.cancel': '取消',
  'workspace.departure.pending': '正在結束成員資格…',
  'workspace.departure.lastOwner':
    '退出或移除此擁有者之前，請先將另一位成員設為擁有者。',
  'workspace.departure.notPermitted':
    '您目前的角色無法移除此成員。請重新整理成員清單後再試。',
  'workspace.departure.notFound': '此人已不再是此工作區的成員。',
  'workspace.departure.impersonated':
    '變更工作區成員資格之前，請先停止模擬其他使用者。',
  'workspace.departure.failed': '無法確認結果。請重新載入工作區後再試。',
  'workspace.departure.removed': '已移除成員',
  'workspace.departure.reload': '重新載入工作區',
  'workspace.departure.activationFailed':
    '你已退出此工作空間。開啟下一個工作空間以繼續。',
  'workspace.departure.recover': '開啟下一個工作空間',
  'twoFactor.back': '返回安全設定',
  'twoFactor.title': '雙重身分驗證',
  'twoFactor.description': '使用電子郵件和密碼登入時增加第二個步驟。',
  'twoFactor.error': '無法載入雙重身分驗證設定。',
  'twoFactor.steps.label': '設定雙重身分驗證',
  'twoFactor.steps.password': '確認是你本人',
  'twoFactor.steps.key': '加入身分驗證應用程式',
  'twoFactor.steps.confirm': '輸入驗證碼',
  'twoFactor.steps.state.done': '已完成',
  'twoFactor.steps.state.current': '目前步驟',
  'twoFactor.steps.state.todo': '尚未開始',
  'twoFactor.password.label': '你的密碼',
  'twoFactor.password.hint': '變更登入方式前，我們會再次確認。',
  'twoFactor.password.submit': '繼續',
  'twoFactor.password.pending': '正在設定',
  'twoFactor.password.invalid': '密碼不正確。',
  'twoFactor.key.intro':
    '將此新金鑰新增至驗證器，然後確認驗證碼。確認前，目前的登入方式保持不變。',
  'twoFactor.key.matrixLabel': '設定碼。同一金鑰也以文字形式提供',
  'twoFactor.key.matrixFailed':
    '無法為此金鑰產生代碼。請在應用程式中輸入設定金鑰。',
  'twoFactor.key.label': '設定金鑰',
  'twoFactor.key.copy': '複製金鑰',
  'twoFactor.key.copied': '已複製金鑰',
  'twoFactor.key.copyFailed': '瀏覽器無法複製金鑰。請選取並手動複製。',
  'twoFactor.key.open': '在身分驗證應用程式中開啟',
  'twoFactor.key.startOver': '重新開始',
  'twoFactor.key.startOverHint': '放棄此設定不會變更目前的登入方式。',
  'twoFactor.key.next': '我已加入',
  'twoFactor.code.label': '應用程式的驗證碼',
  'twoFactor.code.submit': '啟用雙重身分驗證',
  'twoFactor.code.pending': '正在檢查',
  'twoFactor.code.invalid':
    '驗證碼不符。請檢查手機時間，然後輸入應用程式顯示的最新驗證碼。',
  'twoFactor.rateLimited.title': '短時間內嘗試次數過多',
  'twoFactor.rateLimited.password':
    '請等待此操作再次可用後重試。您輸入的內容已保留。',
  'twoFactor.rateLimited.code':
    '請等待此操作再次可用後重試。您輸入的內容已保留。',
  'twoFactor.codes.title': '你的備用碼',
  'twoFactor.codes.body':
    '遺失手機時，每個備用碼可使用一次。它們只在此時顯示，請妥善保存。',
  'twoFactor.codes.copyAll': '全部複製',
  'twoFactor.codes.copied': '已複製備用碼',
  'twoFactor.codes.download': '下載為文字檔',
  'twoFactor.codes.copyFailed': '瀏覽器無法複製備用碼。請選取並手動複製。',
  'twoFactor.codes.stored': '我已保存這些備用碼',
  'twoFactor.codes.done': '完成',
  'twoFactor.codes.gate': '請勾選此方框以繼續。',
  'twoFactor.codes.lost':
    '如果先離開本頁，你可以在此產生一組新備用碼，舊備用碼將失效。',
  'twoFactor.codes.leave.title': '不保存備用碼就離開？',
  'twoFactor.codes.leave.body':
    '備用碼僅顯示一次。如果現在離開，你可以在此產生新的一組，舊備用碼將失效。',
  'twoFactor.codes.leave.stay': '留在此頁',
  'twoFactor.codes.leave.go': '離開',
  'twoFactor.on.title': '雙重身分驗證已啟用',
  'twoFactor.codes.remaining': {
    other: '還剩 {value} 個備用碼',
  },
  'twoFactor.codes.none':
    '你已經沒有備用碼了。趁還能使用驗證器應用程式，產生一組新的備用碼。',
  'twoFactor.codes.failed': '我們無法檢查你的備用碼。請再試一次。',
  'twoFactor.codes.checking': '正在檢查你的備用碼',
  'twoFactor.codes.generate': '產生新的備用碼',
  'twoFactor.codes.stale': '請重新登入，查看你還剩幾個備用碼。',
  'twoFactor.on.badge': '已啟用',
  'twoFactor.on.body':
    '使用電子郵件和密碼登入時，我們會要求輸入身分驗證應用程式的驗證碼，除非你選擇信任此瀏覽器。透過 Google、Apple 或通行金鑰登入不需要驗證碼。',
  'twoFactor.replace.action': '更換備用碼',
  'twoFactor.replace.title': '更換你的備用碼？',
  'twoFactor.replace.body':
    '你將獲得一組新備用碼。繼續後，目前的備用碼立即失效。',
  'twoFactor.replace.confirm': '更換',
  'twoFactor.replace.pending': '正在更換',
  'twoFactor.nopassword.title': '請先設定密碼',
  'twoFactor.nopassword.body':
    '此帳號需要密碼才能使用雙重身分驗證。下一頁會要求填寫電子郵件並傳送設定密碼的連結。設定密碼會登出所有裝置。請重新登入後回到這裡。',
  'twoFactor.nopassword.action': '設定密碼',
  'twoFactor.setup.pending': '正在檢查',
  'twoFactor.off.action': '關閉雙重驗證',
  'twoFactor.off.title': '要關閉雙重驗證嗎？',
  'twoFactor.off.body': '任何知道您密碼的人都將能夠在沒有驗證碼的情況下登入。',
  'twoFactor.off.confirm': '關閉',
  'twoFactor.off.pending': '正在關閉',
  'twoFactor.off.cancel': '保持開啟',
  'security.other.label': '登出其他裝置',
  'security.other.description':
    '其他裝置需要重新登入。連線會非同步關閉；受信任的瀏覽器、Google、Apple 和通行密鑰仍可使用。',
  'security.other.committed': '其他裝置已登出。此裝置保持登入狀態。',
  'security.other.refused':
    '此操作未做任何變更。請重新登入，並在五分鐘內確認。',
  'security.other.unknown': '結果未知。請先檢查狀態，再開始其他操作。',
  'security.other.pending':
    '其他工作階段已撤銷。連線可能需要更長時間才能關閉。',
  'security.other.check': '檢查狀態',
  'twoFactor.security.effect':
    '此變更會登出其他裝置並撤銷先前的瀏覽器信任。此裝置將取得新的工作階段。',
  'twoFactor.security.currentStep':
    '請使用驗證器目前的驗證碼。如果已用它變更過安全設定，請等待新驗證碼。',
  'twoFactor.security.invalidProof':
    '此驗證碼無效或已使用。請輸入新的驗證器驗證碼或未使用的備用碼。',
  'twoFactor.security.replace': '更換驗證器',
  'twoFactor.security.codesLost':
    '變更已完成，但無法再次顯示新的備用碼。請重新登入以檢查設定。',
  'twoFactor.security.changed': '安全設定已變更。',
  'twoFactor.security.fresh': '請重新登入，然後在五分鐘內確認此安全變更。',
  'twoFactor.security.expired':
    '此設定已過期。請重新開始；目前的驗證器未變更。',
  'twoFactor.security.stale': '安全狀態已變更。開始另一項變更前請重新載入。',
  'twoFactor.security.upgrade': '請重新整理頁面以使用更新後的安全檢查。',
  'twoFactor.security.unavailable': '暫時無法變更安全設定。請重新載入後再試。',
  'workspace.delete.email.deleted': '工作區已刪除',
  'workspace.delete.email.receipt': '{name}已永久刪除。你的帳戶仍然有效。',
  'workspace.delete.email.refused': '工作區刪除遭拒',
  'workspace.delete.email.refusal': '無法刪除{name}。{reason}',
  'workspace.delete.email.billing-unavailable': '無法驗證帳單資訊。請重試。',
  'workspace.delete.email.live-subscription': '使用中的訂閱阻止了刪除。',
  'workspace.delete.email.has-other-members': '此工作區仍有其他成員。',
  'workspace.delete.email.footer': '你要求刪除此工作區。',

  'taxonomy.title': '地點分類',
  'taxonomy.description': '整理此工作區中的地點。',
  'taxonomy.addCategory': '新增分類',
  'taxonomy.readOnly': '工作區擁有者和管理員可以管理分類。',
  'taxonomy.empty': '尚無分類。地點可以保持未分類。',
  'taxonomy.placeCount': '地點數：{count}',
  'taxonomy.moveUp': '將{name}上移',
  'taxonomy.moveDown': '將{name}下移',
  'taxonomy.rename': '重新命名{name}',
  'taxonomy.delete': '刪除{name}',
  'taxonomy.deleteTitle': '刪除分類「{name}」？',
  'taxonomy.deleteImpact': '將變為未分類的地點數：{count}。',
  'taxonomy.deletePreserves':
    '地點將被保留。其他人編輯時數量可能改變。使用此分類的已儲存地點也將變為未分類。',
  'taxonomy.loadFailed': '無法載入分類。請重試。',
  'taxonomy.unknownOutcome': '正在檢查變更是否已儲存。',
  'taxonomy.reconcileFailed': '無法確認儲存狀態。請重新載入後再試。',
  'taxonomy.stale': '編輯期間分類已變更。請查看最新清單。',
  'taxonomy.permissionChanged': '你的工作區權限已變更。你仍可查看分類。',
  'taxonomy.usage': '分類和標籤名額已使用{used}，共{limit}',
  'taxonomy.unlimited': '分類和標籤已用名額：{used}。無限制。',
  'taxonomy.limitReached': '已達到分類和標籤上限。請先刪除不使用的項目再新增。',
  'taxonomy.moved': '已移動{name}。',
  'taxonomy.saved': '分類已儲存。',
  'taxonomy.deleted': '分類已刪除。地點已保留。',
  'taxonomy.reload': '重新載入',
  'taxonomy.review': '請查看最新清單後再試。草稿已保留。',
  'taxonomy.colourInvalid': '請輸入十六進位色彩，例如#3b82f6。',
  'taxonomy.categoryRemoved':
    '此分類已刪除。請選擇其他分類或將地點保持未分類。',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': '使用手冊',
  'help.eyebrow': '使用手冊',
  'help.title': '如何使用 planned.travel',
  'help.description': '用簡單的話說明各個畫面如何搭配。',
  'help.search.label': '依標題尋找文章',
  'help.search.placeholder': '依標題搜尋',
  'help.search.count': { other: '{count} 篇文章' },
  'help.search.clear': '清除搜尋',
  'help.empty.title': '沒有符合的內容',
  'help.empty.body': '換個更短的詞試試，或清除搜尋查看所有文章。',
  'help.contents': '目錄',
  'help.contents.label': '使用手冊目錄',
  'help.next': '下一篇：{title}',
  'help.anchor.copy': '複製「{section}」的連結',
  'help.anchor.copied': '已複製連結',
  'help.anchor.failed': '沒能複製連結。網址列現在指向這一節。',
  'help.notFound.title': '這篇文章不存在',
  'help.notFound.body': '連結可能已過時或打錯了。使用手冊裡有最新的文章清單。',
  'help.notFound.back': '返回使用手冊',
  'help.error': '使用手冊沒能載入',
  'help.article.getting-started.title': '新手上路',
  'help.article.getting-started.summary':
    '你的工作區、第一趟行程，以及各項功能在哪裡。',
  'help.article.getting-started.intro':
    'planned.travel 把一趟行程集中在一處：日程、訂位、行李和開銷。',
  'help.article.getting-started.workspace.heading': '你的工作區和行程',
  'help.article.getting-started.workspace.body':
    '你規劃的一切都放在工作區裡，每趟行程只屬於一個工作區。新行程在變更能見範圍之前，只有行程成員看得到。',
  'help.article.getting-started.workspace.switch':
    '你一次在一個工作區裡操作。帳號選單列出你加入的工作區，你可以在它們之間切換，或建立新的。',
  'help.article.getting-started.trip.heading': '開始一趟行程',
  'help.article.getting-started.trip.open.title': '打開你的行程',
  'help.article.getting-started.trip.open.detail':
    '在導覽列選擇「我的行程」，再選擇「全部行程」。如果你還沒有行程，第一個畫面會引導你開始一趟。',
  'help.article.getting-started.trip.new.title': '選擇「新增行程」',
  'help.article.getting-started.trip.new.detail':
    '幫行程取個名字。只需要這一項：目的地、日期和預算貨幣都可以之後再填。',
  'help.article.getting-started.trip.create.title': '建立行程',
  'help.article.getting-started.trip.create.detail':
    '選擇「建立行程」。如果填了日期，系統會依此產生逐日的規劃。',
  'help.article.getting-started.trip.undated.title': '還沒決定日期？',
  'help.article.getting-started.trip.undated.body':
    '沒有日期的行程一樣有依序編號的天數，所以不必先預訂任何東西就能開始規劃。',
  'help.article.getting-started.around.heading': '熟悉介面',
  'help.article.getting-started.around.body':
    '導覽列一直有四個區塊，寬螢幕時在上方，手機上在下方：',
  'help.article.getting-started.around.trips':
    '我的行程：即將出發的行程，以及你正在規劃的所有行程。',
  'help.article.getting-started.around.vacay':
    '休假：你不在的日子，和其他人的日子對照著看。',
  'help.article.getting-started.around.atlas':
    '世界地圖：標出你去過的國家和地區。',
  'help.article.getting-started.around.journey':
    '旅行日誌：根據你的行程做成的旅行紀錄。',
  'help.article.getting-started.around.tabs':
    '進入行程後，有這些分頁：規劃、交通、訂位、清單、花費、檔案和協作。',
  'help.article.getting-started.around.menu':
    '點頭像打開帳號選單，裡面有「設定」、「方案與帳務」和這本使用手冊。',
  'help.article.getting-started.next.heading': '接下來看什麼',
  'help.article.getting-started.next.trips.label': '你的行程',
  'help.article.getting-started.next.trips.description':
    '查看所有行程，或開始一趟新的。',
  'help.article.getting-started.next.settings.label': '設定',
  'help.article.getting-started.next.settings.description':
    '你的個人檔案、語言、外觀和通知。',
  'help.article.planning-a-trip-day-by-day.title': '逐日規劃行程',
  'help.article.planning-a-trip-day-by-day.summary':
    '新增地點、把它們排到某一天，並將備註和交通安排放在一起。',
  'help.article.planning-a-trip-day-by-day.intro':
    '行程的「規劃」分頁會逐日展開整趟行程，旁邊是地圖和你收集的地點面板。',
  'help.article.planning-a-trip-day-by-day.days.heading': '日期與停留點',
  'help.article.planning-a-trip-day-by-day.days.body':
    '每一天都有一份依你遊覽順序排列的清單：停留點、備註和交通。停留點就是你排到某一天的地點。',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    '還沒有日期的地點會留在「地點」面板中，直到你為它指定一天。',
  'help.article.planning-a-trip-day-by-day.days.roles.title': '誰可以變更規劃',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    '行程的擁有者和編輯者可以變更。其他人只能檢視，已封存的行程為唯讀。',
  'help.article.planning-a-trip-day-by-day.add.heading': '新增地點',
  'help.article.planning-a-trip-day-by-day.add.open.title': '選擇「新增地點」',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    '接著會開啟新地點的表單。',
  'help.article.planning-a-trip-day-by-day.add.name.title': '輸入名稱',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    '有名稱就能開始。位置可以之後再設定。',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    '選擇日期，或先不安排',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    '選了日期，它就成為當天的一個停留點。不選則留在「地點」面板中。',
  'help.article.planning-a-trip-day-by-day.add.map':
    '如果想從地圖開始，請打開「新增地點」旁邊的選單，選擇「放到地圖上」，然後點選位置。',
  'help.article.planning-a-trip-day-by-day.move.heading': '在不同日期間移動',
  'help.article.planning-a-trip-day-by-day.move.drag':
    '拖曳停留點或備註的控點，即可調整順序或移到另一天。停留點的選單中還有「移到其他日期」和「移回未安排」。',
  'help.article.planning-a-trip-day-by-day.move.once':
    '同一個地點在一天裡只能出現一次，備註則一定屬於某一天。',
  'help.article.planning-a-trip-day-by-day.move.keys':
    '當排序控點取得焦點時：先拿起項目，用方向鍵移動，再按一次放下。按 Escape 可放回原處。',
  'help.article.planning-a-trip-day-by-day.move.timed.title': '有時間的停留點',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    '如果新位置與項目上的時間衝突，系統會先詢問你。移動後該時間會被清除。',
  'help.article.planning-a-trip-day-by-day.notes.heading': '備註',
  'help.article.planning-a-trip-day-by-day.notes.body':
    '對於不是地點的事項（例如提醒自己取票），請在某一天選擇「新增備註」。',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    '當天清單顯示備註的那一行文字。你還可以加上更詳細的內容、時間和圖示。',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    '當天的訂位與交通',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    '選取某一天，即可一併查看當天的住宿、備註和訂位。你也可以在那裡新增住宿。',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    '在「交通」分頁新增的交通行程會顯示在發生的當天。它落在哪一天取決於它本身的日期，因此請在該分頁修改。',
  'help.article.getting-started.next.planning.label': '逐日規劃行程',
  'help.article.getting-started.next.planning.description':
    '新增地點、安排每天的順序並記下備註。',
  'help.article.money-and-who-owes-what.title': '款項與誰欠誰',
  'help.article.money-and-who-owes-what.summary':
    '記錄行程花費、進行分攤，並查看誰欠誰多少。',
  'help.article.money-and-who-owes-what.intro':
    '開啟一個行程並選擇「花費」。那裡列出了行程的支出，以及每個人應付和應收的金額。',
  'help.article.money-and-who-owes-what.expense.heading': '記錄支出',
  'help.article.money-and-who-owes-what.expense.add.title': '選擇「新增支出」',
  'help.article.money-and-who-owes-what.expense.add.detail':
    '按鈕位於「花費」分頁頂端。',
  'help.article.money-and-who-owes-what.expense.what.title': '說明用途',
  'help.article.money-and-who-owes-what.expense.what.detail':
    '填寫名稱和金額。你還可以設定類別和日期，並加上備註。',
  'help.article.money-and-who-owes-what.expense.payer.title': '選擇付款人',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    '「付款人」預設為「還沒有人」。選擇實際付款的人，這樣其他人就欠此人，然後選擇「新增支出」。',
  'help.article.money-and-who-owes-what.expense.change':
    '可以在支出所在的列進行編輯或刪除。刪除後無法復原。',
  'help.article.money-and-who-owes-what.split.heading': '分攤',
  'help.article.money-and-who-owes-what.split.body':
    '新支出預設由行程中的所有人平均分攤。取消勾選與此無關的人，或選擇其他分攤方式。',
  'help.article.money-and-who-owes-what.split.equal':
    '平均：所有參與者支付相同金額。',
  'help.article.money-and-who-owes-what.split.exact':
    '指定金額：輸入每個人應付的金額，總和必須等於總額。',
  'help.article.money-and-who-owes-what.split.shares':
    '份額：依權重分攤，例如情侶算 2 份，其他人各算 1 份。',
  'help.article.money-and-who-owes-what.split.percent':
    '百分比：為每個人指定百分比，總和必須為 100。',
  'help.article.money-and-who-owes-what.currency.heading': '貨幣',
  'help.article.money-and-who-owes-what.currency.budget':
    '每個行程都有一種預算貨幣，在建立行程時選定。合計和餘額都以該貨幣顯示。',
  'help.article.money-and-who-owes-what.currency.receipt':
    '如果用其他貨幣付款，請在支出中選擇該貨幣，並依帳單填寫折合成預算貨幣的金額。兩個金額都會儲存，兩者之間的匯率不會隨市場匯率變動。如果行程中已有該貨幣的匯率，表單會建議一個可修改的金額。',
  'help.article.money-and-who-owes-what.currency.display':
    '「顯示貨幣」會以你選擇的貨幣額外顯示一個約數，僅你可見。沒有匯率紀錄的金額會標示為「未換算」。',
  'help.article.money-and-who-owes-what.currency.rebase.title': '變更預算貨幣',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    '只有行程擁有者可以在「花費」分頁中變更。擁有者確認一個匯率後，合計和餘額依該匯率換算。',
  'help.article.money-and-who-owes-what.settle.heading': '結清帳款',
  'help.article.money-and-who-owes-what.settle.body':
    '「結算」會建議誰應付給誰，讓大家兩清。「餘額」顯示每個人的狀況。',
  'help.article.money-and-who-owes-what.settle.record':
    '有人付款後，選擇建議旁的「結算」，核對資料並記錄付款。其他付款請選擇「新增付款」。',
  'help.article.money-and-who-owes-what.settle.fix':
    '付款紀錄無法編輯。如有錯誤，請刪除後重新記錄。',
  'help.article.money-and-who-owes-what.settle.money.title': '不會移轉款項',
  'help.article.money-and-who-owes-what.settle.money.body':
    '記錄付款只會更新餘額。款項需要你自己支付，例如銀行轉帳或現金。',
  'help.article.money-and-who-owes-what.roles.heading': '誰可以變更花費',
  'help.article.money-and-who-owes-what.roles.write':
    '行程的擁有者和編輯者可以新增、編輯和刪除支出，並記錄付款。',
  'help.article.money-and-who-owes-what.roles.read':
    '檢視者，以及能看到行程但未加入的工作區成員，只能檢視花費，不能變更。已封存的行程在還原之前任何人都無法變更。',
  'help.article.getting-started.next.money.label': '款項與誰欠誰',
  'help.article.getting-started.next.money.description':
    '記錄花費、分攤並結清。',
  'help.article.packing-lists.title': '行李清單',
  'help.article.packing-lists.summary':
    '建立行李清單和待辦清單，勾選完成項目，並複製行程。',
  'help.article.packing-lists.intro':
    '開啟一個行程並選擇「清單」。行程的行李清單和待辦事項都在那裡。',
  'help.article.packing-lists.packs.heading': '行李與待辦',
  'help.article.packing-lists.packs.add.title': '選擇「新增清單」',
  'help.article.packing-lists.packs.add.detail': '按鈕位於「清單」分頁頂端。',
  'help.article.packing-lists.packs.shape.title': '說明清單的用途',
  'help.article.packing-lists.packs.shape.detail':
    '為清單命名並選擇種類：「收拾行李」「待辦」「採買」或「證件」。在「歸屬」處保留「同行的所有人」，或選擇某一個人。',
  'help.article.packing-lists.packs.items.title': '加入內容',
  'help.article.packing-lists.packs.items.detail':
    '在清單下方的輸入框輸入一個項目，然後按 Enter。輸入框旁的按鈕會開啟完整表單，可以設定重量、群組或負責人。',
  'help.article.packing-lists.packs.groups':
    '選擇「新增群組」，可以把物品歸到「衣物」等標題下。空的行李清單還提供「新增入門套組」，內含常用物品。',
  'help.article.packing-lists.packs.templates':
    '要再次使用某個清單，請在它的選單中選擇「另存為範本」。工作區中的所有人都看得到該範本，「從範本」可以據此為行程新增清單。',
  'help.article.packing-lists.packs.roles.title': '誰可以修改清單',
  'help.article.packing-lists.packs.roles.body':
    '行程的擁有者和編輯者可以修改清單。其他看得到行程的人只能檢視。已封存的行程在還原之前任何人都無法修改。',
  'help.article.packing-lists.ticking.heading': '勾選完成項目',
  'help.article.packing-lists.ticking.body':
    '物品裝好或事情辦完後，勾選旁邊的方框。開啟清單的每個人看到的勾選都相同，進度列也會跟著前進。',
  'help.article.packing-lists.ticking.filters':
    '「還沒做完」和「完成」依是否勾選來篩選項目。「共用」顯示給所有同行者的清單，「我的」顯示屬於你的清單。',
  'help.article.packing-lists.ticking.all':
    '清單選單中有「全部勾上」「全部取消勾選」和「為下一趟出行重設」，重設會保留項目並清除勾選。',
  'help.article.packing-lists.copy.heading': '複製行程',
  'help.article.packing-lists.copy.body':
    '在「我的行程」中開啟某個行程的選單並選擇「複製」。為副本命名，設定日期或選擇「不帶日期複製」，然後選擇「複製行程」。看得到行程的人都可以複製，副本歸複製者所有。',
  'help.article.packing-lists.copy.carries':
    '日期、地點、筆記和清單都會帶過去，但待辦清單除外。複製出的清單沒有任何勾選，也沒有指派給任何人。',
  'help.article.packing-lists.copy.stays.title': '不會複製的內容',
  'help.article.packing-lists.copy.stays.body':
    '預訂、交通、住宿、支出、檔案以及行程中的成員都不會複製。',
  'help.article.getting-started.next.packing.label': '行李清單',
  'help.article.getting-started.next.packing.description':
    '收拾行李、勾選完成項目並複製行程。',
  'help.article.sharing-a-trip.title': '共用旅行',
  'help.article.sharing-a-trip.summary':
    '把成員加入旅行，決定他們能做什麼，以及誰能看到這次旅行。',
  'help.article.sharing-a-trip.intro':
    '點選旅行頂端的「共用」會開啟「成員」頁面，那裡會顯示誰在這次旅行中、誰能找到它。',
  'help.article.sharing-a-trip.members.heading': '旅行成員及其角色',
  'help.article.sharing-a-trip.members.body':
    '旅行成員是擁有帳號並加入這次旅行的人。每位成員有一個角色。',
  'help.article.sharing-a-trip.members.owner':
    '擁有者：能做編輯者能做的一切，還可以修改旅行詳情、封存或刪除旅行，並管理成員。',
  'help.article.sharing-a-trip.members.editor':
    '編輯者：可以修改行程和費用，並參與旅行的對話、筆記和投票。',
  'help.article.sharing-a-trip.members.viewer':
    '檢視者：可以閱讀旅行，包括費用和對話，但不能做任何修改。',
  'help.article.sharing-a-trip.members.add':
    '要新增成員，擁有者在「新增成員」中找到工作區裡的人，在「加入身分」中選擇角色，然後點選「新增到旅行」。',
  'help.article.sharing-a-trip.members.change':
    '擁有者可以變更成員的角色，或將其從清單中移除。一次旅行可以有多位擁有者。',
  'help.article.sharing-a-trip.members.link':
    '擁有者也可以建立邀請連結。工作區裡的人開啟連結後可以以檢視者或編輯者身分加入，但不能以擁有者身分加入。更換或關閉連結後，先前傳出的連結都會失效。',
  'help.article.sharing-a-trip.members.workspace.title': '工作區以外的人',
  'help.article.sharing-a-trip.members.workspace.body':
    '只有工作區裡的人才能成為旅行成員。新成員需要先由工作區的擁有者或管理員在「設定」中邀請。',
  'help.article.sharing-a-trip.guests.heading': '訪客',
  'help.article.sharing-a-trip.guests.body':
    '訪客是與你同行但沒有帳號的人。訪客只是一個名字：無法登入，也不會收到通知。',
  'help.article.sharing-a-trip.guests.add':
    '要新增訪客，擁有者在「與你同行」下輸入名字，然後點選「新增訪客」。同一次旅行中的訪客不能重名，最多可新增 50 位訪客。',
  'help.article.sharing-a-trip.guests.manage':
    '擁有者可以重新命名或移除訪客。如果這個人之後以成員身分加入，擁有者可以把訪客合併到該成員。此操作無法復原。',
  'help.article.sharing-a-trip.visibility.heading': '誰能看到旅行',
  'help.article.sharing-a-trip.visibility.private':
    '新旅行是私人的：只有成員能看到。',
  'help.article.sharing-a-trip.visibility.workspace':
    '擁有者可以在「誰能找到這次旅行」中開啟「對工作區裡的所有人可見」。之後工作區裡的所有人都能開啟並閱讀這次旅行，但只有擁有者和編輯者能修改行程。',
  'help.article.sharing-a-trip.leaving.heading': '離開旅行',
  'help.article.sharing-a-trip.leaving.body':
    '任何成員都可以離開：在「成員」頁面，點選你名字旁的「離開這次旅行」並確認。',
  'help.article.sharing-a-trip.leaving.private':
    '你新增的內容會保留在旅行中。除非有人重新把你加入，否則你無法再開啟私人旅行。如果旅行對工作區可見，你仍然可以閱讀。',
  'help.article.sharing-a-trip.leaving.costs':
    '離開不會抹去你在費用中的部分：你的分攤會保留，尚未結清的款項仍計入餘額。',
  'help.article.sharing-a-trip.leaving.owner.title': '最後一位擁有者',
  'help.article.sharing-a-trip.leaving.owner.body':
    '旅行一律至少保留一位擁有者。如果只有你一位，請先讓其他人成為擁有者。',
  'help.article.getting-started.next.sharing.label': '共用旅行',
  'help.article.getting-started.next.sharing.description':
    '新增成員、分配角色，並決定誰能看到旅行。',
  'help.article.your-account-and-security.title': '你的帳號與安全性',
  'help.article.your-account-and-security.summary':
    '個人資料、外觀與通知、登入以及你的工作區。',
  'help.article.your-account-and-security.intro':
    '帳號選單中的「設定」彙整了帳號與工作區的各項設定。',
  'help.article.your-account-and-security.profile.heading': '你的個人資料',
  'help.article.your-account-and-security.profile.body':
    '「個人資料」顯示你的姓名、電子郵件地址以及你在工作區中的角色。姓名與電子郵件來自你用來登入的帳號。',
  'help.article.your-account-and-security.profile.regional':
    '在「日期、金額和單位」中，你可以自行選擇時區、貨幣、日期格式、每週第一天和距離單位。維持預設的項目會跟隨工作區。點選「儲存變更」儲存你的選擇。',
  'help.article.your-account-and-security.preferences.heading':
    '語言、外觀與通知',
  'help.article.your-account-and-security.preferences.language':
    '在「語言」中選擇你閱讀本產品所用的語言。這個選擇只對你生效，適用於你登入的每部裝置。選擇「跟隨工作區」即可恢復為工作區的語言。',
  'help.article.your-account-and-security.preferences.appearance':
    '在「外觀」中你可以：',
  'help.article.your-account-and-security.preferences.theme':
    '選擇「淺色」、「深色」或「系統」主題。「系統」會跟隨你的裝置。',
  'help.article.your-account-and-security.preferences.layout':
    '開啟「寬螢幕版面配置」以使用應用程式的完整寬度。此設定僅儲存在目前的瀏覽器。',
  'help.article.your-account-and-security.preferences.motion':
    '開啟「減少動態效果」以減少動畫效果。',
  'help.article.your-account-and-security.preferences.map':
    '在「地圖樣式」中為規劃器和地圖集選擇地圖。',
  'help.article.your-account-and-security.preferences.codes':
    '開啟「在我需要之前隱藏確認碼」，讓預訂與交通的確認碼在你點按之前保持隱藏。',
  'help.article.your-account-and-security.preferences.notifications':
    '在「通知」中，每類事件都有各自的開關，包括「應用程式內」和「電子郵件」。它們只對你生效：關閉某個開關改變的是你收到的通知，而不是發生的事。',
  'help.article.your-account-and-security.security.heading': '登入與安全性',
  'help.article.your-account-and-security.security.body':
    '「安全性」顯示你的電子郵件是否已驗證，以及你的登入方式。',
  'help.article.your-account-and-security.security.password':
    '要設定新密碼，請選擇「變更密碼」，再選擇「申請新的連結」。你會收到一封郵件，其中的連結只能使用一次，一小時後失效。',
  'help.article.your-account-and-security.security.two-factor':
    '「兩步驗證」會在你用電子郵件和密碼登入時要求輸入驗證器應用程式中的驗證碼。點選「開啟」，確認密碼，把設定金鑰加入應用程式，然後輸入它顯示的驗證碼。',
  'help.article.your-account-and-security.security.passkeys':
    '在「管理密碼金鑰」中可以新增、重新命名和移除密碼金鑰，用它即可透過指紋、臉部或安全金鑰登入。',
  'help.article.your-account-and-security.security.backup.title':
    '妥善保存備用碼',
  'help.article.your-account-and-security.security.backup.body':
    '開啟兩步驟驗證時，你會取得備用碼，而且只在當下顯示。當你無法使用驗證器應用程式時，每個備用碼可使用一次。',
  'help.article.your-account-and-security.security.sessions':
    '「登出」會結束目前瀏覽器中的工作階段，其他裝置維持登入。要結束它們，請在提供該選項時選擇「登出其他裝置」。',
  'help.article.your-account-and-security.workspace.heading': '你的工作區',
  'help.article.your-account-and-security.workspace.body':
    '每個工作區都有自己的旅行、地點和成員。如果你屬於多個工作區，可在帳號選單中切換。',
  'help.article.your-account-and-security.workspace.settings':
    '「設定」中的「工作區」顯示成員及其角色、已使用的席位和待處理的邀請。在「共用的預設值」中，工作區的擁有者或管理員設定成員起始使用的貨幣、語言、時區、日期格式、每週第一天和距離單位。',
  'help.article.your-account-and-security.workspace.invite':
    '要邀請他人，擁有者或管理員在帳號選單中開啟「管理」，再開啟「成員」。',
  'help.article.your-account-and-security.workspace.leave':
    '要退出，請在成員清單中點選你姓名旁的「退出工作區」並確認。你將無法再存取該工作區。你的帳號會保留，工作區的旅行和費用紀錄也會保留。',
  'help.article.your-account-and-security.workspace.owner.title':
    '最後一位擁有者',
  'help.article.your-account-and-security.workspace.owner.body':
    '工作區一律至少保留一位擁有者。如果只有你一位，你無法退出。',
  'help.article.getting-started.next.account.label': '你的帳號與安全性',
  'help.article.getting-started.next.account.description':
    '設定語言和主題，管理登入方式，查看你的工作區。',
  'help.article.keyboard-shortcuts.title': '鍵盤快速鍵',
  'help.article.keyboard-shortcuts.summary':
    '在對話中輸入、在規劃器裡移動項目、使用地圖及其清單時可用的按鍵。',
  'help.article.keyboard-shortcuts.intro':
    '這些就是產品的全部鍵盤快速鍵。沒有哪個在所有地方都有效：每個只在所描述的位置作用。',
  'help.article.keyboard-shortcuts.conv.heading': '在對話中輸入',
  'help.article.keyboard-shortcuts.conv.body':
    '在有滑鼠或觸控板的裝置上，位於對話的訊息框中時：',
  'help.article.keyboard-shortcuts.conv.send': '傳送訊息。',
  'help.article.keyboard-shortcuts.conv.line': '換行。',
  'help.article.keyboard-shortcuts.conv.cancel': '在編輯訊息或回覆訊息時取消。',
  'help.article.keyboard-shortcuts.conv.touch':
    '在觸控螢幕上，Enter 會換行。請使用傳送按鈕傳送。',
  'help.article.keyboard-shortcuts.planner.heading': '在規劃器裡移動項目',
  'help.article.keyboard-shortcuts.planner.body':
    '某一天的每個停留點、備註和交通都有一個排序控點。當控點取得焦點時：',
  'help.article.keyboard-shortcuts.planner.lift':
    '拿起項目，並在拿著時把它放到它所在的那一天。Enter 的作用相同。',
  'help.article.keyboard-shortcuts.planner.move':
    '在行程中上下移動，或在各天之間移動所拿的項目。',
  'help.article.keyboard-shortcuts.planner.putback': '把所拿的項目放回原處。',
  'help.article.keyboard-shortcuts.planner.escape':
    '沒有拿著任何東西時，先停止在地圖上放置圖釘，再清除選取。',
  'help.article.keyboard-shortcuts.map.heading': '地圖及其清單',
  'help.article.keyboard-shortcuts.map.list':
    '在地圖集中，國家清單只佔一個 Tab 停靠位。當清單中的某個國家取得焦點時：',
  'help.article.keyboard-shortcuts.map.arrows':
    '在清單中上下移動，每次一個國家。',
  'help.article.keyboard-shortcuts.map.page':
    '向上移動五個國家。Page Down 向下移動五個。',
  'help.article.keyboard-shortcuts.map.home':
    '前往第一個國家。End 前往最後一個。',
  'help.article.keyboard-shortcuts.map.type':
    '輸入國家名稱的開頭即可跳到該國家。',
  'help.article.keyboard-shortcuts.map.bars':
    '地圖上方的類別篩選和地圖的控制項都是工具列。當其中某個按鈕取得焦點時：',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    '在按鈕之間移動：沿著篩選列，或在控制項中上下移動。',
  'help.article.keyboard-shortcuts.map.bars.ends':
    '前往第一個按鈕。End 前往最後一個。',
  'help.article.getting-started.next.shortcuts.label': '鍵盤快速鍵',
  'help.article.getting-started.next.shortcuts.description':
    '了解哪些按鍵可以替你輸入、移動和瀏覽。',
  'help.article.plans-and-billing.title': '方案與帳單',
  'help.article.plans-and-billing.summary':
    '查看工作區的方案與上限、更換方案，並管理付款。',
  'help.article.plans-and-billing.intro':
    '方案屬於工作區，而不是個人。這些都在「設定」裡的「帳務」頁面。',
  'help.article.plans-and-billing.read.heading': '查看方案及其上限',
  'help.article.plans-and-billing.read.body':
    '頁面頂部寫明目前的方案，以及是續訂還是到期。下方的用量顯示工作區已用掉每項上限的多少：成員、行程、儲存空間和地點。',
  'help.article.plans-and-billing.read.live':
    '用量是即時統計的，並依目前生效的方案計算。額度用完時，以及方案沒有上限時，計量條都會說明。',
  'help.article.plans-and-billing.read.role.title': '只有擁有者和管理員能變更',
  'help.article.plans-and-billing.read.role.body':
    '如果你是工作區成員，可以查看「帳務」頁面，但不能變更。',
  'help.article.plans-and-billing.change.heading': '更換方案',
  'help.article.plans-and-billing.change.interval.title': '選擇按月或按年',
  'help.article.plans-and-billing.change.interval.detail':
    '使用方案上方的「計費週期」開關。',
  'help.article.plans-and-billing.change.members.title': '設定成員數',
  'help.article.plans-and-billing.change.members.detail':
    '依成員計費的方案要先選成員數，不能少於工作區裡已有的人數。',
  'help.article.plans-and-billing.change.choose.title': '選擇方案',
  'help.article.plans-and-billing.change.choose.detail':
    '按下你想要的方案上的按鈕。視變更而定，你會前往 Polar 付款，或變更直接生效並回到這裡。',
  'help.article.plans-and-billing.change.confirm':
    '接著頁面會確認新方案，或說明變更已排定及生效日期。如果仍在等待，請使用「重新整理」。',
  'help.article.plans-and-billing.change.code':
    '有優惠碼嗎？開啟方案上方的「有促銷碼嗎？」並輸入。它從下次續訂起生效。',
  'help.article.plans-and-billing.pay.heading': '管理付款',
  'help.article.plans-and-billing.pay.body':
    '「管理帳單」會開啟我們的付款服務商 Polar 的帳單入口。信用卡、帳單地址和收據都在那裡管理，取消訂閱也是。',
  'help.article.plans-and-billing.pay.none':
    '工作區選擇付費方案之前沒有帳單檔案，「管理帳單」處於關閉狀態。選擇付費方案後會建立檔案。',
  'help.article.plans-and-billing.pay.orders':
    '頁面更下方的「訂單」依新到舊列出工作區的訂單。',
  'help.article.plans-and-billing.pay.failed':
    '如果上一次付款沒有成功，頂部的方案區塊會說明。請在入口網站更新信用卡。',
  'help.article.getting-started.next.billing.label': '方案與帳單',
  'help.article.getting-started.next.billing.description':
    '查看方案與上限、更換方案，並管理付款。',
} satisfies TranslationOf<typeof En>

export default messages
