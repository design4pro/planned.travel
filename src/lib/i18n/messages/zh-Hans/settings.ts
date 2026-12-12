/**
 * The settings screens — profile, language, appearance, security,
 * notifications, workspace and billing, in Simplified Chinese.
 *
 * Authored from `../en/settings`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Chinese has no plural inflection, so `Intl.PluralRules` reports the
 * single category `other` and every `one`/`other` pair English writes collapses
 * to one branch. Punctuation is mainland convention — full-width ，。（） and the
 * enumeration comma 、 — and the vocabulary is mainland too: 设置, 登录, 文件,
 * 默认.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': '版本历史',
  'nav.releases.hint': '查看改进内容',
  'releases.title': '版本历史',
  'releases.description': 'planned.travel 已发布的改进和修复。',
  'releases.version': '版本 {version}',
  'releases.shipped': '发布于 {date}',
  'releases.updated': '说明更新于 {date}',
  'releases.features': '改进',
  'releases.fixes': '修复',
  'releases.empty.title': '暂无版本说明',
  'releases.empty.body': '已发布的改进和修复将显示在此处。',
  'releases.error': '无法加载版本历史。请重试。',
  'releases.olderError': '无法加载更早的版本。当前列表仍然保留。',
  'releases.retry': '重试',
  'releases.loading': '正在加载版本历史…',
  'releases.older': '显示更早的版本',
  'releases.fallback': '这些说明提供英文版本。',
  'releases.loaded': { other: '已加载 {value} 个更早的版本。' },

  'workspace.invite.invite': '邀请',
  'workspace.invite.resend': '重新发送',
  'workspace.invite.revoke': '撤销',
  'workspace.invite.confirm': '撤销邀请',
  'workspace.invite.expired': '已过期',
  'workspace.invite.by': '邀请人：{name}',
  'workspace.invite.sent': '邀请已发送',
  'workspace.invite.revoked': '邀请已撤销',
  'workspace.invite.delivery': '邀请已保存，但邮件发送失败。请重新发送。',
  'workspace.invite.duplicate': '已有待处理的邀请。请重新发送。',
  'workspace.invite.existing': '此人已是工作空间成员。',
  'workspace.invite.failed': '邀请不可用。请刷新列表后重试。',
  'workspace.invite.reload': '刷新邀请',

  'page.eyebrow': '账号',
  'page.title': '设置',
  'page.description':
    '关于你、你的工作区，以及 planned.travel 该怎么运转的一切',
  'page.error': '设置没能加载出来',
  'nav.label': '设置板块',
  'nav.profile': '个人资料',
  'nav.profile.hint': '你，以及日期和金额怎么读',
  'nav.language': '语言',
  'nav.language.hint': '每个界面说的那门语言',
  'nav.appearance': '外观',
  'nav.appearance.hint': '主题、动效和地图',
  'nav.security': '安全',
  'nav.security.hint': '密码、两步验证、通行密钥',
  'nav.notifications': '通知',
  'nav.notifications.hint': '收件箱、邮件和推送',
  'nav.workspace': '工作区',
  'nav.workspace.hint': '成员与共享的默认值',
  'nav.admin': '工作区控制台',
  'nav.admin.hint': '成员、邀请和近期活动',
  'nav.billing': '账单',
  'nav.billing.hint': '方案、席位和发票',
  'action.save': '保存更改',
  'error.retryBody': '什么都没丢。请检查网络后再试一次。',
  'role.owner': '所有者',
  'role.admin': '管理员',
  'role.member': '成员',
  'regional.workspaceDefault': '工作区默认值 — {value}',
  'regional.currency.AUD': '澳大利亚元',
  'regional.currency.CAD': '加拿大元',
  'regional.currency.CHF': '瑞士法郎',
  'regional.currency.EUR': '欧元',
  'regional.currency.GBP': '英镑',
  'regional.currency.JPY': '日元',
  'regional.currency.PLN': '波兰兹罗提',
  'regional.currency.SEK': '瑞典克朗',
  'regional.currency.USD': '美元',
  'regional.distance.metric': '公里',
  'regional.distance.imperial': '英里',
  'profile.error': '个人资料没能加载出来',
  'profile.account.title': '你的账号',
  'profile.account.description': '名字和邮箱来自你登录时用的那个账号。',
  'profile.email.verified': '邮箱已验证',
  'profile.email.unverified': '邮箱未验证',
  'profile.twoFactor.on': '两步验证已开',
  'profile.figure.workspace': '工作区',
  'profile.figure.role': '角色',
  'profile.figure.joined': '加入于',
  'profile.figure.joinedUnknown': '没有记录',
  'profile.regional.title': '日期、金额和单位',
  'profile.regional.description':
    '这些只对你生效，会盖过工作区的默认值。保持默认，就跟着工作区走。',
  'profile.regional.saving': '正在保存你的偏好',
  'profile.regional.saved': '你的偏好已保存',
  'profile.regional.saveFailed': '你的偏好没能保存',
  'profile.language.label': '语言',
  'profile.language.hint': '在专门的页面上选，每门语言都用它自己的文字写着。',
  'profile.language.action': '更改',
  'profile.timezone.label': '时区',
  'profile.timezone.hint': '出发和到达的时间都按这个显示。',
  'profile.currency.label': '货币',
  'profile.currency.hint': '新行程都从这个货币开始，每趟行程可以单独改。',
  'profile.dateFormat.label': '日期格式',
  'profile.weekStart.label': '每周从哪天开始',
  'profile.weekStart.hint': '对所有日历生效，包括休假的年历。',
  'profile.distance.label': '距离',
  'language.error': '语言设置没能加载出来',
  'language.section.title': '语言',
  'language.section.description':
    '每个界面、每个按钮、每个日期，都会用你在这里挑的语言来读——一共二十三门，每一门都写着自己的文字。',
  'language.label': '挑一门语言',
  'language.followWorkspace': '跟随工作区',
  'language.state.yours': '你的语言',
  'language.state.workspace': '来自工作区',
  'language.state.hint.override':
    '这是你自己的选择，只对你生效，在你登录的每台设备上都一样。',
  'language.state.hint.workspace':
    '你没有挑过自己的语言，所以读到的是工作区设定的那门。所有者或管理员可以在“工作区”里改。',
  /**
   * Read in the language just chosen, so it has to sound like Chinese
   * rather than like English wearing Chinese words.
   */
  'language.saved': 'planned.travel 现在说{language}',
  'language.saveFailed': '语言没有改过来',
  'language.saveFailedBody':
    '什么都没丢，你现在读的仍是{language}。请检查网络，然后再挑一次。',
  'language.reload.title': '语言已经保存',
  'language.reload.body':
    '这个页面没能切换完到{language}。刷新一下，就能用新语言读了。',
  'language.sample.title': '日期和数字会怎么写',
  'language.sample.description': '同样三个值，按这门语言的写法排给你看。',
  'language.sample.date': '一个日期',
  'language.sample.number': '一个数字',
  'language.sample.money': '一笔金额',
  'language.legal':
    '服务条款与隐私声明只以英文发布，产品里的其他内容都已翻译。',
  'appearance.layout.title': '布局',
  'appearance.layout.label': '宽屏布局',
  'appearance.layout.hint':
    '使用应用的完整宽度，并将仪表板小组件与即将开始的旅行顶部对齐。仅保存在此浏览器中。',
  'appearance.error': '外观设置没能加载出来',
  'appearance.theme.title': '主题',
  'appearance.theme.description':
    '两套主题都是各自设计的，不是把颜色反过来。挑你读着最舒服的那套。',
  'appearance.theme.light': '浅色',
  'appearance.theme.lightHint': '一整天都像暖调的纸',
  'appearance.theme.dark': '深色',
  'appearance.theme.darkHint': '暖调的炭色，不是纯黑',
  'appearance.theme.system': '系统',
  'appearance.theme.systemHint': '跟着设备走',
  'appearance.theme.showing': '当前显示的是{palette}配色。',
  'appearance.theme.showingSystem': '当前跟着你的设备，显示{palette}配色。',
  'appearance.palette.light': '浅色',
  'appearance.palette.dark': '深色',
  'appearance.motion.title': '动效与地图',
  'appearance.motion.label': '减少动效',
  'appearance.motion.hint':
    '把入场动画收成一次简单的淡入。系统自带的减少动效设置，我们也一直照办。',
  'appearance.map.label': '地图样式',
  'appearance.map.hint': '规划页和世界地图用的底图。',
  'appearance.map.workspace': '跟随工作区',
  'appearance.map.workspaceHint': '跟随工作区所有者的选择。',
  'appearance.map.auto': '自动',
  'appearance.map.autoHint': '跟随你的浅色或深色主题。',
  'appearance.map.paper': '纸',
  'appearance.map.paperHint': '无论哪种主题，都是温暖的浅色。',
  'appearance.map.charcoal': '炭',
  'appearance.map.charcoalHint': '无论哪种主题，都是温暖的深色。',
  'appearance.map.quiet': '安静',
  'appearance.map.quietHint': '不显示道路名称，让你的图钉先被看到。',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': '在共用的屏幕上',
  'appearance.privacy.codesLabel': '在我需要之前隐藏确认码',
  'appearance.privacy.codesHint':
    '预订编号和确认码在预订台与交通页面中始终以掩码显示，只有当你点击或点按时才会显示，离开后会重新遮住。价格永远不会被隐藏。',
  'appearance.saveFailed': '这项更改没有存下来',
  'appearance.saveFailedBody':
    '这里已经生效了，但你下次换设备登录时不会带着它。',
  'security.error': '安全设置没能加载出来',
  'security.unverified.title': '你的邮箱地址还没有验证',
  'security.unverified.body':
    '重设密码和行程邀请都会发到 {email}。验证它，就是在证明这个地址是你的。',
  'security.unverified.action': '再发一次链接',
  'security.signin.title': '登录方式',
  'security.signin.description':
    '你用什么证明是自己。两步验证和通行密钥都比单靠密码更牢。',
  'security.email.label': '邮箱地址',
  'security.email.verified': '已验证',
  'security.email.unverified': '未验证',
  'security.password.label': '密码',
  'security.password.hint':
    '随时可以改——我们会发一个一次性链接给你，而不是问你旧密码。',
  'security.password.action': '更改密码',
  'security.twoFactor.label': '两步验证',
  'security.twoFactor.onHint':
    '使用邮箱和密码登录时，需要身份验证应用的验证码，除非你选择信任此浏览器。',
  'security.twoFactor.offHint': '在密码之外，再加上验证器应用的六位验证码。',
  'security.twoFactor.on': '已开启',
  'security.twoFactor.off': '已关闭',
  'security.twoFactor.manage': '管理',
  'security.twoFactor.enable': '开启',
  'security.passkeys.label': '通行密钥',
  'security.passkeys.hint': '什么都不用打，用指纹、面容或安全密钥就能登录。',
  'security.passkeys.action': '管理通行密钥',
  'security.session.title': '当前会话',
  'security.session.description': '你正在读这段字的这个浏览器。',
  'security.session.label': '登录身份',
  'security.session.expires': '{date}到期',
  'security.session.expiresSoon': '很快',
  'security.session.noExpiry': '没有记录到期时间',
  'security.signOut.label': '退出登录',
  'security.signOut.hint': '结束这个会话并回到登录页。其他设备仍然保持登录。',
  'security.signOut.pending': '正在退出登录',
  'security.signOut.failed': '没能退出登录',
  'security.signOut.failedBody': '请检查网络后再试一次。',
  'notifications.error': '通知设置没能加载出来',
  'notifications.title': '通知',
  'notifications.description':
    '每一个开关都只对你生效。关掉它并不会让那件事不发生，只是我们不再告诉你。',
  'notifications.caption': '哪些通知走哪条通道',
  'notifications.event': '事件',
  'notifications.switch': '{event}的{channel}通知',
  'notifications.saveFailed': '这项偏好没有存下来',
  'notifications.saveFailedBody': '开关已经拨回原样。请检查网络后再试一次。',
  'notifications.channel.in_app': '应用内',
  'notifications.channel.in_app.hint': '顶栏上的铃铛',
  'notifications.channel.email': '邮件',
  'notifications.channel.email.hint': '发到你登录用的地址',
  'notifications.channel.push': '推送',
  'notifications.channel.push.hint': '发到你允许过的设备',
  'notifications.event.trip.invited': '行程邀请',
  'notifications.event.trip.invited.hint': '有人把你加进他正在计划的行程。',
  'notifications.event.trip.updated': '计划变动',
  'notifications.event.trip.updated.hint':
    '你参与的行程里，某一天、某个落脚点或日期动了。',
  'notifications.event.trip.starting_soon': '出发提醒',
  'notifications.event.trip.starting_soon.hint': '行程开始前几天的一声招呼。',
  'notifications.event.reservation.reminder': '预订提醒',
  'notifications.event.reservation.reminder.hint': '住宿、餐位或票券快到了。',
  'notifications.event.expense.added': '新的开支',
  'notifications.event.expense.added.hint': '有人在共享的行程里记了一笔花费。',
  'notifications.event.expense.settled': '结清的账目',
  'notifications.event.expense.settled.hint': '你参与的一笔账已经付清。',
  'notifications.event.list.assigned': '分给你的事项',
  'notifications.event.list.assigned.hint':
    '行李清单或待办清单上的某一项归到你名下。',
  'notifications.event.collab.message': '行程里的对话',
  'notifications.event.collab.message.hint': '你要出发的行程里有了新消息。',
  'notifications.event.organization.invited': '工作区邀请',
  'notifications.event.organization.invited.hint': '有人邀请你加入某个工作区。',
  'notifications.event.billing.plan_changed': '订阅变更',
  'notifications.event.billing.plan_changed.hint': '工作区换到另一个方案。',
  'notifications.event.billing.invoice_paid': '付款凭证',
  'notifications.event.billing.invoice_paid.hint': '工作区的账单已付清。',
  'notifications.event.billing.payment_failed': '付款问题',
  'notifications.event.billing.payment_failed.hint': '工作区的扣款没有成功。',
  'workspace.error': '工作区没能加载出来',
  'workspace.summary.description': '{plan}方案 · {date}创建',
  'workspace.summary.createdRecently': '最近',
  'workspace.summary.billingAction': '方案与账单',
  'workspace.seats.label': '已用席位',
  'workspace.seats.value': '已用 {used}，共 {limit}',
  'workspace.seats.note':
    '未落定的邀请也占席位，所以一个工作区永远不会超出它付钱的人数。',
  'workspace.seatsFull.title': '这个方案的席位全满了',
  'workspace.seatsFull.body':
    '{members}加上{invitations}，把 {limit} 个席位占满了。',
  'workspace.seatsFull.action': '增加席位',
  'workspace.members.count': { other: '{value} 位成员' },
  'workspace.invitations.count': { other: '{value} 封待处理的邀请' },
  'workspace.members.title': '成员',
  'workspace.members.description':
    '能看到这个工作区里行程、账目和文件的每一个人。',
  'workspace.members.tableLabel': '这个工作区的成员',
  'workspace.members.person': '人',
  'workspace.members.role': '角色',
  'workspace.members.joined': '加入时间',
  'workspace.invitations.title': '邀请',
  'workspace.invitations.description': '已经被邀请，但还没有加入的人。',
  'workspace.invitations.emptyTitle': '没有待处理的邀请',
  'workspace.invitations.emptyBody': '被邀请到这个工作区的人都已经加入了。',
  'workspace.invitations.expires': '{date}到期',
  'workspace.invitations.expiresSoon': '很快',
  'workspace.defaults.title': '共享的默认值',
  'workspace.defaults.description':
    '一趟新行程、一位新成员从什么开始。谁都可以在自己的资料里改成别的。',
  'workspace.defaults.readOnly': '只能查看',
  'workspace.defaults.saving': '正在保存工作区默认值',
  'workspace.defaults.saved': '工作区默认值已保存',
  'workspace.defaults.saveFailed': '工作区默认值没能保存',
  'workspace.defaults.saveFailedBody':
    '只有所有者或管理员能改。请检查网络后再试一次。',
  'workspace.currency.label': '默认货币',
  'workspace.currency.hint': '新行程的预算按这个货币算。',
  'workspace.language.label': '语言',
  'workspace.language.hint': '没有挑过自己语言的成员，读到的就是这一门。',
  'workspace.timezone.label': '时区',
  'workspace.dateFormat.label': '日期格式',
  'workspace.weekStart.label': '每周从哪天开始',
  'workspace.distance.label': '距离',
  'billing.error': '账单没能加载出来',
  'billing.loading': '正在加载方案和收据',
  'billing.status.none': '没有订阅',
  'billing.status.trialing': '试用中',
  'billing.status.active': '生效中',
  'billing.status.past_due': '支付失败',
  'billing.status.unpaid': '未付款',
  'billing.status.paused': '已暂停',
  'billing.status.canceled': '已取消',
  'billing.status.incomplete': '未完成',
  'billing.status.incomplete_expired': '已过期',
  'billing.return.pending': '正在检查套餐变更',
  'billing.return.checking': '正在检查账单状态',
  'billing.return.confirmed': '套餐已确认',
  'billing.return.scheduled': '套餐变更已安排',
  'billing.return.delayed': '确认所需时间较长',
  'billing.return.body': '请刷新以再次检查。如果变更仍未确认，请联系支持团队。',
  'billing.return.scheduledBody':
    '变更将于{date}生效。在此之前，当前套餐保持有效。 这并不确认席位数量的变更。',

  'billing.checkout.cancelledTitle': '结账已取消',
  'billing.checkout.cancelledBody': '没有扣款，方案也没有变。',
  'billing.portal.backTitle': '从 Polar 回来了',
  'billing.portal.backBody': '你在那边改的内容，Polar 一确认就会到这里。',
  'billing.refresh': '刷新',
  'billing.readOnly.title': '你是这个工作区的成员',
  'billing.readOnly.body':
    '只有所有者或管理员能改订阅。下面的内容对你都是只读的。',
  'billing.hero.label': '当前方案',
  'billing.hero.endsAtPeriod': '本周期结束后终止',
  /**
   * The full-width solidus is what Chinese sets between a price and its
   * period; the half-width one crowds the Han characters beside it.
   */
  'billing.hero.perYear': '／年',
  'billing.hero.perMonth': '／月',
  'billing.hero.freeAllowance': '{trips} 趟行程，一个人',
  'billing.hero.perSeatLine': '{seats} 位成员 × {price}',
  'billing.hero.singleTraveller': '一位旅行者',
  'billing.price.free': '免费',
  'billing.provider.opening': '正在打开 Polar',
  'billing.renewal.trialEndsToday':
    '试用期今天结束。除非你在此之前取消，否则将进行首次扣款。',
  'billing.renewal.trialEndsIn': {
    other:
      '试用期将在 {value} 天后结束。除非你在此之前取消，否则将进行首次扣款。',
  },
  'billing.renewal.trialEnded': '试用已经结束。',
  'billing.renewal.endsNoDate': '这个方案将会终止，不再续期。',
  'billing.renewal.endsOn':
    '这个方案在{date}结束。什么都不会删掉，只是付费模块会锁上。',
  'billing.renewal.pastDue':
    '上一次付款没有成功。更新银行卡，免得付费模块被锁。',
  'billing.renewal.unpaid': '这个订阅尚未付款，付费模块已经锁上。',
  'billing.renewal.paused': '这个订阅暂停了。等你准备再出发，随时恢复。',
  'billing.renewal.lapsed': '想重新用上预订、旅行日志，从下面挑一个方案。',
  'billing.renewal.incomplete': 'Polar 还在等这笔付款被确认。',
  'billing.renewal.free': '同时两趟行程，我们请。等你觉得不够了再升。',
  'billing.renewal.auto': '会自动续期。',
  'billing.renewal.renewsOn': '{date}续期。',
  'billing.usage.title': '使用情况',
  'billing.usage.description':
    '实时统计，数字不会是旧的。上限跟着当下生效的方案。',
  'billing.quota.seats': '成员',
  'billing.quota.trips': '行程',
  'billing.quota.storageBytes': '存储空间',
  'billing.quota.unlimited': '无限制',
  'billing.quota.places': '地点',
  'billing.quota.placesHint': '此工作空间中所有旅行的总计',
  'billing.quota.exhausted.places': '地点配额已用完',
  'billing.quota.over.places': '超出地点上限 {value} 个',
  'billing.quota.noLimit': '这个方案在这一项上没有上限',
  'billing.quota.used': '已用 {quota}',
  'billing.quota.value': '已用 {used}，上限 {limit}',
  'billing.quota.over.seats': { other: '比这个方案的上限多了 {value} 个席位' },
  'billing.quota.over.trips': {
    other: '比这个方案的上限多了 {value} 个行程位',
  },
  'billing.quota.over.storage': '比这个方案的上限多了 {value}',
  'billing.quota.exhausted.seats': '这个方案的席位全占满了',
  'billing.quota.exhausted.trips': '这个方案的行程位全用上了',
  'billing.quota.exhausted.storage': '这个方案的存储空间满了',
  'billing.quota.left': '还剩 {value}',
  'billing.plans.title': '方案',
  'billing.plans.description':
    '方案随时可以换。升级按天折算，降级会等你已经付过的这段周期结束。',
  'billing.interval.label': '计费周期',
  'billing.interval.monthly': '按月',
  'billing.interval.yearly': '按年',
  'billing.plan.free.name': '免费版',
  'billing.plan.free.tagline': '把接下来两趟行程计划好',
  'billing.plan.free.feature.trips': '同时两趟行程，最多150个地点',
  'billing.plan.free.feature.itinerary': '一天一天的行程和地图',
  'billing.plan.free.feature.lists': '行李清单和简单预算',
  'billing.plan.free.feature.atlas': '记下你去过哪儿的世界地图',
  'billing.plan.solo.name': '单人版',
  'billing.plan.solo.tagline': '给什么都自己安排的旅行者',
  'billing.plan.solo.feature.trips': '行程和地点不限数量',
  'billing.plan.solo.feature.modules': '全部规划模块——预订、日志、预算、行李',
  'billing.plan.solo.feature.storage': '5 GB 照片和文档空间',
  'billing.plan.solo.feature.export': '导出 PDF 和日历',
  'billing.plan.crew.name': '同行版',
  'billing.plan.crew.tagline': '给家人、朋友和小团队',
  'billing.plan.crew.feature.members': '最多十位成员，按人计费',
  'billing.plan.crew.feature.realtime': '能看见光标的实时协作',
  'billing.plan.crew.feature.everything': '行程和地点不限，模块全开',
  'billing.plan.crew.feature.storage': '放得下所有人照片和文件的共享空间',
  'billing.plan.current': '当前方案',
  'billing.plan.currentBadge': '当前',
  'billing.plan.popular': '热门',
  'billing.plan.switchYearly': '改成按年',
  'billing.plan.switchMonthly': '改成按月',
  'billing.plan.upgradeTo': '升级到{plan}',
  'billing.plan.changeTo': '改用{plan}',
  'billing.plan.perMemberMonth': '／人／月',
  'billing.plan.perMonth': '／月',
  'billing.plan.alwaysFree': '一直免费，不用绑卡',
  'billing.plan.billedYearly': '每年收 {amount}',
  'billing.plan.billedMonthly': '每月收 {amount}',
  'billing.plan.members': '成员',
  'billing.plan.membersHint': '随时可以改，账单跟着变。',
  'billing.plan.seatOption': { other: '{value} 位成员' },
  'billing.invoices.number': '发票',
  'billing.invoices.date': '日期',
  'billing.invoices.amount': '金额',
  'billing.invoices.status': '状态',
  'billing.invoice.paid': '已付款',
  'billing.invoice.draft': '草稿',
  'billing.invoice.void': '已作废',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected': '支付服务商拒绝了该请求。请稍后再试。',
  'billing.failure.reference': '提供给支持团队的参考编号：{reference}',
  'billing.failure.forbidden':
    '你的角色无法对此工作区的账单执行该操作。请联系所有者或管理员。',
  'billing.failure.providerRefused':
    'Polar 未接受该更改。请对照成员数检查席位数，然后重试，或使用账单门户。',
  'billing.failure.rateLimited':
    'Polar 目前繁忙，未做任何更改。请一分钟后重试。',
  'billing.failure.notConnected':
    '此部署尚未连接账单服务，因此未做任何更改。请联系支持团队。',
  'billing.failure.orderNotInvoiceable':
    'Polar 无法为此订单开具发票。如果缺少账单姓名或地址，请在账单门户中补充后重试；否则请联系支持团队。',
  'billing.discount.toggle': '有促销码吗？',
  'billing.discount.label': '促销码',
  'billing.discount.hint': '将应用于你接下来选择的套餐。',
  'billing.discount.hintCurrent': '应用于你当前的套餐，或在下方选择套餐。',
  'billing.discount.applyCurrent': '应用于当前套餐',
  'billing.discount.applying': '正在应用促销码…',
  'billing.discount.invalidFormat': '促销码由 3 到 64 个字母和数字组成。',
  'billing.discount.rejected.invalid': '该促销码无效。请检查后重试。',
  'billing.discount.rejected.rateLimited': '尝试的促销码过多。请一小时后重试。',
  'billing.discount.rejected.notApplicable': '该促销码不适用于此套餐。',
  'billing.discount.rejected.busy': '暂时无法验证促销码。请一分钟后重试。',
  'billing.discount.nextRenewal': '你的促销码将从下次续订起生效。',
  'billing.discount.appliedTitle': '促销码已应用',
  'billing.hero.manage': '管理账单',
  'billing.hero.manageHint':
    '银行卡、账单地址、税号、收据和取消都在开具发票的 Polar 那边。',
  'billing.hero.manageHintNone':
    '还没有账单资料。在下面选择付费套餐即会创建，之后门户就能打开。',
  'billing.portal.opening': '正在打开账单门户',
  'billing.plan.notApplied': '该变更未生效',
  'billing.plan.cancelInPortal': '在门户中取消',
  'billing.plan.seatsOverMax': {
    other:
      '此工作区有 {members} 位成员，而 {plan} 最多只按 {max} 位计费。请在切换前移出 {value} 位成员。',
  },
  'billing.plan.seatsBelowMembers':
    '你有 {members} 位成员。请至少选择同样多的席位，Polar 会拒绝席位少于分配数的订阅。',
  'billing.orders.title': '订单',
  'billing.orders.description': '此工作区的每一笔订单，最新的在前。',
  'billing.orders.receipts': '所有收据',
  'billing.orders.unavailableTitle': '订单加载不出来',
  'billing.orders.unavailableBody':
    'Polar 未能及时返回历史记录。上面的内容都是实时的，请稍后再试，或在账单门户查看完整记录。',
  'billing.orders.emptyTitle': '还没有订单',
  'billing.orders.emptyCustomer':
    '一个账单周期结束后，第一张发票就会出现在这里。',
  'billing.orders.emptyNoCustomer':
    '此工作区从未被收费。选择付费套餐，发票就会汇集在这里。',
  'billing.orders.tableLabel': '订单历史',
  'billing.orders.document': '文件',
  'billing.orders.dateUnknown': '日期不明',
  'billing.order.pending': '处理中',
  'billing.order.refunded': '已退款',
  'billing.order.partiallyRefunded': '已部分退款',
  'billing.order.noInvoiceDraft': '订单还是草稿时没有发票',
  'billing.order.preparing': '正在准备',
  'billing.order.renderingHint':
    'Polar 仍在生成发票 {number}。下载会在几秒后恢复。',
  'billing.order.fetching': '正在获取发票',
  'billing.order.generating': 'Polar 正在准备发票',
  'billing.order.pdfLabel': '发票 {number}，PDF 格式',
  'billing.order.stillWritingTitle': 'Polar 仍在开具那张发票',
  'billing.order.stillWritingBody':
    '发票 {number} 正在生成。下载会在几秒后自动恢复。',
  'billing.order.openFailed': '那张发票没有打开',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': '账号',
  'passkeys.page.title': '通行密钥',
  'passkeys.page.description':
    '有了通行密钥，什么都不用打，用指纹、面容或安全密钥就能登录。',
  'passkeys.page.back': '返回安全设置',
  'passkeys.list.label': '你的通行密钥',
  'passkeys.add.action': '添加通行密钥',
  'passkeys.add.loading': '正在等待你的设备',
  'passkeys.add.added': '已添加通行密钥',
  'passkeys.add.dismissed': '没有添加通行密钥',
  'passkeys.add.exists': '这台设备已经有你账号的通行密钥',
  'passkeys.add.failed': '没有添加成功。请再试一次。',
  'passkeys.add.stale':
    '为了你的安全，管理通行密钥需要最近登录过。选择“重新登录”会先退出登录，然后带你前往登录页面。',
  'passkeys.error.sessionEnded':
    '你的会话已结束。请重新登录以继续管理通行密钥。',
  'passkeys.signInAgain': '重新登录',
  'passkeys.add.limit':
    '你已达到 {value} 个通行密钥的上限。请先删除一个，再添加新的。',
  'passkeys.add.unsupported':
    '此浏览器无法创建通行密钥。请换一个浏览器或设备试试。',
  'passkeys.empty.title': '还没有通行密钥',
  'passkeys.empty.body':
    '添加一个，就能用指纹、面容或安全密钥登录，什么都不用打。',
  'passkeys.row.fallbackName': '通行密钥 · 添加于 {date}',
  'passkeys.row.added': '添加于 {date}',
  'passkeys.row.lastUsed': '上次使用：{date}',
  'passkeys.row.neverUsed': '还没有用来登录过',
  'passkeys.badge.synced': '已同步',
  'passkeys.badge.singleDevice': '仅在一台设备上',
  'passkeys.error.title': '没能加载你的通行密钥',
  'passkeys.error.retry': '重试',
  'passkeys.error.rateLimited': '尝试次数过多。请几分钟后再试。',
  'passkeys.error.generic': '请检查网络连接后再试。',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '重命名 {name}',
  'passkeys.rename.fieldLabel': '为这个通行密钥命名',
  'passkeys.rename.placeholder': '起个名字，例如“工作手机”',
  'passkeys.rename.saving': '正在保存名称',
  'passkeys.rename.saved': '名称已保存',
  'passkeys.rename.cancel': '取消',
  'passkeys.rename.save': '保存',
  'passkeys.rename.failed': '未能保存名称。请重试。',
  'passkeys.rename.missing': '未能保存名称。请重新加载页面并查看通行密钥列表。',
  'passkeys.rename.unknown':
    '无法确认是否已保存。请重新加载页面并检查通行密钥列表。',
  'passkeys.rename.failedFor': '{name}：{detail}',
  'passkeys.delete.action': '删除 {name}',
  'passkeys.delete.title': '删除这个通行密钥？',
  'passkeys.delete.body': '你将无法再使用 {name} 登录此账号。',
  'passkeys.delete.password': '密码',
  'passkeys.delete.passwordHint': '请输入你的密码以确认。',
  'passkeys.delete.unnamed': '此未命名的通行密钥',
  'passkeys.delete.savedEntry': '已保存的条目可能仍留在设备或密码管理器中。',
  'passkeys.delete.confirmOnly':
    '你仍可使用已设置的其他登录方式。移除通行密钥需要你最近登录过。如果此次会话开始时间较早，你需要重新登录。',
  'passkeys.delete.impersonated': '以其他账号身份操作时，无法移除通行密钥。',
  'passkeys.delete.refreshed': '该通行密钥不可用。列表已刷新。',
  'passkeys.delete.unknown': '无法确认是否已移除。通行密钥列表已刷新。',
  'passkeys.delete.confirm': '删除通行密钥',
  'passkeys.delete.cancel': '取消',
  'passkeys.delete.wrongPassword': '这个密码不正确。',
  'passkeys.delete.stale':
    '为了你的安全，删除通行密钥需要最近登录过。选择“重新登录”会先退出登录，然后带你前往登录页面。',
  'passkeys.delete.removed': '通行密钥已删除',
  'passkeys.delete.failed': '通行密钥未能删除。请重试。',
  'passkeys.delete.removing': '正在删除通行密钥',
  'passkeys.delete.passwordRequired': '请输入你的密码以删除这个通行密钥。',
  'workspace.departure.leave': '退出工作区',
  'workspace.departure.remove': '移除成员',
  'workspace.departure.title': '结束在 {workspace} 的成员资格？',
  'workspace.departure.body':
    '{name} 将失去对 {workspace} 的访问权限。其账户以及保留的行程和费用记录将继续保留。',
  'workspace.departure.cancel': '取消',
  'workspace.departure.pending': '正在结束成员资格…',
  'workspace.departure.lastOwner':
    '退出或移除此所有者之前，请先将另一位成员设为所有者。',
  'workspace.departure.notPermitted':
    '您当前的角色无法移除此成员。请刷新成员列表后重试。',
  'workspace.departure.notFound': '此人已不再是此工作区的成员。',
  'workspace.departure.impersonated':
    '更改工作区成员资格之前，请先停止模拟其他用户。',
  'workspace.departure.failed': '无法确认结果。请重新加载工作区后重试。',
  'workspace.departure.removed': '已移除成员',
  'workspace.departure.reload': '重新加载工作区',
  'workspace.departure.activationFailed':
    '你已退出此工作空间。打开下一个工作空间以继续。',
  'workspace.departure.recover': '打开下一个工作空间',
  'twoFactor.back': '返回安全设置',
  'twoFactor.title': '双重身份验证',
  'twoFactor.description': '使用邮箱和密码登录时增加第二个步骤。',
  'twoFactor.error': '无法加载双重身份验证设置。',
  'twoFactor.steps.label': '设置双重身份验证',
  'twoFactor.steps.password': '确认是你本人',
  'twoFactor.steps.key': '添加到身份验证应用',
  'twoFactor.steps.confirm': '输入验证码',
  'twoFactor.steps.state.done': '已完成',
  'twoFactor.steps.state.current': '当前步骤',
  'twoFactor.steps.state.todo': '尚未开始',
  'twoFactor.password.label': '你的密码',
  'twoFactor.password.hint': '更改登录方式前，我们会再次确认。',
  'twoFactor.password.submit': '继续',
  'twoFactor.password.pending': '正在设置',
  'twoFactor.password.invalid': '密码不正确。',
  'twoFactor.key.intro':
    '将此新密钥添加到验证器，然后确认验证码。确认前，当前登录方式保持不变。',
  'twoFactor.key.matrixLabel': '设置码。同一密钥也以文本形式提供',
  'twoFactor.key.matrixFailed':
    '无法为此密钥生成代码。请在应用中输入设置密钥。',
  'twoFactor.key.label': '设置密钥',
  'twoFactor.key.copy': '复制密钥',
  'twoFactor.key.copied': '已复制密钥',
  'twoFactor.key.copyFailed': '浏览器无法复制密钥。请选中并手动复制。',
  'twoFactor.key.open': '在身份验证应用中打开',
  'twoFactor.key.startOver': '重新开始',
  'twoFactor.key.startOverHint': '放弃此设置不会更改当前登录方式。',
  'twoFactor.key.next': '我已添加',
  'twoFactor.code.label': '应用中的验证码',
  'twoFactor.code.submit': '启用双重身份验证',
  'twoFactor.code.pending': '正在检查',
  'twoFactor.code.invalid':
    '验证码不匹配。请检查手机时间，然后输入应用显示的最新验证码。',
  'twoFactor.rateLimited.title': '短时间内尝试次数过多',
  'twoFactor.rateLimited.password':
    '请等待此操作再次可用后重试。您输入的内容已保留。',
  'twoFactor.rateLimited.code':
    '请等待此操作再次可用后重试。您输入的内容已保留。',
  'twoFactor.codes.title': '你的备用码',
  'twoFactor.codes.body':
    '丢失手机时，每个备用码可使用一次。它们只在此时显示，请妥善保管。',
  'twoFactor.codes.copyAll': '全部复制',
  'twoFactor.codes.copied': '已复制备用码',
  'twoFactor.codes.download': '下载为文本文件',
  'twoFactor.codes.copyFailed': '浏览器无法复制备用码。请选中并手动复制。',
  'twoFactor.codes.stored': '我已保存这些备用码',
  'twoFactor.codes.done': '完成',
  'twoFactor.codes.gate': '请勾选此框以继续。',
  'twoFactor.codes.lost':
    '如果先离开本页面，你可以在这里生成新的一组备用码，旧备用码将失效。',
  'twoFactor.codes.leave.title': '不保存备用码就离开？',
  'twoFactor.codes.leave.body':
    '备用码仅显示一次。如果现在离开，你可以在这里生成新的一组，旧备用码将失效。',
  'twoFactor.codes.leave.stay': '留在此页',
  'twoFactor.codes.leave.go': '离开',
  'twoFactor.on.title': '双重身份验证已启用',
  'twoFactor.codes.remaining': {
    other: '还剩 {value} 个备用码',
  },
  'twoFactor.codes.none':
    '你已经没有备用码了。趁还能使用验证器应用，生成一组新的备用码。',
  'twoFactor.codes.failed': '我们无法检查你的备用码。请重试。',
  'twoFactor.codes.checking': '正在检查你的备用码',
  'twoFactor.codes.generate': '生成新的备用码',
  'twoFactor.codes.stale': '请重新登录，查看你还剩多少个备用码。',
  'twoFactor.on.badge': '已启用',
  'twoFactor.on.body':
    '使用邮箱和密码登录时，我们会要求输入身份验证应用的验证码，除非你选择信任此浏览器。通过 Google、Apple 或通行密钥登录不需要验证码。',
  'twoFactor.replace.action': '更换备用码',
  'twoFactor.replace.title': '更换你的备用码？',
  'twoFactor.replace.body':
    '你将获得一组新备用码。继续后，当前备用码立即失效。',
  'twoFactor.replace.confirm': '更换',
  'twoFactor.replace.pending': '正在更换',
  'twoFactor.nopassword.title': '请先设置密码',
  'twoFactor.nopassword.body':
    '此账户需要密码才能使用双重身份验证。下一页面会要求填写邮箱并发送设置密码的链接。设置密码会退出所有设备上的登录。请重新登录后返回这里。',
  'twoFactor.nopassword.action': '设置密码',
  'twoFactor.setup.pending': '正在检查',
  'twoFactor.off.action': '关闭双重验证',
  'twoFactor.off.title': '要关闭双重验证吗？',
  'twoFactor.off.body': '任何知道您密码的人都将能够在没有验证码的情况下登录。',
  'twoFactor.off.confirm': '关闭',
  'twoFactor.off.pending': '正在关闭',
  'twoFactor.off.cancel': '保持开启',
  'security.other.label': '退出其他设备',
  'security.other.description':
    '其他设备需要重新登录。连接会异步关闭；受信任的浏览器、Google、Apple 和通行密钥仍可使用。',
  'security.other.committed': '其他设备已退出。此设备保持登录状态。',
  'security.other.refused':
    '此操作未做任何更改。请重新登录，并在五分钟内确认。',
  'security.other.unknown': '结果未知。请先检查状态，再开始其他操作。',
  'security.other.pending': '其他会话已撤销。连接可能需要更长时间才能关闭。',
  'security.other.check': '检查状态',
  'twoFactor.security.effect':
    '此更改会退出其他设备并撤销之前的浏览器信任。此设备将获得新的会话。',
  'twoFactor.security.currentStep':
    '请使用验证器的当前验证码。如果已用它更改过安全设置，请等待新验证码。',
  'twoFactor.security.invalidProof':
    '此验证码无效或已使用。请输入新的验证器验证码或未使用的备用码。',
  'twoFactor.security.replace': '更换验证器',
  'twoFactor.security.codesLost':
    '更改已完成，但无法再次显示新的备用码。请重新登录以检查设置。',
  'twoFactor.security.changed': '安全设置已更改。',
  'twoFactor.security.fresh': '请重新登录，然后在五分钟内确认此安全更改。',
  'twoFactor.security.expired': '此设置已过期。请重新开始；当前验证器未更改。',
  'twoFactor.security.stale': '安全状态已更改。开始另一项更改前请重新加载。',
  'twoFactor.security.upgrade': '请刷新页面以使用更新后的安全检查。',
  'twoFactor.security.unavailable': '暂时无法更改安全设置。请重新加载后再试。',
  'workspace.delete.email.deleted': '工作区已删除',
  'workspace.delete.email.receipt': '{name}已永久删除。你的账户仍然有效。',
  'workspace.delete.email.refused': '工作区删除被拒绝',
  'workspace.delete.email.refusal': '无法删除{name}。{reason}',
  'workspace.delete.email.billing-unavailable': '无法验证账单信息。请重试。',
  'workspace.delete.email.live-subscription': '正在使用的订阅阻止了删除。',
  'workspace.delete.email.has-other-members': '此工作区中仍有其他成员。',
  'workspace.delete.email.footer': '你请求删除此工作区。',

  'taxonomy.title': '地点分类',
  'taxonomy.description': '整理此工作区中的地点。',
  'taxonomy.addCategory': '添加分类',
  'taxonomy.readOnly': '工作区所有者和管理员可以管理分类。',
  'taxonomy.empty': '暂无分类。地点可以保持未分类。',
  'taxonomy.placeCount': '地点数：{count}',
  'taxonomy.moveUp': '将{name}上移',
  'taxonomy.moveDown': '将{name}下移',
  'taxonomy.rename': '重命名{name}',
  'taxonomy.delete': '删除{name}',
  'taxonomy.deleteTitle': '删除分类“{name}”？',
  'taxonomy.deleteImpact': '将变为未分类的地点数：{count}。',
  'taxonomy.deletePreserves':
    '地点将被保留。其他人编辑时数量可能变化。使用此分类的已保存地点也将变为未分类。',
  'taxonomy.loadFailed': '无法加载分类。请重试。',
  'taxonomy.unknownOutcome': '正在检查更改是否已保存。',
  'taxonomy.reconcileFailed': '无法确认保存状态。请重新加载后再试。',
  'taxonomy.stale': '编辑期间分类已更改。请查看最新列表。',
  'taxonomy.permissionChanged': '你的工作区权限已更改。你仍可查看分类。',
  'taxonomy.usage': '分类和标签名额已使用{used}，共{limit}',
  'taxonomy.unlimited': '分类和标签已用名额：{used}。无限制。',
  'taxonomy.limitReached': '已达到分类和标签上限。请先删除不使用的条目再添加。',
  'taxonomy.moved': '已移动{name}。',
  'taxonomy.saved': '分类已保存。',
  'taxonomy.deleted': '分类已删除。地点已保留。',
  'taxonomy.reload': '重新加载',
  'taxonomy.review': '请查看最新列表后再试。草稿已保留。',
  'taxonomy.colourInvalid': '请输入十六进制颜色，例如#3b82f6。',
  'taxonomy.categoryRemoved':
    '此分类已删除。请选择其他分类或将地点保持未分类。',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': '使用手册',
  'help.eyebrow': '使用手册',
  'help.title': '如何使用 planned.travel',
  'help.description': '用简单的话说明各个页面如何配合。',
  'help.search.label': '按标题查找文章',
  'help.search.placeholder': '按标题搜索',
  'help.search.count': { other: '{count} 篇文章' },
  'help.search.clear': '清除搜索',
  'help.empty.title': '没有匹配的内容',
  'help.empty.body': '换个更短的词试试，或清除搜索查看全部文章。',
  'help.contents': '目录',
  'help.contents.label': '使用手册目录',
  'help.next': '下一篇：{title}',
  'help.anchor.copy': '复制“{section}”的链接',
  'help.anchor.copied': '链接已复制',
  'help.anchor.failed': '没能复制链接。地址栏现在指向这一节。',
  'help.notFound.title': '这篇文章不存在',
  'help.notFound.body': '链接可能已过期或输错了。使用手册里有最新的文章列表。',
  'help.notFound.back': '返回使用手册',
  'help.error': '使用手册没能加载',
  'help.article.getting-started.title': '新手入门',
  'help.article.getting-started.summary':
    '你的工作区、第一次行程，以及各项功能在哪里。',
  'help.article.getting-started.intro':
    'planned.travel 把一次行程集中在一处：日程、预订、行李和开销。',
  'help.article.getting-started.workspace.heading': '你的工作区和行程',
  'help.article.getting-started.workspace.body':
    '你规划的一切都放在工作区里，每个行程只属于一个工作区。新行程在更改可见范围之前，只有行程成员能看到。',
  'help.article.getting-started.workspace.switch':
    '你一次在一个工作区里操作。账号菜单列出了你加入的工作区，你可以在它们之间切换，或新建一个。',
  'help.article.getting-started.trip.heading': '开始一次行程',
  'help.article.getting-started.trip.open.title': '打开你的行程',
  'help.article.getting-started.trip.open.detail':
    '在导航中选择“我的行程”，再选择“全部行程”。如果你还没有行程，首个页面会引导你开始一个。',
  'help.article.getting-started.trip.new.title': '选择“新建行程”',
  'help.article.getting-started.trip.new.detail':
    '给行程起个名字。只需要这一项：目的地、日期和预算货币都可以以后再填。',
  'help.article.getting-started.trip.create.title': '创建行程',
  'help.article.getting-started.trip.create.detail':
    '选择“创建行程”。如果填了日期，系统会据此生成按天的规划。',
  'help.article.getting-started.trip.undated.title': '还没定日期？',
  'help.article.getting-started.trip.undated.body':
    '没有日期的行程同样有按序号排列的天数，所以不必先预订任何东西就能开始规划。',
  'help.article.getting-started.around.heading': '熟悉界面',
  'help.article.getting-started.around.body':
    '导航中始终有四个板块，宽屏时在顶部，手机上在底部：',
  'help.article.getting-started.around.trips':
    '我的行程：即将出发的行程，以及你正在规划的所有行程。',
  'help.article.getting-started.around.vacay':
    '休假：你外出的日子，与其他人的日子对照查看。',
  'help.article.getting-started.around.atlas':
    '世界地图：标出你去过的国家和地区。',
  'help.article.getting-started.around.journey':
    '旅行日志：根据你的行程生成的旅行记录。',
  'help.article.getting-started.around.tabs':
    '进入行程后，有这些标签页：规划、交通、预订、清单、花费、文件和协作。',
  'help.article.getting-started.around.menu':
    '点击头像打开账号菜单，里面有“设置”、“方案与账单”和这本使用手册。',
  'help.article.getting-started.next.heading': '接下来看什么',
  'help.article.getting-started.next.trips.label': '你的行程',
  'help.article.getting-started.next.trips.description':
    '查看所有行程，或开始一个新的。',
  'help.article.getting-started.next.settings.label': '设置',
  'help.article.getting-started.next.settings.description':
    '你的个人资料、语言、外观和通知。',
  'help.article.planning-a-trip-day-by-day.title': '按天规划行程',
  'help.article.planning-a-trip-day-by-day.summary':
    '添加地点，把它们排到某一天，并把备注和交通安排放在一起。',
  'help.article.planning-a-trip-day-by-day.intro':
    '行程的“规划”标签页按天展开整个行程，旁边是地图和你收集的地点面板。',
  'help.article.planning-a-trip-day-by-day.days.heading': '日期与停留点',
  'help.article.planning-a-trip-day-by-day.days.body':
    '每一天都有一个按你游览顺序排列的列表：停留点、备注和交通。停留点就是你排到某一天的地点。',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    '还没有日期的地点会留在“地点”面板中，直到你为它指定一天。',
  'help.article.planning-a-trip-day-by-day.days.roles.title': '谁可以修改规划',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    '行程的所有者和编辑者可以修改。其他人只能查看，已归档的行程为只读。',
  'help.article.planning-a-trip-day-by-day.add.heading': '添加地点',
  'help.article.planning-a-trip-day-by-day.add.open.title': '选择“添加地点”',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    '随即打开新地点的表单。',
  'help.article.planning-a-trip-day-by-day.add.name.title': '填写名称',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    '有名称就可以开始。位置可以稍后设置。',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    '选择日期，或暂不安排',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    '选了日期，它就成为当天的一个停留点。不选则留在“地点”面板中。',
  'help.article.planning-a-trip-day-by-day.add.map':
    '如果想从地图开始，请打开“添加地点”旁边的菜单，选择“放到地图上”，然后点选位置。',
  'help.article.planning-a-trip-day-by-day.move.heading': '在不同日期间移动',
  'help.article.planning-a-trip-day-by-day.move.drag':
    '拖动停留点或备注的手柄，即可调整顺序或移到另一天。停留点的菜单中还有“移到其他日期”和“移回未安排”。',
  'help.article.planning-a-trip-day-by-day.move.once':
    '同一个地点在一天里只能出现一次，备注则必须属于某一天。',
  'help.article.planning-a-trip-day-by-day.move.keys':
    '当排序手柄获得焦点时：先拿起项目，用方向键移动，再按一次放下。按 Escape 可放回原处。',
  'help.article.planning-a-trip-day-by-day.move.timed.title': '带时间的停留点',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    '如果新位置与项目上的时间冲突，会先征求你的确认。移动后该时间会被清除。',
  'help.article.planning-a-trip-day-by-day.notes.heading': '备注',
  'help.article.planning-a-trip-day-by-day.notes.body':
    '对于不是地点的事项（例如提醒自己取票），请在某一天中选择“添加备注”。',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    '当天列表中显示备注的那一行文字。你还可以添加更详细的内容、时间和图标。',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    '当天的预订与交通',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    '选中某一天，即可一并查看当天的住宿、备注和预订。你也可以在那里添加住宿。',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    '在“交通”标签页中添加的行程段会显示在发生的当天。它所在的日期取决于它自身的日期，因此请在该标签页中修改。',
  'help.article.getting-started.next.planning.label': '按天规划行程',
  'help.article.getting-started.next.planning.description':
    '添加地点、安排每天的顺序并记录备注。',
  'help.article.money-and-who-owes-what.title': '钱款与谁欠谁',
  'help.article.money-and-who-owes-what.summary':
    '记录行程花费、进行分摊，并查看谁欠谁多少。',
  'help.article.money-and-who-owes-what.intro':
    '打开一个行程并选择“花费”。那里列出了行程的支出，以及每个人应付和应收的金额。',
  'help.article.money-and-who-owes-what.expense.heading': '记录支出',
  'help.article.money-and-who-owes-what.expense.add.title': '选择“添加支出”',
  'help.article.money-and-who-owes-what.expense.add.detail':
    '按钮位于“花费”标签页顶部。',
  'help.article.money-and-who-owes-what.expense.what.title': '说明用途',
  'help.article.money-and-who-owes-what.expense.what.detail':
    '填写名称和金额。你还可以设置类别和日期，并添加备注。',
  'help.article.money-and-who-owes-what.expense.payer.title': '选择付款人',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    '“付款人”默认为“还没有人”。选择实际付款的人，这样其他人就欠此人，然后选择“添加支出”。',
  'help.article.money-and-who-owes-what.expense.change':
    '可以在支出所在行进行编辑或删除。删除后无法撤销。',
  'help.article.money-and-who-owes-what.split.heading': '分摊',
  'help.article.money-and-who-owes-what.split.body':
    '新支出默认由行程中的所有人平均分摊。取消勾选与此无关的人，或选择其他分摊方式。',
  'help.article.money-and-who-owes-what.split.equal':
    '平均：所有参与者支付相同金额。',
  'help.article.money-and-who-owes-what.split.exact':
    '指定金额：输入每个人应付的金额，总和必须等于总额。',
  'help.article.money-and-who-owes-what.split.shares':
    '份额：按权重分摊，例如情侣算 2 份，其他人各算 1 份。',
  'help.article.money-and-who-owes-what.split.percent':
    '百分比：为每个人指定百分比，总和必须为 100。',
  'help.article.money-and-who-owes-what.currency.heading': '货币',
  'help.article.money-and-who-owes-what.currency.budget':
    '每个行程都有一种预算货币，在创建行程时选定。合计和余额都以该货币显示。',
  'help.article.money-and-who-owes-what.currency.receipt':
    '如果用其他货币付款，请在支出中选择该货币，并按账单填写折合成预算货币的金额。两个金额都会保存，两者之间的汇率不会随市场汇率变动。如果行程中已有该货币的汇率，表单会建议一个可修改的金额。',
  'help.article.money-and-who-owes-what.currency.display':
    '“显示货币”会以你选择的货币额外显示一个约数，仅你可见。没有汇率记录的金额会标为“未换算”。',
  'help.article.money-and-who-owes-what.currency.rebase.title': '更改预算货币',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    '只有行程所有者可以在“花费”标签页中更改。所有者确认一个汇率后，合计和余额按该汇率换算。',
  'help.article.money-and-who-owes-what.settle.heading': '结清账目',
  'help.article.money-and-who-owes-what.settle.body':
    '“结算”会建议谁应付给谁，让大家两清。“余额”显示每个人的状况。',
  'help.article.money-and-who-owes-what.settle.record':
    '有人付款后，选择建议旁的“结算”，核对信息并记录付款。其他付款请选择“添加付款”。',
  'help.article.money-and-who-owes-what.settle.fix':
    '付款记录无法编辑。如有错误，请删除后重新记录。',
  'help.article.money-and-who-owes-what.settle.money.title': '不会转移资金',
  'help.article.money-and-who-owes-what.settle.money.body':
    '记录付款只会更新余额。钱需要你自己支付，例如银行转账或现金。',
  'help.article.money-and-who-owes-what.roles.heading': '谁可以修改花费',
  'help.article.money-and-who-owes-what.roles.write':
    '行程的所有者和编辑者可以添加、编辑和删除支出，并记录付款。',
  'help.article.money-and-who-owes-what.roles.read':
    '查看者，以及能看到行程但未加入的工作区成员，只能查看花费，不能修改。已归档的行程在恢复之前任何人都无法修改。',
  'help.article.getting-started.next.money.label': '钱款与谁欠谁',
  'help.article.getting-started.next.money.description':
    '记录花费、分摊并结清。',
  'help.article.packing-lists.title': '行李清单',
  'help.article.packing-lists.summary':
    '创建行李清单和待办清单，勾选完成项，并复制行程。',
  'help.article.packing-lists.intro':
    '打开一个行程并选择“清单”。行程的行李清单和待办事项都在那里。',
  'help.article.packing-lists.packs.heading': '行李与待办',
  'help.article.packing-lists.packs.add.title': '选择“新建清单”',
  'help.article.packing-lists.packs.add.detail': '按钮位于“清单”标签页顶部。',
  'help.article.packing-lists.packs.shape.title': '说明清单的用途',
  'help.article.packing-lists.packs.shape.detail':
    '给清单命名并选择种类：“收拾行李”“待办”“采买”或“证件”。在“归属”处保留“同行的所有人”，或选择某一个人。',
  'help.article.packing-lists.packs.items.title': '添加内容',
  'help.article.packing-lists.packs.items.detail':
    '在清单下方的输入框中输入一项，然后按 Enter。输入框旁的按钮会打开完整表单，可以设置重量、分组或负责人。',
  'help.article.packing-lists.packs.groups':
    '选择“添加分组”，可以把物品归到“衣物”等标题下。空的行李清单还提供“添加入门套装”，里面是常用物品。',
  'help.article.packing-lists.packs.templates':
    '要再次使用某个清单，在它的菜单中选择“另存为模板”。工作区里的所有人都能看到该模板，“从模板”可以据此为行程添加新清单。',
  'help.article.packing-lists.packs.roles.title': '谁可以修改清单',
  'help.article.packing-lists.packs.roles.body':
    '行程的所有者和编辑者可以修改清单。其他能看到行程的人只能查看。已归档的行程在恢复之前任何人都无法修改。',
  'help.article.packing-lists.ticking.heading': '勾选完成项',
  'help.article.packing-lists.ticking.body':
    '物品装好或事情办完后，勾选旁边的方框。打开清单的每个人看到的勾选都相同，进度条也随之前进。',
  'help.article.packing-lists.ticking.filters':
    '“还没做完”和“完成”按是否勾选来筛选项目。“共享”显示面向所有同行者的清单，“我的”显示属于你的清单。',
  'help.article.packing-lists.ticking.all':
    '清单菜单中有“全部勾上”“全部取消勾选”和“为下一趟出行重置”，重置会保留项目并清除勾选。',
  'help.article.packing-lists.copy.heading': '复制行程',
  'help.article.packing-lists.copy.body':
    '在“我的行程”中打开某个行程的菜单并选择“复制”。给副本命名，设置日期或选择“不带日期复制”，然后选择“复制行程”。能看到行程的人都可以复制，副本归复制者所有。',
  'help.article.packing-lists.copy.carries':
    '日期、地点、笔记和清单都会带过去，但待办清单除外。复制出的清单没有任何勾选，也没有指派给任何人。',
  'help.article.packing-lists.copy.stays.title': '不会复制的内容',
  'help.article.packing-lists.copy.stays.body':
    '预订、交通、住宿、支出、文件以及行程中的成员都不会复制。',
  'help.article.getting-started.next.packing.label': '行李清单',
  'help.article.getting-started.next.packing.description':
    '收拾行李、勾选完成项并复制行程。',
  'help.article.sharing-a-trip.title': '共享旅行',
  'help.article.sharing-a-trip.summary':
    '把成员加入旅行，决定他们能做什么，以及谁能看到这次旅行。',
  'help.article.sharing-a-trip.intro':
    '点击旅行顶部的“共享”会打开“成员”页面，那里会显示谁在这次旅行中、谁能找到它。',
  'help.article.sharing-a-trip.members.heading': '旅行成员及其角色',
  'help.article.sharing-a-trip.members.body':
    '旅行成员是拥有账户并加入了这次旅行的人。每位成员有一个角色。',
  'help.article.sharing-a-trip.members.owner':
    '所有者：能做编辑者能做的一切，还可以修改旅行详情、归档或删除旅行，并管理成员。',
  'help.article.sharing-a-trip.members.editor':
    '编辑者：可以修改行程和费用，并参与旅行的对话、笔记和投票。',
  'help.article.sharing-a-trip.members.viewer':
    '查看者：可以阅读旅行，包括费用和对话，但不能做任何修改。',
  'help.article.sharing-a-trip.members.add':
    '要添加成员，所有者在“添加成员”中找到工作区里的人，在“加入身份”中选择角色，然后点击“添加到旅行”。',
  'help.article.sharing-a-trip.members.change':
    '所有者可以更改成员的角色，或将其从列表中移除。一次旅行可以有多位所有者。',
  'help.article.sharing-a-trip.members.link':
    '所有者还可以创建邀请链接。工作区里的人打开链接后可以作为查看者或编辑者加入，但不能作为所有者加入。更换或关闭链接后，之前发出的链接都会失效。',
  'help.article.sharing-a-trip.members.workspace.title': '工作区以外的人',
  'help.article.sharing-a-trip.members.workspace.body':
    '只有工作区里的人才能成为旅行成员。新成员需要先由工作区的所有者或管理员在“设置”中邀请。',
  'help.article.sharing-a-trip.guests.heading': '访客',
  'help.article.sharing-a-trip.guests.body':
    '访客是与你同行但没有账户的人。访客只是一个名字：无法登录，也不会收到通知。',
  'help.article.sharing-a-trip.guests.add':
    '要添加访客，所有者在“与你同行”下输入名字，然后点击“添加访客”。同一次旅行中的访客不能重名，最多可添加 50 位访客。',
  'help.article.sharing-a-trip.guests.manage':
    '所有者可以重命名或移除访客。如果这个人之后作为成员加入，所有者可以把访客合并到该成员。此操作无法撤销。',
  'help.article.sharing-a-trip.visibility.heading': '谁能看到旅行',
  'help.article.sharing-a-trip.visibility.private':
    '新旅行是私密的：只有成员能看到。',
  'help.article.sharing-a-trip.visibility.workspace':
    '所有者可以在“谁能找到这次旅行”中打开“对工作区里的所有人可见”。之后工作区里的所有人都能打开并阅读这次旅行，但只有所有者和编辑者能修改行程。',
  'help.article.sharing-a-trip.leaving.heading': '退出旅行',
  'help.article.sharing-a-trip.leaving.body':
    '任何成员都可以退出：在“成员”页面，点击你名字旁的“退出这次旅行”并确认。',
  'help.article.sharing-a-trip.leaving.private':
    '你添加的内容会保留在旅行中。除非有人重新添加你，否则你无法再打开私密旅行。如果旅行对工作区可见，你仍然可以阅读。',
  'help.article.sharing-a-trip.leaving.costs':
    '退出不会抹掉你在费用中的部分：你的分摊会保留，尚未结清的款项仍计入余额。',
  'help.article.sharing-a-trip.leaving.owner.title': '最后一位所有者',
  'help.article.sharing-a-trip.leaving.owner.body':
    '旅行始终至少保留一位所有者。如果只有你一位，请先让其他人成为所有者。',
  'help.article.getting-started.next.sharing.label': '共享旅行',
  'help.article.getting-started.next.sharing.description':
    '添加成员、分配角色，并决定谁能看到旅行。',
  'help.article.your-account-and-security.title': '你的账号与安全',
  'help.article.your-account-and-security.summary':
    '个人资料、外观与通知、登录以及你的工作区。',
  'help.article.your-account-and-security.intro':
    '账号菜单中的“设置”汇集了账号和工作区的各项设置。',
  'help.article.your-account-and-security.profile.heading': '你的个人资料',
  'help.article.your-account-and-security.profile.body':
    '“个人资料”显示你的姓名、邮箱地址以及你在工作区中的角色。姓名和邮箱来自你用于登录的账号。',
  'help.article.your-account-and-security.profile.regional':
    '在“日期、金额和单位”中，你可以自行选择时区、货币、日期格式、每周第一天和距离单位。保持默认的项目会跟随工作区。点击“保存更改”保存你的选择。',
  'help.article.your-account-and-security.preferences.heading':
    '语言、外观与通知',
  'help.article.your-account-and-security.preferences.language':
    '在“语言”中选择你阅读本产品所用的语言。该选择只对你生效，适用于你登录的每台设备。选择“跟随工作区”即可恢复为工作区的语言。',
  'help.article.your-account-and-security.preferences.appearance':
    '在“外观”中你可以：',
  'help.article.your-account-and-security.preferences.theme':
    '选择“浅色”“深色”或“系统”主题。“系统”跟随你的设备。',
  'help.article.your-account-and-security.preferences.layout':
    '开启“宽屏布局”以使用应用的全部宽度。此设置仅保存在当前浏览器中。',
  'help.article.your-account-and-security.preferences.motion':
    '开启“减少动效”以减弱动画。',
  'help.article.your-account-and-security.preferences.map':
    '在“地图样式”中为规划器和地图册选择地图。',
  'help.article.your-account-and-security.preferences.codes':
    '开启“在我需要之前隐藏确认码”，让预订和交通的确认码在你点击或轻触之前保持隐藏。',
  'help.article.your-account-and-security.preferences.notifications':
    '在“通知”中，每类事件都有各自的开关，包括“应用内”和“邮件”。它们只对你生效：关闭某个开关改变的是你收到的提醒，而不是发生的事情。',
  'help.article.your-account-and-security.security.heading': '登录与安全',
  'help.article.your-account-and-security.security.body':
    '“安全”显示你的邮箱是否已验证，以及你的登录方式。',
  'help.article.your-account-and-security.security.password':
    '要设置新密码，请选择“更改密码”，再选择“申请新链接”。你会收到一封邮件，其中的链接只能使用一次，一小时后失效。',
  'help.article.your-account-and-security.security.two-factor':
    '“两步验证”会在你用邮箱和密码登录时要求输入身份验证器应用中的验证码。点击“开启”，确认密码，把设置密钥添加到应用中，然后输入它显示的验证码。',
  'help.article.your-account-and-security.security.passkeys':
    '在“管理通行密钥”中可以添加、重命名和移除通行密钥，用它可以通过指纹、面容或安全密钥登录。',
  'help.article.your-account-and-security.security.backup.title':
    '保存好备用码',
  'help.article.your-account-and-security.security.backup.body':
    '开启两步验证时，你会得到备用码，且仅在当时显示。当你无法使用身份验证器应用时，每个备用码可用一次。',
  'help.article.your-account-and-security.security.sessions':
    '“退出登录”会结束当前浏览器中的会话，其他设备保持登录。要结束它们，请在提供该选项时选择“退出其他设备”。',
  'help.article.your-account-and-security.workspace.heading': '你的工作区',
  'help.article.your-account-and-security.workspace.body':
    '每个工作区都有自己的旅行、地点和成员。如果你属于多个工作区，可在账号菜单中切换。',
  'help.article.your-account-and-security.workspace.settings':
    '“设置”中的“工作区”显示成员及其角色、已用席位和待处理的邀请。在“共享的默认值”中，工作区的所有者或管理员设置成员起始使用的货币、语言、时区、日期格式、每周第一天和距离单位。',
  'help.article.your-account-and-security.workspace.invite':
    '要邀请他人，所有者或管理员在账号菜单中打开“管理”，再打开“成员”。',
  'help.article.your-account-and-security.workspace.leave':
    '要退出，请在成员列表中点击你姓名旁的“退出工作区”并确认。你将无法再访问该工作区。你的账号会保留，工作区的旅行和费用记录也会保留。',
  'help.article.your-account-and-security.workspace.owner.title':
    '最后一位所有者',
  'help.article.your-account-and-security.workspace.owner.body':
    '工作区始终至少保留一位所有者。如果只有你一位，你无法退出。',
  'help.article.getting-started.next.account.label': '你的账号与安全',
  'help.article.getting-started.next.account.description':
    '设置语言和主题，管理登录方式，查看你的工作区。',
  'help.article.keyboard-shortcuts.title': '键盘快捷键',
  'help.article.keyboard-shortcuts.summary':
    '在对话中输入、在规划器里移动条目、使用地图及其列表时可用的按键。',
  'help.article.keyboard-shortcuts.intro':
    '这些就是产品的全部键盘快捷键。没有哪个在所有地方都有效：每个只在所描述的位置起作用。',
  'help.article.keyboard-shortcuts.conv.heading': '在对话中输入',
  'help.article.keyboard-shortcuts.conv.body':
    '在有鼠标或触控板的设备上，位于对话的消息框中时：',
  'help.article.keyboard-shortcuts.conv.send': '发送消息。',
  'help.article.keyboard-shortcuts.conv.line': '换行。',
  'help.article.keyboard-shortcuts.conv.cancel': '在编辑消息或回复消息时取消。',
  'help.article.keyboard-shortcuts.conv.touch':
    '在触摸屏上，Enter 会换行。请使用发送按钮发送。',
  'help.article.keyboard-shortcuts.planner.heading': '在规划器里移动条目',
  'help.article.keyboard-shortcuts.planner.body':
    '某一天的每个停留点、备注和交通都有一个排序手柄。当手柄获得焦点时：',
  'help.article.keyboard-shortcuts.planner.lift':
    '拿起条目，并在拿着时把它放到它所在的那一天。Enter 的作用相同。',
  'help.article.keyboard-shortcuts.planner.move':
    '在行程中上下移动，或在各天之间移动所拿的条目。',
  'help.article.keyboard-shortcuts.planner.putback': '把所拿的条目放回原处。',
  'help.article.keyboard-shortcuts.planner.escape':
    '没有拿着任何东西时，先停止在地图上放置图钉，再清除选择。',
  'help.article.keyboard-shortcuts.map.heading': '地图及其列表',
  'help.article.keyboard-shortcuts.map.list':
    '在地图集中，国家列表只占一个 Tab 停靠位。当列表中的某个国家获得焦点时：',
  'help.article.keyboard-shortcuts.map.arrows':
    '在列表中上下移动，每次一个国家。',
  'help.article.keyboard-shortcuts.map.page':
    '向上移动五个国家。Page Down 向下移动五个。',
  'help.article.keyboard-shortcuts.map.home':
    '前往第一个国家。End 前往最后一个。',
  'help.article.keyboard-shortcuts.map.type':
    '输入国家名称的开头即可跳转到该国家。',
  'help.article.keyboard-shortcuts.map.bars':
    '地图上方的类别筛选和地图的控件都是工具栏。当其中某个按钮获得焦点时：',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    '在按钮之间移动：沿着筛选栏，或在控件中上下移动。',
  'help.article.keyboard-shortcuts.map.bars.ends':
    '前往第一个按钮。End 前往最后一个。',
  'help.article.getting-started.next.shortcuts.label': '键盘快捷键',
  'help.article.getting-started.next.shortcuts.description':
    '了解哪些按键可以替你输入、移动和浏览。',
  'help.article.plans-and-billing.title': '套餐与账单',
  'help.article.plans-and-billing.summary':
    '查看工作区的套餐和限额，更换套餐，并管理付款。',
  'help.article.plans-and-billing.intro':
    '套餐属于工作区，而不是个人。这些都在“设置”里的“账单”页面。',
  'help.article.plans-and-billing.read.heading': '查看套餐及其限额',
  'help.article.plans-and-billing.read.body':
    '页面顶部写明当前套餐，以及它是续订还是到期。下方的用量显示工作区已用掉每项限额的多少：成员、行程、存储空间和地点。',
  'help.article.plans-and-billing.read.live':
    '用量是实时统计的，并遵循当前生效的套餐。额度用完时，以及套餐没有限额时，计量条都会说明。',
  'help.article.plans-and-billing.read.role.title': '只有所有者和管理员能更改',
  'help.article.plans-and-billing.read.role.body':
    '如果你是工作区成员，可以查看“账单”页面，但不能更改。',
  'help.article.plans-and-billing.change.heading': '更换套餐',
  'help.article.plans-and-billing.change.interval.title': '选择按月或按年',
  'help.article.plans-and-billing.change.interval.detail':
    '使用套餐上方的“计费周期”开关。',
  'help.article.plans-and-billing.change.members.title': '设置成员数',
  'help.article.plans-and-billing.change.members.detail':
    '按成员计费的套餐要先选成员数，不能少于工作区里已有的人数。',
  'help.article.plans-and-billing.change.choose.title': '选择套餐',
  'help.article.plans-and-billing.change.choose.detail':
    '点击你想要的套餐上的按钮。视更改而定，你会前往 Polar 付款，或者更改直接生效并回到这里。',
  'help.article.plans-and-billing.change.confirm':
    '随后页面会确认新套餐，或说明更改已安排及生效日期。如果仍在等待，请使用“刷新”。',
  'help.article.plans-and-billing.change.code':
    '有优惠码？打开套餐上方的“有促销码吗？”并输入。它从下次续订起生效。',
  'help.article.plans-and-billing.pay.heading': '管理付款',
  'help.article.plans-and-billing.pay.body':
    '“管理账单”会打开我们的支付服务商 Polar 的账单门户。银行卡、账单地址和收据都在那里管理，取消订阅也是。',
  'help.article.plans-and-billing.pay.none':
    '工作区选择付费套餐之前没有账单档案，“管理账单”处于关闭状态。选择付费套餐后会创建档案。',
  'help.article.plans-and-billing.pay.orders':
    '页面更下方的“订单”按从新到旧列出工作区的订单。',
  'help.article.plans-and-billing.pay.failed':
    '如果上一次付款没有成功，顶部的套餐区块会说明。请在门户里更新银行卡。',
  'help.article.getting-started.next.billing.label': '套餐与账单',
  'help.article.getting-started.next.billing.description':
    '查看套餐和限额，更换套餐，并管理付款。',
} satisfies TranslationOf<typeof En>

export default messages
