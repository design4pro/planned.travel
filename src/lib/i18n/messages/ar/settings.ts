/**
 * Everything the settings module says, in Arabic.
 *
 * Made from `../en/settings.ts` and from nothing else. `docs/SPEC.md` §1 and
 * §8.9 forbid deriving a catalogue from the reference project's AGPL
 * translations, so every sentence here was written against our English source.
 *
 * **Six branches.** `Intl.PluralRules` reports zero, one, two, few, many and
 * other for `ar`, and `__tests__/parity.test.ts` requires all six. The forms
 * follow Arabic number agreement: 1 takes the singular, 2 the dual, 3–10 the
 * broken plural, 11–99 the accusative singular and 100 upwards the singular
 * again. `one` and `two` therefore drop the numeral placeholder, and the gate
 * compares the union of placeholders across the branches rather than each
 * branch on its own.
 *
 * **A plan's name is a word, not a mark.** `billing.plan.<id>.name` is
 * translated like any other noun here, because the id — `free`, `solo`, `crew`
 * — is what `src/lib/plans.ts`, Polar and the invoice carry, and no reader ever
 * sees it. `Polar` and `PDF` stay as they are: one is a company, the other a
 * format.
 *
 * **A language is never named in English**, and never named here either: all
 * twenty-three come from the frozen registry in `src/lib/i18n/locales.ts`, so no
 * key below spells one. Currency *names* are translated; the ISO code beside
 * them is derived in the route.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'سجل الإصدارات',
  'nav.releases.hint': 'اكتشف التحسينات',
  'releases.title': 'سجل الإصدارات',
  'releases.description': 'التحسينات والإصلاحات التي أُطلقت في planned.travel.',
  'releases.version': 'الإصدار {version}',
  'releases.shipped': 'صدر في {date}',
  'releases.updated': 'حُدثت الملاحظات في {date}',
  'releases.features': 'التحسينات',
  'releases.fixes': 'الإصلاحات',
  'releases.empty.title': 'لا توجد ملاحظات إصدار بعد',
  'releases.empty.body': 'ستظهر هنا التحسينات والإصلاحات المنشورة.',
  'releases.error': 'تعذر تحميل سجل الإصدارات. حاول مجددًا.',
  'releases.olderError':
    'تعذر تحميل الإصدارات الأقدم. ما زالت قائمتك الحالية متاحة.',
  'releases.retry': 'إعادة المحاولة',
  'releases.loading': 'جارٍ تحميل سجل الإصدارات…',
  'releases.older': 'عرض الإصدارات الأقدم',
  'releases.fallback': 'هذه الملاحظات متاحة باللغة الإنجليزية.',
  'releases.loaded': {
    zero: 'لم تُحمّل إصدارات أقدم ({value}).',
    one: 'حُمّل إصدار أقدم واحد ({value}).',
    two: 'حُمّل إصداران أقدم ({value}).',
    few: 'حُمّلت {value} إصدارات أقدم.',
    many: 'حُمّل {value} إصدارًا أقدم.',
    other: 'حُمّل {value} إصدار أقدم.',
  },

  'workspace.invite.invite': 'دعوة',
  'workspace.invite.resend': 'إعادة الإرسال',
  'workspace.invite.revoke': 'إلغاء',
  'workspace.invite.confirm': 'إلغاء الدعوة',
  'workspace.invite.expired': 'منتهية الصلاحية',
  'workspace.invite.by': 'دعوة من {name}',
  'workspace.invite.sent': 'تم إرسال الدعوة',
  'workspace.invite.revoked': 'تم إلغاء الدعوة',
  'workspace.invite.delivery':
    'تم حفظ الدعوة، لكن تعذر إرسال البريد. أعد الإرسال للمحاولة مجددًا.',
  'workspace.invite.duplicate': 'توجد دعوة معلقة بالفعل. أعد إرسالها.',
  'workspace.invite.existing': 'هذا الشخص عضو بالفعل في مساحة العمل.',
  'workspace.invite.failed': 'الدعوة غير متاحة. حدّث القائمة وحاول مجددًا.',
  'workspace.invite.reload': 'تحديث الدعوات',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'الحساب',
  'page.title': 'الإعدادات',
  'page.description': 'كل ما يتعلق بك وبمساحة عملك وبطريقة عمل planned.travel',
  'page.error': 'لم تُحمّل الإعدادات',

  'nav.label': 'أقسام الإعدادات',
  'nav.profile': 'الملف الشخصي',
  'nav.profile.hint': 'أنت، وكيف تُقرأ التواريخ والمبالغ',
  'nav.language': 'اللغة',
  'nav.language.hint': 'اللغة التي تتحدث بها كل الشاشات',
  'nav.appearance': 'المظهر',
  'nav.appearance.hint': 'الثيم والحركة والخريطة',
  'nav.security': 'الأمان',
  'nav.security.hint': 'كلمة المرور والتحقق ومفاتيح المرور',
  'nav.notifications': 'الإشعارات',
  'nav.notifications.hint': 'صندوق الوارد والبريد والهاتف',
  'nav.workspace': 'مساحة العمل',
  'nav.workspace.hint': 'الأعضاء والإعدادات المشتركة',
  'nav.admin': 'لوحة مساحة العمل',
  'nav.admin.hint': 'الأعضاء والدعوات والنشاط الأخير',
  'nav.billing': 'الفواتير',
  'nav.billing.hint': 'الخطة والمقاعد والإيصالات',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'حفظ التغييرات',
  'error.retryBody': 'لم يُفقد شيء. تحقق من اتصالك ثم أعد المحاولة.',
  'role.owner': 'المالك',
  'role.admin': 'مسؤول',
  'role.member': 'عضو',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'إعداد مساحة العمل — {value}',
  'regional.currency.AUD': 'الدولار الأسترالي',
  'regional.currency.CAD': 'الدولار الكندي',
  'regional.currency.CHF': 'الفرنك السويسري',
  'regional.currency.EUR': 'اليورو',
  'regional.currency.GBP': 'الجنيه الإسترليني',
  'regional.currency.JPY': 'الين الياباني',
  'regional.currency.PLN': 'الزلوتي البولندي',
  'regional.currency.SEK': 'الكرونة السويدية',
  'regional.currency.USD': 'الدولار الأمريكي',
  'regional.distance.metric': 'الكيلومترات',
  'regional.distance.imperial': 'الأميال',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'لم يُحمّل ملفك الشخصي',
  'profile.account.title': 'حسابك',
  'profile.account.description':
    'اسمك وبريدك يأتيان من الحساب الذي تسجّل الدخول به.',
  'profile.email.verified': 'البريد مُوثَّق',
  'profile.email.unverified': 'البريد غير مُوثَّق',
  'profile.twoFactor.on': 'التحقق بخطوتين مُفعَّل',
  'profile.figure.workspace': 'مساحة العمل',
  'profile.figure.role': 'الدور',
  'profile.figure.joined': 'عضو منذ',
  'profile.figure.joinedUnknown': 'غير مسجّل',
  'profile.regional.title': 'التواريخ والمبالغ والوحدات',
  'profile.regional.description':
    'هذه تتجاوز إعدادات مساحة العمل من أجلك وحدك. اترك أيًّا منها على الإعداد الافتراضي ليتبع مساحة العمل.',
  'profile.regional.saving': 'جارٍ حفظ تفضيلاتك',
  'profile.regional.saved': 'حُفظت تفضيلاتك',
  'profile.regional.saveFailed': 'لم تُحفظ تفضيلاتك',
  'profile.language.label': 'اللغة',
  'profile.language.hint': 'تُختار في شاشة خاصة بها، حيث كل لغة مكتوبة بحروفها.',
  'profile.language.action': 'تغيير',
  'profile.timezone.label': 'المنطقة الزمنية',
  'profile.timezone.hint': 'مواعيد المغادرة والوصول تُعرض وفق هذه المنطقة.',
  'profile.currency.label': 'العملة',
  'profile.currency.hint':
    'الرحلات الجديدة تبدأ بهذه العملة، ويمكن لكل رحلة تجاوزها.',
  'profile.dateFormat.label': 'تنسيق التاريخ',
  'profile.weekStart.label': 'يبدأ الأسبوع يوم',
  'profile.weekStart.hint':
    'ينطبق على كل التقاويم، بما فيها شبكة سنة الإجازات.',
  'profile.distance.label': 'المسافة',

  /* --------------------------------------------------------------- language */
  'language.error': 'لم تُحمّل إعدادات لغتك',
  'language.section.title': 'اللغة',
  'language.section.description':
    'كل شاشة وكل زر وكل تاريخ يُقرأ باللغة التي تختارها هنا — ثلاث وعشرون لغة، كل واحدة مكتوبة بحروفها.',
  'language.label': 'اختر لغة',
  'language.followWorkspace': 'اتبع مساحة العمل',
  'language.state.yours': 'لغتك',
  'language.state.workspace': 'من مساحة العمل',
  'language.state.hint.override':
    'اختيارك الخاص. ينطبق عليك وحدك، على كل جهاز تسجّل منه الدخول.',
  'language.state.hint.workspace':
    'ليست لك لغة خاصة، فأنت تقرأ بما ضُبطت عليه مساحة العمل. ويمكن لمالكها أو أحد مسؤوليها تغيير ذلك من قسم مساحة العمل.',
  'language.saved': 'planned.travel يتحدث الآن {language}',
  'language.saveFailed': 'لم تتغير لغتك',
  'language.saveFailedBody':
    'لم يُفقد شيء وما زلت تقرأ {language}. تحقق من اتصالك ثم اختر مرة أخرى.',
  'language.reload.title': 'لغتك محفوظة',
  'language.reload.body':
    'لم تتمكن هذه الصفحة من إكمال التحويل إلى {language}. أعد تحميلها لتقرأ المنتج بلغتك الجديدة.',
  'language.sample.title': 'كيف تُقرأ التواريخ والأرقام',
  'language.sample.description':
    'القيم الثلاث نفسها، مكتوبة كما تكتبها هذه اللغة.',
  'language.sample.date': 'تاريخ',
  'language.sample.number': 'رقم',
  'language.sample.money': 'مبلغ',
  'language.legal':
    'الشروط وإشعار الخصوصية منشوران بالإنجليزية فقط. وكل ما عدا ذلك في المنتج مترجم.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'التخطيط',
  'appearance.layout.label': 'تخطيط عريض',
  'appearance.layout.hint':
    'استخدم عرض التطبيق بالكامل وحاذِ أدوات لوحة المعلومات مع الرحلة القادمة. يُحفظ في هذا المتصفح فقط.',
  'appearance.error': 'لم يُحمّل المظهر',
  'appearance.theme.title': 'الثيم',
  'appearance.theme.description':
    'الثيمان مُصمَّمان، لا أحدهما مقلوب عن الآخر. اختر الأيسر على عينك.',
  'appearance.theme.light': 'فاتح',
  'appearance.theme.lightHint': 'ورق دافئ، طول اليوم',
  'appearance.theme.dark': 'داكن',
  'appearance.theme.darkHint': 'فحمي دافئ، لا أسود أبدًا',
  'appearance.theme.system': 'النظام',
  'appearance.theme.systemHint': 'يتبع الجهاز',
  'appearance.theme.showing': 'المعروض الآن هو اللوح {palette}.',
  'appearance.theme.showingSystem':
    'المعروض الآن هو اللوح {palette}، تبعًا لجهازك.',
  'appearance.palette.light': 'الفاتح',
  'appearance.palette.dark': 'الداكن',
  'appearance.motion.title': 'الحركة والخرائط',
  'appearance.motion.label': 'تقليل الحركة',
  'appearance.motion.hint':
    'يقلّص حركات الدخول إلى تلاشٍ بسيط. وإعداد تقليل الحركة في نظام تشغيلك يُحترم دائمًا كذلك.',
  'appearance.map.label': 'نمط الخريطة',
  'appearance.map.hint': 'الخريطة الأساسية في المخطط والأطلس.',
  'appearance.map.workspace': 'اتبع مساحة العمل',
  'appearance.map.workspaceHint': 'ما اختاره مالك مساحة العمل.',
  'appearance.map.auto': 'تلقائي',
  'appearance.map.autoHint': 'يتبع مظهرك الفاتح أو الداكن.',
  'appearance.map.paper': 'ورقي',
  'appearance.map.paperHint': 'دافئ وفاتح مهما كان المظهر الذي تستخدمه.',
  'appearance.map.charcoal': 'فحمي',
  'appearance.map.charcoalHint': 'دافئ وداكن مهما كان المظهر الذي تستخدمه.',
  'appearance.map.quiet': 'هادئ',
  'appearance.map.quietHint': 'بلا أسماء طرق، لتظهر دبابيسك أولًا.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'على شاشة مشتركة',
  'appearance.privacy.codesLabel': 'إخفاء رموز التأكيد حتى أطلبها',
  'appearance.privacy.codesHint':
    'تبقى مراجع الحجز وأرقام التأكيد مخفيّة في مكتب الحجوزات وفي التنقلات حتى تنقرها أو تلمسها، ثم تُخفى من جديد عندما تنتقل إلى غيرها. أما الأسعار فلا تُخفى أبداً.',
  'appearance.saveFailed': 'لم يُخزَّن ذلك التغيير',
  'appearance.saveFailedBody':
    'يظهر هنا، لكن الجهاز التالي الذي تسجّل منه الدخول لن يحمله.',

  /* --------------------------------------------------------------- security */
  'security.error': 'لم يُحمّل الأمان',
  'security.unverified.title': 'لم يُوثَّق بريدك الإلكتروني بعد',
  'security.unverified.body':
    'تُرسل روابط إعادة كلمة المرور ودعوات الرحلات إلى {email}. وتوثيقه هو ما يُثبت أن العنوان لك.',
  'security.unverified.action': 'أعد إرسال الرابط',
  'security.signin.title': 'تسجيل الدخول',
  'security.signin.description':
    'كيف تُثبت أنك أنت. التحقق بخطوتين ومفاتيح المرور أقوى من كلمة المرور وحدها.',
  'security.email.label': 'البريد الإلكتروني',
  'security.email.verified': 'مُوثَّق',
  'security.email.unverified': 'غير مُوثَّق',
  'security.password.label': 'كلمة المرور',
  'security.password.hint':
    'غيّرها متى شئت — سيصلك رابط لمرة واحدة بدلًا من أن نسألك عن القديمة.',
  'security.password.action': 'تغيير كلمة المرور',
  'security.twoFactor.label': 'التحقق بخطوتين',
  'security.twoFactor.onHint':
    'يُطلب رمز من تطبيق المصادقة عند تسجيل الدخول بالبريد الإلكتروني وكلمة المرور، إلا إذا اخترت الوثوق بهذا المتصفح.',
  'security.twoFactor.offHint':
    'أضف رمزًا من ستة أرقام من تطبيق مصادقة فوق كلمة مرورك.',
  'security.twoFactor.on': 'مُفعَّل',
  'security.twoFactor.off': 'مُعطَّل',
  'security.twoFactor.manage': 'إدارة',
  'security.twoFactor.enable': 'تفعيل',
  'security.passkeys.label': 'مفاتيح المرور',
  'security.passkeys.hint':
    'سجّل الدخول ببصمة إصبعك أو وجهك أو بمفتاح أمان بدلًا من كتابة أي شيء.',
  'security.passkeys.action': 'إدارة مفاتيح المرور',
  'security.session.title': 'هذه الجلسة',
  'security.session.description': 'المتصفح الذي تقرأ فيه هذا.',
  'security.session.label': 'مسجَّل الدخول باسم',
  'security.session.expires': 'تنتهي في {date}',
  'security.session.expiresSoon': 'قريبًا',
  'security.session.noExpiry': 'لا تاريخ انتهاء مسجّل',
  'security.signOut.label': 'تسجيل الخروج',
  'security.signOut.hint':
    'ينهي هذه الجلسة ويعيدك إلى صفحة الدخول. وتبقى أجهزتك الأخرى مسجَّلة.',
  'security.signOut.pending': 'جارٍ تسجيل الخروج',
  'security.signOut.failed': 'لم يتم تسجيل خروجك',
  'security.signOut.failedBody': 'تحقق من اتصالك ثم حاول مرة أخرى.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'لم تُحمّل إعدادات الإشعارات',
  'notifications.title': 'الإشعارات',
  'notifications.description':
    'كل مفتاح ينطبق عليك وحدك. وإيقاف أحدها لا يمنع الحدث من الوقوع — بل يمنعنا فقط من إخبارك به.',
  'notifications.caption': 'أي الإشعارات يصل إلى كل قناة',
  'notifications.event': 'الحدث',
  'notifications.switch': '{event} عبر {channel}',
  'notifications.saveFailed': 'لم يُحفظ ذلك التفضيل',
  'notifications.saveFailedBody':
    'أُعيد المفتاح إلى موضعه. تحقق من اتصالك ثم أعد المحاولة.',
  'notifications.channel.in_app': 'في التطبيق',
  'notifications.channel.in_app.hint': 'الجرس في الشريط العلوي',
  'notifications.channel.email': 'البريد',
  'notifications.channel.email.hint': 'يُرسل إلى عنوان دخولك',
  'notifications.channel.push': 'إشعار فوري',
  'notifications.channel.push.hint': 'على الأجهزة التي سمحت لها بذلك',
  'notifications.event.trip.invited': 'دعوات الرحلات',
  'notifications.event.trip.invited.hint': 'شخص يضيفك إلى رحلة يخطط لها.',
  'notifications.event.trip.updated': 'تغييرات الخطة',
  'notifications.event.trip.updated.hint':
    'يوم أو محطة أو تاريخ يتغير في رحلة أنت فيها.',
  'notifications.event.trip.starting_soon': 'تنبيهات المغادرة',
  'notifications.event.trip.starting_soon.hint':
    'تنبيه في الأيام التي تسبق بداية الرحلة.',
  'notifications.event.reservation.reminder': 'تنبيهات الحجز',
  'notifications.event.reservation.reminder.hint':
    'إقامة أو طاولة أو تذكرة على الأبواب.',
  'notifications.event.expense.added': 'مصاريف جديدة',
  'notifications.event.expense.added.hint':
    'شخص يسجّل مبلغًا صُرف في رحلة مشتركة.',
  'notifications.event.expense.settled': 'الأرصدة المسوّاة',
  'notifications.event.expense.settled.hint': 'رصيد كنت طرفًا فيه تم سداده.',
  'notifications.event.list.assigned': 'العناصر المسندة',
  'notifications.event.list.assigned.hint':
    'عنصر في قائمة حزم أو قائمة مهام يصبح من نصيبك.',
  'notifications.event.collab.message': 'محادثة الرحلة',
  'notifications.event.collab.message.hint': 'رسائل جديدة في رحلة تسافر فيها.',
  'notifications.event.organization.invited': 'دعوات مساحة العمل',
  'notifications.event.organization.invited.hint': 'تُدعى إلى مساحة عمل.',

  'notifications.event.billing.plan_changed': 'تغييرات الاشتراك',
  'notifications.event.billing.plan_changed.hint':
    'انتقال مساحة عملك إلى خطة أخرى.',
  'notifications.event.billing.invoice_paid': 'إيصالات الدفع',
  'notifications.event.billing.invoice_paid.hint':
    'دفع فاتورة خاصة بمساحة عملك.',
  'notifications.event.billing.payment_failed': 'مشكلات الدفع',
  'notifications.event.billing.payment_failed.hint':
    'تعذّر خصم مبلغ من مساحة عملك.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'لم تُحمّل مساحة العمل',
  'workspace.summary.description': 'خطة {plan} · أُنشئت في {date}',
  'workspace.summary.createdRecently': 'حديثًا',
  'workspace.summary.billingAction': 'الخطة والفواتير',
  'workspace.seats.label': 'المقاعد المستخدمة',
  'workspace.seats.value': '{used} من {limit}',
  'workspace.seats.note':
    'الدعوات المعلّقة تُحسب من مقاعدك، فلا يمكن لمساحة عمل أن تتجاوز ما تدفع ثمنه خطتها.',
  'workspace.seatsFull.title': 'كل مقاعد هذه الخطة مشغولة',
  'workspace.seatsFull.body':
    '{members} و{invitations} يشغلون المقاعد {limit} كلها.',
  'workspace.seatsFull.action': 'أضف مقاعد',
  'workspace.members.count': {
    zero: '{value} عضو',
    one: 'عضو واحد',
    two: 'عضوان',
    few: '{value} أعضاء',
    many: '{value} عضوًا',
    other: '{value} عضو',
  },
  'workspace.invitations.count': {
    zero: '{value} دعوة معلّقة',
    one: 'دعوة معلّقة واحدة',
    two: 'دعوتان معلّقتان',
    few: '{value} دعوات معلّقة',
    many: '{value} دعوة معلّقة',
    other: '{value} دعوة معلّقة',
  },
  'workspace.members.title': 'الأعضاء',
  'workspace.members.description':
    'كل من يمكنه رؤية الرحلات والمصاريف والملفات في مساحة العمل هذه.',
  'workspace.members.tableLabel': 'أعضاء مساحة العمل هذه',
  'workspace.members.person': 'الشخص',
  'workspace.members.role': 'الدور',
  'workspace.members.joined': 'تاريخ الانضمام',
  'workspace.invitations.title': 'الدعوات',
  'workspace.invitations.description': 'من دُعي ولم ينضم بعد.',
  'workspace.invitations.emptyTitle': 'لا دعوات معلّقة',
  'workspace.invitations.emptyBody': 'كل من دُعي إلى مساحة العمل هذه انضم فعلًا.',
  'workspace.invitations.expires': 'تنتهي في {date}',
  'workspace.invitations.expiresSoon': 'قريبًا',
  'workspace.defaults.title': 'الإعدادات المشتركة',
  'workspace.defaults.description':
    'ما تبدأ به رحلة جديدة وعضو جديد. ويمكن لأي شخص تجاوزها لنفسه من ملفه الشخصي.',
  'workspace.defaults.readOnly': 'للقراءة فقط',
  'workspace.defaults.saving': 'جارٍ حفظ إعدادات مساحة العمل',
  'workspace.defaults.saved': 'حُفظت إعدادات مساحة العمل',
  'workspace.defaults.saveFailed': 'لم تُحفظ إعدادات مساحة العمل',
  'workspace.defaults.saveFailedBody':
    'المالك أو المسؤول وحده يغيّرها. تحقق من اتصالك ثم أعد المحاولة.',
  'workspace.currency.label': 'العملة الافتراضية',
  'workspace.currency.hint': 'ميزانيات الرحلات الجديدة تُحسب بها.',
  'workspace.language.label': 'اللغة',
  'workspace.language.hint': 'ما يقرأه عضو لم يختر لغة خاصة به.',
  'workspace.timezone.label': 'المنطقة الزمنية',
  'workspace.dateFormat.label': 'تنسيق التاريخ',
  'workspace.weekStart.label': 'يبدأ الأسبوع يوم',
  'workspace.distance.label': 'المسافة',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'لم تُحمّل الفواتير',
  'billing.loading': 'جارٍ تحميل الخطة وإيصالاتها',
  'billing.status.none': 'لا اشتراك',
  'billing.status.trialing': 'فترة تجريبية',
  'billing.status.active': 'نشط',
  'billing.status.past_due': 'فشل الدفع',
  'billing.status.unpaid': 'غير مدفوع',
  'billing.status.paused': 'موقوف مؤقتًا',
  'billing.status.canceled': 'ملغى',
  'billing.status.incomplete': 'غير مكتمل',
  'billing.status.incomplete_expired': 'منتهي',

  'billing.return.pending': 'جارٍ التحقق من تغيير الخطة',
  'billing.return.checking': 'جارٍ التحقق من حالة الفوترة',
  'billing.return.confirmed': 'تم تأكيد الخطة',
  'billing.return.scheduled': 'تمت جدولة تغيير الخطة',
  'billing.return.delayed': 'يستغرق التأكيد وقتًا أطول',
  'billing.return.body':
    'حدّث الصفحة للتحقق مجددًا. إذا ظل التغيير غير مؤكد، فتواصل مع الدعم.',
  'billing.return.scheduledBody':
    'يسري التغيير في {date}. تظل خطتك الحالية سارية حتى ذلك الحين. لا يؤكد ذلك تغييرات عدد المقاعد.',

  'billing.checkout.cancelledTitle': 'أُلغيت عملية الدفع',
  'billing.checkout.cancelledBody': 'لم يُخصم شيء ولم تتغير خطتك.',
  'billing.portal.backTitle': 'عودة من Polar',
  'billing.portal.backBody':
    'كل ما غيّرته هناك يصل إلى هنا بمجرد أن يؤكده Polar.',
  'billing.refresh': 'تحديث',
  'billing.readOnly.title': 'أنت عضو في مساحة العمل هذه',
  'billing.readOnly.body':
    'المالك أو المسؤول وحده يغيّر الاشتراك. وكل ما تحته للقراءة فقط بالنسبة لك.',

  'billing.hero.label': 'الخطة الحالية',
  'billing.hero.endsAtPeriod': 'تنتهي بنهاية الفترة',
  'billing.hero.perYear': '/ سنة',
  'billing.hero.perMonth': '/ شهر',
  'billing.hero.freeAllowance': '{trips} رحلات، مسافر واحد',
  'billing.hero.perSeatLine': '{seats} أعضاء × {price}',
  'billing.hero.singleTraveller': 'مسافر واحد',
  'billing.price.free': 'مجانًا',
  'billing.provider.opening': 'جارٍ فتح Polar',
  'billing.renewal.trialEndsToday':
    'تنتهي فترتك التجريبية اليوم، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
  'billing.renewal.trialEndsIn': {
    zero: 'تنتهي فترتك التجريبية بعد {value} يوم، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
    one: 'تنتهي فترتك التجريبية غدًا، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
    two: 'تنتهي فترتك التجريبية بعد يومين، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
    few: 'تنتهي فترتك التجريبية بعد {value} أيام، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
    many: 'تنتهي فترتك التجريبية بعد {value} يومًا، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
    other:
      'تنتهي فترتك التجريبية بعد {value} يوم، وسيأتي أول خصم إلا إذا ألغيت قبل ذلك.',
  },
  'billing.renewal.trialEnded': 'انتهت فترتك التجريبية.',
  'billing.renewal.endsNoDate': 'هذه الخطة مضبوطة على الانتهاء ولن تُجدَّد.',
  'billing.renewal.endsOn':
    'تنتهي هذه الخطة في {date}. لا يُحذف شيء — الوحدات المدفوعة تُقفل فقط.',
  'billing.renewal.pastDue':
    'لم تنجح الدفعة الأخيرة. حدّث بطاقتك لتجنّب فقدان الوحدات المدفوعة.',
  'billing.renewal.unpaid': 'هذا الاشتراك غير مدفوع، والوحدات المدفوعة مقفلة.',
  'billing.renewal.paused':
    'هذا الاشتراك موقوف مؤقتًا. استأنفه متى استعدت للسفر.',
  'billing.renewal.lapsed': 'اختر خطة أدناه لتفتح الحجوزات واليوميات مرة أخرى.',
  'billing.renewal.incomplete': 'ما زال Polar ينتظر تأكيد هذه الدفعة.',
  'billing.renewal.free': 'رحلتان في وقت واحد، على حسابنا. ارتقِ متى ضاقت بك.',
  'billing.renewal.auto': 'يُجدَّد تلقائيًا.',
  'billing.renewal.renewsOn': 'يُجدَّد في {date}.',

  'billing.usage.title': 'الاستخدام',
  'billing.usage.description':
    'يُحسب مباشرةً، فلا يكون المؤشر قديمًا أبدًا. والحدود تتبع الخطة السارية الآن.',
  'billing.quota.seats': 'الأعضاء',
  'billing.quota.trips': 'الرحلات',
  'billing.quota.storageBytes': 'المساحة',
  'billing.quota.unlimited': 'بلا حدود',
  'billing.quota.places': 'الأماكن',
  'billing.quota.placesHint': 'عبر جميع الرحلات في مساحة العمل هذه',
  'billing.quota.exhausted.places': 'تم استنفاد الحصة المخصصة للأماكن',
  'billing.quota.over.places': 'تم تجاوز حد الأماكن بمقدار {value}',
  'billing.quota.noLimit': 'لا حد على هذه الخطة',
  'billing.quota.used': '{quota} المستخدمة',
  'billing.quota.value': '{used} من {limit}',
  'billing.quota.over.seats': {
    zero: 'تجاوزت حد هذه الخطة بـ {value} مقعد',
    one: 'تجاوزت حد هذه الخطة بمقعد واحد',
    two: 'تجاوزت حد هذه الخطة بمقعدين',
    few: 'تجاوزت حد هذه الخطة بـ {value} مقاعد',
    many: 'تجاوزت حد هذه الخطة بـ {value} مقعدًا',
    other: 'تجاوزت حد هذه الخطة بـ {value} مقعد',
  },
  'billing.quota.over.trips': {
    zero: 'تجاوزت حد هذه الخطة بـ {value} خانة رحلة',
    one: 'تجاوزت حد هذه الخطة بخانة رحلة واحدة',
    two: 'تجاوزت حد هذه الخطة بخانتي رحلة',
    few: 'تجاوزت حد هذه الخطة بـ {value} خانات رحلة',
    many: 'تجاوزت حد هذه الخطة بـ {value} خانة رحلة',
    other: 'تجاوزت حد هذه الخطة بـ {value} خانة رحلة',
  },
  'billing.quota.over.storage': 'تجاوزت حد هذه الخطة بمقدار {value}',
  'billing.quota.exhausted.seats': 'كل مقاعد هذه الخطة مشغولة',
  'billing.quota.exhausted.trips': 'كل خانات الرحلات في هذه الخطة مستخدمة',
  'billing.quota.exhausted.storage': 'مساحة هذه الخطة ممتلئة',
  'billing.quota.left': 'بقي {value}',

  'billing.plans.title': 'الخطط',
  'billing.plans.description':
    'غيّر الخطة متى شئت. الترقيات تُحسب بالتناسب مع اليوم، والتخفيض ينتظر انتهاء الفترة التي دفعت ثمنها.',
  'billing.interval.label': 'دورة الفاتورة',
  'billing.interval.monthly': 'شهريًا',
  'billing.interval.yearly': 'سنويًا',
  'billing.plan.free.name': 'مجانية',
  'billing.plan.free.tagline': 'خطّط لرحلتيك القادمتين',
  'billing.plan.free.feature.trips': 'رحلتان في وقت واحد وما يصل إلى 150 مكانًا',
  'billing.plan.free.feature.itinerary': 'برنامج يوم بيوم وخريطة',
  'billing.plan.free.feature.lists': 'قوائم حزم وميزانيات بسيطة',
  'billing.plan.free.feature.atlas': 'خريطة العالم التي تتابع أين كنت',
  'billing.plan.solo.name': 'فردية',
  'billing.plan.solo.tagline': 'للمسافر الذي يخطط لكل شيء',
  'billing.plan.solo.feature.trips': 'رحلات وأماكن بلا حدود',
  'billing.plan.solo.feature.modules':
    'كل وحدات التخطيط — الحجوزات واليوميات والميزانيات والحزم',
  'billing.plan.solo.feature.storage': '5 غيغابايت للصور والمستندات',
  'billing.plan.solo.feature.export': 'تصدير إلى PDF وإلى التقويم',
  'billing.plan.crew.name': 'جماعية',
  'billing.plan.crew.tagline': 'للعائلات والأصدقاء والفرق الصغيرة',
  'billing.plan.crew.feature.members': 'حتى عشرة أعضاء، بفاتورة لكل شخص',
  'billing.plan.crew.feature.realtime': 'تعاون فوري بمؤشرات حيّة',
  'billing.plan.crew.feature.everything': 'رحلات وأماكن بلا حدود وكل الوحدات',
  'billing.plan.crew.feature.storage': 'مساحة مشتركة لصور الجميع ومستنداتهم',

  'billing.plan.current': 'الخطة الحالية',
  'billing.plan.currentBadge': 'الحالية',
  'billing.plan.popular': 'الأكثر اختيارًا',
  'billing.plan.switchYearly': 'التحويل إلى السنوي',
  'billing.plan.switchMonthly': 'التحويل إلى الشهري',
  'billing.plan.upgradeTo': 'الترقية إلى {plan}',
  'billing.plan.changeTo': 'التغيير إلى {plan}',
  'billing.plan.perMemberMonth': '/ عضو / شهر',
  'billing.plan.perMonth': '/ شهر',
  'billing.plan.alwaysFree': 'مجانية دائمًا، دون بطاقة',
  'billing.plan.billedYearly': '{amount} تُحصَّل سنويًا',
  'billing.plan.billedMonthly': '{amount} تُحصَّل شهريًا',
  'billing.plan.members': 'الأعضاء',
  'billing.plan.membersHint': 'غيّره متى شئت — والفاتورة تتبعه.',
  'billing.plan.seatOption': {
    zero: '{value} عضو',
    one: 'عضو واحد',
    two: 'عضوان',
    few: '{value} أعضاء',
    many: '{value} عضوًا',
    other: '{value} عضو',
  },

  'billing.invoices.number': 'الفاتورة',
  'billing.invoices.date': 'التاريخ',
  'billing.invoices.amount': 'المبلغ',
  'billing.invoices.status': 'الحالة',
  'billing.invoice.paid': 'مدفوعة',
  'billing.invoice.draft': 'مسودة',
  'billing.invoice.void': 'ملغاة',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'رفض مزوّد الدفع هذا الطلب. أعد المحاولة بعد لحظة.',
  'billing.failure.reference': 'رقم مرجعي للدعم: {reference}',
  'billing.failure.forbidden':
    'دورك لا يسمح بذلك في فوترة مساحة العمل هذه. اطلب من مالك أو مسؤول.',
  'billing.failure.providerRefused':
    'لم يقبل Polar هذا التغيير. قارن عدد المقاعد بأعضائك ثم أعد المحاولة أو استخدم بوابة الفوترة.',
  'billing.failure.rateLimited':
    'Polar مشغول الآن. لم يتغير شيء. أعد المحاولة بعد دقيقة.',
  'billing.failure.notConnected':
    'الفوترة غير متصلة بعد في هذا النشر، لذا لم يتغير شيء. تواصل مع الدعم.',
  'billing.failure.orderNotInvoiceable':
    'لا يستطيع Polar إصدار فاتورة لهذا الطلب. إن كان اسم الفوترة أو عنوانها مفقودًا فأضفهما في بوابة الفوترة وأعد المحاولة، وإلا فتواصل مع الدعم.',
  'billing.discount.toggle': 'هل لديك رمز ترويجي؟',
  'billing.discount.label': 'الرمز الترويجي',
  'billing.discount.hint': 'يُطبَّق على الخطة التي تختارها لاحقًا.',
  'billing.discount.hintCurrent': 'طبِّقه على خطتك الحالية، أو اختر خطة أدناه.',
  'billing.discount.applyCurrent': 'تطبيق على الخطة الحالية',
  'billing.discount.applying': 'جارٍ تطبيق الرمز…',
  'billing.discount.invalidFormat': 'تتكون الرموز من 3 إلى 64 حرفًا ورقمًا.',
  'billing.discount.rejected.invalid':
    'هذا الرمز غير صالح. تحقّق منه وحاول مرة أخرى.',
  'billing.discount.rejected.rateLimited':
    'جرّبت رموزًا كثيرة جدًا. حاول مرة أخرى بعد ساعة.',
  'billing.discount.rejected.notApplicable':
    'هذا الرمز لا ينطبق على هذه الخطة.',
  'billing.discount.rejected.busy':
    'لا يمكن التحقق من الرموز الآن. حاول مرة أخرى بعد دقيقة.',
  'billing.discount.nextRenewal': 'يسري رمزك الترويجي بدءًا من التجديد التالي.',
  'billing.discount.appliedTitle': 'تم تطبيق الرمز الترويجي',
  'billing.hero.manage': 'إدارة الفواتير',
  'billing.hero.manageHint':
    'البطاقات وعنوان الفاتورة والرقم الضريبي والإيصالات والإلغاء كلها عند Polar، وهي من تُصدر الفاتورة.',
  'billing.hero.manageHintNone':
    'لا يوجد ملف فواتير بعد. اختيار خطة مدفوعة أدناه يُنشئ واحدًا، وبعدها تُفتح البوابة.',
  'billing.portal.opening': 'يجري فتح بوابة الفواتير',
  'billing.plan.notApplied': 'لم يُطبَّق هذا التغيير',
  'billing.plan.cancelInPortal': 'ألغِ من البوابة',
  'billing.plan.seatsOverMax': {
    zero: 'تضم مساحة العمل هذه {members} أعضاء، و{plan} تفوتر {max} على الأكثر. أزل {value} عضو قبل التبديل.',
    one: 'تضم مساحة العمل هذه {members} أعضاء، و{plan} تفوتر {max} على الأكثر. أزل عضوًا واحدًا قبل التبديل.',
    two: 'تضم مساحة العمل هذه {members} أعضاء، و{plan} تفوتر {max} على الأكثر. أزل عضوين قبل التبديل.',
    few: 'تضم مساحة العمل هذه {members} أعضاء، و{plan} تفوتر {max} على الأكثر. أزل {value} أعضاء قبل التبديل.',
    many: 'تضم مساحة العمل هذه {members} أعضاء، و{plan} تفوتر {max} على الأكثر. أزل {value} عضوًا قبل التبديل.',
    other:
      'تضم مساحة العمل هذه {members} أعضاء، و{plan} تفوتر {max} على الأكثر. أزل {value} عضو قبل التبديل.',
  },
  'billing.plan.seatsBelowMembers':
    'لديك {members} أعضاء. اختر هذا العدد من المقاعد على الأقل، فـ Polar ترفض اشتراكًا بمقاعد أقل من التعيينات.',
  'billing.orders.title': 'الطلبات',
  'billing.orders.description': 'كل طلب في مساحة العمل هذه، من الأحدث.',
  'billing.orders.receipts': 'كل الإيصالات',
  'billing.orders.unavailableTitle': 'الطلبات لا تُحمَّل',
  'billing.orders.unavailableBody':
    'لم تُجب Polar في الوقت المناسب عن السجل. كل ما فوق حديث، فأعد المحاولة بعد لحظة أو اقرأ السجل الكامل في بوابة الفواتير.',
  'billing.orders.emptyTitle': 'لا طلبات بعد',
  'billing.orders.emptyCustomer':
    'تظهر أول فاتورة هنا بمجرد انتهاء دورة فوترة.',
  'billing.orders.emptyNoCustomer':
    'لم تُحصَّل أي مبالغ من مساحة العمل هذه. اختر خطة مدفوعة وستتجمّع الفواتير هنا.',
  'billing.orders.tableLabel': 'سجل الطلبات',
  'billing.orders.document': 'مستند',
  'billing.orders.dateUnknown': 'تاريخ غير معروف',
  'billing.order.pending': 'قيد الانتظار',
  'billing.order.refunded': 'مُسترَدّ',
  'billing.order.partiallyRefunded': 'مُسترَدّ جزئيًا',
  'billing.order.noInvoiceDraft': 'لا فاتورة ما دام الطلب مسوّدة',
  'billing.order.preparing': 'قيد التحضير',
  'billing.order.renderingHint':
    'ما زالت Polar تُنشئ الفاتورة {number}. سيعود التنزيل بعد ثوانٍ.',
  'billing.order.fetching': 'يجري جلب الفاتورة',
  'billing.order.generating': 'تُحضّر Polar الفاتورة',
  'billing.order.pdfLabel': 'الفاتورة {number} بصيغة PDF',
  'billing.order.stillWritingTitle': 'ما زالت Polar تكتب تلك الفاتورة',
  'billing.order.stillWritingBody':
    'الفاتورة {number} قيد الإنشاء. سيعود التنزيل من تلقاء نفسه بعد ثوانٍ.',
  'billing.order.openFailed': 'لم تُفتح تلك الفاتورة',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'الحساب',
  'passkeys.page.title': 'مفاتيح المرور',
  'passkeys.page.description':
    'يتيح لك مفتاح المرور تسجيل الدخول ببصمة إصبعك أو وجهك أو بمفتاح أمان بدلًا من كتابة أي شيء.',
  'passkeys.page.back': 'العودة إلى الأمان',
  'passkeys.list.label': 'مفاتيح المرور الخاصة بك',
  'passkeys.add.action': 'إضافة مفتاح مرور',
  'passkeys.add.loading': 'في انتظار جهازك',
  'passkeys.add.added': 'تمت إضافة مفتاح المرور',
  'passkeys.add.dismissed': 'لم تتم إضافة أي مفتاح مرور',
  'passkeys.add.exists': 'يحتوي هذا الجهاز بالفعل على مفتاح مرور لحسابك',
  'passkeys.add.failed': 'لم تتم إضافة مفتاح المرور. حاول مرة أخرى.',
  'passkeys.add.stale':
    'حفاظًا على أمانك، تتطلب إدارة مفاتيح المرور تسجيل دخول حديثًا. عند اختيار «تسجيل الدخول مرة أخرى» سيتم تسجيل خروجك أولًا، ثم تنتقل إلى صفحة تسجيل الدخول.',
  'passkeys.error.sessionEnded':
    'انتهت جلستك. سجّل الدخول مرة أخرى لمتابعة إدارة مفاتيح المرور.',
  'passkeys.signInAgain': 'تسجيل الدخول مرة أخرى',
  'passkeys.add.limit':
    'وصلت إلى الحد الأقصى وهو {value} من مفاتيح المرور. احذف أحدها لتتمكن من إضافة مفتاح آخر.',
  'passkeys.add.unsupported':
    'لا يستطيع هذا المتصفح إنشاء مفاتيح مرور. جرّب متصفحًا أو جهازًا آخر.',
  'passkeys.empty.title': 'لا توجد مفاتيح مرور بعد',
  'passkeys.empty.body':
    'أضف مفتاحًا واحدًا لتسجّل الدخول ببصمة إصبعك أو وجهك أو بمفتاح أمان بدلًا من كتابة أي شيء.',
  'passkeys.row.fallbackName': 'مفتاح مرور · أُضيف في {date}',
  'passkeys.row.added': 'أُضيف في {date}',
  'passkeys.row.lastUsed': 'آخر استخدام: {date}',
  'passkeys.row.neverUsed': 'لم يُستخدم لتسجيل الدخول بعد',
  'passkeys.badge.synced': 'متزامن',
  'passkeys.badge.singleDevice': 'على جهاز واحد فقط',
  'passkeys.error.title': 'تعذّر تحميل مفاتيح المرور الخاصة بك',
  'passkeys.error.retry': 'حاول مرة أخرى',
  'passkeys.error.rateLimited':
    'محاولات كثيرة جدًا. حاول مرة أخرى بعد بضع دقائق.',
  'passkeys.error.generic': 'تحقق من اتصالك وحاول مرة أخرى.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'إعادة تسمية {name}',
  'passkeys.rename.fieldLabel': 'سمِّ مفتاح المرور هذا',
  'passkeys.rename.placeholder': 'سمّه، مثل هاتف العمل',
  'passkeys.rename.saving': 'جارٍ حفظ الاسم',
  'passkeys.rename.saved': 'تم حفظ الاسم',
  'passkeys.rename.cancel': 'إلغاء',
  'passkeys.rename.save': 'حفظ',
  'passkeys.rename.failed': 'لم يُحفظ الاسم. حاول مرة أخرى.',
  'passkeys.rename.missing':
    'لم يُحفظ الاسم. أعد تحميل الصفحة وتحقق من قائمة مفاتيح المرور.',
  'passkeys.rename.unknown':
    'تعذّر تأكيد الحفظ. أعد تحميل الصفحة وتحقق من قائمة مفاتيح المرور.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'إزالة {name}',
  'passkeys.delete.title': 'هل تريد إزالة مفتاح المرور هذا؟',
  'passkeys.delete.body':
    'لن تتمكن بعد الآن من تسجيل الدخول إلى هذا الحساب باستخدام {name}.',
  'passkeys.delete.password': 'كلمة المرور',
  'passkeys.delete.passwordHint': 'أدخل كلمة المرور للتأكيد.',
  'passkeys.delete.unnamed': 'مفتاح المرور هذا الذي لا يحمل اسمًا',
  'passkeys.delete.savedEntry':
    'قد يبقى مفتاح المرور محفوظًا على جهازك أو في مدير كلمات المرور.',
  'passkeys.delete.confirmOnly':
    'يمكنك الاستمرار في استخدام طرق تسجيل الدخول الأخرى التي أعددتها. تتطلب إزالة مفتاح المرور تسجيل دخول حديثًا. إذا كانت جلستك قديمة، فستحتاج إلى تسجيل الدخول مجددًا.',
  'passkeys.delete.impersonated':
    'لا يمكنك إزالة مفتاح مرور أثناء استخدام حساب آخر بالنيابة عن صاحبه.',
  'passkeys.delete.refreshed': 'مفتاح المرور هذا غير متاح. تم تحديث القائمة.',
  'passkeys.delete.unknown': 'تعذّر تأكيد الإزالة. حُدّثت قائمة مفاتيح المرور.',
  'passkeys.delete.confirm': 'إزالة مفتاح المرور',
  'passkeys.delete.cancel': 'إلغاء',
  'passkeys.delete.wrongPassword': 'كلمة المرور هذه غير صحيحة.',
  'passkeys.delete.stale':
    'حفاظًا على أمانك، تتطلب إزالة مفتاح المرور تسجيل دخول حديثًا. عند اختيار «تسجيل الدخول مرة أخرى» سيتم تسجيل خروجك أولًا، ثم تنتقل إلى صفحة تسجيل الدخول.',
  'passkeys.delete.removed': 'تمت إزالة مفتاح المرور',
  'passkeys.delete.failed': 'لم تتم إزالة مفتاح المرور. حاول مرة أخرى.',
  'passkeys.delete.removing': 'جارٍ إزالة مفتاح المرور',
  'passkeys.delete.passwordRequired':
    'أدخل كلمة المرور لإزالة مفتاح المرور هذا.',
  'workspace.departure.leave': 'مغادرة مساحة العمل',
  'workspace.departure.remove': 'إزالة العضو',
  'workspace.departure.title': 'إنهاء العضوية في {workspace}؟',
  'workspace.departure.body':
    'سيفقد {name} إمكانية الوصول إلى {workspace}. سيبقى حسابه والرحلات وسجلات التكاليف المحتفظ بها.',
  'workspace.departure.cancel': 'إلغاء',
  'workspace.departure.pending': 'جارٍ إنهاء العضوية…',
  'workspace.departure.lastOwner':
    'عيّن عضوًا آخر مالكًا قبل المغادرة أو إزالة هذا المالك.',
  'workspace.departure.notPermitted':
    'لا يسمح دورك الحالي بإزالة هذا العضو. حدّث قائمة الأعضاء قبل المحاولة مجددًا.',
  'workspace.departure.notFound': 'لم يعد هذا الشخص عضوًا في مساحة العمل هذه.',
  'workspace.departure.impersonated':
    'أوقف انتحال هوية المستخدم قبل تغيير العضوية في مساحة العمل.',
  'workspace.departure.failed':
    'تعذّر تأكيد النتيجة. أعد تحميل مساحة العمل قبل المحاولة مجددًا.',
  'workspace.departure.removed': 'تمت إزالة العضو',
  'workspace.departure.reload': 'إعادة تحميل مساحة العمل',
  'workspace.departure.activationFailed':
    'لقد غادرت مساحة العمل هذه. افتح مساحة العمل التالية للمتابعة.',
  'workspace.departure.recover': 'افتح مساحة العمل التالية',
  'twoFactor.back': 'العودة إلى الأمان',
  'twoFactor.title': 'المصادقة الثنائية',
  'twoFactor.description':
    'أضف خطوة ثانية عند تسجيل الدخول بالبريد الإلكتروني وكلمة المرور.',
  'twoFactor.error': 'تعذر تحميل إعدادات المصادقة الثنائية.',
  'twoFactor.steps.label': 'إعداد المصادقة الثنائية',
  'twoFactor.steps.password': 'أكد هويتك',
  'twoFactor.steps.key': 'أضف المفتاح إلى تطبيق المصادقة',
  'twoFactor.steps.confirm': 'أدخل رمزًا',
  'twoFactor.steps.state.done': 'مكتملة',
  'twoFactor.steps.state.current': 'الخطوة الحالية',
  'twoFactor.steps.state.todo': 'لم تبدأ',
  'twoFactor.password.label': 'كلمة مرورك',
  'twoFactor.password.hint': 'نطلبها مجددًا قبل تغيير طريقة تسجيل دخولك.',
  'twoFactor.password.submit': 'متابعة',
  'twoFactor.password.pending': 'جارٍ الإعداد',
  'twoFactor.password.invalid': 'كلمة المرور غير صحيحة.',
  'twoFactor.key.intro':
    'أضف هذا المفتاح الجديد إلى تطبيق المصادقة، ثم أكّد رمزًا. لن تتغير طريقة تسجيل الدخول الحالية حتى التأكيد.',
  'twoFactor.key.matrixLabel': 'رمز الإعداد. المفتاح نفسه متاح كنص',
  'twoFactor.key.matrixFailed':
    'تعذر إنشاء رمز لهذا المفتاح. أدخل مفتاح الإعداد في تطبيقك.',
  'twoFactor.key.label': 'مفتاح الإعداد',
  'twoFactor.key.copy': 'نسخ المفتاح',
  'twoFactor.key.copied': 'تم نسخ المفتاح',
  'twoFactor.key.copyFailed':
    'تعذر على المتصفح نسخ المفتاح. حدده وانسخه يدويًا.',
  'twoFactor.key.open': 'فتح في تطبيق المصادقة',
  'twoFactor.key.startOver': 'البدء من جديد',
  'twoFactor.key.startOverHint':
    'لن يؤدي إلغاء هذا الإعداد إلى تغيير طريقة تسجيل الدخول الحالية.',
  'twoFactor.key.next': 'أضفته',
  'twoFactor.code.label': 'الرمز من التطبيق',
  'twoFactor.code.submit': 'تفعيل المصادقة الثنائية',
  'twoFactor.code.pending': 'جارٍ التحقق',
  'twoFactor.code.invalid':
    'الرمز غير مطابق. تحقق من وقت هاتفك وأدخل أحدث رمز في التطبيق.',
  'twoFactor.rateLimited.title': 'محاولات كثيرة في وقت قصير',
  'twoFactor.rateLimited.password':
    'انتظر حتى يصبح هذا الإجراء متاحًا مجددًا، ثم أعد المحاولة. لم تُفقد البيانات التي أدخلتها.',
  'twoFactor.rateLimited.code':
    'انتظر حتى يصبح هذا الإجراء متاحًا مجددًا، ثم أعد المحاولة. لم تُفقد البيانات التي أدخلتها.',
  'twoFactor.codes.title': 'رموزك الاحتياطية',
  'twoFactor.codes.body':
    'يعمل كل رمز مرة واحدة إذا فقدت هاتفك. تظهر الآن فقط، لذا احفظها في مكان آمن.',
  'twoFactor.codes.copyAll': 'نسخ الكل',
  'twoFactor.codes.copied': 'تم نسخ الرموز الاحتياطية',
  'twoFactor.codes.download': 'تنزيل كملف نصي',
  'twoFactor.codes.copyFailed':
    'تعذر على المتصفح نسخ الرموز. حددها وانسخها يدويًا.',
  'twoFactor.codes.stored': 'حفظت هذه الرموز الاحتياطية',
  'twoFactor.codes.done': 'تم',
  'twoFactor.codes.gate': 'حدد المربع للمتابعة.',
  'twoFactor.codes.lost':
    'إذا غادرت هذه الصفحة أولًا يمكنك إنشاء مجموعة جديدة هنا. ستتوقف القديمة عن العمل.',
  'twoFactor.codes.leave.title': 'المغادرة دون حفظ الرموز؟',
  'twoFactor.codes.leave.body':
    'تظهر الرموز الاحتياطية مرة واحدة فقط. إذا غادرت الآن يمكنك إنشاء مجموعة جديدة هنا. ستتوقف القديمة عن العمل.',
  'twoFactor.codes.leave.stay': 'البقاء هنا',
  'twoFactor.codes.leave.go': 'مغادرة',
  'twoFactor.on.title': 'المصادقة الثنائية مفعلة',
  'twoFactor.codes.remaining': {
    zero: 'لا توجد رموز احتياطية متبقية',
    one: 'رمز احتياطي واحد متبقٍّ',
    two: 'رمزان احتياطيان متبقيان',
    few: '{value} رموز احتياطية متبقية',
    many: '{value} رمزًا احتياطيًا متبقيًا',
    other: '{value} رمز احتياطي متبقٍّ',
  },
  'twoFactor.codes.none':
    'لم يتبقَّ لديك أي رمز احتياطي. أنشئ مجموعة جديدة ما دام بإمكانك استخدام تطبيق المصادقة.',
  'twoFactor.codes.failed':
    'تعذّر علينا التحقق من رموزك الاحتياطية. حاول مرة أخرى.',
  'twoFactor.codes.checking': 'جارٍ التحقق من رموزك الاحتياطية',
  'twoFactor.codes.generate': 'إنشاء رموز احتياطية جديدة',
  'twoFactor.codes.stale':
    'سجّل الدخول مرة أخرى لمعرفة عدد الرموز الاحتياطية المتبقية لديك.',
  'twoFactor.on.badge': 'مفعلة',
  'twoFactor.on.body':
    'نطلب رمزًا من تطبيق المصادقة عند تسجيل الدخول بالبريد الإلكتروني وكلمة المرور، إلا إذا اخترت الوثوق بهذا المتصفح. الدخول باستخدام Google أو Apple أو مفتاح مرور لا يطلب رمزًا.',
  'twoFactor.replace.action': 'استبدال الرموز الاحتياطية',
  'twoFactor.replace.title': 'استبدال رموزك الاحتياطية؟',
  'twoFactor.replace.body':
    'ستحصل على مجموعة جديدة. تتوقف المجموعة الحالية عن العمل فور المتابعة.',
  'twoFactor.replace.confirm': 'استبدال',
  'twoFactor.replace.pending': 'جارٍ الاستبدال',
  'twoFactor.nopassword.title': 'عيّن كلمة مرور أولًا',
  'twoFactor.nopassword.body':
    'تتطلب المصادقة الثنائية كلمة مرور لهذا الحساب. تطلب الصفحة التالية بريدك الإلكتروني وترسل رابطًا لتعيينها. تعيين كلمة مرور يسجل خروجك من كل الأجهزة. سجل الدخول مجددًا وعد إلى هنا.',
  'twoFactor.nopassword.action': 'تعيين كلمة مرور',
  'twoFactor.setup.pending': 'جارٍ التحقق',
  'twoFactor.off.action': 'إيقاف المصادقة الثنائية',
  'twoFactor.off.title': 'هل تريد إيقاف المصادقة الثنائية؟',
  'twoFactor.off.body':
    'سيتمكن أي شخص يعرف كلمة مرورك من تسجيل الدخول دون رمز.',
  'twoFactor.off.confirm': 'إيقاف',
  'twoFactor.off.pending': 'جارٍ الإيقاف',
  'twoFactor.off.cancel': 'إبقاؤها مفعّلة',
  'security.other.label': 'تسجيل الخروج من الأجهزة الأخرى',
  'security.other.description':
    'يجب تسجيل الدخول مجددًا على الأجهزة الأخرى. تُغلق الاتصالات بشكل غير متزامن؛ وتظل المتصفحات الموثوقة وGoogle وApple ومفاتيح المرور متاحة.',
  'security.other.committed':
    'تم تسجيل الخروج من الأجهزة الأخرى. يظل هذا الجهاز مسجّل الدخول.',
  'security.other.refused':
    'لم تُجرِ هذه العملية أي تغييرات. سجّل الدخول مجددًا ثم أكّد خلال خمس دقائق.',
  'security.other.unknown':
    'النتيجة غير معروفة. تحقّق من الحالة قبل بدء عملية أخرى.',
  'security.other.pending':
    'أُلغيت الجلسات الأخرى. قد يستغرق إغلاق الاتصالات وقتًا أطول.',
  'security.other.check': 'التحقّق من الحالة',
  'twoFactor.security.effect':
    'يسجّل هذا التغيير خروج الأجهزة الأخرى ويلغي الثقة السابقة بالمتصفحات. يحصل هذا الجهاز على جلسة جديدة.',
  'twoFactor.security.currentStep':
    'استخدم الرمز الحالي من تطبيق المصادقة. انتظر رمزًا جديدًا إذا استخدمت هذا الرمز لتغيير الأمان.',
  'twoFactor.security.invalidProof':
    'الرمز غير صالح أو مستخدم بالفعل. أدخل رمزًا جديدًا من التطبيق أو رمزًا احتياطيًا غير مستخدم.',
  'twoFactor.security.replace': 'استبدال تطبيق المصادقة',
  'twoFactor.security.codesLost':
    'اكتمل التغيير، لكن لا يمكن عرض الرموز الاحتياطية الجديدة مجددًا. سجّل الدخول مجددًا للتحقق من إعداداتك.',
  'twoFactor.security.changed': 'تغيّرت إعدادات الأمان.',
  'twoFactor.security.fresh':
    'سجّل الدخول مجددًا ثم أكّد تغيير الأمان خلال خمس دقائق.',
  'twoFactor.security.expired':
    'انتهت صلاحية الإعداد. ابدأ مجددًا؛ لم تتغيّر وسيلة المصادقة الحالية.',
  'twoFactor.security.stale':
    'تغيّرت حالة الأمان. أعد تحميلها قبل بدء تغيير آخر.',
  'twoFactor.security.upgrade': 'حدّث الصفحة لاستخدام فحوص الأمان الجديدة.',
  'twoFactor.security.unavailable':
    'تغييرات الأمان غير متاحة. أعد التحميل للتحقق مجددًا.',
  'workspace.delete.email.deleted': 'تم حذف مساحة العمل',
  'workspace.delete.email.receipt': 'تم حذف {name} نهائيًا. يبقى حسابك نشطًا.',
  'workspace.delete.email.refused': 'تم رفض حذف مساحة العمل',
  'workspace.delete.email.refusal': 'تعذر حذف {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'تعذر التحقق من الفوترة. يرجى المحاولة مجددًا.',
  'workspace.delete.email.live-subscription': 'يمنع اشتراك سارٍ عملية الحذف.',
  'workspace.delete.email.has-other-members':
    'لا يزال هناك أعضاء آخرون في مساحة العمل هذه.',
  'workspace.delete.email.footer': 'لقد طلبت حذف مساحة العمل هذه.',

  'taxonomy.title': 'فئات الأماكن',
  'taxonomy.description': 'نظّم الأماكن في مساحة العمل هذه.',
  'taxonomy.addCategory': 'إضافة فئة',
  'taxonomy.readOnly': 'يمكن لمالكي مساحة العمل ومسؤوليها إدارة الفئات.',
  'taxonomy.empty': 'لا توجد فئات بعد. يمكن أن تبقى الأماكن بلا فئة.',
  'taxonomy.placeCount': 'الأماكن: {count}',
  'taxonomy.moveUp': 'نقل {name} إلى أعلى',
  'taxonomy.moveDown': 'نقل {name} إلى أسفل',
  'taxonomy.rename': 'إعادة تسمية {name}',
  'taxonomy.delete': 'حذف {name}',
  'taxonomy.deleteTitle': 'حذف الفئة {name}؟',
  'taxonomy.deleteImpact': 'الأماكن التي ستصبح بلا فئة: {count}.',
  'taxonomy.deletePreserves':
    'ستُحفظ الأماكن. قد يتغير العدد أثناء تعديل الآخرين. ستصبح الأماكن المحفوظة التي تستخدم هذه الفئة بلا فئة أيضًا.',
  'taxonomy.loadFailed': 'تعذر تحميل الفئات. حاول مرة أخرى.',
  'taxonomy.unknownOutcome': 'جارٍ التحقق من حفظ التغيير.',
  'taxonomy.reconcileFailed':
    'تعذر تأكيد الحالة المحفوظة. أعد التحميل قبل المحاولة مجددًا.',
  'taxonomy.stale': 'تغيرت الفئات أثناء التعديل. راجع القائمة الحالية.',
  'taxonomy.permissionChanged':
    'تغير إذنك في مساحة العمل. لا يزال بإمكانك عرض الفئات.',
  'taxonomy.usage': 'تم استخدام {used} من {limit} خانة للفئات والوسوم',
  'taxonomy.unlimited': 'خانات الفئات والوسوم المستخدمة: {used}. بلا حد.',
  'taxonomy.limitReached':
    'تم بلوغ حد الفئات والوسوم. أزل إدخالًا غير مستخدم قبل إضافة آخر.',
  'taxonomy.moved': 'تم نقل {name}.',
  'taxonomy.saved': 'تم حفظ الفئة.',
  'taxonomy.deleted': 'تم حذف الفئة. تم الاحتفاظ بالأماكن.',
  'taxonomy.reload': 'إعادة التحميل',
  'taxonomy.review':
    'راجع القائمة الحالية قبل المحاولة مجددًا. تم الاحتفاظ بالمسودة.',
  'taxonomy.colourInvalid': 'أدخل لونًا سداسيًا عشريًا، مثل #3b82f6.',
  'taxonomy.categoryRemoved':
    'تمت إزالة هذه الفئة. اختر فئة أخرى أو اترك المكان بلا فئة.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'الدليل',
  'help.eyebrow': 'الدليل',
  'help.title': 'استخدام planned.travel',
  'help.description': 'كيف ترتبط الشاشات ببعضها، بكلمات بسيطة.',
  'help.search.label': 'ابحث عن مقالة بعنوانها',
  'help.search.placeholder': 'ابحث بالعنوان',
  'help.search.count': {
    zero: 'لا مقالات ({count})',
    one: 'مقالة واحدة ({count})',
    two: 'مقالتان ({count})',
    few: '{count} مقالات',
    many: '{count} مقالة',
    other: '{count} مقالة',
  },
  'help.search.clear': 'مسح البحث',
  'help.empty.title': 'لا شيء يطابق ذلك',
  'help.empty.body': 'جرّب كلمة أقصر، أو امسح البحث لعرض كل المقالات.',
  'help.contents': 'المحتويات',
  'help.contents.label': 'محتويات الدليل',
  'help.next': 'التالي: {title}',
  'help.anchor.copy': 'انسخ رابط {section}',
  'help.anchor.copied': 'نُسخ الرابط',
  'help.anchor.failed':
    'تعذّر نسخ الرابط. شريط العنوان يشير الآن إلى هذا القسم.',
  'help.notFound.title': 'هذه المقالة غير موجودة',
  'help.notFound.body':
    'ربما يكون الرابط قديمًا أو مكتوبًا بشكل خاطئ. تجد القائمة الحالية في الدليل.',
  'help.notFound.back': 'العودة إلى الدليل',
  'help.error': 'لم يتم تحميل الدليل',
  'help.article.getting-started.title': 'البداية',
  'help.article.getting-started.summary':
    'مساحة عملك ورحلتك الأولى ومكان كل شيء.',
  'help.article.getting-started.intro':
    'يجمع planned.travel رحلتك في مكان واحد: الأيام والحجوزات والأمتعة والمال.',
  'help.article.getting-started.workspace.heading': 'مساحة عملك ورحلاتك',
  'help.article.getting-started.workspace.body':
    'كل ما تخطط له يوجد في مساحة عمل، وكل رحلة تتبع مساحة عمل واحدة بالضبط. تبقى الرحلة الجديدة خاصة بأعضائها إلى أن يُغيَّر مستوى ظهورها.',
  'help.article.getting-started.workspace.switch':
    'تعمل في مساحة عمل واحدة في كل مرة. تعرض قائمة الحساب المساحات التي تنتمي إليها، فيمكنك التبديل بينها أو إنشاء أخرى.',
  'help.article.getting-started.trip.heading': 'بدء رحلة',
  'help.article.getting-started.trip.open.title': 'افتح رحلاتك',
  'help.article.getting-started.trip.open.detail':
    'اختر «رحلاتي» في شريط التنقل، ثم «كل الرحلات». إذا لم تكن لديك رحلات بعد، فستعرض عليك الشاشة الأولى أن تبدأ واحدة.',
  'help.article.getting-started.trip.new.title': 'اختر «رحلة جديدة»',
  'help.article.getting-started.trip.new.detail':
    'أعطِ الرحلة اسمًا. هذا كل ما تحتاج إليه: الوجهة والتواريخ وعملة الميزانية يمكن أن تنتظر.',
  'help.article.getting-started.trip.create.title': 'أنشئ الرحلة',
  'help.article.getting-started.trip.create.detail':
    'اختر «أنشئ الرحلة». إذا أدخلت تواريخ، فستُبنى منها خطة الرحلة يومًا بيوم.',
  'help.article.getting-started.trip.undated.title': 'لا تواريخ بعد؟',
  'help.article.getting-started.trip.undated.body':
    'الرحلة التي بلا تواريخ لها مع ذلك أيام مرقّمة، فيمكنك بدء التخطيط قبل أن تحجز أي شيء.',
  'help.article.getting-started.around.heading': 'التنقل في التطبيق',
  'help.article.getting-started.around.body':
    'أربعة أقسام تظهر دائمًا في شريط التنقل، أعلى الشاشة العريضة وأسفل شاشة الهاتف:',
  'help.article.getting-started.around.trips':
    'رحلاتي: ما هو قادم وكل رحلة تخطط لها.',
  'help.article.getting-started.around.vacay':
    'الإجازات: الأيام التي تغيب فيها، مقارنةً بأيام غياب الآخرين.',
  'help.article.getting-started.around.atlas':
    'الأطلس: خريطة للبلدان التي زرتها.',
  'help.article.getting-started.around.journey':
    'اليوميات: دفتر سفر يُصنع من رحلاتك.',
  'help.article.getting-started.around.tabs':
    'داخل الرحلة، علامات التبويب هي: الخطة والتنقلات والحجز والقوائم والتكاليف والملفات والتعاون.',
  'help.article.getting-started.around.menu':
    'قائمة الحساب، خلف صورتك، تضم «الإعدادات» و«الخطة والفواتير» وهذا الدليل.',
  'help.article.getting-started.next.heading': 'إلى أين بعد ذلك',
  'help.article.getting-started.next.trips.label': 'رحلاتك',
  'help.article.getting-started.next.trips.description':
    'اعرض كل الرحلات، أو ابدأ رحلة جديدة.',
  'help.article.getting-started.next.settings.label': 'الإعدادات',
  'help.article.getting-started.next.settings.description':
    'ملفك الشخصي واللغة والمظهر والإشعارات.',
  'help.article.planning-a-trip-day-by-day.title': 'تخطيط الرحلة يومًا بيوم',
  'help.article.planning-a-trip-day-by-day.summary':
    'أضف الأماكن، وحدّد لكل منها يومًا، واحتفظ بالملاحظات والتنقلات إلى جانبها.',
  'help.article.planning-a-trip-day-by-day.intro':
    'تعرض علامة تبويب «الخطة» في الرحلة يومًا تلو الآخر، إلى جانب خريطة ولوحة بالأماكن التي جمعتها.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'الأيام والمحطات',
  'help.article.planning-a-trip-day-by-day.days.body':
    'يضم كل يوم قائمة واحدة بالترتيب الذي ستتبعه: المحطات والملاحظات والتنقلات. المحطة هي مكان وضعته في يوم.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'المكان الذي ليس له يوم ينتظر في لوحة «الأماكن» حتى تحدّد له يومًا.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'من يمكنه تغيير الخطة',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'يمكن لمالك الرحلة ومحرّريها تغييرها. أما الآخرون فيمكنهم قراءتها فقط، والرحلة المؤرشفة للقراءة فقط.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'إضافة مكان',
  'help.article.planning-a-trip-day-by-day.add.open.title': 'اختر «إضافة مكان»',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'يفتح ذلك نموذجًا للمكان الجديد.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'سمِّ المكان',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'يكفي الاسم للبدء. يمكنك تحديد موقعه لاحقًا.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'اختر يومًا، أو اتركه دون جدولة',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'إذا حدّدت يومًا صار محطة فيه، وإلا بقي في لوحة «الأماكن».',
  'help.article.planning-a-trip-day-by-day.add.map':
    'للبدء من الخريطة بدلًا من ذلك، افتح القائمة بجانب «إضافة مكان»، واختر «ضعه على الخريطة» ثم حدّد النقطة.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'نقل العناصر بين الأيام',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'اسحب محطة أو ملاحظة من مقبضها لإعادة ترتيبها أو نقلها إلى يوم آخر. وتتيح قائمة المحطة أيضًا «نقل إلى يوم آخر» و«إعادته إلى غير المجدولة».',
  'help.article.planning-a-trip-day-by-day.move.once':
    'لا يظهر المكان في اليوم الواحد إلا مرة واحدة، والملاحظة تتبع يومًا دائمًا.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'عندما يكون التركيز على مقبض إعادة الترتيب: التقط العنصر، وحرّكه بمفاتيح الأسهم، ثم اضغط مجددًا لإفلاته. ويعيده مفتاح Escape إلى مكانه.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'المحطات ذات الوقت المحدد',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'إذا تعارض الموضع الجديد مع وقت أحد العناصر، فستُسأل أولًا. ونقله يمسح الوقت.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'الملاحظات',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'اختر «إضافة ملاحظة» في أحد الأيام لأي شيء ليس مكانًا، مثل تذكير باستلام التذاكر.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'السطر الوحيد للملاحظة هو ما يظهر في اليوم. ويمكنك إضافة تفاصيل أطول ووقت وأيقونة.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'الحجوزات والتنقلات في اليوم',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'حدّد يومًا لترى إقاماته وملاحظاته وحجوزاته معًا. ويمكنك إضافة إقامة من هناك.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'تظهر التنقلات التي تضيفها في علامة تبويب «التنقلات» في الأيام التي تحدث فيها. يأتي يوم التنقل من تواريخه، لذا غيّرها في تلك العلامة.',
  'help.article.getting-started.next.planning.label': 'تخطيط الرحلة يومًا بيوم',
  'help.article.getting-started.next.planning.description':
    'أضف الأماكن، ورتّب أيامك، واحتفظ بالملاحظات.',
  'help.article.money-and-who-owes-what.title': 'المال ومن يدين لمن',
  'help.article.money-and-who-owes-what.summary':
    'سجّل تكاليف الرحلة وقسّمها واعرف من يدين لمن.',
  'help.article.money-and-who-owes-what.intro':
    'افتح رحلة واختر «التكاليف». تجد هناك مصروفات الرحلة وما على كل شخص وما له.',
  'help.article.money-and-who-owes-what.expense.heading': 'تسجيل مصروف',
  'help.article.money-and-who-owes-what.expense.add.title':
    'اختر «أضف المصروف»',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'الزر في أعلى تبويب «التكاليف».',
  'help.article.money-and-who-owes-what.expense.what.title': 'اذكر الغرض منه',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'أعطه اسمًا ومبلغًا. يمكنك أيضًا تحديد الفئة والتاريخ وإضافة ملاحظة.',
  'help.article.money-and-who-owes-what.expense.payer.title': 'اختر من دفع',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'يبدأ حقل «دفعها» بالقيمة «لا أحد بعد». اختر الشخص الذي دفع حتى يصبح الآخرون مدينين له، ثم اختر «أضف المصروف».',
  'help.article.money-and-who-owes-what.expense.change':
    'يمكنك تعديل مصروف أو حذفه من سطره. لا يمكن التراجع عن الحذف.',
  'help.article.money-and-who-owes-what.split.heading': 'تقسيم المصروف',
  'help.article.money-and-who-owes-what.split.body':
    'يُقسَّم المصروف الجديد بالتساوي بين كل من في الرحلة. ألغِ تحديد من لا يخصّه، أو اختر طريقة أخرى للتقسيم.',
  'help.article.money-and-who-owes-what.split.equal':
    'بالتساوي: يدفع كل من يشمله المصروف المبلغ نفسه.',
  'help.article.money-and-who-owes-what.split.exact':
    'بالمبلغ: تكتب ما على كل شخص، ويجب أن يساوي مجموع المبالغ الإجمالي.',
  'help.article.money-and-who-owes-what.split.shares':
    'أنصبة: تعطي كل شخص وزنًا، مثلًا نصيبان لثنائي ونصيب واحد لكل من الآخرين.',
  'help.article.money-and-who-owes-what.split.percent':
    'نسبة: تحدد لكل شخص نسبة مئوية، ويجب أن يكون مجموعها 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'العملات',
  'help.article.money-and-who-owes-what.currency.budget':
    'لكل رحلة عملة ميزانية تُختار عند إنشائها. تظهر الإجماليات والأرصدة بهذه العملة.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'إذا دفعت بعملة أخرى فاخترها في المصروف وأدخل ما بلغه المبلغ بعملة الميزانية في كشف حسابك. يُحفظ المبلغان معًا، ولا يتغير السعر بينهما بتغير أسعار الصرف. وإذا كان للرحلة سعر مسجّل لتلك العملة، يقترح النموذج مبلغًا يمكنك تغييره.',
  'help.article.money-and-who-owes-what.currency.display':
    'تضيف «عملة العرض» رقمًا ثانيًا تقريبيًا بعملة تختارها، يخصّك وحدك. والرقم الذي لا سعر مسجّلًا له يُوسم بأنه «غير محوّل».',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'تغيير عملة الميزانية',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'لا يستطيع ذلك إلا مالك الرحلة، من تبويب «التكاليف». يؤكد المالك سعر صرف واحدًا، ثم تُحوَّل به الإجماليات والأرصدة.',
  'help.article.money-and-who-owes-what.settle.heading': 'تسوية الحسابات',
  'help.article.money-and-who-owes-what.settle.body':
    'تقترح «التسوية» من يدفع لمن حتى تتصفّى الحسابات. وتعرض «الأرصدة» وضع كل شخص.',
  'help.article.money-and-who-owes-what.settle.record':
    'عندما يدفع أحدهم، اختر «تسوية» بجانب الاقتراح وراجع التفاصيل وسجّل الدفعة. ولأي دفعة أخرى اختر «إضافة دفعة».',
  'help.article.money-and-who-owes-what.settle.fix':
    'لا يمكن تعديل دفعة. إذا كانت خاطئة فاحذفها وسجّلها من جديد.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'لا تنتقل أي أموال',
  'help.article.money-and-who-owes-what.settle.money.body':
    'تسجيل دفعة يحدّث الأرصدة فقط. أنت من يرسل المال، بتحويل مصرفي أو نقدًا مثلًا.',
  'help.article.money-and-who-owes-what.roles.heading':
    'من يستطيع تغيير التكاليف',
  'help.article.money-and-who-owes-what.roles.write':
    'يستطيع مالكو الرحلة ومحرّروها إضافة المصروفات وتعديلها وحذفها وتسجيل الدفعات.',
  'help.article.money-and-who-owes-what.roles.read':
    'أما المشاهدون وأعضاء مساحة العمل الذين يرون الرحلة دون أن يكونوا ضمنها فيمكنهم قراءة التكاليف دون تغييرها. وفي الرحلة المؤرشفة لا يستطيع أحد تغييرها حتى تُستعاد.',
  'help.article.getting-started.next.money.label': 'المال ومن يدين لمن',
  'help.article.getting-started.next.money.description':
    'سجّل التكاليف وقسّمها وسوِّ الحسابات.',
  'help.article.packing-lists.title': 'قوائم الحزم',
  'help.article.packing-lists.summary':
    'أنشئ قوائم حزم ومهام، وأشّر على ما أنجزته، وانسخ رحلة.',
  'help.article.packing-lists.intro':
    'افتح رحلة واختر «القوائم». ستجد هناك قوائم الحزم والمهام الخاصة بالرحلة.',
  'help.article.packing-lists.packs.heading': 'الحزم والمهام',
  'help.article.packing-lists.packs.add.title': 'اختر «قائمة جديدة»',
  'help.article.packing-lists.packs.add.detail':
    'تجد الزر أعلى تبويب «القوائم».',
  'help.article.packing-lists.packs.shape.title': 'حدّد الغرض من القائمة',
  'help.article.packing-lists.packs.shape.detail':
    'سمِّ القائمة واختر نوعها: «الحزم» أو «مهام» أو «مشتريات» أو «مستندات». وتحت «تنتمي إلى»، أبقِ «كل من في الرحلة» أو اختر شخصًا واحدًا.',
  'help.article.packing-lists.packs.items.title': 'أضف محتوياتها',
  'help.article.packing-lists.packs.items.detail':
    'اكتب عنصرًا في الحقل أسفل القائمة واضغط Enter. ويفتح الزر المجاور للحقل النموذج الكامل حيث يمكنك تحديد وزن أو مجموعة أو مسؤول.',
  'help.article.packing-lists.packs.groups':
    'اختر «إضافة مجموعة» لترتيب العناصر تحت عناوين مثل الملابس. وتعرض قائمة الحزم الفارغة أيضًا «إضافة المجموعة الأولية»، وفيها أشياء شائعة للبدء بها.',
  'help.article.packing-lists.packs.templates':
    'لاستخدام قائمة مرة أخرى، اختر «حفظ كقالب» من قائمة خياراتها. يمكن لكل من في مساحة العمل رؤية القالب، ويضيف «من قالب» قائمة جديدة منه إلى رحلة.',
  'help.article.packing-lists.packs.roles.title': 'من يمكنه تغيير القوائم',
  'help.article.packing-lists.packs.roles.body':
    'يمكن لمالك الرحلة ومحرريها تغيير القوائم. ويمكن لغيرهم ممن يرون الرحلة قراءتها. وفي الرحلة المؤرشفة لا يمكن لأحد تغييرها حتى تُستعاد.',
  'help.article.packing-lists.ticking.heading': 'التأشير على ما أُنجز',
  'help.article.packing-lists.ticking.body':
    'أشّر على المربع بجانب العنصر عند حزمه أو إنجازه. يرى كل من يفتح القائمة التأشيرة نفسها، ويتقدم شريط التقدم معها.',
  'help.article.packing-lists.ticking.filters':
    'يصفّي «ما زال مطلوبًا» و«منجَز» العناصر حسب تأشيرها. ويعرض «مشتركة» القوائم المخصصة لكل من في الرحلة، ويعرض «قوائمي» القوائم التي تخصك.',
  'help.article.packing-lists.ticking.all':
    'تحتوي قائمة خيارات كل قائمة على «تأشير الكل» و«إزالة كل التأشيرات» و«إعادة الضبط للرحلة القادمة»، وهذا الأخير يُبقي العناصر ويزيل تأشيراتها.',
  'help.article.packing-lists.copy.heading': 'نسخ رحلة',
  'help.article.packing-lists.copy.body':
    'في «رحلاتي»، افتح قائمة خيارات الرحلة واختر «نسخ». سمِّ النسخة وحدّد تواريخها أو اختر «نسخ بدون تواريخ»، ثم اختر «نسخ الرحلة». يمكن لكل من يرى الرحلة نسخها، وتكون النسخة ملكًا له.',
  'help.article.packing-lists.copy.carries':
    'تنتقل الأيام والأماكن والملاحظات والقوائم، ما عدا قوائم المهام. وتصل القائمة المنسوخة دون أي تأشيرة ودون إسناد لأحد.',
  'help.article.packing-lists.copy.stays.title': 'ما لا يُنسخ',
  'help.article.packing-lists.copy.stays.body':
    'لا تُنسخ الحجوزات ووسائل النقل والإقامات والمصروفات والملفات والأشخاص المشاركون في الرحلة.',
  'help.article.getting-started.next.packing.label': 'قوائم الحزم',
  'help.article.getting-started.next.packing.description':
    'احزم أمتعتك وأشّر على ما أنجزته وانسخ رحلة.',
  'help.article.sharing-a-trip.title': 'مشاركة رحلة',
  'help.article.sharing-a-trip.summary':
    'أضف أشخاصًا إلى رحلة، وحدّد ما يمكنهم فعله ومن يمكنه رؤيتها.',
  'help.article.sharing-a-trip.intro':
    'يفتح زر «مشاركة» في أعلى الرحلة شاشة «الأشخاص»، وفيها ترى من في الرحلة ومن يمكنه العثور عليها.',
  'help.article.sharing-a-trip.members.heading': 'أعضاء الرحلة وأدوارهم',
  'help.article.sharing-a-trip.members.body':
    'عضو الرحلة شخص لديه حساب ومنضم إلى الرحلة. ولكل عضو دور واحد.',
  'help.article.sharing-a-trip.members.owner':
    'المالك: يفعل كل ما يفعله المحرّر، ويغيّر كذلك تفاصيل الرحلة ويؤرشفها أو يحذفها ويدير أشخاصها.',
  'help.article.sharing-a-trip.members.editor':
    'المحرّر: يغيّر الخطة والتكاليف، ويشارك في محادثة الرحلة وملاحظاتها واستطلاعاتها.',
  'help.article.sharing-a-trip.members.viewer':
    'المشاهد: يقرأ الرحلة بما فيها تكاليفها ومحادثتها، ولا يغيّر شيئًا.',
  'help.article.sharing-a-trip.members.add':
    'لإضافة شخص، ينتقل المالك إلى «إضافة شخص»، ويختار شخصًا من مساحة العمل، ثم يحدّد دوره في «ينضم بصفة»، ثم يختار «إضافة إلى الرحلة».',
  'help.article.sharing-a-trip.members.change':
    'يستطيع المالك تغيير دور عضو أو إزالته من القائمة. ويمكن أن يكون للرحلة أكثر من مالك.',
  'help.article.sharing-a-trip.members.link':
    'يستطيع المالك أيضًا إنشاء رابط دعوة. ومن يفتحه من أعضاء مساحة العمل يمكنه الانضمام بصفة مشاهد أو محرّر، لا مالك. واستبدال الرابط أو إيقافه يُبطل النسخ التي أُرسلت من قبل.',
  'help.article.sharing-a-trip.members.workspace.title':
    'شخص من خارج مساحة العمل',
  'help.article.sharing-a-trip.members.workspace.body':
    'لا يصير عضوًا في الرحلة إلا من هو في مساحة عملك. يدعو مالك مساحة العمل أو مديرها الشخص الجديد من الإعدادات أولًا.',
  'help.article.sharing-a-trip.guests.heading': 'الضيوف',
  'help.article.sharing-a-trip.guests.body':
    'الضيف شخص يسافر معك وليس لديه حساب. وهو مجرد اسم: لا يمكنه تسجيل الدخول ولا تصله إشعارات.',
  'help.article.sharing-a-trip.guests.add':
    'لإضافة ضيف، يكتب المالك اسمه تحت «يسافرون معك» ثم يختار «إضافة ضيف». لا يمكن لضيفين في الرحلة أن يحملا الاسم نفسه، وتتسع الرحلة لما يصل إلى 50 ضيفًا.',
  'help.article.sharing-a-trip.guests.manage':
    'يستطيع المالك إعادة تسمية ضيف أو إزالته. وإذا انضم هذا الشخص لاحقًا بصفة عضو، يمكن للمالك دمج الضيف في ذلك العضو. ولا يمكن التراجع عن ذلك.',
  'help.article.sharing-a-trip.visibility.heading': 'من يمكنه رؤية الرحلة',
  'help.article.sharing-a-trip.visibility.private':
    'الرحلة الجديدة خاصة: لا يراها إلا أعضاؤها.',
  'help.article.sharing-a-trip.visibility.workspace':
    'تحت «من يمكنه العثور على هذه الرحلة»، يستطيع المالك تفعيل «ظاهرة لكل من في مساحة العمل». عندئذ يمكن للجميع فيها فتح الرحلة وقراءتها، لكن لا يغيّر الخطة إلا المالكون والمحرّرون.',
  'help.article.sharing-a-trip.leaving.heading': 'مغادرة رحلة',
  'help.article.sharing-a-trip.leaving.body':
    'يمكن لأي عضو المغادرة: في شاشة «الأشخاص»، اختر «مغادرة هذه الرحلة» بجانب اسمك ثم أكّد.',
  'help.article.sharing-a-trip.leaving.private':
    'يبقى ما أضفته في الرحلة. ولن تتمكن من فتح رحلة خاصة ما لم تُضَف إليها من جديد. أما إن كانت الرحلة ظاهرة لمساحة العمل فيمكنك الاستمرار في قراءتها.',
  'help.article.sharing-a-trip.leaving.costs':
    'المغادرة لا تمحو نصيبك من التكاليف: تبقى حصصك، وتبقى المبالغ غير المسوّاة في الأرصدة.',
  'help.article.sharing-a-trip.leaving.owner.title': 'المالك الأخير',
  'help.article.sharing-a-trip.leaving.owner.body':
    'يبقى للرحلة مالك واحد على الأقل دائمًا. إن كنت المالك الوحيد، فاجعل شخصًا آخر مالكًا أولًا.',
  'help.article.getting-started.next.sharing.label': 'مشاركة رحلة',
  'help.article.getting-started.next.sharing.description':
    'أضف أشخاصًا، وامنحهم أدوارًا، وحدّد من يرى الرحلة.',
  'help.article.your-account-and-security.title': 'حسابك وأمانه',
  'help.article.your-account-and-security.summary':
    'ملفك الشخصي، والمظهر والإشعارات، وتسجيل الدخول، ومساحة عملك.',
  'help.article.your-account-and-security.intro':
    'تجمع «الإعدادات» في قائمة الحساب خيارات حسابك ومساحة عملك.',
  'help.article.your-account-and-security.profile.heading': 'ملفك الشخصي',
  'help.article.your-account-and-security.profile.body':
    'يعرض قسم «الملف الشخصي» اسمك وبريدك الإلكتروني ودورك في مساحة العمل. يأتي الاسم والبريد من الحساب الذي تسجّل الدخول به.',
  'help.article.your-account-and-security.profile.regional':
    'في «التواريخ والمبالغ والوحدات» يمكنك اختيار منطقتك الزمنية وعملتك وتنسيق التاريخ وأول أيام الأسبوع ووحدة المسافة. وما تتركه على الإعداد الافتراضي يتبع مساحة العمل. اختر «حفظ التغييرات» لحفظ اختياراتك.',
  'help.article.your-account-and-security.preferences.heading':
    'اللغة والمظهر والإشعارات',
  'help.article.your-account-and-security.preferences.language':
    'في «اللغة» اختر اللغة التي تقرأ بها المنتج. ينطبق اختيارك عليك وحدك، على كل جهاز تسجّل الدخول منه. ويعيدك «اتبع مساحة العمل» إلى لغة مساحة العمل.',
  'help.article.your-account-and-security.preferences.appearance':
    'في «المظهر» يمكنك:',
  'help.article.your-account-and-security.preferences.theme':
    'اختيار سمة «فاتح» أو «داكن» أو «النظام». وسمة «النظام» تتبع جهازك.',
  'help.article.your-account-and-security.preferences.layout':
    'تشغيل «تخطيط عريض» لاستخدام عرض التطبيق كاملًا. يُحفظ هذا في هذا المتصفح فقط.',
  'help.article.your-account-and-security.preferences.motion':
    'تشغيل «تقليل الحركة» لتخفيف الحركة.',
  'help.article.your-account-and-security.preferences.map':
    'اختيار خريطة المخطِّط والأطلس من «نمط الخريطة».',
  'help.article.your-account-and-security.preferences.codes':
    'تشغيل «إخفاء رموز التأكيد حتى أطلبها» لإبقاء رموز التأكيد في الحجوزات ووسائل النقل مخفية حتى تنقر على أحدها أو تلمسه.',
  'help.article.your-account-and-security.preferences.notifications':
    'في «الإشعارات» لكل نوع من الأحداث مفاتيحه الخاصة، ومنها «في التطبيق» و«البريد». وهي تخصّك وحدك: إيقاف أحدها يغيّر ما يصلك من تنبيهات، لا ما يحدث.',
  'help.article.your-account-and-security.security.heading':
    'تسجيل الدخول والأمان',
  'help.article.your-account-and-security.security.body':
    'يبيّن قسم «الأمان» ما إذا كان بريدك الإلكتروني موثّقًا وكيف تسجّل الدخول.',
  'help.article.your-account-and-security.security.password':
    'لتعيين كلمة مرور جديدة اختر «تغيير كلمة المرور» ثم «اطلب رابطًا جديدًا». يصلك بالبريد رابط يعمل مرة واحدة وتنتهي صلاحيته بعد ساعة.',
  'help.article.your-account-and-security.security.two-factor':
    'تطلب «التحقق بخطوتين» رمزًا من تطبيق المصادقة عند تسجيل الدخول بالبريد وكلمة المرور. اختر «تفعيل»، وأكّد كلمة مرورك، وأضف مفتاح الإعداد إلى التطبيق، ثم أدخل الرمز الذي يعرضه.',
  'help.article.your-account-and-security.security.passkeys':
    'من «إدارة مفاتيح المرور» تضيف مفاتيح المرور وتعيد تسميتها وتزيلها، وهي تتيح لك الدخول ببصمتك أو وجهك أو مفتاح أمان.',
  'help.article.your-account-and-security.security.backup.title':
    'احتفظ برموز الاحتياط',
  'help.article.your-account-and-security.security.backup.body':
    'عند تشغيل المصادقة الثنائية تحصل على رموز احتياطية لا تُعرض إلا حينها. يعمل كل منها مرة واحدة إن تعذّر عليك استخدام تطبيق المصادقة.',
  'help.article.your-account-and-security.security.sessions':
    'ينهي «تسجيل الخروج» الجلسة في المتصفح الذي تستخدمه، وتبقى الأجهزة الأخرى مسجّلة الدخول. ولإنهائها اختر «تسجيل الخروج من الأجهزة الأخرى» حيثما كان متاحًا.',
  'help.article.your-account-and-security.workspace.heading': 'مساحة عملك',
  'help.article.your-account-and-security.workspace.body':
    'لكل مساحة عمل رحلاتها وأماكنها وأشخاصها. إن كنت عضوًا في أكثر من واحدة فبدّل بينها من قائمة الحساب.',
  'help.article.your-account-and-security.workspace.settings':
    'يعرض قسم «مساحة العمل» ضمن «الإعدادات» الأعضاء وأدوارهم والمقاعد المستخدمة والدعوات المنتظرة. وفي «الإعدادات المشتركة» يحدّد مالك مساحة العمل أو مشرفها العملة واللغة والمنطقة الزمنية وتنسيق التاريخ وأول أيام الأسبوع ووحدة المسافة التي يبدأ بها الأعضاء.',
  'help.article.your-account-and-security.workspace.invite':
    'لدعوة شخص، يفتح المالك أو المشرف «الإدارة» من قائمة الحساب ثم «الأعضاء».',
  'help.article.your-account-and-security.workspace.leave':
    'للمغادرة اختر «مغادرة مساحة العمل» بجانب اسمك في قائمة الأعضاء ثم أكّد. ستفقد الوصول إلى مساحة العمل. يبقى حسابك، وتبقى رحلات المساحة وسجلات تكاليفها.',
  'help.article.your-account-and-security.workspace.owner.title':
    'المالك الأخير',
  'help.article.your-account-and-security.workspace.owner.body':
    'تحتفظ مساحة العمل دائمًا بمالك واحد على الأقل. إن كنت المالك الوحيد فلا يمكنك مغادرتها.',
  'help.article.getting-started.next.account.label': 'حسابك وأمانه',
  'help.article.getting-started.next.account.description':
    'اضبط اللغة والسمة، وأدِر طريقة دخولك، واطّلع على مساحة عملك.',
  'help.article.keyboard-shortcuts.title': 'اختصارات لوحة المفاتيح',
  'help.article.keyboard-shortcuts.summary':
    'المفاتيح التي تعمل عند الكتابة في محادثة، ونقل العناصر في المخطِّط، واستخدام الخريطة وقوائمها.',
  'help.article.keyboard-shortcuts.intro':
    'هذه كل اختصارات لوحة المفاتيح في المنتج. لا يعمل أي منها في كل مكان: كل اختصار ينطبق فقط حيث وُصف.',
  'help.article.keyboard-shortcuts.conv.heading': 'الكتابة في محادثة',
  'help.article.keyboard-shortcuts.conv.body':
    'في مربع الرسالة في محادثة، على جهاز بفأرة أو لوحة لمس:',
  'help.article.keyboard-shortcuts.conv.send': 'يرسل الرسالة.',
  'help.article.keyboard-shortcuts.conv.line': 'يضيف سطرًا جديدًا.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'يلغي أثناء تعديل رسالة أو الرد على رسالة.',
  'help.article.keyboard-shortcuts.conv.touch':
    'على شاشة اللمس يضيف Enter سطرًا. استخدم زر الإرسال للإرسال.',
  'help.article.keyboard-shortcuts.planner.heading': 'نقل العناصر في المخطِّط',
  'help.article.keyboard-shortcuts.planner.body':
    'لكل محطة وملاحظة ووسيلة نقل في يوم مقبض لإعادة الترتيب. عندما يكون المقبض في التركيز:',
  'help.article.keyboard-shortcuts.planner.lift':
    'يلتقط العنصر، وما دام ممسوكًا يُسقطه على اليوم الذي يقع فوقه. يفعل Enter الشيء نفسه.',
  'help.article.keyboard-shortcuts.planner.move':
    'ينقل العنصر الممسوك للأعلى وللأسفل في خط السير وبين الأيام.',
  'help.article.keyboard-shortcuts.planner.putback':
    'يعيد العنصر الممسوك إلى مكانه.',
  'help.article.keyboard-shortcuts.planner.escape':
    'عندما لا يُمسك شيء، يوقف أولًا وضع دبوس على الخريطة، ثم يمسح التحديد.',
  'help.article.keyboard-shortcuts.map.heading': 'الخريطة وقوائمها',
  'help.article.keyboard-shortcuts.map.list':
    'في الأطلس، قائمة الدول محطة واحدة لمفتاح Tab. عندما تكون دولة من القائمة في التركيز:',
  'help.article.keyboard-shortcuts.map.arrows':
    'يتحرك لأعلى ولأسفل في القائمة، دولة واحدة في كل مرة.',
  'help.article.keyboard-shortcuts.map.page':
    'يصعد خمس دول. يهبط Page Down خمسًا.',
  'help.article.keyboard-shortcuts.map.home':
    'ينتقل إلى أول دولة. وينتقل End إلى الأخيرة.',
  'help.article.keyboard-shortcuts.map.type':
    'كتابة بداية اسم دولة تنتقل إليها.',
  'help.article.keyboard-shortcuts.map.bars':
    'مرشح الفئات فوق الخريطة وعناصر تحكم الخريطة هي أشرطة أدوات. عندما يكون زر في أحدها في التركيز:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'ينتقل بين الأزرار: على امتداد المرشح، أو لأعلى ولأسفل بين عناصر التحكم.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'ينتقل إلى الزر الأول. وينتقل End إلى الأخير.',
  'help.article.getting-started.next.shortcuts.label': 'اختصارات لوحة المفاتيح',
  'help.article.getting-started.next.shortcuts.description':
    'اعرف أي المفاتيح تكتب وتنقل وتتصفح نيابةً عنك.',
  'help.article.plans-and-billing.title': 'الباقات والفوترة',
  'help.article.plans-and-billing.summary':
    'اطّلع على باقة مساحة العمل وحدودها، وغيّر الباقة، وأدر الدفع.',
  'help.article.plans-and-billing.intro':
    'الباقة تخص مساحة العمل لا شخصًا. كل ما هنا في شاشة «الفواتير» ضمن الإعدادات.',
  'help.article.plans-and-billing.read.heading': 'قراءة باقتك وحدودها',
  'help.article.plans-and-billing.read.body':
    'يذكر أعلى الشاشة الباقة الحالية وهل تتجدد أم تنتهي. وتحته يبيّن الاستخدام كم استهلكت مساحة العمل من كل حد: الأعضاء والرحلات والتخزين والأماكن.',
  'help.article.plans-and-billing.read.live':
    'يُحسب الاستخدام مباشرةً ويتبع الباقة السارية الآن. ويخبرك المقياس عندما ينفد حده وعندما لا يكون للباقة حد.',
  'help.article.plans-and-billing.read.role.title':
    'المالكون والمشرفون فقط يستطيعون التغيير',
  'help.article.plans-and-billing.read.role.body':
    'إن كنت عضوًا في مساحة العمل فيمكنك قراءة شاشة «الفواتير» لكن لا يمكنك تغييرها.',
  'help.article.plans-and-billing.change.heading': 'تغيير الباقة',
  'help.article.plans-and-billing.change.interval.title': 'اختر شهريًا أو سنويًا',
  'help.article.plans-and-billing.change.interval.detail':
    'استخدم مفتاح «دورة الفاتورة» فوق الباقات.',
  'help.article.plans-and-billing.change.members.title': 'حدّد الأعضاء',
  'help.article.plans-and-billing.change.members.detail':
    'في الباقة التي تُحتسب لكل عضو، اختر عدد الأعضاء أولًا. ولا يمكن أن يقل عن عدد الأشخاص الموجودين في مساحة العمل.',
  'help.article.plans-and-billing.change.choose.title': 'اختر الباقة',
  'help.article.plans-and-billing.change.choose.detail':
    'اضغط زر الباقة التي تريدها. بحسب التغيير، تنتقل إلى Polar للدفع، أو يُطبَّق التغيير وتعود إلى هنا.',
  'help.article.plans-and-billing.change.confirm':
    'ثم تؤكد الشاشة الباقة الجديدة، أو تذكر أن التغيير مجدول وتاريخ سريانه. وإن كانت ما تزال تنتظر فاستخدم «تحديث».',
  'help.article.plans-and-billing.change.code':
    'هل لديك رمز ترويجي؟ افتح «هل لديك رمز ترويجي؟» فوق الباقات وأدخله. يسري من التجديد التالي.',
  'help.article.plans-and-billing.pay.heading': 'إدارة الدفع',
  'help.article.plans-and-billing.pay.body':
    '«إدارة الفواتير» يفتح بوابة الفوترة لدى Polar، مزوّد الدفع لدينا. تُدار هناك بطاقتك وعنوان الفوترة والإيصالات، وكذلك الإلغاء.',
  'help.article.plans-and-billing.pay.none':
    'ما دامت مساحة العمل لم تختر باقة مدفوعة فلا ملف فوترة لها و«إدارة الفواتير» معطّل. واختيار باقة مدفوعة ينشئ واحدًا.',
  'help.article.plans-and-billing.pay.orders':
    '«الطلبات»، في أسفل الشاشة، يسرد طلبات مساحة العمل بالأحدث أولًا.',
  'help.article.plans-and-billing.pay.failed':
    'إن لم تنجح الدفعة الأخيرة فإن كتلة الباقة في الأعلى تذكر ذلك. حدّث بطاقتك في البوابة.',
  'help.article.getting-started.next.billing.label': 'الباقات والفوترة',
  'help.article.getting-started.next.billing.description':
    'اطّلع على باقتك وحدودها، وغيّر الباقة، وأدر الدفع.',
} satisfies TranslationOf<typeof En>

export default messages
