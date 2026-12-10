/**
 * The trip modules' own copy, in tr.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Çoğul.** `one` · `other`; Türkçede sayıdan sonra ad çoğul eki almaz.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} / {total}',
  'files.preview.download': '{name} dosyasını indir',
  'files.preview.loading': 'Önizleme yükleniyor',
  'files.preview.missing': 'Saklanan kopya bulunamadı.',
  'files.preview.failed':
    'Önizleme yüklenemedi. Tekrar deneyin veya dosyayı indirin.',
  'files.preview.previous': 'Önceki görsel',
  'files.preview.next': 'Sonraki görsel',
  'vacay.page.eyebrow': 'Boş zaman',
  'vacay.page.title': 'İzinler',
  'vacay.page.description':
    'Uzakta olacağın günleri planla ve diğerlerininkiyle karşılaştır',
  'vacay.people.title': 'Gezginler',
  'vacay.people.you': '{name} (sen)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Belirlenmedi',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Bağlanıyor',
  'presence.connecting.body': 'Bu gezinin canlı odasına giriyoruz.',
  'presence.live.title': 'Canlı',
  'presence.live.body':
    'Mesajlar, notlar ve oylar oluştukları anda buraya düşer.',
  'presence.reconnecting.title': 'Yeniden bağlanıyor',
  'presence.reconnecting.body':
    'Bağlantı düştü. Yeniden deniyoruz — gönderdiğin her şey yine kaydediliyor.',
  'presence.offline.title': 'Canlı değil',
  'presence.offline.body':
    'Canlı güncellemeler kapalı. Kayıt sürüyor; yakalamak için sayfayı yenile ya da yeniden dene.',
  'presence.reconnect': 'Yeniden bağlan',
  'presence.workspaceChanged.title': 'Canlı güncellemeler durdu',
  'presence.workspaceChanged.body':
    'Bu sekme, başka bir sekmede veya pencerede değiştirilen bir çalışma alanına ait. Burada yaptığın değişiklikler kaydedilmez.',
  'presence.workspaceChanged.discard':
    'Bu sekmede göndermediğiniz metin kaybolacak.',
  'presence.workspaceChanged.confirm': 'Yine de aç',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Tüm yolculuklar',
  'transports.empty.title': 'Henüz yolculuk yok',
  'transports.empty.body':
    'Uçuşlar, trenler, vapurlar ve havalimanından çıkış hep burada; rezervasyon kodları ve koltuk numaraları o gün elinin altında — ve her aktarma bir öncekine göre kontrol ediliyor.',
  'transports.empty.action': 'İlk yolculuğu ekle',
  'transports.filtered.title': 'O türden yolculuk yok',
  'transports.filtered.body':
    'Bu gezideki her yolculuk başka türlü gidiyor. Hepsini görmek için “{label}” seçeneğine dön.',
  'transports.filtered.action': 'Tüm yolculukları göster',
  'transports.alert.impossible.title': {
    one: '{value} aktarma yapılamıyor',
    other: '{value} aktarma yapılamıyor',
  },
  'transports.alert.impossible.body':
    'Bir yolculuk, kendinden önceki gelmeden kalkıyor. Aşağıdaki kavşaklar hangisi ve ne kadar olduğunu söylüyor.',
  'transports.alert.tight.title': {
    one: '{value} aktarma çok sıkı',
    other: '{value} aktarma çok sıkı',
  },
  'transports.alert.tight.body':
    'Zaman var ama yakalayacağın araç için bol değil. Aşağıdaki kavşaklar her birinin ne kadar bıraktığını gösteriyor.',
  'transports.badge.impossible': {
    one: '{value} kopuk aktarma',
    other: '{value} kopuk aktarma',
  },
  'transports.badge.tight': {
    one: '{value} sıkı aktarma',
    other: '{value} sıkı aktarma',
  },
  'transports.badge.ok': 'Her aktarma tutuyor',
  'transports.remove.body':
    'Yolculuk, rezervasyon numarası ve koltuğuyla birlikte bu geziden tamamen çıkar. Yalnızca iptal edildiyse bunun yerine durumunu “İptal edildi” yap.',
  'transports.remove.confirm': 'Yolculuğu kaldır',
  'transports.menu.edit': 'Yolculuğu düzenle…',
  'transports.field.service': 'Sefer',
  'transports.field.bookingRef': 'Rezervasyon numarası',
  'transports.field.seat': 'Koltuk',
  'transports.field.distance': 'Mesafe',
  'transports.noTime': 'Henüz saat yok',
  'transports.toast.statusFailed.title': 'Durum değişmedi',
  'transports.toast.statusFailed.body': 'Yolculuk önceki durumunda kaldı.',
  'transports.refusal.gone':
    'Bu yolculuk pencere açıkken silindi. Taslağınızı yeni bir yolculuk olarak kaydedin veya güncel listeyi görmek için pencereyi kapatın.',
  'transports.action.saveAsNew': 'Yeni yolculuk olarak kaydet',
  'transports.refusal.goneTitle': 'Bu yolculuk artık yok',
  'transports.error.saveFallback': 'Birazdan yeniden dene.',
  'transports.toast.removed': 'Yolculuk kaldırıldı',
  'transports.toast.removeFailed': 'Yolculuk kaldırılamadı',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Yolculuk ekle',
  'transports.dialog.editTitle': 'Bu yolculuğu düzenle',
  'transports.dialog.description':
    'Uçuşlar, trenler, vapurlar ve havalimanından çıkış. Saatler biletin üzerindeki yerel saatler.',
  'transports.form.modeLegend': 'Neyle gidiyorsun',
  'transports.form.timingError': 'Saatleri kontrol et',
  'transports.field.namePlaceholder': 'THY, IST’ten HND’ye',
  'transports.field.place': 'Yer',
  'transports.field.code': 'Kod',
  'transports.field.date': 'Tarih',
  'transports.field.time': 'Şu saatten sonra',
  'transports.field.departurePlaceholder': 'İstanbul Havalimanı',
  'transports.field.arrivalPlaceholder': 'Tokyo Haneda Havalimanı',
  'transports.field.carrier': 'Taşıyıcı',
  'transports.field.serviceNumber': 'Sefer numarası',
  'transports.field.bookingRefHint': 'Bankoda okuyacağın kod.',
  'transports.field.notesPlaceholder':
    'Koridor koltuğu istendi. Bagaj Kyoto’ya kadar aktarmalı verildi.',
  'transports.action.add': 'Yolculuğu ekle',
  'transports.action.save': 'Yolculuğu kaydet',
  'transports.action.saving': 'Yolculuk kaydediliyor',
  'transports.toast.added': 'Yolculuk eklendi',
  'transports.toast.addedBody': 'Artık yolculuk sırasında.',
  'transports.toast.addFailed': 'Yolculuk eklenmedi',
  'transports.toast.updated': 'Yolculuk güncellendi',
  'transports.toast.updateFailed': 'Yolculuk güncellenmedi',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Ad',
  'field.time': 'Saat',
  'field.price': 'Fiyat',
  'field.notes': 'Notlar',
  'field.status': 'Durum',
  'form.saveError': 'Bu kaydedilmedi',
  'action.cancel': 'Vazgeç',
  'action.showCode': '{label} göster',
  'book.status.none': 'Durumu yok',
  'book.status.pending': 'Bekliyor',
  'book.status.confirmed': 'Onaylandı',
  'book.status.completed': 'Tamamlandı',
  'book.status.cancelled': 'İptal edildi',
  'book.toast.statusFailed': 'Durum değişmedi',
  'book.toast.statusFailedBody': 'Rezervasyon önceki durumunda kaldı.',
  'book.toast.removed': 'Rezervasyon kaldırıldı',
  'book.toast.removeFailed': 'Rezervasyon kaldırılamadı',
  'book.empty.title': 'Henüz rezervasyon yok',
  'book.empty.body':
    'Konaklamalar, masalar, turlar ve biletler buraya ait — kapıda arayacağın yerdeki onay numarasıyla ve onları zaman çizgisine oturtan tarihle.',
  'book.empty.action': 'İlk rezervasyonu ekle',
  'book.filtered.title': 'Bu türden henüz bir şey yok',
  'book.filtered.body':
    'Seçtiğin türlerden burada rezervasyon yok. Filtreyi temizleyip gerisini gör.',
  'book.filtered.action': 'Filtreyi temizle',
  'book.panel.outstanding': 'Hâlâ halledilecek',
  'book.panel.outstandingEmpty':
    'Bekleyen bir şey yok — buradaki her şey halledildi.',
  'book.panel.settled': 'Halledildi',
  'book.panel.settledEmpty':
    'Henüz hiçbir şey halledilmedi — hepsinin hâlâ peşine düşülecek.',
  'book.import.badge': 'Denetlenmemiş içe aktarma',
  'book.import.hint':
    'Bir onaydan içe aktarıldı. Açıp kaydedince denetlenmiş sayılır.',
  'book.import.action': 'İçe aktar',
  'book.import.title': 'Rezervasyonları bir dosyadan içe aktar',
  'book.import.description':
    'Bir onay belgesi bırak, biz okuruz. Sen görmeden yolculuğa hiçbir şey eklenmez.',
  'book.import.drop.idle': 'Dosyaları buraya bırak ya da seç',
  'book.import.drop.active': 'Eklemek için bırak',
  'book.import.drop.formats':
    'PDF, kaydedilmiş e-posta, web sayfası, fotoğraf, Word, Excel, takvim dosyası ya da JSON dökümü.',
  'book.import.drop.limits':
    'Bir seferde en çok {files} dosya, her biri {size} boyutuna kadar.',
  'book.import.drop.browse': 'Dosya seç',
  'book.import.refused.format':
    '“{filename}” bu içe aktarmanın okuyabileceği bir dosya değil. PDF, kaydedilmiş e-posta, web sayfası, fotoğraf, Word ya da Excel belgesi, takvim dosyası ya da JSON dökümü okur.',
  'book.import.refused.tooMany':
    'Bir seferde yalnızca {files} dosya. Kalanlar eklenmedi.',
  'book.import.refused.tooLarge':
    '“{filename}” {size} boyutunda. İçe aktarma {limit} boyutuna kadar dosya okur.',
  'book.import.refused.empty': '“{filename}” boş, yani okunacak bir şey yok.',
  'book.import.ceiling.title': 'Bu çalışma alanı bu ay bütün onaylarını okudu',
  'book.import.ceiling.body':
    'Plan ayda {ceiling} dosya okumasını kapsıyor ve hak ayın birinde yenilenir. Rezervasyonu elle eklemeye devam edebilirsin.',
  'book.import.ceiling.none':
    'Onay dosyası okumak bu çalışma alanının planına dahil değil',
  'book.import.ceiling.noneBody':
    'Onayın senin için okunması için planı yükselt. Rezervasyonu elle eklemek her zaman açık.',
  'book.import.widget.title': 'Onaylar okunuyor',
  'book.import.widget.working': '{total} dosyadan {done} tanesi okundu',
  'book.import.widget.file': '“{filename}” okunuyor',
  'book.import.widget.done': {
    one: 'Gözden geçirilecek bir rezervasyon hazır',
    other: 'Gözden geçirilecek {count} rezervasyon hazır',
  },
  'book.import.widget.review': 'Gözden geçir',
  'book.import.widget.failed': '“{filename}” okunamadı',
  'book.import.widget.stalled': 'Bu beklenenden uzun sürüyor',
  'book.import.widget.check': 'Yeniden bak',
  'book.import.widget.dismiss': 'Kapat',
  'book.import.review.dismissWarning':
    '“{filename}” kapatılsın mı? Onaylanmamış satırlara bu kayıt üzerinden erişilemeyecek. İncelemeyi kapatmak işi korur. Satırlar artık görünmüyorsa geçici verilerin süresi dolmuş olabilir; işi kapatabilir veya yeniden kontrol edebilirsiniz.',
  'book.import.review.title': 'Okuduklarımız',
  'book.import.review.from': '“{filename}” dosyasından',
  'book.import.review.selectAll': 'Tümünü seç',
  'book.import.review.selectNone': 'Hiçbirini seçme',
  'book.import.review.confirm': {
    one: '{count} rezervasyon ekle',
    other: '{count} rezervasyon ekle',
  },
  'book.import.review.confirmNone': 'Eklemek için bir rezervasyon seç',
  'book.import.review.cancel': 'Vazgeç',
  'book.import.review.needsReview': 'Bakmak gerek',
  'book.import.review.needsReviewHint':
    'Bazı alanlar belgede yoktu. Ekledikten sonra rezervasyonu aç.',
  'book.import.review.noPrice': 'Fiyat okunmadı',
  'book.import.review.noPriceHint':
    'Belge fiyatı açıkça yazmamıştı, tahmin edilmek yerine boş bırakıldı.',
  'book.import.review.untitled': 'Adı olmayan rezervasyon',
  'book.import.empty.title': 'O dosyada rezervasyon bulamadık',
  'book.import.empty.body':
    '“{filename}” içinde onaya benzeyen bir şey yoktu. Başka bir dosya dene ya da rezervasyonu elle ekle.',
  'book.import.failed.title': '“{filename}” okunamadı',
  'book.import.failed.body':
    'Dosya açıldı ama içinden bir şey çıkarılamadı. Başka bir dosya dene ya da rezervasyonu elle ekle.',
  'book.import.failed.retry': 'Başka bir dosya dene',
  'book.import.uploadFailed': '“{filename}” yüklenmedi',
  'book.import.uploadRetry': 'Yeniden dene',
  'book.import.actionFailed': 'Birazdan yeniden dene.',
  'book.import.toast.added': {
    one: 'Bir rezervasyon eklendi',
    other: '{count} rezervasyon eklendi',
  },
  'book.import.partial.title':
    '{total} rezervasyondan {written} tanesi eklendi',
  'book.import.partial.body':
    'Kalanlar hâlâ seçili. Yeniden eklemek yalnızca onları yazar.',
  'book.import.partial.retry': 'Kalanları ekle',
  'book.journeyLink': 'Ulaşım sekmesinde',
  'filter.all': 'Hepsi',
  'book.remove.body':
    'Zaman çizgisinden tamamen çıkar. Yalnızca iptal edildiyse kaydı korumak için durumunu “İptal edildi” yap.',
  'book.remove.confirm': 'Rezervasyonu kaldır',
  'book.menu.edit': 'Rezervasyonu düzenle…',
  'book.menu.open': 'Rezervasyonu aç',
  'book.noDate': 'Henüz tarih yok',
  'book.until': 'Bitiş',
  'book.provider': 'Sağlayıcı',
  'book.where': 'Nerede',
  'book.guests': 'Kişi',
  'book.confirmation': 'Onay',
  'book.undated': 'Tarih ver, zaman çizgisine katılsınlar',
  statusOf: '{title} durumu',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Henüz durumu yok',
  'book.statusChoice.pending': 'Bekliyor — top onlarda',
  'book.dialog.addTitle': 'Rezervasyon ekle',
  'book.dialog.editTitle': 'Bu rezervasyonu düzenle',
  'book.dialog.typeLegend': 'Ne tür bir rezervasyon',
  'book.field.namePlaceholder': 'İstiklal Caddesi 15',
  'book.field.priceHint': 'Henüz ödenmediyse boş bırak.',
  'book.field.confirmation': 'Onay numarası',
  'book.field.confirmationHint': 'Bankoda soracakları kod.',
  'book.field.day': 'Bir güne bağla',
  'book.field.dayHint': 'Programa sabitler, böylece planda görünür.',
  'book.field.noDay': 'Programın dışında',
  'book.field.link': 'Bağlantı',
  'book.field.notesPlaceholder':
    'Geç giriş ayarlandı. Asansörden uzak bir oda iste.',
  'book.action.add': 'Rezervasyonu ekle',
  'book.action.save': 'Rezervasyonu kaydet',
  'book.action.saving': 'Rezervasyon kaydediliyor',
  'book.toast.added': 'Rezervasyon eklendi',
  'book.toast.addedBody': 'Artık zaman çizgisinde.',
  'book.toast.addFailed': 'Rezervasyon eklenmedi',
  'book.toast.updated': 'Rezervasyon güncellendi',
  'book.toast.updateFailed': 'Rezervasyon güncellenmedi',
  'book.toast.ledgerRefused': 'Kaydedildi ama masraflara eklenmedi',
  'book.toast.ledgerRefusedBody':
    'Rezervasyonu açıp yeniden kaydedin; masraf satırı eklenir.',

  'book.emptyFacts':
    'Adının dışında henüz bir şey yok. Saati, fiyatı ve onay numarasını eklemek için aç.',
  'book.onItinerary': 'Programda: {day}',
  'book.dayNumber': '{n}. gün',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Diğer',
  'book.field.host': 'Otel veya ev sahibi',
  'book.field.restaurant': 'Restoran adı',
  'book.field.operator': 'Düzenleyen',
  'book.field.issuer': 'Veren kurum',
  'book.field.carrier': 'Taşıyıcı',
  'book.field.address': 'Adres',
  'book.field.meetingPoint': 'Buluşma noktası',
  'book.field.venue': 'Mekân',
  'book.field.fromTo': 'Nereden nereye',
  'book.field.checkIn': 'Giriş',
  'book.field.date': 'Tarih',
  'book.field.validOn': 'Geçerli',
  'book.field.departs': 'Kalkış',
  'book.field.checkOut': 'Çıkış',
  'book.field.ends': 'Bitiş',
  'book.field.arrives': 'Varış',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Ghibli Müzesi',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Bunu senin için kim tutuyor',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 twin oda',
  'book.example.restaurantTitle': 'Den’de akşam yemeği',
  'book.example.activityTitle': 'teamLab Planets, 4 bilet',
  'book.example.tourTitle': 'Arashiyama bambu ormanında yürüyüş',
  'book.example.ticketTitle': 'Ghibli Müzesi, 10:00 girişi',
  'book.example.transportTitle': 'Nozomi 21 ile Kyoto’ya',
  'book.example.otherTitle': 'Ne ayırttın',
  'book.hint.accommodation':
    'Bir otel, bir ryokan, bir daire — nerede uyuyorsan.',
  'book.hint.restaurant': 'Ayrılmış bir masa. Seni saate bağlarlar.',
  'book.hint.activity': 'Bir ders, bir hamam, ayırtılmış bir deneyim.',
  'book.hint.tour': 'Bir yer, bir saat ve bekleyen bir rehber.',
  'book.hint.ticket':
    'Saatli giriş, müze kartı, bir maç. Kodu elinin altında tut.',
  'book.hint.transport':
    'Ayrılmış bir koltuk. Kodlu tam yolculuklar {module} bölümüne ait.',
  'book.hint.other': 'Adına tutulmuş ve diğerlerine uymayan her şey.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Bavul',
  'lists.kind.todo': 'Yapılacaklar',
  'lists.kind.shopping': 'Alışveriş',
  'lists.kind.documents': 'Belgeler',
  'lists.kind.fallback': 'Liste',
  'colour.none': 'Renk yok',
  'colour.pine': 'Çam',
  'colour.inkBlue': 'Mürekkep mavisi',
  'colour.amber': 'Kehribar',
  'colour.green': 'Yeşil',
  'colour.red': 'Kırmızı',
  'colour.slate': 'Arduvaz',
  'lists.toast.created': 'Liste oluşturuldu',
  'lists.toast.createdBody': 'Unutmaman gereken ilk şeyi ekle.',
  'lists.toast.createFailed': 'Liste oluşturulmadı',
  'lists.toast.updated': 'Liste güncellendi',
  'lists.toast.updateFailed': 'Liste güncellenmedi',
  'lists.error.weightLimit': 'Ağırlık sınırı gram cinsinden tam sayıdır.',
  'lists.dialog.editTitle': 'Bu listeyi düzenle',
  'lists.dialog.editBody':
    'Adını değiştir, türünü değiştir ya da tek bir yolcuya devret.',
  'lists.dialog.addBody':
    'Bavul, yapılacaklar, alışveriş ve unutmaman gereken belgeler — her biri kendi listesini alır.',
  'lists.action.new': 'Yeni liste',
  'lists.field.namePlaceholder': 'El bagajı',
  'lists.field.kind': 'Tür',
  'lists.field.kindAria': 'Liste türü',
  'lists.field.owner': 'Şuna ait',
  'lists.field.ownerHint': 'Paylaşılan listeleri herkes işaretleyebilir.',
  'lists.field.everyone': 'Yolculuktaki herkes',
  'lists.field.weightLimit': 'Ağırlık sınırı',
  'lists.field.weightLimitHint': 'Gram. Uyulacak bir sınır yoksa boş bırak.',
  'colour.legend': 'Renk',
  'lists.action.saving': 'Liste kaydediliyor',
  'lists.action.save': 'Listeyi kaydet',
  'lists.action.create': 'Listeyi oluştur',
  'lists.item.toast.added': 'Madde eklendi',
  'lists.item.toast.addFailed': 'Madde eklenmedi',
  'lists.item.toast.updated': 'Madde güncellendi',
  'lists.item.toast.updateFailed': 'Madde güncellenmedi',
  'lists.item.error.quantity': 'Adet 1 ile 999 arasında bir tam sayıdır.',
  'lists.item.error.weight': 'Ağırlık gram cinsinden tam sayıdır.',
  'lists.item.dialog.editTitle': 'Bu maddeyi düzenle',
  'lists.item.dialog.addTitle': 'Bir madde ekle',
  'lists.item.field.label': 'Madde',
  'lists.item.field.placeholder': 'Pasaport',
  'field.category': 'Kategori',
  'lists.item.field.priority': 'Öncelik',
  'lists.priorityChoice.high': 'Yüksek — sakın unutma',
  'lists.priorityChoice.low': 'Düşük — yer kalırsa',
  'lists.priorityChoice.normal': 'Olağan',
  'lists.item.field.quantity': 'Adet',
  'lists.item.field.weight': 'Ağırlık',
  'lists.item.field.weightHint': 'Gram, adet başına.',
  'lists.item.field.owner': 'Bu kimin işi',
  'lists.item.owner.nobody': 'Kimse özellikle',
  'lists.item.action.saving': 'Madde kaydediliyor',
  'lists.item.action.save': 'Maddeyi kaydet',
  'lists.item.action.add': 'Listeye ekle',
  'lists.template.loadError': 'Şablonlar şu anda yüklenemedi.',
  'lists.template.toast.added': 'Şablondan liste eklendi',
  'lists.template.toast.addFailed': 'Şablon uygulanmadı',
  'lists.template.error.apply': 'Bu uygulanamadı',
  'lists.template.error.load': 'Şablonlar yüklenmedi',
  'lists.template.empty.title': 'Henüz şablon yok',
  'lists.template.empty.body':
    'Bir listede “{menu}” seçeneğini seçin; şablon sonraki her gezi için burada olur.',
  'lists.template.applying': 'Şablon uygulanıyor',
  'lists.template.dialogTitle': 'Bir şablondan başla',
  'lists.template.loading': 'Şablonlar yükleniyor',
  'lists.template.apply': 'Şablonu uygula',
  'lists.template.from': 'Şablondan',
  'lists.template.save.menu': 'Şablon olarak kaydet',
  'lists.template.save.title': 'Şablon olarak kaydet',
  'lists.template.save.disclosure':
    'Çalışma alanınızdaki herkes bu şablonu içindekilerle birlikte görebilecek ve ondan bir liste başlatabilecek.',
  'lists.template.save.nameLabel': 'Şablon adı',
  'lists.template.save.submit': 'Şablonu kaydet',
  'lists.template.save.saving': 'Şablon kaydediliyor',
  'lists.template.save.toast': 'Şablon kaydedildi',
  'lists.template.save.toastBody':
    '“{name}” olarak kaydedildi. Herhangi bir gezide “{from}” ile ondan liste başlatın.',
  'lists.template.save.toastFailed': 'Şablon kaydedilmedi',
  'lists.template.save.failed':
    'Şablon kaydedilmedi. Bağlantınızı kontrol edip yeniden deneyin.',
  'lists.template.save.forbidden':
    'Gezinin listelerini şablon olarak yalnızca sahibi ve düzenleyenler kaydedebilir.',
  'lists.template.save.conflict.title':
    'Çalışma alanınızda “{name}” adlı bir şablon zaten var',
  'lists.template.save.conflict.body':
    'Başka bir ad seçin ya da bunu “{suggested}” olarak kaydederek ikisini de tutun.',
  'lists.template.save.conflict.copy': '“{suggested}” olarak kaydet',
  'lists.template.save.replace.action': 'Değiştir',
  'lists.template.save.replace.title': '“{name}” değiştirilsin mi?',
  'lists.template.save.replace.body':
    'Şablon, çalışma alanınızdaki herkes için bu listeyle değiştirilir. Ondan önceden oluşturulmuş listeler değişmez. Bu işlem geri alınamaz.',
  'lists.template.save.replace.confirm': 'Şablonu değiştir',
  'lists.template.save.replace.busy': 'Şablon değiştiriliyor',
  'lists.template.save.limit.templates':
    'Çalışma alanınız en fazla {max} şablon tutar. Artık kullanmadığınız birini silin, sonra bunu kaydedin.',
  'lists.template.save.limit.items':
    'Bir şablon en fazla {max} öğe içerir ve bu listede daha fazlası var.',
  'lists.template.delete.label': '“{name}” öğesini sil',
  'lists.template.delete.title': '“{name}” silinsin mi?',
  'lists.template.delete.body': {
    one: 'Şablon ve içindeki {value} öğe, çalışma alanınızdaki herkes için kaldırılır. Bu şablondan daha önce oluşturulan listeler değişmez. Bu işlem geri alınamaz.',
    other:
      'Şablon ve içindeki {value} öğe, çalışma alanınızdaki herkes için kaldırılır. Bu şablondan daha önce oluşturulan listeler değişmez. Bu işlem geri alınamaz.',
  },
  'lists.template.delete.confirm': 'Şablonu sil',
  'lists.template.delete.done': '“{name}” silindi.',
  'lists.template.delete.toastFailed': 'Şablon silinmedi',
  'lists.template.delete.failed':
    'Bu şablon silinmedi. Bağlantınızı kontrol edip yeniden deneyin.',
  'lists.template.delete.forbidden':
    'Bu şablonu yalnızca kaydeden kişi veya çalışma alanı yöneticisi silebilir.',
  'lists.template.rename.label': '“{name}” öğesini yeniden adlandır',
  'lists.template.rename.title': 'Şablonu yeniden adlandır',
  'lists.template.rename.body':
    'Çalışma alanınızdaki herkes yeni adı görür. Şablonun içeriği aynı kalır.',
  'lists.template.rename.submit': 'Şablonu yeniden adlandır',
  'lists.template.rename.saving': 'Şablon yeniden adlandırılıyor',
  'lists.template.rename.done': 'Yeni ad: “{name}”.',
  'lists.template.rename.conflict':
    'Çalışma alanınızda “{name}” adlı bir şablon zaten var. Başka bir ad seçin.',
  'lists.template.rename.toastFailed': 'Şablon yeniden adlandırılmadı',
  'lists.template.rename.failed':
    'Şablon yeniden adlandırılmadı. Bağlantınızı kontrol edip yeniden deneyin.',
  'lists.template.rename.forbidden':
    'Bu şablonu yalnızca kaydeden kişi veya çalışma alanı yöneticisi yeniden adlandırabilir.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Atanmamış',
  'lists.toast.listRemoved': 'Liste kaldırıldı',
  'lists.toast.listRemoveFailed': 'Liste kaldırılmadı',
  'lists.toast.itemRemoved': 'Madde kaldırıldı',
  'lists.toast.itemRemoveFailed': 'Madde kaldırılmadı',
  'lists.toast.reset': 'Liste sıfırlandı',
  'lists.toast.resetBody': 'Bütün işaretler kalktı, sıradaki yolculuğa hazır.',
  'lists.toast.resetFailed': 'Liste sıfırlanmadı',
  'lists.toast.tickFailed': 'İşaret kaydedilmedi',
  'lists.toast.tickFailedBody': 'Madde eskisi gibi geri döndü.',
  'lists.toast.tickPartlyFailedBody':
    'Maddelerin yalnızca bir kısmı kaydedildi. Kalanlar eskisi gibi.',
  'lists.toast.assignFailed': 'Atama kaydedilmedi',
  'lists.toast.orderFailed': 'Yeni sıra kaydedilmedi',
  'lists.toast.orderFailedBody': 'Liste eskisi gibi geri döndü.',
  'lists.filter.todo': 'Hâlâ yapılacak',
  'lists.filter.done': 'Bitti',
  'lists.scope.all': 'Bütün listeler',
  'lists.scope.shared': 'Paylaşılan',
  'lists.scope.mine': 'Benim',
  'lists.empty.mine.title': 'Henüz kendine ait liste yok',
  'lists.empty.shared.title': 'Henüz paylaşılan liste yok',
  'lists.empty.mine.body':
    'Kendi listeni yalnızca sen işaretlersin — kimsenin görmesi gerekmeyen şeyler için iyi.',
  'lists.empty.shared.body':
    'Paylaşılan listeyi herkes işaretler, böylece iki kişi aynı adaptörü koymaz.',
  'lists.remove.list': 'Listeyi kaldır',
  'lists.remove.item': 'Maddeyi kaldır',
  'lists.remove.itemBody': 'Bu listeden çıkar. Başka bir şey değişmez.',
  'lists.menu.editList': 'Listeyi düzenle…',
  'lists.menu.tickAll': 'Hepsini işaretle',
  'lists.menu.untickAll': 'Bütün işaretleri kaldır',
  'lists.menu.reset': 'Sıradaki yolculuk için sıfırla',
  'lists.menu.dragOrderLong': 'Sürükleyebileceğin bir sıraya geç',
  'lists.menu.groupAgain': 'Yeniden gruplar halinde göster',
  'lists.menu.dragOrder': 'Sürüklenebilir bir sıraya geç',
  'lists.menu.groupByCategory': 'Gruplar halinde göster',
  'lists.weight.packed': '{weight} yerleşti',
  'lists.weight.packedOver': '{weight} yerleşti — sınırın üstünde',
  'lists.weight.packedOf': '{limit} sınırından {weight} yerleşti',
  'lists.weight.packedOfOver':
    '{limit} sınırından {weight} yerleşti — sınırın üstünde',
  'lists.progress.ticked': '{total} maddeden {done} tanesi işaretli',
  'lists.items.empty.title': 'Bu liste boş',
  'lists.items.empty.body':
    'Unutmaman gereken ilk şeyi ekle — aşağıdaki alan en hızlısı.',
  'lists.items.doneEmpty.title': 'Henüz işaretlenmiş bir şey yok',
  'lists.items.doneEmpty.body': 'Bir şey işaretle, burada görünür.',
  'lists.items.todoEmpty.title': 'Burada her şey bitti',
  'lists.items.todoEmpty.body':
    'Bu listedeki her madde işaretli. Görmek için “{label}” seçeneğine geç.',
  'lists.category.other': 'Geri kalan her şey',
  'lists.group.add': 'Grup ekle',
  'lists.group.addAria': '{list} listesine grup ekle',
  'lists.group.dialog.addTitle': 'Grup ekle',
  'lists.group.field.name': 'Grup adı',
  'lists.group.field.namePlaceholder': 'Giysiler',
  'lists.group.error.name': 'Grup adı 1 ile 60 karakter arasında olur.',
  'lists.group.error.duplicate': 'Bu listede bu adda bir grup zaten var.',
  'lists.group.error.ceiling': 'Bir liste en fazla {max} grup alır.',
  'lists.item.error.ceiling': 'Bir liste en fazla {max} öğe alır.',
  'lists.group.toast.added': 'Grup eklendi',
  'lists.group.toast.addFailed': 'Grup eklenemedi.',
  'lists.group.toast.addFailedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.dialog.renameTitle': 'Bu grubu yeniden adlandır',
  'lists.group.dialog.save': 'Adı kaydet',
  'lists.group.menu.rename': 'Grubu yeniden adlandır…',
  'lists.group.menu.delete': 'Grubu sil',
  'lists.group.menu.up': 'Yukarı taşı',
  'lists.group.menu.down': 'Aşağı taşı',
  'lists.group.menu.tickAll': 'Bu gruptaki hepsini işaretle',
  'lists.group.menu.untickAll': 'Bu gruptaki bütün işaretleri kaldır',
  'lists.group.toast.moved':
    '{name} artık {total} grup içinde {position}. sırada',
  'lists.group.toast.reorderFailed':
    'Bu sıra kaydedilemedi. Gruplar eskisi gibi.',
  'lists.group.toast.reorderFailedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.toggle': '{name} grubundaki öğeler',
  'lists.starter.action': 'Başlangıç setini ekle',
  'lists.starter.preview': {
    one: 'Belgeler, giysiler, kişisel bakım, teknoloji ve sağlık. Başlamak için öğe sayısı: {count}.',
    other:
      'Belgeler, giysiler, kişisel bakım, teknoloji ve sağlık. Başlamak için öğe sayısı: {count}.',
  },
  'lists.starter.toast': 'Başlangıç seti eklendi',
  'lists.starter.failed': 'Başlangıç seti eklenmedi. Hiçbir şey değişmedi.',
  'lists.starter.group.documents': 'Belgeler',
  'lists.starter.group.clothing': 'Giysiler',
  'lists.starter.group.toiletries': 'Kişisel bakım',
  'lists.starter.group.tech': 'Teknoloji',
  'lists.starter.group.health': 'Sağlık',
  'lists.starter.item.passport': 'Pasaport veya kimlik',
  'lists.starter.item.insurance': 'Seyahat sigortası',
  'lists.starter.item.tickets': 'Biletler ve rezervasyonlar',
  'lists.starter.item.cards': 'Banka kartları ve nakit',
  'lists.starter.item.tshirts': 'Tişörtler',
  'lists.starter.item.underwear': 'İç çamaşırı ve çorap',
  'lists.starter.item.jacket': 'Ceket',
  'lists.starter.item.shoes': 'Rahat ayakkabı',
  'lists.starter.item.toothbrush': 'Diş fırçası ve macunu',
  'lists.starter.item.shampoo': 'Şampuan ve sabun',
  'lists.starter.item.deodorant': 'Deodorant',
  'lists.starter.item.sunscreen': 'Güneş kremi',
  'lists.starter.item.charger': 'Telefon şarj aleti',
  'lists.starter.item.powerbank': 'Powerbank',
  'lists.starter.item.adapter': 'Priz adaptörü',
  'lists.starter.item.headphones': 'Kulaklık',
  'lists.starter.item.medication': 'Reçeteli ilaçlar',
  'lists.starter.item.firstAid': 'İlk yardım çantası',
  'lists.starter.item.painkillers': 'Ağrı kesici',
  'lists.starter.item.sanitizer': 'El dezenfektanı',
  'lists.group.remove.title': '“{name}” silinsin mi?',
  'lists.group.remove.confirm': 'Grubu sil',
  'lists.group.remove.body': {
    one: 'İçindeki {count} öğe, grupsuz olarak listede kalır.',
    other: 'İçindeki {count} öğe, grupsuz olarak listede kalır.',
  },
  'lists.group.remove.bodyEmpty': 'İçinde bir şey yok.',
  'lists.group.toast.renamed': 'Grup yeniden adlandırıldı',
  'lists.group.toast.removed': 'Grup silindi',
  'lists.group.toast.renameFailed':
    'Yeni ad kaydedilemedi. Grup eski adını koruyor.',
  'lists.group.toast.renameFailedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.toast.removeFailed': 'Grup silinemedi. Öğeleri olduğu yerde.',
  'lists.group.toast.removeFailedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.legacy.body':
    'Bu başlıklar henüz yeniden adlandırılamaz veya silinemez.',
  'lists.group.legacy.action': 'Gruba dönüştür',
  'lists.group.legacy.actionAria':
    '{list} listesindeki başlıkları gruba dönüştür',
  'lists.group.legacy.done':
    'Artık onları yeniden adlandırabilir, silebilir, daraltabilir, aralarında öğe taşıyabilir ve kimin hazırlayacağını belirleyebilirsiniz.',
  'lists.group.people.title': 'Kim hazırlıyor',
  'lists.group.people.done': 'Tamam',
  'lists.group.peopleAria':
    '{name} grubunu kimin hazırlayacağını seçin, şu an: {people}',
  'lists.group.peopleNone': 'Henüz kimse yok',
  'lists.group.toast.peopleSaved':
    '{name} grubunu kimin hazırladığı kaydedildi',
  'lists.group.toast.peopleFailed':
    'Kimin hazırladığı kaydedilemedi. Hiçbir şey değişmedi.',
  'lists.group.toast.peopleFailedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.legacy.ceiling':
    'Mevcut gruplarla birlikte {max} grupluk sınırı aşarlar.',
  'lists.group.legacy.failed':
    'Başlıklar dönüştürülemedi. Hiçbir şey değişmedi.',
  'lists.group.legacy.failedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.empty': 'Bu grupta henüz bir şey yok',
  'lists.group.toast.itemAdded': '{name} eklendi',
  'lists.item.menu.moveTo': 'Taşı…',
  'lists.item.moveTo.title': '“{name}” şuraya taşınsın',
  'lists.item.toast.moved': '“{item}”, {group} grubuna taşındı',
  'lists.item.toast.movedOut': '“{item}”, “Geri kalan her şey” altına taşındı',
  'lists.item.toast.moveFailed': 'Taşıma kaydedilmedi. Öğe eski yerinde.',
  'lists.item.toast.moveFailedBody': 'Biraz sonra yeniden deneyin.',
  'lists.group.addItem': '{name} grubuna öğe ekle',
  'lists.item.field.group': 'Grup',
  'lists.item.field.groupHint':
    'İsteğe bağlı. Grubu olmayan öğeler “Diğer her şey” altında durur.',
  'lists.item.field.groupNone': 'Grup yok',
  'lists.item.field.groupLegacy':
    'Şu anda henüz grup olmayan “{heading}” başlığı altında.',
  'lists.items.empty.viewerBody': 'Bu listeye henüz bir şey eklenmedi.',
  'lists.dnd.fallbackName': 'bu maddeyi',
  'lists.dnd.picked': '{name} kaldırıldı.',
  'lists.dnd.dropped': '{name} bırakıldı. Yeni sıra kaydediliyor.',
  'lists.dnd.cancelled': 'İptal edildi. Sıra değişmedi.',
  'lists.menu.editItem': 'Maddeyi düzenle…',
  'lists.quickAdd.placeholder': 'Bir madde yaz ve Enter’a bas',
  'lists.quickAdd.aria': 'Bu listeye bir madde ekle',
  'lists.quickAdd.detailsHint': 'Ağırlık, grup veya sorumlu ile ekle',
  'lists.quickAdd.detailsAria': 'Bütün ayrıntılarıyla bir madde ekle',
  'lists.show': 'Göster',
  'lists.priority.high': 'Yüksek',
  'lists.action.add': 'Ekle',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} madde',
    other: '{count} madde',
  },
  'lists.template.copiedIn': {
    one: '{count} madde kopyalandı, işaretlemeye hazır.',
    other: '{count} madde kopyalandı, işaretlemeye hazır.',
  },
  'lists.remove.listBody': {
    one: 'Liste ve {count} maddesi bu yolculuktan çıkar. Kaydettiğin şablonlara dokunulmaz.',
    other:
      'Liste ve {count} maddesi bu yolculuktan çıkar. Kaydettiğin şablonlara dokunulmaz.',
  },

  'lists.item.dialog.body':
    'Ad dışında her şey isteğe bağlı — ağırlık toplam yükü gerçek kılar, grup ise öğeyi bir başlığın altına koyar.',
  'lists.template.dialogBody':
    'Şablon, çalışma alanınızın sakladığı bir listedir. Uygulamak onu bu geziye yeni bir liste olarak kopyalar — özgün şablon olduğu gibi kalır.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': '“{name}” kaldırılsın mı?',
  actionsFor: '{name} için işlemler',
  'lists.dnd.reorder': '{name} sırasını değiştir',
  'lists.action.untickItem': '{name} işaretini kaldır',
  'lists.action.tickOffItem': '{name} işaretle',
  'lists.item.assignAria': '{name} birine ver',
  'lists.item.reassignAria': '{item} {owner} üzerinde — yeniden ver',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty': 'Bu rezervasyona listede tanıyacağın bir ad ver.',
  'error.titleLong': 'Adı 160 karakterin altında tut.',
  'book.error.required': 'Bu rezervasyonda {field} eksik.',
  'book.error.timeNeedsDate': 'Bir saatin, düştüğü güne ihtiyacı var.',
  'book.error.endTimeNeedsDate': 'Bitiş saatinin, düştüğü güne ihtiyacı var.',
  'book.error.endsBeforeStart': 'Bu, başlamadan bitiyor.',
  'book.fieldName.checkInDay': 'giriş günü',
  'book.fieldName.checkOutDay': 'çıkış günü',
  'book.stay.pickDay': 'Bir gün seç',
  'book.stay.nights': {
    one: '{count} gece',
    other: '{count} gece',
  },
  'book.stay.range': '{from} – {to}',
  'book.stay.label': 'Konaklama',
  'book.remove.keepsNights':
    'Geceler yolculukta kalır. Yalnızca rezervasyon kaldırılır.',
  'book.menu.removeWithStay': 'Rezervasyonu ve konaklamayı kaldır',
  'book.removeStay.body': 'Rezervasyon da ödediği geceler de kaldırılır.',
  'book.toast.stayRemoved': 'Rezervasyon ve konaklama kaldırıldı',
  'book.error.endTimeBeforeStart': 'Bitiş saati başlangıç saatinden önce.',
  'book.error.guests': 'Kişi sayısı 1000’e kadar bir tam sayı olmalı.',
  'error.price': 'Bu tutarı okuyamıyoruz.',
  'book.error.url': 'Bir bağlantı http:// ya da https:// ile başlamalı.',
  'book.error.confirmationLong': 'Bu onay numarası saklamak için fazla uzun.',
  'book.error.stopGone': 'Bu durak artık bu gezide değil.',
  'book.ledger.unlinked':
    'Bu rezervasyonun masraf satırı gezinin masraflarında kalacak, ama artık rezervasyona bağlı olmayacak.',
  'book.ledger.updated':
    'Bu rezervasyonun masraf satırı {money} olarak güncellenecek.',
  'book.ledger.needsDate':
    'Bu rezervasyona bir tarih verin, masrafı gezinin masraflarına eklensin.',
  'book.ledger.added':
    'Bu gezinin masraflarına {money} tutarında bir satır eklenecek.',
  'book.fieldName.provider': 'taşıyıcı',
  'book.fieldName.location': 'yer',
  'book.fieldName.confirmationNumber': 'onay numarası',
  'book.fieldName.link': 'bağlantı',
  'book.fieldName.date': 'tarih',
  'book.fieldName.time': 'saat',
  'book.fieldName.endDate': 'bitiş tarihi',
  'book.fieldName.endTime': 'bitiş saati',
  'book.fieldName.guests': 'kişi sayısı',
  'book.fieldName.price': 'fiyat',
  'book.fieldName.stop': 'durak',
  'book.field.stop': 'Bağlı durak',
  'book.field.stopHint': 'Bu rezervasyon planın hangi durağına ait.',
  'book.field.stopHintEmpty':
    'Önce bir güne yer ekle, sonra bu rezervasyonu ona bağlayabilirsin',
  'book.field.stopPlaceholder': 'Bir durağa bağlı değil',
  'book.field.stopSearch': 'Duraklarda ve günlerde ara',
  'book.field.stopEmpty': 'Eşleşen durak yok',
  'book.ledger.splitStale.title': 'Kaydedildi, ancak bölüşüm artık tutmuyor',
  'book.ledger.splitStale.body':
    'Rezervasyon ve yeni fiyatı kaydedildi, ancak bu masrafın bölüşümü yeni toplamı izleyemedi. Masraflar bölümünde kalemi açıp bölüşümü düzeltin.',
  'book.action.done': 'Tamam',
  'book.copyConfirmation': '{title} için onay numarası',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Uçuş',
  'transports.mode.train': 'Tren',
  'transports.mode.bus': 'Otobüs',
  'transports.mode.ferry': 'Vapur',
  'transports.mode.car': 'Araba',
  'transports.mode.taxi': 'Taksi',
  'transports.mode.transit': 'Toplu taşıma',
  'transports.mode.metro': 'Metro',
  'transports.mode.tram': 'Tramvay',
  'transports.mode.bike': 'Bisiklet',
  'transports.mode.walk': 'Yürüyüş',
  'transports.mode.other': 'Diğer',
  'transports.mode.fallback': 'Yolculuk',
  'transports.rank.earliest': 'En erken varış',
  'transports.rank.fewestChanges': 'En az aktarma',
  'transports.connection.findStop': 'Durak bul',
  'transports.connection.findStopSearch': 'IST, Gar, İstanbul…',
  'transports.connection.findStopEmpty': 'Katalogda bu adda durak yok.',
  'transports.connection.hideStops': 'Durakları gizle',
  'transports.connection.seeStops': 'Durakları gör',
  'transports.connection.saving': 'Bağlantı kaydediliyor',
  'transports.connection.use': 'Bunu al',
  'transports.connection.onFoot': 'Yürüyerek',
  'transports.connection.service': 'Sefer',
  'transports.connection.direct': 'aktarmasız',
  'transports.connection.changes': {
    one: '{changes} aktarma',
    other: '{changes} aktarma',
  },
  'transports.connection.tooLong':
    'Bu bağlantının {max} etaptan fazlası var, bu da tek bir yolculuk kaydının tuttuğundan fazla. Daha kısa bir parça ara, kalanını ayrı yaz.',
  'transports.connection.refusal.ceiling': 'Bu ay arama hakkı kalmadı',
  'transports.connection.refusal.unconfigured':
    'Bu dağıtımda bağlantı araması kapalı',
  'transports.connection.refusal.provider': 'Tarife servisi yanıt vermedi',
  'transports.connection.refusal.plan':
    'Bağlantı araması bu pakete dahil değil',
  'transports.connection.refusal.planBody':
    'Tarifeleri bir gezinin içinden aramak için paketini yükselt. Yolculuk yine elle yazılabilir.',
  'transports.connection.refusal.ceilingBody':
    'Aylık {ceiling} hakkı tükendi; gelecek ayın ilk günü yenilenir. Yolculuk yine elle yazılabilir.',
  'transports.connection.refusal.unconfiguredBody':
    'Burada tarife servisi kurulu değil, bu yüzden hiçbir arama yapılmadı. Yolculuğu elle yaz.',
  'transports.connection.refusal.providerBody':
    'Gösterecek bir şey dönmedi. Birazdan yeniden dene ya da yolculuğu elle yaz.',
  'transports.connection.invitation':
    'İki durak ve bir tarih, tarife yanıtlar. Sen birini seçene kadar hiçbir şey kaydedilmez.',
  'transports.connection.empty':
    'O tarihte bu iki durak arasında bağlantı bulunamadı. Komşu bir istasyon dene ya da tür filtresini genişlet.',
  'transports.connection.credit': 'Tarife verilerinin kaynağı:',
  'transports.connection.searchFailed': 'Arama çalışmadı',
  'transports.connection.searchFailedBody': 'Birazdan yeniden dene.',
  'transports.connection.saved': 'Bağlantı kaydedildi',
  'transports.connection.replaced': 'Güzergâh değiştirildi',
  'transports.connection.replacedBody':
    'Rezervasyon kodu ve koltuk dokunulmadan kaldı.',
  'transports.connection.saveFailed': 'Bağlantı kaydedilmedi',
  'transports.connection.saveError': 'Bu kaydedilmedi',
  'transports.connection.fromHint':
    'Bir durak seç — tarifeye nerede diye sorulur, adı ne diye değil.',
  'transports.connection.toHint': 'Katalogdan bir durak seç.',
  'transports.connection.timeHint':
    'Tarife en yakın birkaç kalkışı döndürür; hangileri olduğunu bu belirler.',
  'transports.connection.onlyModes': 'Yalnızca bu türler',
  'transports.connection.searching': 'Tarife aranıyor',
  'transports.connection.search': 'Bağlantı ara',
  'transports.connection.title': '{from} — {to}',
  'transports.status.idea': 'Fikir',
  'transports.status.pending': 'Bekliyor',
  'transports.status.confirmed': 'Onaylandı',
  'transports.status.completed': 'Tamamlandı',
  'transports.status.cancelled': 'İptal edildi',
  'transports.end.fromAirport': 'Kalkış havalimanı',
  'transports.end.toAirport': 'Varış havalimanı',
  'transports.end.fromPort': 'Kalkış limanı',
  'transports.end.toPort': 'Varış limanı',
  'transports.end.fromStation': 'Kalkış istasyonu',
  'transports.end.toStation': 'Varış istasyonu',
  'transports.end.from': 'Nereden',
  'transports.end.to': 'Nereye',
  'transports.end.pickUp': 'Teslim alma',
  'transports.end.dropOff': 'Teslim etme',
  'transports.end.departureDay': 'Kalkış günü',
  'transports.end.arrivalDay': 'Varış günü',
  'transports.end.pickUpDay': 'Teslim alma günü',
  'transports.end.returnDay': 'Teslim etme günü',
  'transports.dayNumber': '{n}. gün',
  'transports.error.titleEmpty': 'Bu yolculuğa listede tanıyacağın bir ad ver.',
  'transports.error.date': 'Tarih YYYY-AA-GG biçiminde yazılır.',
  'transports.error.time': 'Saat 24 saatlik SS:DD biçiminde yazılır.',
  'transports.error.departureNeedsDate':
    'Kalkış saatinin, düştüğü güne ihtiyacı var.',
  'transports.error.arrivalNeedsDate':
    'Varış saatinin, düştüğü güne ihtiyacı var.',
  'transports.error.code': 'Kod 2 ile 8 arası harf ya da rakamdır.',
  'transports.error.distance':
    'Mesafe kilometre cinsinden bir sayıdır, 100.000’e kadar.',
  'transports.error.arrivesBeforeDeparts':
    'Bu yolculuk kalkmadan önce varıyor.',
  'transports.error.timingHint':
    'Saatlerden birini kaydır da bu yolculuğa gerçekten yetişilebilsin.',
  'transports.error.arrivalDayBeforeDeparture':
    'Varış günü kalkış gününden önce geliyor.',
  'transports.error.returnDayBeforePickUp':
    'Teslim etme günü teslim alma gününden önce geliyor.',
  'transports.field.noDay': 'Henüz gün yok',
  'transports.fill.legend': 'Bunu nasıl doldurursunuz',
  'transports.fill.manual': 'Kendiniz girin',
  'transports.fill.searchAgain': 'Tekrar ara',
  'transports.fill.search': 'Bağlantı ara',
  'transports.chain.unsplit': 'Yeniden tek bir yolculuk yap',
  'transports.field.arrivalDayHint':
    'Ertesi sabah varan bir yolculuk bunu burada söyler.',
  'transports.chain.splitHint':
    'Yolda aktarma mı var? Her parçayı kendi sefer numarası, peronu, koltuğu ve saatleriyle kaydedin.',
  'transports.chain.split': 'Etaplara böl',
  'transports.chain.stopNumber': '{n}. durak',
  'transports.chain.change': '{n}. aktarma',
  'transports.chain.removeStation': '{label} kaldır',
  'transports.chain.findStation': 'Havalimanı veya istasyon bul',
  'transports.chain.findStationFor':
    '{label} için havalimanı veya istasyon bul',
  'transports.chain.findPlaceholder': 'IST, Havalimanı, İstanbul…',
  'transports.chain.findEmpty': 'Eşleşme yok — durağı aşağıya kendin yaz.',
  'transports.chain.stopLabel': 'Durak',
  'transports.chain.stopPlaceholder': 'Ankara Gar',
  'transports.chain.timezoneHint': 'Bu durak hangi saate göre',
  'transports.chain.timezoneAt': '{label} saat dilimi',
  'transports.chain.timezonePlaceholder': 'Belirtilmedi',
  'transports.chain.timezoneSearch': 'Tokyo, Lizbon, UTC…',
  'transports.chain.acrossClocks': 'iki saat arasında {gap}',
  'transports.chain.addStopAfter': '{label} sonrasına durak ekle',
  'transports.chain.servicePlaceholder': 'YHT 82004',
  'transports.chain.leaves': '{label} kalkış',
  'transports.chain.reaches': '{label} varış',
  'transports.chain.dayOfLeg': '{n}. etabın {label}',
  'transports.chain.formError': 'Bu zincir kaydedilemiyor',
  'transports.chain.atCap':
    'Bir zincir en çok {max} etap tutar — bu, bir kaydın taşıdığının sınırıdır, bir yolculuğun kaç aktarması olabileceğinin değil.',
  'transports.chain.hint':
    'Tren değişimini kaydetmek için herhangi bir etaba durak ekle; her etap kendi sefer numarasını, peronunu ve koltuğunu tutar.',
  'transports.field.timezone': 'Saat dilimi',
  'transports.field.platform': 'Peron',
  'transports.chain.legNumber': '{n}. etap',
  'transports.chain.platform': '{value}. peron',
  'transports.chain.seat': '{value}. koltuk',
  'transports.chain.error.stopName':
    'Her durağın bir adı olmalı — aktarmayı burada yapıyorsunuz.',
  'transports.chain.error.stopNameLong':
    'Bir durağın adı 200 karakterin altında kalmalı.',
  'transports.chain.error.timezone': 'Listeden bir saat dilimi seçin.',
  'transports.chain.error.tooManyLegs': 'Bir zincir en fazla {max} etap tutar.',
  'transports.bookingRefFor': '{title} için rezervasyon numarası',
  'transports.doorToDoor': 'Kapıdan kapıya {gap} sürüyor.',
  'transports.title.fromTo': '{operator} {from} – {to}',
  'transports.title.from': '{operator} {from} çıkışlı',
  'transports.title.to': '{operator} {to} varışlı',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Karşılaştırılacak saat yok',
  'transports.junction.unknown.detail':
    'İki yolculuğa da tarih ve saat gir, bu aktarma senin için denetlenir.',
  'transports.junction.impossible.headline':
    'Önceki yolculuk varmadan {gap} önce kalkıyor',
  'transports.junction.impossible.detail':
    '“{to}”, “{from}” varmadan kalkıyor; ikisine de yetişilmez. Birini kaydır.',
  'transports.junction.tight.headline': 'Aktarma için {gap}',
  'transports.junction.tight.detail':
    '{mode} genelde yaklaşık {required} gerektirir. Bu sefer dar.',
  'transports.junction.tight.detailAt':
    '{place} içinde {mode} genelde yaklaşık {required} gerektirir. Bu sefer dar.',
  'transports.junction.ok.headline': 'Arada {gap}',
  'transports.junction.ok.detail':
    '{landing} varışlı, ama sonraki yolculuk {boarding} çıkışlı — karşıya geçmen gerekecek.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Not paylaşıldı',
  'collab.note.toast.sharedBody': 'Yolculuktaki herkes artık görüyor.',
  'collab.note.toast.shareFailed': 'Not paylaşılmadı',
  'collab.note.toast.updated': 'Not güncellendi',
  'collab.note.toast.updateFailed': 'Not güncellenmedi',
  'collab.note.dialog.editTitle': 'Bu notu düzenle',
  'collab.note.dialog.addTitle': 'Yeni paylaşılan not',
  'collab.note.dialog.body':
    'Restoran önerileri, vize kuralları, kapı şifresi — bütün yolculuğun hatırlaması gereken her şey tek yerde.',
  'collab.note.field.title': 'Başlık',
  'collab.note.field.titlePlaceholder': 'Kapı şifresi',
  'collab.note.field.body': 'Not',
  'collab.note.field.bodyPlaceholder':
    '4821, sonra kare tuşu. Anahtar kutusu kapının solunda.',
  'collab.note.field.categoryHint':
    'Panoyu bir süzgeç altında toplar. İsteğe bağlı.',
  'collab.note.field.categoryPlaceholder': 'Lojistik',
  'collab.note.field.pin': 'Panonun en üstüne sabitle',
  'collab.note.field.pinHint':
    'Sabitlenmiş notlar önde durur, sonradan ne eklenirse eklensin.',
  'collab.note.action.saving': 'Not kaydediliyor',
  'collab.note.action.save': 'Notu kaydet',
  'collab.note.action.share': 'Notu paylaş',
  'collab.poll.toast.opened': 'Oylama açıldı',
  'collab.poll.toast.openedBody': 'Yolculuktaki herkes artık oy verebilir.',
  'collab.poll.toast.openFailed': 'Oylama açılmadı',
  'collab.poll.dialog.addTitle': 'Yeni oylama',
  'collab.poll.field.question': 'Soru',
  'collab.poll.field.questionPlaceholder': 'Son akşam nerede yiyoruz?',
  'collab.poll.field.optionsLegend': 'Seçenekler',
  'collab.poll.field.option': 'Seçenek {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Bir seçenek daha',
  'collab.poll.action.addOption': 'Seçenek ekle',
  'collab.poll.action.removeOption': 'Seçeneği kaldır {n}',
  'collab.poll.field.multi': 'Birden fazla seçilebilsin',
  'collab.poll.field.multiHint':
    'Kapalıyken kişi başı bir oy, fikir değişirse oy taşınır.',
  'collab.poll.action.opening': 'Oylama açılıyor',
  'collab.poll.action.open': 'Oylamayı aç',
  'collab.poll.error.tooFew':
    'Bir oylamanın arasından seçilecek en az iki şeye ihtiyacı var.',
  'collab.poll.error.duplicate':
    'İki seçenek aynı şeyi söylüyor. Her birine kendi ifadesini ver.',
  'collab.presence.viewingNow': 'şu anda bakıyor',
  'collab.presence.unnamed': 'Adsız üye',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} sekme açık',
    other: '{name} — {count} sekme açık',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Katılıyorum',
  'collab.reaction.love': 'Bayıldım',
  'collab.reaction.funny': 'Komik',
  'collab.reaction.celebrate': 'Kutlayalım',
  'collab.reaction.thanks': 'Teşekkürler',
  'collab.reaction.looking': 'Bakıyorum',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, sen dahil',
  'collab.thread.today': 'Bugün',
  'collab.thread.emptyBody':
    'Bu yolculuktaki herkes tek bir konuşmayı paylaşır. Burada alınan kararlar grup sohbetlerine dağılmak yerine yolculukla birlikte kalır.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Sohbeti başlat',
  'collab.thread.loadOlder': 'Önceki mesajları yükle',
  'collab.thread.loadingOlder': 'Önceki mesajlar yükleniyor',
  'collab.thread.loadOlderFailed': 'Önceki mesajlar yüklenemedi',
  'collab.thread.retry': 'Tekrar dene',
  'collab.thread.start': 'Konuşma burada başlıyor',
  'collab.thread.loadedEarlier': {
    one: '{earlier} önceki mesaj yüklendi',
    other: '{earlier} önceki mesaj yüklendi',
  },
  'collab.thread.newFrom': '{name} yeni bir mesaj gönderdi',
  'collab.thread.newMany': {
    one: '{new} yeni mesaj',
    other: '{new} yeni mesaj',
  },
  'collab.toast.reactionFailed': 'Tepki kaydedilmedi',
  'collab.toast.messageDeleted': 'Mesaj silindi',
  'collab.toast.deleteFailed': 'Mesaj silinmedi',
  'collab.toast.notSent': 'Gönderilmedi',
  'collab.toast.notSentBody': 'Mesaj gönderilemedi. Birazdan tekrar dene.',
  'collab.toast.messageUpdated': 'Mesaj güncellendi',
  'collab.toast.editFailed': 'Değişiklik kaydedilmedi',
  'collab.message.deleteTitle': 'Bu mesaj silinsin mi?',
  'collab.message.deleteBody':
    'Metin başlıktan kalkar. Ona verilen yanıtlar yerinde kalır.',
  'collab.message.delete': 'Mesajı sil',
  'collab.message.reply': 'Yanıtla',
  'collab.message.menuEdit': 'Mesajı düzenle…',
  'collab.message.react': 'Bu mesaja tepki ver',
  'collab.message.edited': 'düzenlendi',
  'collab.message.actionsFor': '{name} mesajı için işlemler',
  'collab.compose.editingYours': 'Kendi mesajını düzenliyorsun',
  'collab.compose.replyingTo': '{name} kişisine yanıt',
  'collab.compose.cancelReply': 'Yanıtı iptal et',
  'collab.compose.cancelEdit': 'Düzenlemeyi iptal et',
  'collab.compose.placeholder': 'Yolculuğa yaz',
  'collab.compose.placeholderText': 'Gruba bir şey söyle…',
  'collab.compose.editPlaceholder': 'Kendi mesajını düzenle',
  'collab.compose.editPlaceholderText': 'Söylediğini değiştir…',
  'collab.compose.send': 'Mesajı gönder',
  'collab.compose.savingEdit': 'Değişiklik kaydediliyor',
  'collab.compose.save': 'Kaydet',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Göndermek için Enter, yeni satır için Shift ve Enter tuşlarına bas.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'İptal etmek için Escape tuşuna bas.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Mesajı göndermek için gönder düğmesini kullan.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Tekrar dene',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Değişikliklerin hâlâ metin kutusunda. Bağlantını kontrol edip tekrar dene.',
  'collab.hint.sends': 'gönderir',
  'collab.hint.addsLine': 'satır ekler',
  'collab.hint.cancels': 'iptal eder',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Not kaldırıldı',
  'collab.toast.noteRemoveFailed': 'Not kaldırılmadı',
  'collab.notes.empty.title': 'Paylaşılan not yok',
  'collab.notes.empty.body':
    'Restoran önerileri, vize kuralları, kapı şifresi — bütün yolculuğun hatırlaması gereken her şey.',
  'collab.notes.empty.action': 'İlk notu yaz',
  'collab.note.menu.edit': 'Notu düzenle…',
  'collab.note.menu.unpin': 'Sabitlemeyi kaldır',
  'collab.note.menu.pin': 'En üste sabitle',
  'collab.note.remove': 'Notu kaldır',
  'collab.note.removeBody': 'Not, yolculuktaki herkesin panosundan kalkar.',
  'collab.note.new': 'Yeni not',
  'collab.poll.toast.voteFailed': 'Oyun kaydedilmedi',
  'collab.poll.toast.voteFailedBody': 'Sayım değişmedi.',
  'collab.poll.toast.closed': 'Oylama kapatıldı',
  'collab.poll.toast.closeFailed': 'Oylama kapatılmadı',
  'collab.poll.toast.removed': 'Oylama kaldırıldı',
  'collab.poll.toast.removeFailed': 'Oylama kaldırılmadı',
  'collab.polls.heading': 'Oylamalar',
  'collab.polls.empty.title': 'Açık oylama yok',
  'collab.polls.empty.body':
    'Grup bir restoranda anlaşamıyorsa, konuyu oya sunun ve cevabın kendiliğinden çıkmasına izin verin.',
  'collab.polls.empty.action': 'Gruba sor',
  'collab.poll.menu.close': 'Oylamayı kapat',
  'collab.poll.remove': 'Oylamayı kaldır',
  'collab.poll.removeTitle': 'Bu oylama kaldırılsın mı?',
  'collab.poll.actionsFor': '“{question}” oylaması için işlemler',
  'collab.badge.pinned': 'Sabitlenmiş',
  'collab.badge.closed': 'Kapalı',
  'collab.badge.open': 'Açık',
  'collab.badge.multi': 'Çoklu seçim',
  'collab.badge.leading': 'Önde',
  'collab.poll.removeBody': {
    one: '“{question}” ve {count} oyu herkes için kalkar.',
    other: '“{question}” ve {count} oyu herkes için kalkar.',
  },
  'collab.poll.result': {
    one: '{label} — {count} oyun {votes} tanesi',
    other: '{label} — {count} oyun {votes} tanesi',
  },
  'collab.poll.resultMine': {
    one: '{label} — {count} oyun {votes} tanesi, seninki dahil',
    other: '{label} — {count} oyun {votes} tanesi, seninki dahil',
  },
  'collab.poll.voteCount': {
    one: '{count} oy',
    other: '{count} oy',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Dosyalar yüklenemedi',
  'files.page.empty': 'Henüz ek yok',
  'files.page.summary': '{files} · bu gezide {size}',
  'files.page.thisTrip': 'Bu gezi',
  'files.page.workspaceStorage': 'Çalışma alanı depolama alanı',
  'files.page.photosCaption': 'Bu gezinin görselleri',
  'files.page.documents': 'Biletler ve makbuzlar',
  'files.page.documentsCaption': 'Sınır kontrolü ve muhasebe için hazır',
  'files.count.filtered': '{total} öğeden {shown}',
  'files.storage.meter': '{limit} alanın {used} kadarı',
  'files.storage.meterUnlimited': 'Sınırsız alanın {used} kadarı',
  'files.storage.ofLimit': '/ {limit}',
  'files.storage.percentUsed': '%{percent} kullanıldı',
  'files.storage.unlimited': 'sınırsız',
  'files.error.missingTripFile': 'Bu dosya bu geziye ait değil.',
  'files.error.missingCopy': 'Bu dosyanın kayıtlı kopyası eksik.',
  'files.reject.empty': '“{name}” boş olduğundan kaydedilecek bir şey yok.',
  'files.reject.tooLarge':
    '“{name}” dosyasının boyutu {size}. Dosya başına sınır {limit}.',
  'files.reject.unsupportedType':
    'Bu çalışma alanı “{name}” dosyasının türünü kabul etmiyor. PDF, görsel, belge veya takvim dosyası deneyin.',
  'files.reject.quota':
    '“{name}” dosyasını saklamak için {size} gerekiyor ancak planınızdaki {limit} alanın yalnızca {remaining} kadarı boş. Bir dosyayı silin veya planınızı yükseltin.',
  'files.count.attached': { one: '{count} dosya', other: '{count} dosya' },
  'files.kind.document': 'Belge',
  'files.kind.photo': 'Fotoğraf',
  'files.kind.ticket': 'Bilet',
  'files.kind.receipt': 'Fiş',
  'files.kind.map': 'Harita',
  'files.kind.other': 'Diğer',
  'files.kindChoice.ticket': 'Bilet veya giriş kartı',
  'files.kindChoice.map': 'Harita veya rota',
  'files.toast.removed': 'Dosya kaldırıldı',
  'files.toast.removeFailed': 'Dosya kaldırılmadı',
  'files.toast.downloadFailed': 'İndirme başlamadı',
  'files.toast.gone': 'Bu dosya artık bu sekmede yok.',
  'files.toast.uploadFailed': 'Yükleme başarısız oldu. Tekrar dene.',
  'files.toast.updated': 'Dosya güncellendi',
  'files.toast.updateFailed': 'Dosya güncellenmedi',
  'files.storage.full': 'Bu çalışma alanının depolaması bitti',
  'files.storage.used':
    '{limit} alanın {used} kadarı dolu. Aşağıdan bir dosya kaldır ya da üst pakete geç, sonra başka bir şey ekle.',
  'files.storage.perFile': 'her biri en fazla {size}',
  'files.action.add': 'Dosya ekle',
  'files.action.choose': 'Dosya seç',
  'files.action.upload': 'Dosyaları yükle',
  'files.places.title': 'Yerler dosyası',
  'files.places.description':
    'Bu gezinin yerlerini GeoJSON veya GPX olarak indirin. GPX yalnızca geçerli koordinatları olan yerleri içerir; GeoJSON tüm yerleri korur.',
  'files.places.action': 'Yerleri indir (.geojson)',
  'files.places.gpxAction': 'Yerleri indir (.gpx)',
  'files.places.gpxDone':
    'GPX indirildi. Geçerli koordinatları olmadığı için atlanan yerler: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX, nokta olmadan indirildi. Geçerli koordinatları olmadığı için tüm yerler atlandı: {formattedCount}.',
  'files.places.empty': 'İndirmek için bu geziye yer ekleyin.',
  'files.places.error': 'Yerler dosyası hazırlanamadı. Tekrar deneyin.',
  'files.places.pending': 'Yerler dosyası hazırlanıyor…',
  'files.places.done': 'Yerler dosyası indirildi.',
  'files.calendar.live.action': 'Güncellenen takvim bağlantısı',
  'files.calendar.live.title': 'Güncellenen takvim bağlantısı',
  'files.calendar.warning':
    'Bu bağlantıya sahip herkes, hesap olmadan gezinin yerlerini, saatlerini, adreslerini ve notlarını okuyabilir. Onu parola gibi koruyun.',
  'files.calendar.enable.action': 'Bağlantı oluştur',
  'files.calendar.link.once':
    'Şimdi kopyalayın - yalnızca bir kez gösteriyoruz. Kaybederseniz yeni bağlantı oluşturun; eski bağlantı çalışmayı durdurur.',
  'files.calendar.link.address': 'Bağlantı adresi',
  'files.calendar.link.copy': 'Bağlantıyı kopyala',
  'files.calendar.link.copied': 'Bağlantı kopyalandı',
  'files.calendar.link.copyFailed':
    'Kopyalanamadı. Adresi seçip kendiniz kopyalayın.',
  'files.calendar.link.open': 'Takvim uygulamanızda aç',
  'files.calendar.link.google': 'Google Takvim’e ekle',
  'files.calendar.link.outlook': 'Outlook’a ekle',
  'files.calendar.link.done': 'Bitti',
  'files.calendar.link.stays':
    'Onay numaraları, fiyatlar ve dosyalar planned.travel’da kalır.',
  'files.calendar.freshness':
    'Takvim uygulamalarının değişikliği göstermesi birkaç saat, bazen daha uzun sürebilir.',
  'files.calendar.state.on': 'Takvim bağlantısı açık',
  'files.calendar.state.lastFetched':
    'Bir takvim bu bağlantıyı en son {when} kontrol etti',
  'files.calendar.state.neverFetched': 'Henüz alınmadı',
  'files.calendar.rotate.action': 'Yeni bağlantı oluştur',
  'files.calendar.rotate.confirmTitle': 'Yeni bağlantı oluşturulsun mu?',
  'files.calendar.rotate.confirmBody':
    'Eski bağlantı artık çalışmaz. Bu bağlantıyı kullanan takvimler, yeni bağlantıyı verene kadar güncellenmez.',
  'files.calendar.rotate.busy': 'Yeni bağlantı oluşturuluyor…',
  'files.calendar.error.rotate':
    'Yeni bağlantının oluşturulduğunu doğrulayamadık. Geçerli durum aşağıda gösteriliyor; gerekirse tekrar deneyin.',
  'files.calendar.rotate.confirm': 'Yeni bağlantı oluştur',
  'files.calendar.off.action': 'Kapat',
  'files.calendar.off.confirmTitle': 'Bu takvim bağlantısı kapatılsın mı?',
  'files.calendar.off.confirmBody':
    'Bağlantı hemen çalışmayı bırakır. Takvimler aldıkları etkinlikleri korur ancak güncellemeyi bırakır.',
  'files.calendar.off.confirm': 'Kapat',
  'files.calendar.off.busy': 'Kapatılıyor…',
  'files.calendar.closeGuard.title': 'Bağlantı kopyalanmadan kapatılsın mı?',
  'files.calendar.closeGuard.body':
    'Tekrar gösteremeyiz. Yeni bir tane oluşturmanız gerekir.',
  'files.calendar.closeGuard.confirm': 'Yine de kapat',
  'files.calendar.closeGuard.cancel': 'Açık tut',
  'files.calendar.error.enable':
    'Bağlantının oluşturulduğu doğrulanamadı. Güncel durum aşağıdadır. Açıksa ama hiç görmediyseniz kapatıp yeniden oluşturun.',
  'files.calendar.error.off':
    'Bağlantının kapatıldığı doğrulanamadı. Güncel durum aşağıdadır; gerekirse yeniden deneyin.',
  'files.calendar.error.load':
    'Bu gezinin takvim bağlantısı kontrol edilemedi. Yeniden deneyin.',
  'files.calendar.retry': 'Yeniden dene',
  'files.calendar.off.confirmBodyUnused':
    'Bu bağlantı henüz kullanılmadı. Hemen çalışmayı bırakır.',
  'files.calendar.link.fallback':
    'Telefonunuzda ekleyemiyorsanız bu sayfayı bilgisayarda açın.',
  'files.calendar.link.newTab': 'yeni sekmede açılır',
  'files.calendar.title': 'Takvim',
  'files.calendar.description':
    'Bu geziyi zaten kullandığın takvim uygulamasına taşı.',
  'files.calendar.download.action': 'Takvim dosyasını indir (.ics)',
  'files.calendar.download.hint':
    'Gezinin şu anki halinin bir anlık görüntüsü. Güncellenmez.',
  'files.calendar.undated':
    'Bu gezinin henüz tarihi yok, bu yüzden yalnızca tarihli rezervasyonlar ve yolculuklar görünür.',
  'files.calendar.download.error': 'Dosyayı hazırlayamadık. Tekrar dene.',
  'files.calendar.timesNote':
    'Saat dilimi olan yolculuklar her yerde aynı anda görünür. Geri kalan her şey, takvimin nerede olursa olsun planlanan saat değerinde görünür.',
  'files.drop.active': 'Yüklemek için bırak',
  'files.drop.pasteHint':
    'kopyalanan bir görseli veya ekran görüntüsünü yapıştırır',
  'files.reject.blockedType':
    '“{name}” eklenmedi: XML ve sıkıştırılmış SVG dosyaları güvenlik nedeniyle burada saklanmaz. Onu PDF veya görsel olarak kaydet ve onun yerine onu ekle.',
  'files.drop.idle': 'Dosyaları buraya sürükle',
  'files.empty.title': 'Bu yolculukta dosya yok',
  'files.empty.body':
    'Yoksa check-in bankosunda posta kutusundan çıkarmak zorunda kalacağın her şey burada, ait olduğu yolculuğun yanında.',
  'files.empty.hint':
    'Biniş kartları, otel onayları, biletler, sigorta belgeleri ve harcamalarını destekleyen fişler.',
  'files.heading': 'Ekler',
  'files.tableCaption': 'Bu yolculuğa iliştirilmiş dosyalar',
  'files.menu.download': 'İndir',
  'files.menu.rename': 'Adını değiştir ve açıkla…',
  'files.menu.remove': 'Dosyayı kaldır',
  'files.remove.body':
    'Dosya yolculuktan olduğu kadar depolamadan da silinir ve {size} boşalır. Bu geri alınamaz.',
  'files.queue.clear': 'Bitenleri temizle',
  'files.column.file': 'Dosya',
  'files.column.size': 'Boyut',
  'files.column.addedBy': 'Ekleyen',
  'files.column.when': 'Ne zaman',
  'files.status.uploaded': 'Yüklendi',
  'files.status.failed': 'Başarısız',
  'files.status.cancelled': 'İptal edildi',
  'files.status.uploading': 'Yükleniyor',
  'files.status.waiting': 'Bekliyor',
  'files.error.nameEmpty':
    'Bir dosyanın, sonradan bulabileceğin bir ada ihtiyacı var.',
  'files.field.kindHint':
    'Hangi süzgecin altında duracağını ve hangi simgeyi alacağını belirler.',
  'files.field.kindAria': 'Dosya türü',
  'files.field.description': 'Açıklama',
  'files.field.descriptionPlaceholder':
    'Sigorta poliçesi — bütün grubu kapsar, hasar hattı 2. sayfada.',
  'files.dialog.title': 'Dosya ayrıntıları',
  'files.action.saving': 'Dosya kaydediliyor',
  'files.action.save': 'Ayrıntıları kaydet',
  'files.queue.someFailed': {
    one: '{count} dosya yüklenmedi. Nedeni her satırda yazıyor — gruptaki başka hiçbir şey etkilenmedi.',
    other:
      '{count} dosya yüklenmedi. Nedeni her satırda yazıyor — gruptaki başka hiçbir şey etkilenmedi.',
  },

  'files.action.cancelUploadOf': '{name} yüklemesini iptal et',
  'files.action.dismissOf': '{name} kapat',
  'files.status.downloadingOf': '{name} indiriliyor',
  'files.status.uploadingOf': '{name} yükleniyor',
  'files.status.uploadingCount': {
    one: '{count} dosya yükleniyor',
    other: '{count} dosya yükleniyor',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - oluşturulma: {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Dışa aktarım hazır: {title}',
  'files.export.email.body': {
    one: '{title} için dışa aktarımınız hazır. {count} gün saklanır.',
    other: '{title} için dışa aktarımınız hazır. {count} gün saklanır.',
  },
  'files.export.email.action': 'Dışa aktarıma git',
  'files.export.email.text': '{body}\n\n{limit}\n\nDışa aktarıma git: {url}',
  'files.export.limit': {
    one: 'Bir seyahatin en yeni {count} dışa aktarımı saklanır.',
    other: 'Bir seyahatin en yeni {count} dışa aktarımı saklanır.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Geziyi dışa aktar',
  'files.export.description':
    'Gezinin yazdırılabilir bir kopyası: günler, duraklar, rezervasyonlar, ulaşım ve konaklamalar. Hesabı olmayan birine verin.',
  'files.export.kept': {
    one: 'Her dışa aktarım {count} gün boyunca saklanır.',
    other: 'Her dışa aktarım {count} gün boyunca saklanır.',
  },
  'files.export.empty.title': 'Henüz dışa aktarım yok',
  'files.export.empty.body':
    'Hesabı olmayan birine göndermek için gezinin yazdırılabilir bir kopyasını oluşturun.',
  'files.export.empty.bodyViewer':
    'Bunu gezinin sahibi veya düzenleyicisi oluşturabilir.',
  'files.export.format.pdf': 'PDF dosyası',
  'files.export.format.html': 'Yazdırılabilir sayfa',
  'files.export.artifact': 'Gezi dışa aktarımı, {date}',
  'files.export.download': 'İndir',
  'files.export.downloadLabelPdf':
    '{date} tarihinde oluşturulan PDF dosyasını indir',
  'files.export.downloadLabelHtml':
    '{date} tarihinde oluşturulan yazdırılabilir sayfayı indir',
  'files.export.error.list': 'Dışa aktarımların listesi yüklenmedi.',
  'files.export.retry': 'Tekrar dene',
  'files.export.error.missing':
    'Bu dışa aktarım artık saklanmıyor. Geziyi yeniden dışa aktarın.',
  'files.export.error.missingViewer': 'Bu dışa aktarım artık saklanmıyor.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Yükleme iptal edildi.',
  'files.error.badAnswer':
    'Sunucu, bu tarayıcının okuyamadığı bir yanıt gönderdi.',
  'files.error.connection':
    'Yükleme sırasında bağlantı koptu. Ağını kontrol et ve tekrar dene.',
  'files.error.timeout': 'Yükleme zaman aşımına uğradı. Tekrar dene.',
  'files.error.refused': 'Sunucu yüklemeyi reddetti ({status}).',
  'files.error.downloadShape': 'İndirme, kaydedemeyeceğimiz bir biçimde döndü.',
  'files.error.downloadFailed': 'İndirme başarısız oldu ({status}).',
  'files.toast.uploadedOne': 'Dosya yüklendi',
  'files.toast.uploadedManyBody': 'Bu yolculuğa {size} eklendi.',
  'files.toast.failedOne': 'O dosya yüklenmedi',
  'files.toast.failedManyBody':
    'Aşağıdaki sıra her biri için nedenini söylüyor.',
  'files.error.tooMany': {
    one: 'Bir seferde yalnızca {count} dosya eklenebilir, o yüzden “{name}” dışarıda kaldı. Onu tek başına yeniden bırak.',
    other:
      'Bir seferde yalnızca {count} dosya eklenebilir, o yüzden “{name}” dışarıda kaldı. Onu tek başına yeniden bırak.',
  },
  'files.toast.uploadedMany': {
    one: '{count} dosya yüklendi',
    other: '{count} dosya yüklendi',
  },
  'files.toast.failedMany': {
    one: '{count} dosya yüklenmedi',
    other: '{count} dosya yüklenmedi',
  },

  'files.export.request': 'Geziyi dışa aktar',
  'files.export.includeReferences': 'Onay kodlarını ekle',
  'files.export.includeReferencesHint':
    'Dosyayı çalışma alanınız dışındaki birine gönderecekseniz işaretlemeyin.',
  'files.export.pending':
    'Dışa aktarım hazırlanıyor. Sayfadan ayrılabilirsiniz; dosya hazır olduğunda listede görünecek.',
  'files.export.slow':
    'Bu işlem normalden uzun sürüyor. Dosya hazır olduğunda burada görünecek. Görünmezse yeniden dışa aktarın.',
  'files.export.refresh': 'Yenile',
  'files.export.ready': 'Dışa aktarımınız hazır',
  'files.export.quota': {
    one: 'Çalışma alanının aylık {count} dışa aktarım hakkı tükendi. Sayaç {date} tarihinde yenilenir.',
    other:
      'Çalışma alanının aylık {count} dışa aktarım hakkı tükendi. Sayaç {date} tarihinde yenilenir.',
  },
  'files.export.error.request': 'Dışa aktarım başlatılmadı',
  'files.export.error.requestBody':
    'Bu deneme sayılmadı. Biraz sonra yeniden deneyin.',
  'files.export.doc.overview': 'Genel bakış',
  'files.export.doc.timezone': 'Saat dilimi',
  'files.export.doc.days': 'Günler',
  'files.export.doc.day': {
    one: 'Gün {count} - {date}',
    other: 'Gün {count} - {date}',
  },
  'files.export.doc.dayUndated': { one: 'Gün {count}', other: 'Gün {count}' },
  'files.export.doc.dayEmpty': 'Henüz plan yok.',
  'files.export.doc.reservations': 'Rezervasyonlar',
  'files.export.doc.transport': 'Ulaşım',
  'files.export.doc.reference': 'Onay no. {code}',
  'files.export.doc.route': '{from} - {to}',
  'files.export.doc.stays': 'Konakladığımız yerler',
  'files.export.doc.nights': {
    one: 'Gece sayısı: {count}',
    other: 'Gece sayısı: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Tüm günler bir belgeye sığmıyor. İlk {count} gün gösteriliyor.',
    other: 'Tüm günler bir belgeye sığmıyor. İlk {count} gün gösteriliyor.',
  },
  'files.export.doc.truncatedRows': {
    one: 'İlk {count} / {total} gösteriliyor.',
    other: 'İlk {count} / {total} gösteriliyor.',
  },
  'files.export.notify': 'Hazır olduğunda e-posta gönder',
  'files.export.viewer':
    'Yalnızca sahipler ve düzenleyiciler dışa aktarım oluşturabilir. Mevcut olanları indirebilirsiniz.',
  'files.export.jump': 'Dışa aktarımlara git',
  'files.export.fromLink': 'Bağlantınızdan',
  'files.export.linkGone':
    'Bu dışa aktarım artık saklanmıyor. Aşağıdan yenisini oluşturun.',
  'files.export.allowance': {
    one: 'Bu ay {count} dışa aktarımdan {used} kullanıldı',
    other: 'Bu ay {count} dışa aktarımdan {used} kullanıldı',
  },
  'files.export.allowanceUnlimited': {
    one: 'Bu ay {count} dışa aktarım',
    other: 'Bu ay {count} dışa aktarım',
  },
  'files.export.linkGoneViewer': 'Bu dışa aktarım artık saklanmıyor.',
  'files.calendar.tab.trip': 'Bu gezi',
  'files.calendar.tab.workspace': 'Gezilerim',
  'files.calendar.workspace.warning':
    'Bu bağlantıya sahip herkes, bu çalışma alanında katıldığınız arşivlenmemiş gezileri hesapsız okuyabilir: başlangıç tarihi en yeni olan {count} gezi. Yeni geziler otomatik görünür. Bağlantıyı parola gibi koruyun.',
  'files.calendar.workspace.nameNote':
    'Bu bağlantı takviminizde “planned.travel” adıyla görünür. Birden fazla varsa adını değiştirin.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'İzin hakkı {year}',
  'vacay.allowance.daysLeft': {
    one: '{value} gün kaldı',
    other: '{value} gün kaldı',
  },
  'vacay.allowance.daysOver': {
    one: '{value} gün fazla',
    other: '{value} gün fazla',
  },
  'vacay.allowance.progress': 'Kullanılan gün: {used} / {total}',
  'vacay.allowance.tile.days': 'Günler',
  'vacay.allowance.tile.used': 'Kullanılan',
  'vacay.allowance.tile.carried': 'Devreden',
  'vacay.allowance.tile.edit.days': 'Günler: düzenle, şu an {value}',
  'vacay.allowance.input.days': '{year} için izin hakkınız',
  'vacay.allowance.input.invalid': '0 ile 365 arasında bir tam sayı girin.',
  'vacay.allowance.save': 'Kaydet',
  'vacay.allowance.cancel': 'İptal',
  'vacay.allowance.saving': 'Kaydediliyor…',
  'vacay.allowance.default.hint':
    'Varsayılan hak. Kendinizinkini ayarlamak için seçin.',
  'vacay.allowance.saved': 'İzin hakkı kaydedildi.',
  'vacay.allowance.error.days': {
    one: 'İzin hakkınız kaydedilemedi. {year} hâlâ {value} gün gösteriyor.',
    other: 'İzin hakkınız kaydedilemedi. {year} hâlâ {value} gün gösteriyor.',
  },
  'vacay.allowance.retry': 'Tekrar dene',
  'vacay.allowance.tile.edit.carried':
    'Devreden günleri düzenle, şu an {value}',
  'vacay.allowance.input.carried': '{year} yılına devreden günler',
  'vacay.allowance.carried.from': '{year} yılından devir',
  'vacay.allowance.carried.opening':
    '{year} öncesinden getirildi. Düzenlemek için seçin.',
  'vacay.allowance.carried.off': 'Devir kapalı',
  'vacay.allowance.carried.wholeDays':
    'Gelecek yıla yalnızca tam günler devredilir; artan yarım gün devredilmez.',
  'vacay.allowance.error.derived':
    '{year} yılına devreden günler artık {previousYear} yılından hesaplanıyor, bu yüzden düzenlenemez.',
  'vacay.allowance.error.carried': {
    one: 'Devreden günleriniz kaydedilemedi. {year} hâlâ {value} gün gösteriyor.',
    other:
      'Devreden günleriniz kaydedilemedi. {year} hâlâ {value} gün gösteriyor.',
  },
  'vacay.allowance.superseded': {
    one: '{year} yılına devreden günler artık {previousYear} yılından hesaplanıyor. Girdiğiniz değer {value} gün idi.',
    other:
      '{year} yılına devreden günler artık {previousYear} yılından hesaplanıyor. Girdiğiniz değer {value} gün idi.',
  },
  'vacay.pending.loading': 'Yükleniyor',
  'vacay.error.title': 'İzin planlayıcı yüklenemedi',
  'vacay.year.previous': 'Önceki yıl',
  'vacay.year.next': 'Sonraki yıl',
  'vacay.settings.open': 'İzin planı ayarları',
  'vacay.settings.title': 'İzin planı ayarları',
  'vacay.settings.description':
    'Kullanılmayan günlerin nasıl devredildiği ve varsayılan olarak kaç gününüz olduğu.',
  'vacay.settings.carryOver': 'Kullanılmayan günleri sonraki yıla devret',
  'vacay.settings.carryOver.hint':
    'Kapatırsanız devredilen günler gizlenir, ancak silinmez.',
  'vacay.settings.defaultAllowance': 'Varsayılan hak (yıllık gün sayısı)',
  'vacay.settings.defaultAllowance.hint':
    'Kendi hakkınızı belirlemediğiniz yıllar için geçerlidir.',
  'vacay.settings.save': 'Ayarları kaydet',
  'vacay.settings.cancel': 'İptal',
  'vacay.settings.saved': 'İzin planı ayarları kaydedildi.',
  'vacay.settings.error':
    'İzin planı ayarları kaydedilemedi. Hiçbir şey değişmedi.',
  'collections.page.eyebrow': 'Koleksiyon',
  'collections.page.all': 'Tümü',
  'collections.page.back': 'Tüm koleksiyonlar',
  'collections.page.savedPlaces': {
    one: 'Kaydedilen yerler: {count}',
    other: 'Kaydedilen yerler: {count}',
  },
  'collections.page.loadErrorTitle': 'Bu koleksiyon yüklenemedi',
  'collections.index.eyebrow': 'Kaydedilen yerler',
  'collections.index.title': 'Koleksiyonlar',
  'collections.index.intro':
    'Bulduğun yerleri hangi geziye ait olduklarını bilmeden önce sakla',
  'collections.index.collectionCount': {
    one: '{count} koleksiyon',
    other: '{count} koleksiyon',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} kayıtlı yer',
    other: '{count} kayıtlı yer',
  },
  'collections.index.placeCount': {
    one: '{count} yer',
    other: '{count} yer',
  },
  'collections.index.emptyTitle': 'Henüz koleksiyon yok',
  'collections.index.emptyBody':
    'Bir arkadaşının önerdiği restoran, bir dergide gördüğün otel, bir gün mutlaka yapacağın bir yürüyüş. Koleksiyonlar bir gezi ihtiyaç duyana kadar hepsini saklar.',
  'collections.index.countriesTitle': 'Nerede oldukları',
  'collections.index.noCountriesTitle': 'Henüz ülke yok',
  'collections.index.noCountriesBody':
    'Ülkesi belli olan kayıtlı yerler, en çok yer olan ülkeden başlayarak burada görünür.',
  'collections.index.loadErrorTitle': 'Koleksiyonların yüklenemedi',
  'collections.status.idea': 'Fikir',
  'collections.status.shortlisted': 'Kısa listede',
  'collections.status.planned': 'Planlandı',
  'collections.status.visited': 'Gezildi',
  'collections.status.rejected': 'Reddedildi',
  'collections.sharing.everyone': 'Bu çalışma alanındaki herkes',
  'collections.sharing.onlyYou': 'Yalnızca siz',
  'collections.sharing.button':
    'Bu koleksiyonu kimlerin görebileceğini değiştir',
  'collections.sharing.title': 'Bu koleksiyonu kimler görebilir',
  'collections.sharing.everyone.body':
    'Üyeler koleksiyonu görüntüleyebilir, yer ekleyebilir, düzenleyebilir ve etiketleyebilir. Yerleri sahibi veya bir yönetici kaldırabilir.',
  'collections.sharing.onlyYou.body':
    'Bu çalışma alanındaki başka hiç kimse bu koleksiyonu veya içindeki yerleri göremez.',
  'collections.sharing.removers':
    'Yerleri yalnızca sahibi veya bir yönetici kaldırabilir ya da koleksiyonu silebilir.',
  'collections.sharing.warning': {
    one: 'Başkasının kaydettiği {count} yer artık o kişiye görünmeyecek. Yeniden paylaşırsanız tekrar görünür.',
    other:
      'Başkalarının kaydettiği {count} yer artık onlara görünmeyecek. Yeniden paylaşırsanız tekrar görünür.',
  },
  'collections.sharing.save': 'Kaydet',
  'collections.sharing.saved': 'Paylaşım güncellendi.',
  'collections.sharing.failed':
    'Bu koleksiyonu kimlerin görebileceği değiştirilemedi. Hiçbir şey değiştirilmedi.',
  'collections.sharing.unconfirmed':
    'Kaydedildiği doğrulanamadı. Tekrar denemeden önce koleksiyonu kontrol edin.',
  'collections.sharing.loadFailed': 'Paylaşım ayarları yüklenemedi.',
  'collections.page.owner': 'Sahibi: {name}',
  'collections.page.ownerLeft': 'Sahibi: eski bir üye',
  'collections.empty.title': 'Henüz kaydedilmiş yer yok',
  'collections.empty.body':
    'Kendiniz bir yer ekleyin ya da gezilerinizden birinden yerler ekleyin.',
  'collections.fromTrip.button': 'Bir geziden ekle',
  'collections.fromTrip.title': 'Bir geziden yer ekle',
  'collections.fromTrip.loading': 'Yükleniyor',
  'collections.fromTrip.tripsLoadFailed': 'Gezileriniz yüklenemedi.',
  'collections.fromTrip.placesLoadFailed': 'Bu gezideki yerler yüklenemedi.',
  'collections.fromTrip.noTrips':
    'Henüz yer ekleyebileceğiniz bir geziniz yok.',
  'collections.fromTrip.tripEmpty': 'Bu gezide eklenecek yer yok.',
  'collections.fromTrip.back': 'Gezilere dön',
  'collections.fromTrip.placesTitle': '{trip} içindeki yerler',
  'collections.fromTrip.alreadyIn': 'Zaten bu koleksiyonda',
  'collections.fromTrip.addNone': 'Yer ekle',
  'collections.fromTrip.noneTicked': 'Eklemek istediğiniz yerleri işaretleyin.',
  'collections.fromTrip.privateNote':
    'Bu gezi çalışma alanınızla paylaşılmadığı için notları ve açıklamaları kopyalanmaz.',
  'collections.fromTrip.addedNone': 'Hiç yer eklenmedi.',
  'collections.fromTrip.failed': 'Bu yerler eklenemedi. Hiçbir şey eklenmedi.',
  'collections.fromTrip.unconfirmed':
    'Yerlerin eklendiği doğrulanamadı. Tekrar denemeden önce koleksiyonu kontrol edin.',
  'collections.saveTo.button': 'Diğer koleksiyonlara kaydet',
  'collections.saveTo.title': 'Diğer koleksiyonlara kaydet',
  'collections.saveTo.loadFailed': 'Koleksiyonlarınız yüklenemedi.',
  'collections.saveTo.empty':
    'Bu yeri kaydedebileceğiniz başka bir koleksiyonunuz yok.',
  'collections.saveTo.alreadySaved': 'Zaten kayıtlı',
  'collections.saveTo.saveNone': 'Kaydet',
  'collections.saveTo.noneChecked': 'Kaydedilecek koleksiyonları seçin.',
  'collections.saveTo.failed': 'Bu yer kaydedilemedi. Hiçbir şey kaydedilmedi.',
  'collections.saveTo.unconfirmed':
    'Yerin kaydedildiği doğrulanamadı. Tekrar denemeden önce koleksiyonlarınızı kontrol edin.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} yer',
    other: '{count} yer',
  },
  'collections.fromTrip.capped': {
    one: '{count} seçildi, tek seferde ekleyebileceğiniz en fazla sayı',
    other: '{count} seçildi, tek seferde ekleyebileceğiniz en fazla sayı',
  },
  'collections.fromTrip.footer': {
    one: '{count} yer eklenecek',
    other: '{count} yer eklenecek',
  },
  'collections.fromTrip.add': {
    one: '{count} yer ekle',
    other: '{count} yer ekle',
  },
  'collections.fromTrip.added': {
    one: '{count} yer eklendi.',
    other: '{count} yer eklendi.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} tanesi zaten vardı.',
    other: '{count} tanesi zaten vardı.',
  },
  'collections.saveTo.cap': {
    one: 'Bir yer tek seferde en fazla {count} koleksiyona kaydedilebilir.',
    other: 'Bir yer tek seferde en fazla {count} koleksiyona kaydedilebilir.',
  },
  'collections.saveTo.save': {
    one: '{count} koleksiyona kaydet',
    other: '{count} koleksiyona kaydet',
  },
  'collections.saveTo.saved': {
    one: '{count} koleksiyona kaydedildi.',
    other: '{count} koleksiyona kaydedildi.',
  },
  'collections.bulk.region': 'Seçili yerler',
  'collections.bulk.selected': {
    one: '{count} seçildi',
    other: '{count} seçildi',
  },
  'collections.bulk.select': '{name} öğesini seç',
  'collections.bulk.cap': {
    one: '{count} seçildi; tek seferde işlem yapabileceğiniz en yüksek sayı.',
    other: '{count} seçildi; tek seferde işlem yapabileceğiniz en yüksek sayı.',
  },
  'collections.bulk.status': 'Durumu ayarla',
  'collections.bulk.label': 'Etiket ekle',
  'collections.bulk.noLabels': 'Henüz etiket yok',
  'collections.bulk.labelFull': {
    one: '{count} yerde zaten izin verilen en fazla etiket var. Hiçbir şey değiştirilmedi.',
    other:
      '{count} yerde zaten izin verilen en fazla etiket var. Hiçbir şey değiştirilmedi.',
  },
  'collections.bulk.copy': 'Diğer koleksiyonlara kopyala',
  'collections.bulk.remove': 'Kaldır',
  'collections.bulk.clear': 'Seçimi temizle',
  'collections.bulk.removeConfirm': {
    one: '{count} yer bu koleksiyondan kaldırılsın mı? Bu işlem geri alınamaz.',
    other:
      '{count} yer bu koleksiyondan kaldırılsın mı? Bu işlem geri alınamaz.',
  },
  'collections.bulk.removeConfirmButton': 'Kaldır',
  'collections.bulk.removed': {
    one: '{count} yer kaldırıldı.',
    other: '{count} yer kaldırıldı.',
  },
  'collections.bulk.statusSet': {
    one: '{count} yerin durumu {status} olarak ayarlandı.',
    other: '{count} yerin durumu {status} olarak ayarlandı.',
  },
  'collections.bulk.labelAdded': {
    one: '{label} etiketi {count} yere eklendi.',
    other: '{label} etiketi {count} yere eklendi.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} yer artık bu filtreye uymuyor.',
    other: '{count} yer artık bu filtreye uymuyor.',
  },
  'collections.bulk.removeFailed':
    'Bu yerler kaldırılamadı. Hiçbir şey değiştirilmedi. Yeniden deneyebilirsiniz.',
  'collections.bulk.statusFailed':
    'Durum değiştirilemedi. Hiçbir şey değiştirilmedi. Yeniden deneyebilirsiniz.',
  'collections.bulk.labelFailed':
    'Etiket eklenemedi. Hiçbir şey değiştirilmedi. Yeniden deneyebilirsiniz.',
  'collections.bulk.unconfirmed':
    'Sonuç doğrulanamadı. Yeniden denemeden önce koleksiyonu kontrol edin.',
  'collections.filtered.title': 'Bu filtreye uyan bir şey yok',
  'collections.filtered.body':
    'Başka bir durum seçin veya filtrelediğiniz etiketleri kaldırın.',
  'collections.filtered.reset': 'Filtreleri sıfırla',
  'collections.filtered.showing': {
    one: 'Gösterilen kayıtlı yerler: {count}',
    other: 'Gösterilen kayıtlı yerler: {count}',
  },
  'collections.map.label': 'Bu koleksiyondaki yerlerin haritası',
  'collections.map.toggle': 'Harita',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': '{name} için konum ekle',
  'collections.map.openFailed': 'Bu yer açılamadı.',
  'collections.list.showMore': 'Daha fazla göster',
  'collections.list.loading': 'Daha fazla yer yükleniyor',
  'collections.list.retry': 'Tekrar dene',
  'collections.list.loadFailed': 'Daha fazla yer yüklenemedi.',
  'collections.map.empty': {
    one: 'Henüz konumu olmayan yerler: {count}',
    other: 'Henüz konumu olmayan yerler: {count}',
  },
  'collections.map.partial': {
    one: 'Haritada olmayan yerler: {count}',
    other: 'Haritada olmayan yerler: {count}',
  },
  'collections.map.truncated': {
    one: 'Gösterilen ilk iğneler: {count}',
    other: 'Gösterilen ilk iğneler: {count}',
  },
  'collections.list.loaded': {
    one: 'Yüklenen ek yerler: {count}',
    other: 'Yüklenen ek yerler: {count}',
  },
  'collections.filters.statusGroup': 'Duruma göre filtrele',
  'collections.labels.filterGroup': 'Etikete göre filtrele',
  'collections.labels.panel': 'Bu koleksiyondaki etiketler',
  'collections.filtered.hidden': {
    one: 'Filtrenin gizlediği kayıtlı yer sayısı: {count}',
    other: 'Filtrenin gizlediği kayıtlı yer sayısı: {count}',
  },
  'collections.labels.manage': 'Etiketleri yönet',
  'collections.labels.count': {
    one: '{count} etiket',
    other: '{count} etiket',
  },
  'collections.manager.title': 'Etiketler',
  'collections.manager.description': {
    one: 'Bu koleksiyondaki yerleri gruplayın. Her yer en fazla {count} etiket taşıyabilir.',
    other:
      'Bu koleksiyondaki yerleri gruplayın. Her yer en fazla {count} etiket taşıyabilir.',
  },
  'collections.manager.empty.title': 'Henüz etiket yok',
  'collections.manager.empty.body':
    'Etiket, “brunch” veya “yağmurlu gün” gibi kendi seçtiğiniz ve istediğiniz yere ekleyebileceğiniz bir sözcüktür.',
  'collections.manager.name': 'Etiket adı',
  'collections.manager.colour': 'Renk',
  'collections.manager.add': 'Etiket ekle',
  'collections.manager.rename': '{name} adını değiştir',
  'collections.manager.save': 'Kaydet',
  'collections.manager.cancel': 'Vazgeç',
  'collections.manager.colourOf': '{name} rengi',
  'collections.manager.duplicate':
    'Bu koleksiyonda bu adda bir etiket zaten var.',
  'collections.manager.limit': {
    one: 'Bu koleksiyonda zaten {count} etiket var; daha fazlası eklenemez.',
    other: 'Bu koleksiyonda zaten {count} etiket var; daha fazlası eklenemez.',
  },
  'collections.manager.deleteLabel': '{name} etiketini sil',
  'collections.manager.deleteBody': {
    one: '{name} etiketi {count} kayıtlı yerde kullanılıyor. Silerseniz o yerden kaldırılır; yer kalır.',
    other:
      '{name} etiketi {count} kayıtlı yerde kullanılıyor. Silerseniz bu yerlerden kaldırılır; yerler kalır.',
  },
  'collections.manager.deleteConfirm': 'Etiketi sil',
  'collections.manager.deleteCancel': 'Etiketi koru',
  'collections.manager.saved': 'Etiket kaydedildi',
  'collections.manager.deleted': 'Etiket silindi',
  'collections.manager.error':
    'Etiketteki değişiklik doğrulanamadı. Yeniden denemeden önce etiketleri kontrol edin.',
  'collections.manager.retry': 'Yeniden dene',
  'collections.manager.nameRequired': 'Etikete bir ad verin.',
  'collections.manager.nameTooLong': {
    one: 'Etiket adının en fazla karakter sayısı: {count}',
    other: 'Etiket adının en fazla karakter sayısı: {count}',
  },
  'collections.placeLabels.button': 'Etiketler',
  'collections.placeLabels.trigger': 'Etiketler: {place}',
  'collections.placeLabels.hiddenNow':
    '{place} artık etiket filtresiyle eşleşmiyor ve gizlendi',
  'collections.placeLabels.none':
    'Henüz etiket yok. “Etiketleri yönet” bölümünden bir tane oluşturun.',
  'collections.placeLabels.full': {
    one: 'Bir yer en fazla {count} etiket taşıyabilir.',
    other: 'Bir yer en fazla {count} etiket taşıyabilir.',
  },
  'collections.placeLabels.saved': '{place} etiketleri güncellendi',
  'collections.placeLabels.error':
    '{place} etiketleri doğrulanamadı. Yeniden denemeden önce kontrol edin.',
  'collections.placeLabels.retry': 'Yeniden dene',
  'collections.card.noLocation': 'Konum kaydedilmedi',
  'collections.card.noPrice': 'Fiyat belirtilmedi',
  'collections.card.website': 'Web sitesi',
  'collections.actions.trigger': '{name} için işlemler',
  'collections.actions.edit': 'Ayrıntıları düzenle',
  'collections.actions.delete': 'Koleksiyonu sil…',
  'collections.edit.title': 'Koleksiyonu düzenle',
  'collections.edit.name': 'Ad',
  'collections.edit.description': 'Açıklama',
  'collections.edit.colour': 'Renk',
  'collections.edit.submit': 'Değişiklikleri kaydet',
  'collections.edit.saving': 'Kaydediliyor',
  'collections.edit.cancel': 'Vazgeç',
  'collections.edit.saved': 'Koleksiyon güncellendi',
  'collections.edit.errorTitle': 'Kaydedilemedi',
  'collections.edit.error':
    'Kayıt doğrulanamadı. Yeniden denemeden önce koleksiyonu kontrol edin.',
  'collections.edit.nameRequired': 'Koleksiyona bir ad verin.',
  'collections.edit.nameTooLong': {
    one: 'Adın en fazla karakter sayısı: {count}',
    other: 'Adın en fazla karakter sayısı: {count}',
  },
  'collections.edit.currentColour': 'Geçerli renk',
  'collections.discard.title': 'Değişiklikler silinsin mi?',
  'collections.discard.confirm': 'Sil',
  'collections.discard.keep': 'Düzenlemeye devam et',
  'collections.add.button': 'Yer ekle',
  'collections.add.title': 'Yer ekle',
  'collections.add.name': 'Ad',
  'collections.add.city': 'Şehir',
  'collections.add.country': 'Ülke',
  'collections.add.address': 'Adres',
  'collections.add.website': 'Web sitesi',
  'collections.add.phone': 'Telefon',
  'collections.add.notes': 'Notlar',
  'collections.add.price': 'Fiyat',
  'collections.add.currency': 'Para birimi',
  'collections.add.position': 'Konum (isteğe bağlı)',
  'collections.add.position.hint':
    'Bir haritadan konum yapıştırın: iki alan da dolar.',
  'collections.add.latitude': 'Enlem',
  'collections.add.longitude': 'Boylam',
  'collections.add.position.pair':
    'Hem enlemi hem boylamı girin ya da ikisini de boş bırakın.',
  'collections.add.name.required': 'Bir ad girin.',
  'collections.add.name.tooLong': {
    one: 'En fazla {count} karakter kullanın.',
    other: 'En fazla {count} karakter kullanın.',
  },
  'collections.add.price.invalid': 'Geçerli bir fiyat girin.',
  'collections.add.currency.required': 'Bu fiyat için bir para birimi seçin.',
  'collections.add.website.invalid':
    'https:// ile başlayan bir web adresi girin.',
  'collections.add.latitude.range': 'Enlem -90 ile 90 arasında olmalıdır.',
  'collections.add.longitude.range': 'Boylam -180 ile 180 arasında olmalıdır.',
  'collections.add.save': 'Yeri kaydet',
  'collections.add.saved': '{name} bu koleksiyona eklendi.',
  'collections.add.failed': 'Bu yer kaydedilemedi. Girdikleriniz hâlâ burada.',
  'collections.add.unconfirmed':
    'Bu yerin kaydedildiği doğrulanamadı. Yeniden eklemeden önce koleksiyonu kontrol edin.',
  'collections.sheet.close': 'Kapat',
  'collections.sheet.edit': 'Düzenle',
  'collections.sheet.cancelEdit': 'Düzenlemeyi iptal et',
  'collections.sheet.remove': 'Yeri kaldır',
  'collections.sheet.removeHint':
    'Yalnızca {owner} veya bir yönetici yerleri kaldırabilir.',
  'collections.sheet.removeHintAdminOnly':
    'Yalnızca bir yönetici yerleri kaldırabilir.',
  'collections.sheet.save': 'Değişiklikleri kaydet',
  'collections.sheet.notes': 'Notlar',
  'collections.sheet.noNotes': 'Henüz not yok',
  'collections.sheet.phone': 'Telefon',
  'collections.sheet.website': 'Web sitesi',
  'collections.sheet.savedBy': 'Kaydeden: {name}',
  'collections.sheet.provenance': 'Kaynak: {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Kaynak: {trip}',
  'collections.sheet.provenance.unknown': 'Bir geziden kaydedildi',
  'collections.sheet.saved': 'Değişiklikler kaydedildi.',
  'collections.sheet.failed':
    'Değişiklikleriniz kaydedilemedi. Girdikleriniz hâlâ burada.',
  'collections.sheet.unconfirmed':
    'Değişikliklerinizin kaydedildiği doğrulanamadı. Yeniden denemeden önce yeri kontrol edin.',
  'collections.sheet.removeConfirm':
    '{name} bu koleksiyondan kaldırılsın mı? Bu işlem geri alınamaz.',
  'collections.sheet.removeConfirmButton': 'Kaldır',
  'collections.sheet.removed': '{name} bu koleksiyondan kaldırıldı.',
  'collections.sheet.removeFailed':
    'Bu yer kaldırılamadı. Hiçbir şey değişmedi.',
  'collections.sheet.removeUnconfirmed':
    'Bu yerin kaldırıldığı doğrulanamadı. Koleksiyonu kontrol edin.',
  'collections.delete.title': '{name} silinsin mi?',
  'collections.delete.loading': 'Koleksiyonun içeriği yükleniyor',
  'collections.delete.loadErrorTitle': 'Koleksiyon kontrol edilemedi',
  'collections.delete.loadError':
    'Geçerli koleksiyon okunamadı. Yeniden deneyin.',
  'collections.delete.retry': 'Yeniden dene',
  'collections.delete.places': {
    one: 'Kaydedilen yerler: {count}',
    other: 'Kaydedilen yerler: {count}',
  },
  'collections.delete.labels': {
    one: 'Etiketler: {count}',
    other: 'Etiketler: {count}',
  },
  'collections.delete.irreversible':
    'Bu işlem geri alınamaz. Kaydedilen yerler ve etiketler koleksiyonla birlikte silinir. Gezilerinizdeki yerler değişmez.',
  'collections.delete.typeName': 'Silmek için koleksiyonun adını yazın.',
  'collections.delete.nameLabel': 'Koleksiyon adı',
  'collections.delete.nameNeeded':
    'Bu koleksiyonda artık kaydedilmiş yerler var. Silmek için adını yazın.',
  'collections.delete.confirm': 'Koleksiyonu sil',
  'collections.delete.deleting': 'Siliniyor',
  'collections.delete.cancel': 'Vazgeç',
  'collections.delete.deleted': 'Koleksiyon silindi',
  'collections.delete.error':
    'Silme işlemi doğrulanamadı. Koleksiyonu kontrol edip yeniden deneyin.',
  'collections.statusPicker.trigger':
    '{place}: durum {status}. Durumu değiştir',
  'collections.statusPicker.legend': '{place} durumu',
  'collections.statusPicker.saved': '{place}: durum {status} olarak ayarlandı',
  'collections.statusPicker.hiddenNow':
    '{place} artık {status} durumunda ve filtre tarafından gizlendi',
  'collections.statusPicker.error':
    '{place} durumu doğrulanamadı. Yeniden denemeden önce geçerli durumunu kontrol edin.',
  'collections.statusPicker.retry': 'Yeniden dene',

  'collections.edit.retry': 'Yeniden dene',
  'files.readOnly.title': 'Salt okunur dosyalar',
  'files.readOnly.role':
    'Yalnızca seyahat sahipleri ve düzenleyicileri dosya yükleyebilir, yeniden adlandırabilir veya silebilir. Dosyaları indirmeye devam edebilirsin.',
  'files.readOnly.archived':
    'Bu seyahat arşivlendi, bu yüzden dosyalar salt okunur. Yine de indirebilirsiniz. Değiştirmek için seyahati geri yükleyin.',
  'lists.readOnly.role':
    'Bu listeleri görüntüleyebilirsiniz. Yalnızca seyahatin sahibi ve düzenleyiciler değiştirebilir.',
  'lists.readOnly.archived':
    'Bu seyahat arşivlendi, bu yüzden listeler salt okunur. Değiştirmek için seyahati geri yükleyin.',
  'vacay.kind.vacation': 'İzin',
  'vacay.kind.half_day': 'Yarım gün izin',
  'vacay.kind.sick': 'Hastalık izni',
  'vacay.kind.remote': 'Uzaktan çalışma',
  'vacay.kind.holiday': 'Resmî tatil',
  'vacay.kind.other': 'Diğer',
  'vacay.kind.cost.full': 'İzin hakkınızdan 1 gün kullanır',
  'vacay.kind.cost.half': 'İzin hakkınızdan yarım gün kullanır',
  'vacay.kind.cost.none': 'İzin hakkınızı kullanmaz',
  'vacay.day.clear': 'Bu günü temizle',
  'vacay.day.choose': 'İzin türünü seçin',
  'vacay.day.retry': 'Tekrar dene',
  'vacay.day.title': '{date} tarihini işaretle',
  'vacay.day.cleared': '{date} temizlendi.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'İzinlerim: bu planda hafta sonları engellenmiştir.',
  'vacay.day.blocked.company':
    'İzinlerim: bu planda şirket tatilleri engellenmiştir.',
  'vacay.day.failed':
    '{date} kaydedilemedi. Son kaydedilen kayıt gösteriliyor.',
  'vacay.grid.empty': '{year} yılında işaretli gün yok',
  'vacay.grid.gesture': 'İzin olarak işaretlemek için bir gün seçin.',
  'vacay.grid.today': 'Bugüne git',
  'vacay.grid.start': 'Yılın başına git',
  'vacay.grid.help':
    'Oklar gün veya hafta, Page Up ve Page Down ay değiştirir, Home ve End haftanın sınırlarına gider. İşaretlemek için bir gün seçin.',
  'vacay.grid.others': 'Diğer izinli gezginler: {value}',
  'vacay.legend.title': 'İşaret açıklamaları',
  'vacay.legend.company': 'Şirket tatili',
  'vacay.legend.other': 'Başka biri izinli',
  'vacay.legend.weekend': 'Hafta sonu',
  'collections.leave.title': 'Kaydetmeden ayrılsın mı?',
  'collections.leave.body': 'Koleksiyon değişiklikleriniz kaybolacak.',
  'collections.leave.stay': 'Kal',
  'collections.leave.discard': 'Değişiklikleri sil ve ayrıl',
  'lists.page.error': 'Listeler yüklenemedi',
  'lists.page.noItems': 'Henüz öğe yok',
  'lists.page.packedOf': '{total} öğeden {done} tanesi paketlendi',
  'lists.stat.packed': 'Paketlendi',
  'lists.stat.ofTotal': 'toplam {total}',
  'lists.stat.nothingYet': 'Listelerde henüz bir şey yok',
  'lists.stat.percentOfEverything': 'Hepsinin {percent}',
  'lists.stat.lists': 'Listeler',
  'lists.stat.sharedList': {
    one: '{count} paylaşılan liste',
    other: '{count} paylaşılan liste',
  },
  'lists.stat.packWeight': 'Paket ağırlığı',
  'lists.stat.noWeights': 'Kayıtlı ağırlık yok',
  'lists.stat.heaviest': 'en ağır: {name}',
  'lists.stat.stillOpen': 'Hâlâ açık',
  'lists.stat.everythingPacked': 'Her şey paketlendi',
  'lists.stat.waitingToBeTicked': 'İşaretlenmeyi bekleyen öğeler',
  'lists.progress.everything': 'Hepsi, tüm listeler genelinde',
} satisfies TranslationOf<typeof En>

export default messages
