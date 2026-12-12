/**
 * The travel journal's copy, in tr.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Çoğul.** `one` · `other`; Türkçede sayıdan sonra ad çoğul eki almaz.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Belirlenmedi',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Bu yolculuk yüklenemedi',
  'story.back': 'Tüm yolculuklar',
  'story.loading': 'Yükleniyor',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Kayıtlar',
  'figure.photos': 'Fotoğraflar',
  'figure.dates': 'Tarihler',
  'figure.visibility': 'Görünürlük',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Bu yolculuğun henüz kaydı yok',
  'entries.empty.body':
    'Her kayıt bir andır: bir tarih, birkaç satır, bir yer ve orada çektiğin fotoğraflar. Kokusunu hâlâ hatırlarken ilkini yaz.',
  'entry.new': 'Yeni kayıt',
  'entry.edit': 'Düzenle: {name}',
  'entry.delete': 'Sil: {name}',
  'entry.untitled': 'Başlıksız kayıt',
  'entry.move.up': 'Yukarı taşı: {name}',
  'entry.move.down': 'Aşağı taşı: {name}',
  'entry.move.done':
    '{name}: artık bu günde {total} kayıt içinde {position}. sırada.',
  'entry.move.failed': '{name} taşınamadı. Tekrar deneyin.',
  'entries.empty.readOnly': 'Burada henüz bir şey yazılmadı.',
  'composer.createTitle': 'Yeni kayıt',
  'composer.editTitle': 'Kaydı düzenle',
  'composer.description': 'Yalnızca tarih zorunludur.',
  'composer.write': 'Yazı',
  'composer.preview': 'Önizleme',
  'composer.previewEmpty': 'Henüz önizlenecek bir şey yok.',
  'composer.save': 'Kaydı kaydet',
  'composer.cancel': 'İptal',
  'composer.saveError': 'Kayıt kaydedilemedi',
  'composer.photos': 'Fotoğraflar',
  'composer.addPhotos': 'Fotoğraf ekle',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC veya GIF. GIF, hareketsiz görüntü olarak saklanır.',
  'composer.photoUnsupported':
    '{names} eklenemiyor. JPEG, PNG, WebP, AVIF, HEIC veya GIF kullanın.',
  'composer.removePhoto': '{name} fotoğrafını kaldır',
  'composer.photoRemoveError': 'Fotoğraf kaldırılmadı',
  'composer.photosFailedTitle': 'Kayıt kaydedildi, ancak tüm fotoğraflar değil',
  'composer.photosFailed':
    'Yüklenemedi: {names}. Yeniden denemek için tekrar kaydedin.',
  'composer.photoCaption': '{position}. fotoğrafın açıklaması',
  'composer.captionPlaceholder': 'Açıklama (isteğe bağlı)',
  'composer.photoAt': 'Fotoğraf {position}',
  'composer.movePhotoEarlier': '{name} öğesini öne al',
  'composer.movePhotoLater': '{name} öğesini arkaya al',
  'composer.photoMoved': '{name}, {total} içinde {position}. sıraya taşındı.',
  'composer.photoCover': 'Kapak',
  'composer.photosArrangeError': 'Açıklamalar ve fotoğraf sırası kaydedilmedi',
  'composer.photoQuota': 'Bu çalışma alanında depolama alanı kalmadı.',
  'field.date': 'Tarih',
  'field.time': 'Saat',
  'field.title': 'Başlık',
  'field.text': 'Metin',
  'field.textHint':
    'Markdown kullanılabilir: **kalın**, _italik_, listeler ve bağlantılar.',
  'field.mood': 'Ruh hâli',
  'mood.none': 'Ruh hâli yok',
  'mood.radiant': 'Işıl ışıl',
  'mood.calm': 'Sakin',
  'mood.awed': 'Hayran',
  'mood.weary': 'Yorgun',
  'mood.hungry': 'Aç',
  'discard.title': 'Değişiklikler atılsın mı?',
  'discard.body': 'Buraya yazdıklarınız kaydedilmedi.',
  'discard.keep': 'Düzenlemeye devam et',
  'discard.confirm': 'Değişiklikleri at',
  'delete.title': 'Bu kayıt silinsin mi?',
  'delete.body':
    'Günlüğü okuyabilen herkes için kaldırılır. Bu işlem geri alınamaz.',
  'delete.placeBody':
    'Bu yer hakkında yazılanlar, fotoğraflar dahil, herkes için kaldırılır. Yer günlükte kalır. Bu işlem geri alınamaz.',
  'delete.confirm': 'Kaydı sil',
  'delete.error': 'Kayıt silinemedi',
  'entry.photos.count': {
    one: '{photos} fotoğraf',
    other: '{photos} fotoğraf',
  },
  'photo.untitled': 'Açıklaması olmayan fotoğraf',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Bu yolculuk',
  'side.status': 'Durum',
  'side.started': 'Başlangıç',
  'side.ended': 'Bitiş',
  'moods.label': 'Ruh hâlleri',
  'authors.label': 'Yazan',
  'authors.count': {
    one: '{authors} yazar',
    other: '{authors} yazar',
  },
  'actions.trigger': '{title} için işlemler',
  'actions.archive': 'Arşivle',
  'actions.archiveHint':
    'Kenara kaldırır. Planınızın yolculuk sınırına dahil olmaya devam eder.',
  'actions.restore': 'Geri yükle',
  'status.archived': 'Arşivlendi',
  'status.archivedBody':
    'Planınızın yolculuk sınırına dahil olmaya devam eder.',
  'status.restored': 'Taslak olarak geri yüklendi',
  'status.error': 'Değiştirilemedi. Tekrar deneyin.',
  'index.archived': {
    one: 'Arşivlenenler ({count})',
    other: 'Arşivlenenler ({count})',
  },
  'actions.edit': 'Ayrıntıları düzenle',
  'actions.delete': 'Sil...',
  'edit.title': 'Günlüğü düzenle',
  'edit.submit': 'Değişiklikleri kaydet',
  'edit.saving': 'Kaydediliyor',
  'edit.saved': 'Günlük güncellendi',
  'edit.errorTitle': 'Kaydedilemedi',
  'edit.error': 'Kaydedilmedi. Hiçbir şey değişmedi.',
  'edit.retry': 'Tekrar dene',
  'edit.cancel': 'İptal',
  'journalDelete.title': '{title} silinsin mi?',
  'journalDelete.entries': {
    one: '{count} kayıt',
    other: '{count} kayıt',
  },
  'journalDelete.places': {
    one: '{count} yer',
    other: '{count} yer',
  },
  'journalDelete.photos': {
    one: '{count} fotoğraf',
    other: '{count} fotoğraf',
  },
  'journalDelete.irreversible':
    'Bu işlem geri alınamaz. Geri isteyebileceğinizi düşünüyorsanız arşivleyin.',
  'journalDelete.typeTitle': 'Silmek için {title} yazın.',
  'journalDelete.confirm': 'Günlüğü sil',
  'journalDelete.deleting': 'Siliniyor',
  'journalDelete.deleted': 'Günlük silindi',
  'journalDelete.error': 'Günlük silinmedi. Hiçbir şey kaldırılmadı.',
  'journalDelete.cancel': 'İptal',
  'journalDelete.loading': 'Günlüğün içeriği yükleniyor',
  'journalDelete.loadErrorTitle': 'Günlük kontrol edilemedi',
  'journalDelete.loadError': 'Hiçbir şey silinmedi. Tekrar deneyin.',
  'journalDelete.retry': 'Tekrar dene',
  'journalDelete.titleLabel': 'Günlük başlığı',
  'journalDelete.summary': 'Bu günlükte {entries}, {places} ve {photos} var.',
  'figure.places': 'Yerler',
  'card.places': {
    one: '{count} yer',
    other: '{count} yer',
  },
  'trips.label': 'Yolculuklar',
  'trips.empty.title': 'Bu günlük henüz bir yolculuğa bağlı değil',
  'trips.empty.body':
    'Çapa, bir yolculuktan hakkında yazabileceğiniz bir yerdir.',
  'trips.import': 'Bir yolculuğun yerlerini içe aktar',
  'trips.dialog.title': 'Bir yolculuğun yerlerini içe aktar',
  'trips.dialog.description':
    'Her yer bu günlükte bir çapa olur. Zaten burada olanlar atlanır.',
  'trips.pick': 'Yolculuk',
  'trips.pickPlaceholder': 'Bir yolculuk seçin',
  'trips.willAdd': {
    one: '{count} yeri çapa olarak ekler; zaten burada olanlar atlanır.',
    other: '{count} yeri çapa olarak ekler; zaten burada olanlar atlanır.',
  },
  'trips.audience.workspace':
    'Bu çalışma alanındaki herkes bu yerleri görecek.',
  'trips.audience.trip':
    '{trip} yolculuğunu açabilen herkes bu yerleri görecek.',
  'trips.audience.owner': 'Bu yerleri yalnızca siz göreceksiniz.',
  'trips.audience.stays':
    'Yolculuk sonradan değiştirilse veya silinse de kopyalar kalır.',
  'trips.submit': 'Yerleri içe aktar',
  'trips.importing': 'İçe aktarılıyor',
  'trips.progress': {
    one: 'Şu ana kadar {count} yer eklendi',
    other: 'Şu ana kadar {count} yer eklendi',
  },
  'trips.added': {
    one: '{count} yer eklendi',
    other: '{count} yer eklendi',
  },
  'trips.partial':
    '{total} yerden {added} tanesi eklendi. Kalanlar için yeniden içe aktarın.',
  'trips.none': 'O yolculuktaki her yer zaten burada',
  'trips.error': 'Yerler içe aktarılmadı. Hiçbir şey iki kez eklenmedi.',
  'trips.cancel': 'İptal',
  'trips.loading': 'Yolculuklarınız yükleniyor',
  'trips.loadErrorTitle': 'Yolculuklarınız yüklenemedi',
  'trips.loadError': 'Hiçbir şey içe aktarılmadı. Tekrar deneyin.',
  'trips.retry': 'Tekrar dene',
  'trips.noneToImport.title': 'İçe aktarılacak yolculuk yok',
  'trips.noneToImport.body':
    'Özel yolculuklar, başkalarının okuyabildiği bir günlüğe eklenemez.',
} satisfies TranslationOf<typeof En>

export default messages
