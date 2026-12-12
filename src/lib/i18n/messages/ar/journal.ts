/**
 * The travel journal's copy, in ar.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **الجمع.** ستة فروع كما تقتضي قواعد CLDR للعربية.
 *
 * **الاتجاه.** العربية من اليمين إلى اليسار؛ التنسيق منطقي والأيقونات
 * الاتجاهية تُعكس — بما فيها سهم العودة إلى فهرس اليوميات.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'غير محدد',
  /* -------------------------------------------------- the journey page */
  'story.error': 'تعذّر تحميل هذه الرحلة',
  'story.back': 'كل الرحلات',
  'story.loading': 'جارٍ التحميل',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'المُدخلات',
  'figure.photos': 'الصور',
  'figure.dates': 'التواريخ',
  'figure.visibility': 'الظهور',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'لا توجد مُدخلات في هذه الرحلة بعد',
  'entries.empty.body':
    'كل مُدخل لحظة واحدة: تاريخ، وبضعة أسطر، ومكان، والصور التي التقطتها هناك. اكتب الأول ما دمت تتذكر رائحته.',
  'entry.new': 'تدوينة جديدة',
  'entry.edit': 'تعديل {name}',
  'entry.delete': 'حذف {name}',
  'entry.untitled': 'تدوينة بلا عنوان',
  'entries.empty.readOnly': 'لم يُكتب شيء هنا بعد.',
  'composer.createTitle': 'تدوينة جديدة',
  'composer.editTitle': 'تعديل التدوينة',
  'composer.description': 'التاريخ وحده مطلوب.',
  'composer.write': 'الكتابة',
  'composer.preview': 'المعاينة',
  'composer.previewEmpty': 'لا شيء لمعاينته بعد.',
  'composer.save': 'حفظ التدوينة',
  'composer.cancel': 'إلغاء',
  'composer.saveError': 'لم تُحفظ التدوينة',
  'composer.photos': 'الصور',
  'composer.addPhotos': 'إضافة صور',
  'composer.photoFormats':
    'JPEG أو PNG أو WebP أو AVIF أو HEIC أو GIF. تُحفظ صورة GIF كصورة ثابتة.',
  'composer.photoUnsupported':
    'تتعذر إضافة {names}. استخدم JPEG أو PNG أو WebP أو AVIF أو HEIC أو GIF.',
  'composer.removePhoto': 'إزالة {name}',
  'composer.photoRemoveError': 'لم تُزَل الصورة',
  'composer.photosFailedTitle': 'حُفظت المدخلة، لكن ليس كل الصور',
  'composer.photosFailed': 'لم تُرفع: {names}. احفظ مرة أخرى لإعادة المحاولة.',
  'composer.photoCaption': 'تعليق الصورة {position}',
  'composer.captionPlaceholder': 'تعليق (اختياري)',
  'composer.photoAt': 'الصورة {position}',
  'composer.movePhotoEarlier': 'نقل {name} إلى موضع أسبق',
  'composer.movePhotoLater': 'نقل {name} إلى موضع لاحق',
  'composer.photoMoved': 'نُقلت {name} إلى الموضع {position} من {total}.',
  'composer.photoCover': 'الغلاف',
  'composer.photosArrangeError': 'لم تُحفظ التعليقات وترتيب الصور',
  'composer.photoQuota': 'لم تعد هناك مساحة تخزين في مساحة العمل هذه.',
  'field.date': 'التاريخ',
  'field.time': 'الوقت',
  'field.title': 'العنوان',
  'field.text': 'النص',
  'field.textHint': 'يعمل Markdown: **عريض** و_مائل_ وقوائم وروابط.',
  'field.mood': 'المزاج',
  'mood.none': 'بلا مزاج',
  'mood.radiant': 'مشرق',
  'mood.calm': 'هادئ',
  'mood.awed': 'منبهر',
  'mood.weary': 'متعب',
  'mood.hungry': 'جائع',
  'discard.title': 'هل تريد تجاهل تغييراتك؟',
  'discard.body': 'ما كتبته هنا لم يُحفظ.',
  'discard.keep': 'متابعة التعديل',
  'discard.confirm': 'تجاهل التغييرات',
  'delete.title': 'هل تريد حذف هذه التدوينة؟',
  'delete.body':
    'ستُزال لدى كل من يمكنه قراءة اليوميات. لا يمكن التراجع عن ذلك.',
  'delete.confirm': 'حذف التدوينة',
  'delete.error': 'لم تُحذف التدوينة',
  'entry.photos.count': {
    zero: '{photos} صورة',
    one: '{photos} صورة',
    two: '{photos} صورتان',
    few: '{photos} صور',
    many: '{photos} صورة',
    other: '{photos} صورة',
  },
  'photo.untitled': 'صورة بلا تعليق',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'هذه الرحلة',
  'side.status': 'الحالة',
  'side.started': 'البداية',
  'side.ended': 'النهاية',
  'moods.label': 'الحالات المزاجية',
  'authors.label': 'كتبها',
  'authors.count': {
    zero: '{authors} مؤلف',
    one: '{authors} مؤلف',
    two: '{authors} مؤلفان',
    few: '{authors} مؤلفين',
    many: '{authors} مؤلفًا',
    other: '{authors} مؤلف',
  },
  'actions.trigger': 'إجراءات «{title}»',
  'actions.archive': 'أرشفة',
  'actions.archiveHint': 'تُنحّى جانبًا، لكنها تظل محسوبة ضمن حد الرحلات في خطتك.',
  'actions.restore': 'استعادة',
  'status.archived': 'تمت الأرشفة',
  'status.archivedBody': 'لا تزال محسوبة ضمن حد الرحلات في خطتك.',
  'status.restored': 'استُعيدت كمسودة',
  'status.error': 'لم يتغير شيء. حاول مرة أخرى.',
  'index.archived': {
    zero: 'المؤرشفة ({count})',
    one: 'المؤرشفة ({count})',
    two: 'المؤرشفة ({count})',
    few: 'المؤرشفة ({count})',
    many: 'المؤرشفة ({count})',
    other: 'المؤرشفة ({count})',
  },
  'actions.edit': 'تعديل التفاصيل',
  'actions.delete': 'حذف...',
  'edit.title': 'تعديل اليوميات',
  'edit.submit': 'حفظ التغييرات',
  'edit.saving': 'جارٍ الحفظ',
  'edit.saved': 'تم تحديث اليوميات',
  'edit.errorTitle': 'تعذّر الحفظ',
  'edit.error': 'لم يتم الحفظ. لم يتغير شيء.',
  'edit.retry': 'حاول مرة أخرى',
  'edit.cancel': 'إلغاء',
  'journalDelete.title': 'حذف {title}؟',
  'journalDelete.entries': {
    zero: '{count} تدوينة',
    one: 'تدوينة واحدة ({count})',
    two: 'تدوينتان ({count})',
    few: '{count} تدوينات',
    many: '{count} تدوينة',
    other: '{count} تدوينة',
  },
  'journalDelete.places': {
    zero: '{count} مكان',
    one: 'مكان واحد ({count})',
    two: 'مكانان ({count})',
    few: '{count} أماكن',
    many: '{count} مكانًا',
    other: '{count} مكان',
  },
  'journalDelete.photos': {
    zero: '{count} صورة',
    one: 'صورة واحدة ({count})',
    two: 'صورتان ({count})',
    few: '{count} صور',
    many: '{count} صورة',
    other: '{count} صورة',
  },
  'journalDelete.irreversible':
    'لا يمكن التراجع عن ذلك. أرشفها بدلًا من ذلك إن كنت قد تريد استعادتها.',
  'journalDelete.typeTitle': 'اكتب {title} لحذفها.',
  'journalDelete.confirm': 'حذف اليوميات',
  'journalDelete.deleting': 'جارٍ الحذف',
  'journalDelete.deleted': 'تم حذف اليوميات',
  'journalDelete.error': 'لم تُحذف اليوميات. لم تتم إزالة أي شيء.',
  'journalDelete.cancel': 'إلغاء',
  'journalDelete.loading': 'جارٍ تحميل محتويات اليوميات',
  'journalDelete.loadErrorTitle': 'تعذّر فحص اليوميات',
  'journalDelete.loadError': 'لم يُحذف شيء. حاول مرة أخرى.',
  'journalDelete.retry': 'حاول مرة أخرى',
  'journalDelete.titleLabel': 'عنوان اليوميات',
  'journalDelete.summary':
    'تحتوي هذه اليوميات على {entries} و{places} و{photos}.',
} satisfies TranslationOf<typeof En>

export default messages
