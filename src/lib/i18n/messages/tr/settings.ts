/**
 * Everything the settings module says, in Turkish.
 *
 * Made from `../en/settings.ts` and from nothing else. `docs/SPEC.md` §1 and
 * §8.9 forbid deriving a catalogue from the reference project's AGPL
 * translations, so every sentence here was written against our English source.
 *
 * **One word for a subscription.** A paid tier is «paket» here, as it is in
 * `../tr/shell.ts`, so that the billing screen and the top-bar menu name the
 * same thing the same way.
 *
 * **A plan's name is a word, not a mark.** `billing.plan.<id>.name` is
 * translated like any other noun, because the id — `free`, `solo`, `crew` — is
 * what `src/lib/plans.ts`, Polar and the invoice carry, and no reader ever sees
 * it. `Polar`, `PDF` and `Face ID` stay as they are: a company, a format and a
 * trademark. `Avro` is the Turkish spelling the language academy prescribes for
 * the currency, not a loan of the English one.
 *
 * **A language is never named in English**, and never named here either: all
 * twenty-three come from the frozen registry in `src/lib/i18n/locales.ts`, so no
 * key below spells one.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'Sürüm geçmişi',
  'nav.releases.hint': 'İyileştirmelere göz atın',
  'releases.title': 'Sürüm geçmişi',
  'releases.description':
    'planned.travel için yayımlanan iyileştirmeler ve düzeltmeler.',
  'releases.version': 'Sürüm {version}',
  'releases.shipped': 'Yayım tarihi: {date}',
  'releases.updated': 'Notlar güncellendi: {date}',
  'releases.features': 'İyileştirmeler',
  'releases.fixes': 'Düzeltmeler',
  'releases.empty.title': 'Henüz sürüm notu yok',
  'releases.empty.body':
    'Yayımlanan iyileştirmeler ve düzeltmeler burada görünecek.',
  'releases.error': 'Sürüm geçmişi yüklenemedi. Yeniden deneyin.',
  'releases.olderError':
    'Eski sürümler yüklenemedi. Mevcut listeniz korunuyor.',
  'releases.retry': 'Yeniden dene',
  'releases.loading': 'Sürüm geçmişi yükleniyor…',
  'releases.older': 'Eski sürümleri göster',
  'releases.fallback': 'Bu notlar İngilizce olarak sunulmaktadır.',
  'releases.loaded': {
    one: 'Yüklenen eski sürümler: {value}.',
    other: 'Yüklenen eski sürümler: {value}.',
  },

  'workspace.invite.invite': 'Davet et',
  'workspace.invite.resend': 'Yeniden gönder',
  'workspace.invite.revoke': 'İptal et',
  'workspace.invite.confirm': 'Daveti iptal et',
  'workspace.invite.expired': 'Süresi doldu',
  'workspace.invite.by': 'Davet eden: {name}',
  'workspace.invite.sent': 'Davet gönderildi',
  'workspace.invite.revoked': 'Davet iptal edildi',
  'workspace.invite.delivery':
    'Davet kaydedildi ancak e-posta gönderilemedi. Yeniden gönderin.',
  'workspace.invite.duplicate':
    'Bekleyen bir davet zaten var. Yeniden gönderin.',
  'workspace.invite.existing': 'Bu kişi zaten çalışma alanının üyesi.',
  'workspace.invite.failed':
    'Davet kullanılamıyor. Listeyi yenileyip tekrar deneyin.',
  'workspace.invite.reload': 'Davetleri yenile',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Hesap',
  'page.title': 'Ayarlar',
  'page.description':
    'Sizinle, çalışma alanınızla ve planned.travel’in davranışıyla ilgili her şey',
  'page.error': 'Ayarlar yüklenmedi',

  'nav.label': 'Ayar bölümleri',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Siz, tarihler ve tutarlar',
  'nav.language': 'Dil',
  'nav.language.hint': 'Her ekranın konuştuğu dil',
  'nav.appearance': 'Görünüm',
  'nav.appearance.hint': 'Tema, hareket ve harita',
  'nav.security': 'Güvenlik',
  'nav.security.hint': 'Şifre, iki adım, geçiş anahtarları',
  'nav.notifications': 'Bildirimler',
  'nav.notifications.hint': 'Gelen kutusu, e-posta ve telefon',
  'nav.workspace': 'Çalışma alanı',
  'nav.workspace.hint': 'Üyeler ve ortak varsayılanlar',
  'nav.admin': 'Çalışma alanı konsolu',
  'nav.admin.hint': 'Üyeler, davetler ve son etkinlik',
  'nav.billing': 'Ödeme',
  'nav.billing.hint': 'Paket, koltuklar ve faturalar',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Değişiklikleri kaydet',
  'error.retryBody':
    'Hiçbir şey kaybolmadı. Bağlantınızı kontrol edip yeniden deneyin.',
  'role.owner': 'Sahip',
  'role.admin': 'Yönetici',
  'role.member': 'Üye',

  /* -------------------------------------------------- regional option labels */
  /* 206px truncating trigger: «Çalışma alanından» measured 210px and clipped
     live. «Ortak varsayılan» is this catalogue's own wording for the same thing
     in `nav.workspace.hint`, and measures 198px. */
  'regional.workspaceDefault': 'Ortak varsayılan — {value}',
  'regional.currency.AUD': 'Avustralya doları',
  'regional.currency.CAD': 'Kanada doları',
  'regional.currency.CHF': 'İsviçre frangı',
  'regional.currency.EUR': 'Avro',
  'regional.currency.GBP': 'İngiliz sterlini',
  'regional.currency.JPY': 'Japon yeni',
  'regional.currency.PLN': 'Polonya zlotisi',
  'regional.currency.SEK': 'İsveç kronu',
  'regional.currency.USD': 'ABD doları',
  'regional.distance.metric': 'Kilometre',
  'regional.distance.imperial': 'Mil',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Profiliniz yüklenmedi',
  'profile.account.title': 'Hesabınız',
  'profile.account.description':
    'Adınız ve e-posta adresiniz, giriş yaptığınız hesaptan gelir.',
  'profile.email.verified': 'E-posta doğrulandı',
  'profile.email.unverified': 'E-posta doğrulanmadı',
  'profile.twoFactor.on': 'İki adımlı doğrulama açık',
  'profile.figure.workspace': 'Çalışma alanı',
  'profile.figure.role': 'Rol',
  'profile.figure.joined': 'Üyelik başlangıcı',
  'profile.figure.joinedUnknown': 'Kayıtlı değil',
  'profile.regional.title': 'Tarihler, tutarlar ve birimler',
  'profile.regional.description':
    'Bunlar yalnızca sizin için çalışma alanı varsayılanlarının yerine geçer. Birini varsayılanda bırakırsanız çalışma alanını izler.',
  'profile.regional.saving': 'Tercihleriniz kaydediliyor',
  'profile.regional.saved': 'Tercihleriniz kaydedildi',
  'profile.regional.saveFailed': 'Tercihleriniz kaydedilmedi',
  'profile.language.label': 'Dil',
  'profile.language.hint':
    'Kendi ekranında seçilir; orada her dil kendi yazısıyla yazılıdır.',
  'profile.language.action': 'Değiştir',
  'profile.timezone.label': 'Saat dilimi',
  'profile.timezone.hint': 'Kalkış ve varış saatleri buna göre gösterilir.',
  'profile.currency.label': 'Para birimi',
  'profile.currency.hint':
    'Yeni geziler bu para biriminde başlar; her gezi bunu değiştirebilir.',
  'profile.dateFormat.label': 'Tarih biçimi',
  'profile.weekStart.label': 'Hafta şu gün başlar',
  'profile.weekStart.hint':
    'Tatil yılı ızgarası dahil her takvim için geçerlidir.',
  'profile.distance.label': 'Mesafe',

  /* --------------------------------------------------------------- language */
  'language.error': 'Dil ayarlarınız yüklenmedi',
  'language.section.title': 'Dil',
  'language.section.description':
    'Her ekran, her düğme ve her tarih burada seçtiğiniz dilde okunur — yirmi üç dil, her biri kendi yazısıyla.',
  'language.label': 'Bir dil seçin',
  'language.followWorkspace': 'Çalışma alanını izle',
  'language.state.yours': 'Sizin diliniz',
  'language.state.workspace': 'Çalışma alanından geliyor',
  'language.state.hint.override':
    'Kendi seçiminiz. Yalnızca sizin için, giriş yaptığınız her cihazda geçerli.',
  'language.state.hint.workspace':
    'Kendinize ait bir diliniz yok, bu yüzden çalışma alanı hangi dile ayarlıysa onu okuyorsunuz. Bunu bir sahip ya da yönetici Çalışma alanı bölümünden değiştirebilir.',
  'language.saved': 'planned.travel artık {language} konuşuyor',
  'language.saveFailed': 'Diliniz değişmedi',
  'language.saveFailedBody':
    'Hiçbir şey kaybolmadı ve hâlâ {language} okuyorsunuz. Bağlantınızı kontrol edip yeniden seçin.',
  'language.reload.title': 'Diliniz kaydedildi',
  'language.reload.body':
    'Bu sayfa {language} diline geçişi tamamlayamadı. Ürünü yeni dilinizde okumak için sayfayı yenileyin.',
  'language.sample.title': 'Tarihler ve sayılar nasıl okunacak',
  'language.sample.description': 'Aynı üç değer, bu dilin yazdığı biçimde.',
  'language.sample.date': 'Bir tarih',
  'language.sample.number': 'Bir sayı',
  'language.sample.money': 'Bir tutar',
  'language.legal':
    'Koşullar ve gizlilik bildirimi yalnızca İngilizce yayımlanır. Ürünün geri kalanı çevrilmiştir.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Düzen',
  'appearance.layout.label': 'Geniş düzen',
  'appearance.layout.hint':
    'Uygulamanın tüm genişliğini kullanın ve pano araçlarını yaklaşan yolculukla hizalayın. Yalnızca bu tarayıcıda kaydedilir.',
  'appearance.error': 'Görünüm yüklenmedi',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'İki tema da tasarlandı, biri diğerinin tersi değil. Gözünüze en rahat geleni seçin.',
  'appearance.theme.light': 'Açık',
  'appearance.theme.lightHint': 'Sıcak kâğıt, gün boyu',
  'appearance.theme.dark': 'Koyu',
  'appearance.theme.darkHint': 'Sıcak kömür grisi, asla siyah değil',
  'appearance.theme.system': 'Sistem',
  'appearance.theme.systemHint': 'Cihazı izler',
  'appearance.theme.showing': 'Şu anda {palette} palet gösteriliyor.',
  'appearance.theme.showingSystem':
    'Şu anda {palette} palet gösteriliyor, cihazınızı izleyerek.',
  'appearance.palette.light': 'açık',
  'appearance.palette.dark': 'koyu',
  'appearance.motion.title': 'Hareket ve haritalar',
  'appearance.motion.label': 'Hareketi azalt',
  'appearance.motion.hint':
    'Giriş animasyonlarını yalın bir solmaya indirir. İşletim sisteminizin kendi hareket azaltma ayarına da her zaman uyulur.',
  'appearance.map.label': 'Harita stili',
  'appearance.map.hint':
    'Planlayıcıda ve dünya haritasında kullanılan taban harita.',
  'appearance.map.workspace': 'Çalışma alanını izle',
  'appearance.map.workspaceHint': 'Çalışma alanının sahibinin seçtiği stil.',
  'appearance.map.auto': 'Otomatik',
  'appearance.map.autoHint': 'Açık veya koyu temanızı izler.',
  'appearance.map.paper': 'Kâğıt',
  'appearance.map.paperHint': 'Hangi temada olursanız olun sıcak ve açık.',
  'appearance.map.charcoal': 'Kömür grisi',
  'appearance.map.charcoalHint': 'Hangi temada olursanız olun sıcak ve koyu.',
  'appearance.map.quiet': 'Sakin',
  'appearance.map.quietHint': 'Yol adları olmadan, iğneleriniz önce okunur.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Paylaşılan bir ekranda',
  'appearance.privacy.codesLabel': 'Onay kodlarını ben isteyene kadar gizle',
  'appearance.privacy.codesHint':
    'Rezervasyon referansları ve onay numaraları; rezervasyon masasında ve ulaşımda, tıklayana veya dokunana kadar maskeli kalır ve başka bir yere geçtiğinizde yeniden maskelenir. Fiyatlar asla gizlenmez.',
  'appearance.saveFailed': 'Bu değişiklik kaydedilmedi',
  'appearance.saveFailedBody':
    'Burada görünüyor ama giriş yapacağınız bir sonraki cihazda olmayacak.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Güvenlik yüklenmedi',
  'security.unverified.title': 'E-posta adresiniz henüz doğrulanmadı',
  'security.unverified.body':
    'Şifre sıfırlamaları ve gezi davetleri {email} adresine gönderilir. Doğrulama, adresin size ait olduğunu kanıtlayan şeydir.',
  'security.unverified.action': 'Bağlantıyı yeniden gönder',
  'security.signin.title': 'Giriş',
  'security.signin.description':
    'Kim olduğunuzu nasıl kanıtlıyorsunuz. İki adımlı doğrulama ve geçiş anahtarları, tek başına şifreden daha güçlüdür.',
  'security.email.label': 'E-posta adresi',
  'security.email.verified': 'Doğrulandı',
  'security.email.unverified': 'Doğrulanmadı',
  'security.password.label': 'Şifre',
  'security.password.hint':
    'İstediğiniz zaman değiştirin — eskisini sormak yerine size tek kullanımlık bir bağlantı gönderilir.',
  'security.password.action': 'Şifreyi değiştir',
  'security.twoFactor.label': 'İki adımlı doğrulama',
  'security.twoFactor.onHint':
    'Bu tarayıcıya güvenmiyorsanız e-posta ve parolayla girişte doğrulayıcı uygulamanızdan bir kod istenir.',
  'security.twoFactor.offHint':
    'Şifrenizin üstüne bir doğrulayıcı uygulamadan altı haneli kod ekleyin.',
  'security.twoFactor.on': 'Açık',
  'security.twoFactor.off': 'Kapalı',
  'security.twoFactor.manage': 'Yönet',
  'security.twoFactor.enable': 'Aç',
  'security.passkeys.label': 'Geçiş anahtarları',
  'security.passkeys.hint':
    'Bir şey yazmak yerine parmak izinizle, yüzünüzle veya güvenlik anahtarınızla giriş yapın.',
  'security.passkeys.action': 'Geçiş anahtarlarını yönet',
  'security.session.title': 'Bu oturum',
  'security.session.description': 'Bunu okuduğunuz tarayıcı.',
  'security.session.label': 'Giriş yapan',
  'security.session.expires': '{date} tarihinde doluyor',
  'security.session.expiresSoon': 'yakında',
  'security.session.noExpiry': 'Kayıtlı bitiş tarihi yok',
  'security.signOut.label': 'Çıkış yap',
  'security.signOut.hint':
    'Bu oturumu kapatır ve sizi giriş sayfasına döndürür. Diğer cihazlar açık kalır.',
  'security.signOut.pending': 'Çıkış yapılıyor',
  'security.signOut.failed': 'Çıkış yapılmadı',
  'security.signOut.failedBody': 'Bağlantınızı kontrol edip tekrar deneyin.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Bildirim ayarları yüklenmedi',
  'notifications.title': 'Bildirimler',
  'notifications.description':
    'Her anahtar yalnızca sizin için geçerli. Birini kapatmak olayın gerçekleşmesini engellemez — yalnızca size haber vermemizi engeller.',
  'notifications.caption': 'Hangi bildirim hangi kanala ulaşıyor',
  'notifications.event': 'Olay',
  'notifications.switch': '{event}, {channel} üzerinden',
  'notifications.saveFailed': 'Bu tercih kaydedilmedi',
  'notifications.saveFailedBody':
    'Anahtar eski konumuna döndü. Bağlantınızı kontrol edip yeniden deneyin.',
  'notifications.channel.in_app': 'Uygulamada',
  'notifications.channel.in_app.hint': 'Üst çubuktaki zil',
  'notifications.channel.email': 'E-posta',
  'notifications.channel.email.hint': 'Giriş adresinize gönderilir',
  'notifications.channel.push': 'Anlık bildirim',
  'notifications.channel.push.hint': 'İzin verdiğiniz cihazlarda',
  'notifications.event.trip.invited': 'Gezi davetleri',
  'notifications.event.trip.invited.hint':
    'Birisi sizi planladığı bir geziye ekler.',
  'notifications.event.trip.updated': 'Program değişiklikleri',
  'notifications.event.trip.updated.hint':
    'İçinde olduğunuz bir gezide gün, durak ya da tarih kayar.',
  'notifications.event.trip.starting_soon': 'Kalkış hatırlatmaları',
  'notifications.event.trip.starting_soon.hint':
    'Gezi başlamadan önceki günlerde bir dürtme.',
  'notifications.event.reservation.reminder': 'Rezervasyon hatırlatmaları',
  'notifications.event.reservation.reminder.hint':
    'Bir konaklama, masa ya da bilet yaklaşıyor.',
  'notifications.event.expense.added': 'Yeni masraflar',
  'notifications.event.expense.added.hint':
    'Birisi ortak bir gezide harcanan parayı kaydeder.',
  'notifications.event.expense.settled': 'Kapanan hesaplar',
  'notifications.event.expense.settled.hint':
    'Dahil olduğunuz bir bakiye ödendi.',
  'notifications.event.list.assigned': 'Atanan maddeler',
  'notifications.event.list.assigned.hint':
    'Valiz ya da yapılacaklar listesindeki bir şey size geçer.',
  'notifications.event.collab.message': 'Gezi sohbeti',
  'notifications.event.collab.message.hint':
    'Yolculuk ettiğiniz bir gezide yeni mesajlar.',
  'notifications.event.organization.invited': 'Çalışma alanı davetleri',
  'notifications.event.organization.invited.hint':
    'Bir çalışma alanına davet ediliyorsunuz.',

  'notifications.event.billing.plan_changed': 'Abonelik değişiklikleri',
  'notifications.event.billing.plan_changed.hint':
    'Çalışma alanınız başka bir pakete geçiyor.',
  'notifications.event.billing.invoice_paid': 'Ödeme makbuzları',
  'notifications.event.billing.invoice_paid.hint':
    'Çalışma alanınızın bir faturası ödendi.',
  'notifications.event.billing.payment_failed': 'Ödeme sorunları',
  'notifications.event.billing.payment_failed.hint':
    'Çalışma alanınız için bir tahsilat gerçekleşmedi.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Çalışma alanı yüklenmedi',
  'workspace.summary.description':
    '{plan} paketi · {date} tarihinde oluşturuldu',
  'workspace.summary.createdRecently': 'kısa süre önce',
  'workspace.summary.billingAction': 'Paket ve ödeme',
  'workspace.seats.label': 'Kullanılan koltuk',
  'workspace.seats.value': '{limit} koltuktan {used}',
  'workspace.seats.note':
    'Açık davetler koltuklarınızdan düşer; böylece bir çalışma alanı ödediği paketi asla aşamaz.',
  'workspace.seatsFull.title': 'Bu paketteki tüm koltuklar dolu',
  'workspace.seatsFull.body':
    '{members} ve {invitations}, {limit} koltuğun tamamını dolduruyor.',
  'workspace.seatsFull.action': 'Koltuk ekle',
  'workspace.members.count': {
    one: '{value} üye',
    other: '{value} üye',
  },
  'workspace.invitations.count': {
    one: '{value} bekleyen davet',
    other: '{value} bekleyen davet',
  },
  'workspace.members.title': 'Üyeler',
  'workspace.members.description':
    'Bu çalışma alanındaki gezileri, parayı ve dosyaları görebilen herkes.',
  'workspace.members.tableLabel': 'Bu çalışma alanının üyeleri',
  'workspace.members.person': 'Kişi',
  'workspace.members.role': 'Rol',
  'workspace.members.joined': 'Katıldı',
  'workspace.invitations.title': 'Davetler',
  'workspace.invitations.description': 'Davet edilip henüz katılmamış kişiler.',
  'workspace.invitations.emptyTitle': 'Açık davet yok',
  'workspace.invitations.emptyBody':
    'Bu çalışma alanına davet edilen herkes zaten katıldı.',
  'workspace.invitations.expires': '{date} tarihinde doluyor',
  'workspace.invitations.expiresSoon': 'yakında',
  'workspace.defaults.title': 'Ortak varsayılanlar',
  'workspace.defaults.description':
    'Yeni bir gezi ve yeni bir üye neyle başlar. Herkes bunları kendi profilinde kendisi için değiştirebilir.',
  'workspace.defaults.readOnly': 'Salt okunur',
  'workspace.defaults.saving': 'Çalışma alanı varsayılanları kaydediliyor',
  'workspace.defaults.saved': 'Çalışma alanı varsayılanları kaydedildi',
  'workspace.defaults.saveFailed': 'Çalışma alanı varsayılanları kaydedilmedi',
  'workspace.defaults.saveFailedBody':
    'Bunları yalnızca bir sahip ya da yönetici değiştirebilir. Bağlantınızı kontrol edip yeniden deneyin.',
  'workspace.currency.label': 'Varsayılan para birimi',
  'workspace.currency.hint': 'Yeni gezilerin bütçesi bununla tutulur.',
  'workspace.language.label': 'Dil',
  'workspace.language.hint': 'Kendine dil seçmemiş bir üyenin okuduğu dil.',
  'workspace.timezone.label': 'Saat dilimi',
  'workspace.dateFormat.label': 'Tarih biçimi',
  'workspace.weekStart.label': 'Hafta şu gün başlar',
  'workspace.distance.label': 'Mesafe',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Ödeme bilgileri yüklenmedi',
  'billing.loading': 'Paket ve faturaları yükleniyor',
  'billing.status.none': 'Abonelik yok',
  'billing.status.trialing': 'Deneme',
  'billing.status.active': 'Etkin',
  'billing.status.past_due': 'Ödeme başarısız',
  'billing.status.unpaid': 'Ödenmedi',
  'billing.status.paused': 'Duraklatıldı',
  'billing.status.canceled': 'İptal edildi',
  'billing.status.incomplete': 'Tamamlanmadı',
  'billing.status.incomplete_expired': 'Süresi doldu',

  'billing.return.pending': 'Plan değişikliği kontrol ediliyor',
  'billing.return.checking': 'Faturalandırma durumu kontrol ediliyor',
  'billing.return.confirmed': 'Plan onaylandı',
  'billing.return.scheduled': 'Plan değişikliği zamanlandı',
  'billing.return.delayed': 'Onay daha uzun sürüyor',
  'billing.return.body':
    'Tekrar kontrol etmek için yenileyin. Değişiklik hâlâ onaylanmadıysa destek ile iletişime geçin.',
  'billing.return.scheduledBody':
    'Değişiklik {date} tarihinde yürürlüğe girer. O zamana kadar mevcut planınız geçerlidir. Bu, koltuk sayısındaki değişiklikleri onaylamaz.',

  'billing.checkout.cancelledTitle': 'Ödeme iptal edildi',
  'billing.checkout.cancelledBody':
    'Hiçbir tahsilat yapılmadı ve paketiniz değişmedi.',
  'billing.portal.backTitle': 'Polar’tan dönüş',
  'billing.portal.backBody':
    'Orada değiştirdiğiniz her şey, Polar onaylar onaylamaz buraya iner.',
  'billing.refresh': 'Yenile',
  'billing.readOnly.title': 'Bu çalışma alanının bir üyesisiniz',
  'billing.readOnly.body':
    'Aboneliği yalnızca bir sahip ya da yönetici değiştirebilir. Aşağıdaki her şey sizin için salt okunur.',

  'billing.hero.label': 'Geçerli paket',
  'billing.hero.endsAtPeriod': 'Dönem sonunda biter',
  'billing.hero.perYear': '/ yıl',
  'billing.hero.perMonth': '/ ay',
  'billing.hero.freeAllowance': '{trips} gezi, tek yolcu',
  'billing.hero.perSeatLine': '{seats} üye × {price}',
  'billing.hero.singleTraveller': 'Tek yolcu',
  'billing.price.free': 'Ücretsiz',
  'billing.provider.opening': 'Polar açılıyor',
  'billing.renewal.trialEndsToday':
    'Deneme süren bugün sona eriyor. İptal etmezsen ilk ödeme hemen ardından alınır.',
  'billing.renewal.trialEndsIn': {
    one: 'Deneme süren {value} gün sonra bitiyor, ardından iptal etmezsen ilk ödeme alınır.',
    other:
      'Deneme süren {value} gün sonra bitiyor, ardından iptal etmezsen ilk ödeme alınır.',
  },
  'billing.renewal.trialEnded': 'Deneme süreniz bitti.',
  'billing.renewal.endsNoDate':
    'Bu paket bitecek şekilde ayarlı ve yenilenmeyecek.',
  'billing.renewal.endsOn':
    'Bu paket {date} tarihinde bitiyor. Hiçbir şey silinmez — ücretli modüller yalnızca kilitlenir.',
  'billing.renewal.pastDue':
    'Son ödeme geçmedi. Ücretli modülleri kaybetmemek için kartınızı güncelleyin.',
  'billing.renewal.unpaid': 'Bu abonelik ödenmedi ve ücretli modüller kilitli.',
  'billing.renewal.paused':
    'Bu abonelik duraklatıldı. Yeniden yola çıkmaya hazır olduğunuzda sürdürün.',
  'billing.renewal.lapsed':
    'Rezervasyonları ve günlüğü yeniden açmak için aşağıdan bir paket seçin.',
  'billing.renewal.incomplete': 'Polar bu ödemenin onaylanmasını bekliyor.',
  'billing.renewal.free':
    'Aynı anda iki gezi, bizden. Size küçük gelmeye başlayınca yükseltin.',
  'billing.renewal.auto': 'Otomatik yenilenir.',
  'billing.renewal.renewsOn': '{date} tarihinde yenilenir.',

  'billing.usage.title': 'Kullanım',
  'billing.usage.description':
    'Canlı sayılır, böylece hiçbir gösterge eskimez. Sınırlar şu anda geçerli paketi izler.',
  'billing.quota.seats': 'Üyeler',
  'billing.quota.trips': 'Geziler',
  'billing.quota.storageBytes': 'Depolama',
  'billing.quota.unlimited': 'Sınırsız',
  'billing.quota.places': 'Yerler',
  'billing.quota.placesHint': 'Bu çalışma alanındaki tüm seyahatlerde',
  'billing.quota.exhausted.places': 'Yer kotası tükendi',
  'billing.quota.over.places': 'Yer sınırı {value} aşıldı',
  'billing.quota.noLimit': 'Bu pakette sınır yok',
  'billing.quota.used': 'kullanılan {quota}',
  'billing.quota.value': '{limit} sınırından {used} kullanıldı',
  'billing.quota.over.seats': {
    one: 'Bu paketin sınırının {value} koltuk üstünde',
    other: 'Bu paketin sınırının {value} koltuk üstünde',
  },
  'billing.quota.over.trips': {
    one: 'Bu paketin sınırının {value} gezi yeri üstünde',
    other: 'Bu paketin sınırının {value} gezi yeri üstünde',
  },
  'billing.quota.over.storage': 'Bu paketin sınırının {value} üstünde',
  'billing.quota.exhausted.seats': 'Bu paketteki tüm koltuklar dolu',
  'billing.quota.exhausted.trips': 'Bu paketteki tüm gezi yerleri kullanımda',
  'billing.quota.exhausted.storage': 'Bu paketin depolama alanı doldu',
  'billing.quota.left': '{value} kaldı',

  'billing.plans.title': 'Paketler',
  'billing.plans.description':
    'Paketi istediğiniz zaman değiştirin. Yükseltmeler güne göre oranlanır; düşürme, ödediğiniz dönem bitene kadar bekler.',
  'billing.interval.label': 'Ödeme aralığı',
  'billing.interval.monthly': 'Aylık',
  'billing.interval.yearly': 'Yıllık',
  'billing.plan.free.name': 'Ücretsiz',
  'billing.plan.free.tagline': 'Sıradaki iki gezinizi planlayın',
  'billing.plan.free.feature.trips': 'Aynı anda iki gezi ve en fazla 150 yer',
  'billing.plan.free.feature.itinerary': 'Gün gün program ve harita',
  'billing.plan.free.feature.lists': 'Valiz listeleri ve basit bütçeler',
  'billing.plan.free.feature.atlas':
    'Nerelerde bulunduğunuzu izleyen dünya haritası',
  'billing.plan.solo.name': 'Bireysel',
  'billing.plan.solo.tagline': 'Her şeyi planlayan yolcu için',
  'billing.plan.solo.feature.trips': 'Sınırsız gezi ve yer',
  'billing.plan.solo.feature.modules':
    'Her planlama modülü — rezervasyonlar, günlük, bütçeler, valiz',
  'billing.plan.solo.feature.storage': 'Fotoğraflar ve belgeler için 5 GB',
  'billing.plan.solo.feature.export': 'PDF ve takvim dışa aktarımı',
  'billing.plan.crew.name': 'Ekip',
  'billing.plan.crew.tagline': 'Aileler, arkadaşlar ve küçük ekipler için',
  'billing.plan.crew.feature.members':
    'On üyeye kadar, kişi başı ücretlendirme',
  'billing.plan.crew.feature.realtime':
    'Canlı imleçlerle gerçek zamanlı ortak çalışma',
  'billing.plan.crew.feature.everything':
    'Sınırsız gezi ve yer ile tüm modüller',
  'billing.plan.crew.feature.storage':
    'Herkesin fotoğrafı ve belgesi için ortak alan',

  'billing.plan.current': 'Geçerli paket',
  'billing.plan.currentBadge': 'Geçerli',
  'billing.plan.popular': 'Popüler',
  'billing.plan.switchYearly': 'Yıllığa geç',
  'billing.plan.switchMonthly': 'Aylığa geç',
  'billing.plan.upgradeTo': '{plan} paketine yükselt',
  'billing.plan.changeTo': '{plan} paketine değiştir',
  'billing.plan.perMemberMonth': '/ üye / ay',
  'billing.plan.perMonth': '/ ay',
  'billing.plan.alwaysFree': 'Her zaman ücretsiz, kart gerekmez',
  'billing.plan.billedYearly': 'Yıllık {amount} tahsil edilir',
  'billing.plan.billedMonthly': 'Aylık {amount} tahsil edilir',
  'billing.plan.members': 'Üyeler',
  'billing.plan.membersHint': 'İstediğiniz zaman değiştirin — ödeme buna uyar.',
  'billing.plan.seatOption': {
    one: '{value} üye',
    other: '{value} üye',
  },

  'billing.invoices.number': 'Fatura',
  'billing.invoices.date': 'Tarih',
  'billing.invoices.amount': 'Tutar',
  'billing.invoices.status': 'Durum',
  'billing.invoice.paid': 'Ödendi',
  'billing.invoice.draft': 'Taslak',
  'billing.invoice.void': 'Geçersiz',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Ödeme sağlayıcısı bu isteği reddetti. Birazdan yeniden dene.',
  'billing.failure.reference': 'Destek için referans: {reference}',
  'billing.failure.forbidden':
    'Rolünüz bu çalışma alanının faturalandırmasında buna izin vermiyor. Bir sahipten veya yöneticiden isteyin.',
  'billing.failure.providerRefused':
    'Polar bu değişikliği kabul etmedi. Koltuk sayısını üyelerinizle karşılaştırın, sonra tekrar deneyin veya faturalandırma portalını kullanın.',
  'billing.failure.rateLimited':
    'Polar şu anda yoğun. Hiçbir şey değişmedi. Bir dakika sonra tekrar deneyin.',
  'billing.failure.notConnected':
    'Faturalandırma bu dağıtımda henüz bağlı değil, bu yüzden hiçbir şey değişmedi. Destekle iletişime geçin.',
  'billing.failure.orderNotInvoiceable':
    'Polar bu sipariş için fatura düzenleyemiyor. Fatura adı veya adresi eksikse bunları faturalandırma portalında ekleyip tekrar deneyin; aksi halde destekle iletişime geçin.',
  'billing.discount.toggle': 'Promosyon kodunuz var mı?',
  'billing.discount.label': 'Promosyon kodu',
  'billing.discount.hint': 'Bir sonraki seçtiğiniz plana uygulanır.',
  'billing.discount.hintCurrent':
    'Mevcut planınıza uygulayın veya aşağıdan bir plan seçin.',
  'billing.discount.applyCurrent': 'Mevcut plana uygula',
  'billing.discount.applying': 'Kod uygulanıyor…',
  'billing.discount.invalidFormat':
    'Kodlar 3 ile 64 arası harf ve rakamdan oluşur.',
  'billing.discount.rejected.invalid':
    'Bu kod geçerli değil. Kontrol edip tekrar deneyin.',
  'billing.discount.rejected.rateLimited':
    'Çok fazla kod denendi. Bir saat sonra tekrar deneyin.',
  'billing.discount.rejected.notApplicable':
    'Bu kod bu plan için geçerli değil.',
  'billing.discount.rejected.busy':
    'Kodlar şu anda kontrol edilemiyor. Bir dakika sonra tekrar deneyin.',
  'billing.discount.nextRenewal':
    'Promosyon kodunuz bir sonraki yenilemeden itibaren geçerlidir.',
  'billing.discount.appliedTitle': 'Promosyon kodu uygulandı',
  'billing.hero.manage': 'Faturalandırmayı yönet',
  'billing.hero.manageHint':
    'Kartlar, fatura adresi, vergi numarası, makbuzlar ve iptal, faturayı kesen Polar tarafında.',
  'billing.hero.manageHintNone':
    'Henüz fatura profili yok. Aşağıdan ücretli bir plan seçmek bir tane oluşturur ve portal o andan sonra açılır.',
  'billing.portal.opening': 'Fatura portalı açılıyor',
  'billing.plan.notApplied': 'Bu değişiklik uygulanmadı',
  'billing.plan.cancelInPortal': 'Portalda iptal et',
  'billing.plan.seatsOverMax': {
    one: 'Bu çalışma alanında {members} üye var ve {plan} en fazla {max} üyeyi faturalandırıyor. Geçmeden önce {value} üyeyi çıkar.',
    other:
      'Bu çalışma alanında {members} üye var ve {plan} en fazla {max} üyeyi faturalandırıyor. Geçmeden önce {value} üyeyi çıkar.',
  },
  'billing.plan.seatsBelowMembers':
    '{members} üyen var. En az o kadar koltuk seç — Polar, atamadan az koltuklu aboneliği reddeder.',
  'billing.orders.title': 'Siparişler',
  'billing.orders.description':
    'Bu çalışma alanının her siparişi, en yeniden başlayarak.',
  'billing.orders.receipts': 'Tüm makbuzlar',
  'billing.orders.unavailableTitle': 'Siparişler yüklenmiyor',
  'billing.orders.unavailableBody':
    'Polar geçmiş için zamanında yanıt vermedi. Yukarıdakilerin hepsi güncel — birazdan yeniden dene ya da tam kaydı fatura portalında oku.',
  'billing.orders.emptyTitle': 'Henüz sipariş yok',
  'billing.orders.emptyCustomer':
    'İlk fatura, bir fatura dönemi kapandığı anda burada görünür.',
  'billing.orders.emptyNoCustomer':
    'Bu çalışma alanından hiç ücret alınmadı. Ücretli bir plan seç, faturalar burada toplanmaya başlar.',
  'billing.orders.tableLabel': 'Sipariş geçmişi',
  'billing.orders.document': 'Belge',
  'billing.orders.dateUnknown': 'Tarih bilinmiyor',
  'billing.order.pending': 'Beklemede',
  'billing.order.refunded': 'İade edildi',
  'billing.order.partiallyRefunded': 'Kısmen iade edildi',
  'billing.order.noInvoiceDraft': 'Sipariş taslak olduğu sürece fatura yok',
  'billing.order.preparing': 'Hazırlanıyor',
  'billing.order.renderingHint':
    'Polar {number} numaralı faturayı hâlâ oluşturuyor. İndirme birkaç saniye içinde geri gelir.',
  'billing.order.fetching': 'Fatura alınıyor',
  'billing.order.generating': 'Polar faturayı hazırlıyor',
  'billing.order.pdfLabel': '{number} numaralı fatura, PDF olarak',
  'billing.order.stillWritingTitle': 'Polar o faturayı hâlâ yazıyor',
  'billing.order.stillWritingBody':
    '{number} numaralı fatura oluşturuluyor. İndirme birkaç saniye içinde kendiliğinden geri gelir.',
  'billing.order.openFailed': 'O fatura açılmadı',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Hesap',
  'passkeys.page.title': 'Geçiş anahtarları',
  'passkeys.page.description':
    'Geçiş anahtarıyla bir şey yazmadan parmak izinizle, yüzünüzle veya güvenlik anahtarınızla giriş yaparsınız.',
  'passkeys.page.back': 'Güvenliğe dön',
  'passkeys.list.label': 'Geçiş anahtarlarınız',
  'passkeys.add.action': 'Geçiş anahtarı ekle',
  'passkeys.add.loading': 'Cihazınız bekleniyor',
  'passkeys.add.added': 'Geçiş anahtarı eklendi',
  'passkeys.add.dismissed': 'Hiçbir geçiş anahtarı eklenmedi',
  'passkeys.add.exists':
    'Bu cihazda hesabınız için zaten bir geçiş anahtarı var',
  'passkeys.add.failed': 'Geçiş anahtarı eklenmedi. Tekrar deneyin.',
  'passkeys.add.stale':
    'Güvenliğiniz için geçiş anahtarlarını yönetmek yakın zamanda yapılmış bir giriş gerektirir. “Yeniden giriş yap” seçeneğini seçerseniz önce oturumunuz kapatılır, ardından giriş sayfasına yönlendirilirsiniz.',
  'passkeys.error.sessionEnded':
    'Oturumunuz sona erdi. Geçiş anahtarlarınızı yönetmeye devam etmek için yeniden giriş yapın.',
  'passkeys.signInAgain': 'Yeniden giriş yap',
  'passkeys.add.limit':
    '{value} geçiş anahtarı sınırına ulaştınız. Yenisini eklemek için birini kaldırın.',
  'passkeys.add.unsupported':
    'Bu tarayıcı geçiş anahtarı oluşturamıyor. Başka bir tarayıcı veya cihaz deneyin.',
  'passkeys.empty.title': 'Henüz geçiş anahtarı yok',
  'passkeys.empty.body':
    'Bir tane ekleyin; bir şey yazmadan parmak izinizle, yüzünüzle veya güvenlik anahtarınızla giriş yapın.',
  'passkeys.row.fallbackName': 'Geçiş anahtarı · {date} tarihinde eklendi',
  'passkeys.row.added': '{date} tarihinde eklendi',
  'passkeys.row.lastUsed': 'Son kullanım: {date}',
  'passkeys.row.neverUsed': 'Henüz giriş için kullanılmadı',
  'passkeys.badge.synced': 'Eşitlendi',
  'passkeys.badge.singleDevice': 'Yalnızca bir cihazda',
  'passkeys.error.title': 'Geçiş anahtarlarınız yüklenemedi',
  'passkeys.error.retry': 'Tekrar dene',
  'passkeys.error.rateLimited':
    'Çok fazla deneme. Birkaç dakika sonra tekrar deneyin.',
  'passkeys.error.generic': 'Bağlantınızı kontrol edip tekrar deneyin.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '{name} adını değiştir',
  'passkeys.rename.fieldLabel': 'Bu geçiş anahtarını adlandırın',
  'passkeys.rename.placeholder': 'Bir ad verin, örneğin İş telefonu',
  'passkeys.rename.saving': 'Ad kaydediliyor',
  'passkeys.rename.saved': 'Ad kaydedildi',
  'passkeys.rename.cancel': 'İptal',
  'passkeys.rename.save': 'Kaydet',
  'passkeys.rename.failed': 'Ad kaydedilemedi. Tekrar dene.',
  'passkeys.rename.missing':
    'Ad kaydedilemedi. Sayfayı yeniden yükle ve geçiş anahtarı listeni kontrol et.',
  'passkeys.rename.unknown':
    'Kaydetme işlemi doğrulanamadı. Sayfayı yeniden yükleyip geçiş anahtarları listenizi kontrol edin.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Kaldır: {name}',
  'passkeys.delete.title': 'Bu geçiş anahtarı kaldırılsın mı?',
  'passkeys.delete.body': 'Artık bu hesaba {name} ile giriş yapamayacaksınız.',
  'passkeys.delete.password': 'Şifre',
  'passkeys.delete.passwordHint': 'Onaylamak için şifrenizi girin.',
  'passkeys.delete.unnamed': 'bu adsız geçiş anahtarı',
  'passkeys.delete.savedEntry':
    'Kayıtlı giriş cihazınızda veya parola yöneticinizde kalabilir.',
  'passkeys.delete.confirmOnly':
    'Ayarladığınız diğer oturum açma yöntemlerini kullanmaya devam edebilirsiniz. Geçiş anahtarını kaldırmak için kısa süre önce oturum açmış olmanız gerekir. Oturumunuz eskiyse tekrar oturum açmanız gerekir.',
  'passkeys.delete.impersonated':
    'Başka bir hesap adına işlem yaparken geçiş anahtarı kaldıramazsınız.',
  'passkeys.delete.refreshed':
    'Bu geçiş anahtarı kullanılamıyordu. Liste yenilendi.',
  'passkeys.delete.unknown':
    'Kaldırma işlemi doğrulanamadı. Geçiş anahtarı listesi yenilendi.',
  'passkeys.delete.confirm': 'Geçiş anahtarını kaldır',
  'passkeys.delete.cancel': 'İptal',
  'passkeys.delete.wrongPassword': 'Bu şifre doğru değil.',
  'passkeys.delete.stale':
    'Güvenliğiniz için bir geçiş anahtarını kaldırmak yakın zamanda yapılmış bir giriş gerektirir. “Yeniden giriş yap” seçeneğini seçerseniz önce oturumunuz kapatılır, ardından giriş sayfasına yönlendirilirsiniz.',
  'passkeys.delete.removed': 'Geçiş anahtarı kaldırıldı',
  'passkeys.delete.failed': 'Geçiş anahtarı kaldırılamadı. Tekrar deneyin.',
  'passkeys.delete.removing': 'Geçiş anahtarı kaldırılıyor',
  'passkeys.delete.passwordRequired':
    'Bu geçiş anahtarını kaldırmak için şifrenizi girin.',
  'workspace.departure.leave': 'Çalışma alanından ayrıl',
  'workspace.departure.remove': 'Üyeyi kaldır',
  'workspace.departure.title': '{workspace} üyeliği sonlandırılsın mı?',
  'workspace.departure.body':
    '{name}, {workspace} erişimini kaybedecek. Hesabı, saklanan gezileri ve maliyet kayıtları kalacak.',
  'workspace.departure.cancel': 'İptal',
  'workspace.departure.pending': 'Üyelik sonlandırılıyor…',
  'workspace.departure.lastOwner':
    'Ayrılmadan veya bu sahibi kaldırmadan önce başka bir üyeyi sahip yapın.',
  'workspace.departure.notPermitted':
    'Mevcut rolünüz bu üyeyi kaldıramaz. Tekrar denemeden önce üye listesini yenileyin.',
  'workspace.departure.notFound':
    'Bu kişi artık bu çalışma alanının üyesi değil.',
  'workspace.departure.impersonated':
    'Çalışma alanı üyeliğini değiştirmeden önce başka bir kullanıcı olarak işlem yapmayı durdurun.',
  'workspace.departure.failed':
    'Sonuç doğrulanamadı. Tekrar denemeden önce çalışma alanını yeniden yükleyin.',
  'workspace.departure.removed': 'Üye kaldırıldı',
  'workspace.departure.reload': 'Çalışma alanını yeniden yükle',
  'workspace.departure.activationFailed':
    'Bu çalışma alanından ayrıldınız. Devam etmek için sonraki çalışma alanını açın.',
  'workspace.departure.recover': 'Sonraki çalışma alanını aç',
  'twoFactor.back': 'Güvenliğe dön',
  'twoFactor.title': 'İki faktörlü kimlik doğrulama',
  'twoFactor.description':
    'E-posta ve parolayla giriş yaparken ikinci bir adım ekleyin.',
  'twoFactor.error': 'İki faktör ayarlarınız yüklenemedi.',
  'twoFactor.steps.label': 'İki faktörü ayarla',
  'twoFactor.steps.password': 'Kimliğinizi doğrulayın',
  'twoFactor.steps.key': 'Doğrulayıcı uygulamanıza ekleyin',
  'twoFactor.steps.confirm': 'Bir kod girin',
  'twoFactor.steps.state.done': 'Tamamlandı',
  'twoFactor.steps.state.current': 'Geçerli adım',
  'twoFactor.steps.state.todo': 'Başlanmadı',
  'twoFactor.password.label': 'Parolanız',
  'twoFactor.password.hint':
    'Giriş yönteminizi değiştirmeden önce yeniden sorarız.',
  'twoFactor.password.submit': 'Devam et',
  'twoFactor.password.pending': 'Ayarlanıyor',
  'twoFactor.password.invalid': 'Bu parola doğru değil.',
  'twoFactor.key.intro':
    'Bu yeni anahtarı kimlik doğrulama uygulamanıza ekleyin, ardından bir kodu doğrulayın. Mevcut giriş yönteminiz doğrulamaya kadar değişmez.',
  'twoFactor.key.matrixLabel':
    'Kurulum kodu. Aynı anahtar metin olarak da mevcuttur',
  'twoFactor.key.matrixFailed':
    'Bu anahtar için kod oluşturamadık. Kurulum anahtarını uygulamanıza girin.',
  'twoFactor.key.label': 'Kurulum anahtarı',
  'twoFactor.key.copy': 'Anahtarı kopyala',
  'twoFactor.key.copied': 'Anahtar kopyalandı',
  'twoFactor.key.copyFailed':
    'Tarayıcınız anahtarı kopyalayamadı. Seçip elle kopyalayın.',
  'twoFactor.key.open': 'Doğrulayıcı uygulamanızda aç',
  'twoFactor.key.startOver': 'Baştan başla',
  'twoFactor.key.startOverHint':
    'Bu kurulumu iptal etmek mevcut giriş yönteminizi değiştirmez.',
  'twoFactor.key.next': 'Ekledim',
  'twoFactor.code.label': 'Uygulamadaki kod',
  'twoFactor.code.submit': 'İki faktörü aç',
  'twoFactor.code.pending': 'Kontrol ediliyor',
  'twoFactor.code.invalid':
    'Kod eşleşmedi. Telefonunuzun saatini kontrol edip uygulamadaki en yeni kodu girin.',
  'twoFactor.rateLimited.title': 'Kısa sürede çok fazla deneme',
  'twoFactor.rateLimited.password':
    'Bu işlem yeniden kullanılabilir olana kadar bekleyin ve tekrar deneyin. Yazdıklarınız kaybolmadı.',
  'twoFactor.rateLimited.code':
    'Bu işlem yeniden kullanılabilir olana kadar bekleyin ve tekrar deneyin. Yazdıklarınız kaybolmadı.',
  'twoFactor.codes.title': 'Yedek kodlarınız',
  'twoFactor.codes.body':
    'Telefonunuzu kaybederseniz her kod bir kez çalışır. Yalnızca şimdi gösterilirler; güvenli bir yerde saklayın.',
  'twoFactor.codes.copyAll': 'Tümünü kopyala',
  'twoFactor.codes.copied': 'Yedek kodlar kopyalandı',
  'twoFactor.codes.download': 'Metin dosyası olarak indir',
  'twoFactor.codes.copyFailed':
    'Tarayıcınız kodları kopyalayamadı. Seçip elle kopyalayın.',
  'twoFactor.codes.stored': 'Bu yedek kodları sakladım',
  'twoFactor.codes.done': 'Bitti',
  'twoFactor.codes.gate': 'Devam etmek için kutuyu işaretleyin.',
  'twoFactor.codes.lost':
    'Bu sayfadan önce ayrılırsanız buradan yeni bir küme oluşturabilirsiniz. Eskisi çalışmayı durdurur.',
  'twoFactor.codes.leave.title': 'Kodları saklamadan ayrılsın mı?',
  'twoFactor.codes.leave.body':
    'Yedek kodlarınız yalnızca bir kez gösterilir. Şimdi ayrılırsanız buradan yeni bir küme oluşturabilirsiniz. Eskisi çalışmayı durdurur.',
  'twoFactor.codes.leave.stay': 'Burada kal',
  'twoFactor.codes.leave.go': 'Ayrıl',
  'twoFactor.on.title': 'İki faktör açık',
  'twoFactor.codes.remaining': {
    one: '{value} yedek kod kaldı',
    other: '{value} yedek kod kaldı',
  },
  'twoFactor.codes.none':
    'Hiç yedek kodun kalmadı. Kimlik doğrulama uygulamanı kullanabiliyorken yeni bir set oluştur.',
  'twoFactor.codes.failed': 'Yedek kodlarını kontrol edemedik. Tekrar dene.',
  'twoFactor.codes.checking': 'Yedek kodların kontrol ediliyor',
  'twoFactor.codes.generate': 'Yeni yedek kodlar oluştur',
  'twoFactor.codes.stale':
    'Kaç yedek kodun kaldığını görmek için tekrar giriş yap.',
  'twoFactor.on.badge': 'Açık',
  'twoFactor.on.body':
    'Bu tarayıcıya güvenmiyorsanız e-posta ve parolayla girişte uygulamanızdan bir kod isteriz. Google, Apple veya geçiş anahtarıyla giriş kod istemez.',
  'twoFactor.replace.action': 'Yedek kodları değiştir',
  'twoFactor.replace.title': 'Yedek kodlarınız değiştirilsin mi?',
  'twoFactor.replace.body':
    'Yeni bir küme alacaksınız. Devam ettiğiniz anda mevcut küme çalışmayı durdurur.',
  'twoFactor.replace.confirm': 'Değiştir',
  'twoFactor.replace.pending': 'Değiştiriliyor',
  'twoFactor.nopassword.title': 'Önce bir parola belirleyin',
  'twoFactor.nopassword.body':
    'İki faktör bu hesapta bir parola gerektirir. Sonraki sayfa e-postanızı ister ve ayarlamak için bağlantı gönderir. Parola belirlemek her yerde oturumunuzu kapatır. Tekrar giriş yapıp buraya dönün.',
  'twoFactor.nopassword.action': 'Parola belirle',
  'twoFactor.setup.pending': 'Kontrol ediliyor',
  'twoFactor.off.action': 'İki faktörlü doğrulamayı kapat',
  'twoFactor.off.title': 'İki faktörlü doğrulama kapatılsın mı?',
  'twoFactor.off.body':
    'Parolanızı bilen herkes kod olmadan giriş yapabilecek.',
  'twoFactor.off.confirm': 'Kapat',
  'twoFactor.off.pending': 'Kapatılıyor',
  'twoFactor.off.cancel': 'Açık tut',
  'security.other.label': 'Diğer cihazlardan çıkış yap',
  'security.other.description':
    'Diğer cihazların yeniden giriş yapması gerekir. Bağlantılar eşzamansız kapanır; güvenilir tarayıcılar, Google, Apple ve geçiş anahtarları kullanılabilir kalır.',
  'security.other.committed':
    'Diğer cihazlardan çıkış yapıldı. Bu cihazın oturumu açık kalır.',
  'security.other.refused':
    'Bu işlem değişiklik yapmadı. Yeniden giriş yapıp beş dakika içinde onaylayın.',
  'security.other.unknown':
    'Sonuç bilinmiyor. Başka bir işlem başlatmadan önce durumu kontrol edin.',
  'security.other.pending':
    'Diğer oturumlar iptal edildi. Bağlantıların kapanması daha uzun sürebilir.',
  'security.other.check': 'Durumu kontrol et',
  'twoFactor.security.effect':
    'Bu değişiklik diğer cihazlardaki oturumları kapatır ve önceki tarayıcı güvenini kaldırır. Bu cihaz yeni bir oturum alır.',
  'twoFactor.security.currentStep':
    'Doğrulayıcının güncel kodunu kullanın. Güvenlik değişikliği için zaten kullandıysanız yeni bir kod bekleyin.',
  'twoFactor.security.invalidProof':
    'Bu kod geçersiz veya daha önce kullanılmış. Yeni bir doğrulama kodu ya da kullanılmamış bir yedek kod girin.',
  'twoFactor.security.replace': 'Doğrulayıcıyı değiştir',
  'twoFactor.security.codesLost':
    'Değişiklik tamamlandı ancak yeni yedek kodlar tekrar gösterilemez. Ayarları kontrol etmek için yeniden giriş yapın.',
  'twoFactor.security.changed': 'Güvenlik ayarlarınız değişti.',
  'twoFactor.security.fresh':
    'Yeniden giriş yapın ve bu güvenlik değişikliğini beş dakika içinde onaylayın.',
  'twoFactor.security.expired':
    'Bu kurulumun süresi doldu. Yeniden başlayın; etkin doğrulayıcınız değişmedi.',
  'twoFactor.security.stale':
    'Güvenlik durumunuz değişti. Başka bir değişiklikten önce yeniden yükleyin.',
  'twoFactor.security.upgrade':
    'Güncel güvenlik kontrollerini kullanmak için bu sayfayı yenileyin.',
  'twoFactor.security.unavailable':
    'Güvenlik değişiklikleri kullanılamıyor. Tekrar kontrol etmek için yeniden yükleyin.',
  'workspace.delete.email.deleted': 'Çalışma alanı silindi',
  'workspace.delete.email.receipt':
    '{name} kalıcı olarak silindi. Hesabınız etkin kalmaya devam ediyor.',
  'workspace.delete.email.refused': 'Çalışma alanı silme isteği reddedildi',
  'workspace.delete.email.refusal': '{name} silinemedi. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Faturalandırma doğrulanamadı. Lütfen tekrar deneyin.',
  'workspace.delete.email.live-subscription':
    'Devam eden bir abonelik silmeyi engelliyor.',
  'workspace.delete.email.has-other-members':
    'Bu çalışma alanında hâlâ başka üyeler var.',
  'workspace.delete.email.footer': 'Bu çalışma alanının silinmesini istediniz.',

  'taxonomy.title': 'Yer kategorileri',
  'taxonomy.description': 'Bu çalışma alanındaki yerleri düzenleyin.',
  'taxonomy.addCategory': 'Kategori ekle',
  'taxonomy.readOnly':
    'Çalışma alanı sahipleri ve yöneticileri kategorileri yönetebilir.',
  'taxonomy.empty': 'Henüz kategori yok. Yerler kategorisiz kalabilir.',
  'taxonomy.placeCount': 'Yerler: {count}',
  'taxonomy.moveUp': '{name} yukarı taşınsın',
  'taxonomy.moveDown': '{name} aşağı taşınsın',
  'taxonomy.rename': '{name} adını değiştir',
  'taxonomy.delete': '{name} silinsin',
  'taxonomy.deleteTitle': '{name} kategorisi silinsin mi?',
  'taxonomy.deleteImpact': 'Kategorisiz kalacak yerler: {count}.',
  'taxonomy.deletePreserves':
    'Yerler korunur. Diğerleri düzenlerken sayı değişebilir. Bu kategoriyi kullanan kaydedilmiş yerler de kategorisiz kalır.',
  'taxonomy.loadFailed': 'Kategoriler yüklenemedi. Tekrar deneyin.',
  'taxonomy.unknownOutcome':
    'Değişikliğinizin kaydedilip kaydedilmediği kontrol ediliyor.',
  'taxonomy.reconcileFailed':
    'Kayıt durumu doğrulanamadı. Tekrar denemeden önce yeniden yükleyin.',
  'taxonomy.stale':
    'Siz düzenlerken kategoriler değişti. Güncel listeyi inceleyin.',
  'taxonomy.permissionChanged':
    'Çalışma alanı izniniz değişti. Kategorileri hâlâ görebilirsiniz.',
  'taxonomy.usage':
    'Kategori ve etiket yuvaları: {limit} üzerinden {used} kullanıldı',
  'taxonomy.unlimited':
    'Kullanılan kategori ve etiket yuvaları: {used}. Sınırsız.',
  'taxonomy.limitReached':
    'Kategori ve etiket sınırına ulaşıldı. Yenisini eklemeden önce kullanılmayan bir kaydı kaldırın.',
  'taxonomy.moved': '{name} taşındı.',
  'taxonomy.saved': 'Kategori kaydedildi.',
  'taxonomy.deleted': 'Kategori silindi. Yerler korundu.',
  'taxonomy.reload': 'Yeniden yükle',
  'taxonomy.review':
    'Tekrar denemeden önce güncel listeyi inceleyin. Taslağınız korunur.',
  'taxonomy.colourInvalid': '#3b82f6 gibi onaltılık bir renk girin.',
  'taxonomy.categoryRemoved':
    'Bu kategori kaldırıldı. Başka bir kategori seçin veya yeri kategorisiz bırakın.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'El kitabı',
  'help.eyebrow': 'El kitabı',
  'help.title': 'planned.travel kullanımı',
  'help.description': 'Ekranların birbirine nasıl bağlandığı, sade bir dille.',
  'help.search.label': 'Başlığa göre makale bul',
  'help.search.placeholder': 'Başlığa göre ara',
  'help.search.count': { one: '{count} makale', other: '{count} makale' },
  'help.search.clear': 'Aramayı temizle',
  'help.empty.title': 'Eşleşen bir şey yok',
  'help.empty.body':
    'Daha kısa bir sözcük deneyin veya tüm makaleleri görmek için aramayı temizleyin.',
  'help.contents': 'İçindekiler',
  'help.contents.label': 'El kitabının içindekiler listesi',
  'help.next': 'Sıradaki: {title}',
  'help.anchor.copy': '{section} bölümünün bağlantısını kopyala',
  'help.anchor.copied': 'Bağlantı kopyalandı',
  'help.anchor.failed':
    'Bağlantı kopyalanamadı. Adres çubuğu artık bu bölümü gösteriyor.',
  'help.notFound.title': 'Böyle bir makale yok',
  'help.notFound.body':
    'Bağlantı eski veya yanlış yazılmış olabilir. Güncel liste el kitabında.',
  'help.notFound.back': 'El kitabına dön',
  'help.error': 'El kitabı yüklenemedi',
  'help.article.getting-started.title': 'Başlarken',
  'help.article.getting-started.summary':
    'Çalışma alanınız, ilk geziniz ve her şeyin yeri.',
  'help.article.getting-started.intro':
    'planned.travel bir geziyi tek yerde tutar: günler, rezervasyonlar, bavul hazırlığı ve para.',
  'help.article.getting-started.workspace.heading':
    'Çalışma alanınız ve gezileriniz',
  'help.article.getting-started.workspace.body':
    'Planladığınız her şey bir çalışma alanında durur ve her gezi yalnızca bir alana aittir. Yeni bir gezi, görünürlüğü değiştirilene kadar yalnızca üyelerine açıktır.',
  'help.article.getting-started.workspace.switch':
    'Aynı anda tek bir çalışma alanında çalışırsınız. Hesap menüsü üyesi olduklarınızı listeler; aralarında geçiş yapabilir veya yenisini oluşturabilirsiniz.',
  'help.article.getting-started.trip.heading': 'Gezi başlatma',
  'help.article.getting-started.trip.open.title': 'Gezilerinizi açın',
  'help.article.getting-started.trip.open.detail':
    'Gezinme çubuğunda Gezilerim’i, ardından Tüm geziler’i seçin. Henüz geziniz yoksa ilk ekran bir gezi başlatmanızı önerir.',
  'help.article.getting-started.trip.new.title': 'Yeni gezi’yi seçin',
  'help.article.getting-started.trip.new.detail':
    'Geziye bir ad verin. Gereken yalnızca bu: varış yeri, tarihler ve bütçe para birimi sonraya kalabilir.',
  'help.article.getting-started.trip.create.title': 'Geziyi oluşturun',
  'help.article.getting-started.trip.create.detail':
    'Gezi oluştur’u seçin. Tarih girdiyseniz gün gün program bu tarihlere göre hazırlanır.',
  'help.article.getting-started.trip.undated.title': 'Henüz tarih yok mu?',
  'help.article.getting-started.trip.undated.body':
    'Tarihsiz bir gezide de numaralı günler vardır, böylece hiçbir şey ayırtmadan planlamaya başlayabilirsiniz.',
  'help.article.getting-started.around.heading': 'Yolunuzu bulma',
  'help.article.getting-started.around.body':
    'Dört bölüm gezinme çubuğunda her zaman bulunur; geniş ekranda üstte, telefonda altta:',
  'help.article.getting-started.around.trips':
    'Gezilerim: yaklaşanlar ve planladığınız tüm geziler.',
  'help.article.getting-started.around.vacay':
    'Tatil: uzakta olduğunuz günler, herkesinkilerle yan yana.',
  'help.article.getting-started.around.atlas':
    'Dünya haritası: gittiğiniz ülkelerin haritası.',
  'help.article.getting-started.around.journey':
    'Günlük: gezilerinizden oluşan bir seyahat günlüğü.',
  'help.article.getting-started.around.tabs':
    'Bir gezinin içindeki sekmeler: Program, Ulaşım, Rezervasyon, Listeler, Masraflar, Dosyalar ve Ekip.',
  'help.article.getting-started.around.menu':
    'Resminize tıklayınca açılan hesap menüsünde Ayarlar, Paket ve ödeme ile bu el kitabı bulunur.',
  'help.article.getting-started.next.heading': 'Sırada ne var',
  'help.article.getting-started.next.trips.label': 'Gezileriniz',
  'help.article.getting-started.next.trips.description':
    'Tüm gezileri görün veya yeni bir tane başlatın.',
  'help.article.getting-started.next.settings.label': 'Ayarlar',
  'help.article.getting-started.next.settings.description':
    'Profiliniz, dil, görünüm ve bildirimler.',
  'help.article.planning-a-trip-day-by-day.title': 'Geziyi gün gün planlama',
  'help.article.planning-a-trip-day-by-day.summary':
    'Yerler ekleyin, onlara bir gün verin; notları ve yolculukları da yanlarında tutun.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Bir gezinin Program sekmesi, geziyi bir haritanın ve topladığınız yerlerin panelinin yanında gün gün gösterir.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Günler ve duraklar',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Her günde, izleyeceğiniz sırayla tek bir liste bulunur: duraklar, notlar ve yolculuklar. Durak, bir güne yerleştirdiğiniz yerdir.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Günü olmayan bir yer, siz bir gün verene kadar Yerler panelinde bekler.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Programı kimler değiştirebilir',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Gezinin sahibi ve düzenleyicileri programı değiştirebilir. Diğer herkes yalnızca okuyabilir; arşivlenmiş bir gezi ise salt okunurdur.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Yer ekleme',
  'help.article.planning-a-trip-day-by-day.add.open.title': 'Yer ekle’yi seçin',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Yeni yer için bir form açılır.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Ad verin',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Başlamak için bir ad yeterlidir. Konumunu sonra belirleyebilirsiniz.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Bir gün seçin veya planlanmamış bırakın',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Gün seçerseniz o günde bir durak olur. Seçmezseniz Yerler panelinde kalır.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Bunun yerine haritadan başlamak için Yer ekle’nin yanındaki menüyü açın, Haritaya yerleştir’i seçin ve noktayı işaretleyin.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Öğeleri günler arasında taşıma',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Sırasını değiştirmek veya başka bir güne taşımak için bir durağı ya da notu tutamacından sürükleyin. Durağın menüsünde Başka bir güne taşı ve Planlanmamışlara geri al seçenekleri de bulunur.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Bir yer bir günde yalnızca bir kez yer alabilir; bir not ise her zaman bir güne aittir.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Sıralama tutamacı odaktayken: öğeyi alın, ok tuşlarıyla taşıyın, ardından bırakmak için tekrar basın. Escape öğeyi eski yerine döndürür.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Saati olan duraklar',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Yeni konum bir öğenin saatiyle çelişirse önce size sorulur. Öğeyi taşımak saatini siler.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notlar',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Bilet almayı hatırlatmak gibi, bir yer olmayan her şey için bir günde Not ekle’yi seçin.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Günde notun tek satırlık metni görünür. Daha uzun ayrıntılar, bir saat ve bir simge ekleyebilirsiniz.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Gün içinde rezervasyonlar ve ulaşım',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Konaklamalarını, notlarını ve rezervasyonlarını bir arada görmek için bir gün seçin. Oradan konaklama da ekleyebilirsiniz.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Ulaşım sekmesinde eklediğiniz yolculuklar, gerçekleştikleri günlerde görünür. Bir yolculuğun günü tarihlerinden gelir; bu yüzden tarihleri o sekmeden değiştirin.',
  'help.article.getting-started.next.planning.label': 'Geziyi gün gün planlama',
  'help.article.getting-started.next.planning.description':
    'Yerler ekleyin, günlerinizi sıralayın ve not tutun.',
  'help.article.money-and-who-owes-what.title':
    'Para ve kimin kime ne borçlu olduğu',
  'help.article.money-and-who-owes-what.summary':
    'Gezinin masraflarını kaydedin, paylaştırın ve kimin kime borçlu olduğunu görün.',
  'help.article.money-and-who-owes-what.intro':
    'Bir gezi açın ve Masraflar’ı seçin. Gezinin masrafları ile herkesin borcu ve alacağı orada listelenir.',
  'help.article.money-and-who-owes-what.expense.heading': 'Masraf kaydetme',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Masraf ekle’yi seçin',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Düğme, Masraflar sekmesinin üst kısmındadır.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Ne için olduğunu yazın',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Bir ad ve tutar girin. Kategori ve tarih de belirleyebilir, not ekleyebilirsiniz.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Kimin ödediğini seçin',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Ödeyen alanı başta Henüz kimse olarak gelir. Diğerleri ona borçlansın diye ödeyen kişiyi seçin, ardından Masraf ekle’yi seçin.',
  'help.article.money-and-who-owes-what.expense.change':
    'Bir masrafı kendi satırından düzenleyebilir veya silebilirsiniz. Silme işlemi geri alınamaz.',
  'help.article.money-and-who-owes-what.split.heading': 'Paylaştırma',
  'help.article.money-and-who-owes-what.split.body':
    'Yeni bir masraf gezideki herkese eşit bölünür. İlgisi olmayanların işaretini kaldırın veya başka bir bölme yöntemi seçin.',
  'help.article.money-and-who-owes-what.split.equal':
    'Eşit olarak: dahil olan herkes aynı tutarı öder.',
  'help.article.money-and-who-owes-what.split.exact':
    'Tam tutar: herkesin borcunu siz yazarsınız ve tutarların toplamı genel toplamı vermelidir.',
  'help.article.money-and-who-owes-what.split.shares':
    'Paylar: bölüşümü ağırlıklandırırsınız; örneğin bir çifte 2, diğer herkese 1 pay.',
  'help.article.money-and-who-owes-what.split.percent':
    'Yüzde: herkese bir yüzde verirsiniz ve toplamları 100 olmalıdır.',
  'help.article.money-and-who-owes-what.currency.heading': 'Para birimleri',
  'help.article.money-and-who-owes-what.currency.budget':
    'Her gezinin, oluşturulurken seçilen bir bütçe para birimi vardır. Toplamlar ve bakiyeler bu para birimindedir.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Başka bir para biriminde ödediyseniz masrafta onu seçin ve hesap özetinizde bütçe para birimiyle ne kadar tuttuğunu girin. İki tutar da saklanır ve aralarındaki kur, döviz kurları değişse de değişmez. Gezide bu para birimi için zaten bir kur varsa form, değiştirebileceğiniz bir tutar önerir.',
  'help.article.money-and-who-owes-what.currency.display':
    'Görüntüleme para birimi, seçtiğiniz para biriminde yalnızca size görünen ikinci, yaklaşık bir tutar ekler. Kayıtlı kuru olmayan tutar Çevrilmedi olarak işaretlenir.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Bütçe para birimini değiştirme',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Bunu yalnızca gezinin sahibi Masraflar sekmesinden yapabilir. Sahip tek bir kuru onaylar; toplamlar ve bakiyeler o kurla çevrilir.',
  'help.article.money-and-who-owes-what.settle.heading': 'Hesaplaşma',
  'help.article.money-and-who-owes-what.settle.body':
    'Hesaplaşma bölümü, herkesin ödeşmesi için kimin kime ödemesi gerektiğini önerir. Bakiyeler her kişinin durumunu gösterir.',
  'help.article.money-and-who-owes-what.settle.record':
    'Biri ödeme yaptığında önerinin yanındaki Hesaplaş’ı seçin, bilgileri kontrol edin ve ödemeyi kaydedin. Diğer ödemeler için Ödeme ekle’yi seçin.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Bir ödeme düzenlenemez. Yanlışsa silip yeniden kaydedin.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Para transferi yapılmaz',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Ödeme kaydetmek yalnızca bakiyeleri günceller. Parayı siz gönderirsiniz; örneğin banka havalesiyle veya nakit.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Masrafları kim değiştirebilir',
  'help.article.money-and-who-owes-what.roles.write':
    'Gezinin sahipleri ve düzenleyicileri masraf ekleyebilir, düzenleyebilir, silebilir ve ödeme kaydedebilir.',
  'help.article.money-and-who-owes-what.roles.read':
    'İzleyiciler ve geziye dahil olmadan onu görebilen çalışma alanı üyeleri masrafları okuyabilir ama değiştiremez. Arşivlenmiş bir gezide, geri yüklenene kadar kimse değiştiremez.',
  'help.article.getting-started.next.money.label':
    'Para ve kimin kime ne borçlu olduğu',
  'help.article.getting-started.next.money.description':
    'Masrafları kaydedin, paylaştırın ve hesaplaşın.',
  'help.article.packing-lists.title': 'Bavul listeleri',
  'help.article.packing-lists.summary':
    'Bavul ve yapılacaklar listeleri oluşturun, işaretleyin ve bir geziyi kopyalayın.',
  'help.article.packing-lists.intro':
    'Bir geziyi açıp Listeler’i seçin. Gezinin bavul ve yapılacaklar listeleri oradadır.',
  'help.article.packing-lists.packs.heading': 'Bavul ve yapılacaklar',
  'help.article.packing-lists.packs.add.title': 'Yeni liste’yi seçin',
  'help.article.packing-lists.packs.add.detail':
    'Düğme, Listeler sekmesinin üst kısmındadır.',
  'help.article.packing-lists.packs.shape.title':
    'Listenin ne için olduğunu belirleyin',
  'help.article.packing-lists.packs.shape.detail':
    'Listeye ad verin ve türünü seçin: Bavul, Yapılacaklar, Alışveriş veya Belgeler. Şuna ait alanında Yolculuktaki herkes seçeneğini bırakın ya da bir kişi seçin.',
  'help.article.packing-lists.packs.items.title': 'Öğeleri ekleyin',
  'help.article.packing-lists.packs.items.detail':
    'Listenin altındaki alana bir öğe yazıp Enter’a basın. Alanın yanındaki düğme, ağırlık, grup veya sorumlu belirleyebileceğiniz tam formu açar.',
  'help.article.packing-lists.packs.groups':
    'Öğeleri Giysiler gibi başlıklar altında toplamak için Grup ekle’yi seçin. Boş bir bavul listesi, başlangıç için sık kullanılan eşyaları içeren Başlangıç setini ekle seçeneğini de sunar.',
  'help.article.packing-lists.packs.templates':
    'Bir listeyi yeniden kullanmak için menüsünden Şablon olarak kaydet’i seçin. Çalışma alanınızdaki herkes şablonu görebilir; Şablondan seçeneği ondan bir geziye yeni liste ekler.',
  'help.article.packing-lists.packs.roles.title':
    'Listeleri kim değiştirebilir',
  'help.article.packing-lists.packs.roles.body':
    'Listeleri gezinin sahibi ve düzenleyicileri değiştirebilir. Geziyi görebilen diğer kişiler okuyabilir. Arşivlenmiş bir gezide, geri yüklenene kadar kimse değiştiremez.',
  'help.article.packing-lists.ticking.heading': 'İşaretleme',
  'help.article.packing-lists.ticking.body':
    'Bir öğe bavula konunca veya yapılınca yanındaki kutuyu işaretleyin. Listeyi açan herkes aynı işareti görür ve ilerleme çubuğu da ilerler.',
  'help.article.packing-lists.ticking.filters':
    'Hâlâ yapılacak ve Bitti, öğeleri işaretlerine göre süzer. Paylaşılan yolculuktaki herkese ait listeleri, Benim ise size ait olanları gösterir.',
  'help.article.packing-lists.ticking.all':
    'Bir listenin menüsünde Hepsini işaretle, Bütün işaretleri kaldır ve öğeleri koruyup işaretleri kaldıran Sıradaki yolculuk için sıfırla bulunur.',
  'help.article.packing-lists.copy.heading': 'Gezi kopyalama',
  'help.article.packing-lists.copy.body':
    'Gezilerim’de bir gezinin menüsünü açıp Kopyala’yı seçin. Kopyaya ad verin, tarihlerini belirleyin veya Tarihsiz kopyala’yı seçin, ardından Geziyi kopyala’yı seçin. Bir geziyi görebilen herkes kopyalayabilir ve kopya onun olur.',
  'help.article.packing-lists.copy.carries':
    'Günler, yerler, notlar ve listeler aktarılır; yapılacaklar listeleri aktarılmaz. Kopyalanan listede hiçbir şey işaretli değildir ve kimse atanmamıştır.',
  'help.article.packing-lists.copy.stays.title': 'Aktarılmayanlar',
  'help.article.packing-lists.copy.stays.body':
    'Rezervasyonlar, ulaşım, konaklamalar, harcamalar, dosyalar ve gezideki kişiler kopyalanmaz.',
  'help.article.getting-started.next.packing.label': 'Bavul listeleri',
  'help.article.getting-started.next.packing.description':
    'Bavulunuzu hazırlayın, işaretleyin ve bir geziyi kopyalayın.',
  'help.article.sharing-a-trip.title': 'Gezi paylaşma',
  'help.article.sharing-a-trip.summary':
    'Bir geziye kişi ekleyin, neler yapabileceklerini seçin ve geziyi kimlerin görebileceğine karar verin.',
  'help.article.sharing-a-trip.intro':
    'Gezinin üstündeki Paylaş, Kişiler ekranını açar. Burada gezide kimlerin olduğu ve geziyi kimlerin bulabileceği görünür.',
  'help.article.sharing-a-trip.members.heading': 'Gezi üyeleri ve rolleri',
  'help.article.sharing-a-trip.members.body':
    'Gezi üyesi, geziye katılan ve hesabı olan bir kişidir. Her üyenin bir rolü vardır.',
  'help.article.sharing-a-trip.members.owner':
    'Sahip: düzenleyicinin yaptığı her şeyi yapar; ayrıca gezinin bilgilerini değiştirir, geziyi arşivler veya siler ve kişileri yönetir.',
  'help.article.sharing-a-trip.members.editor':
    'Düzenleyici: planı ve masrafları değiştirir, gezinin sohbetine, notlarına ve anketlerine katılır.',
  'help.article.sharing-a-trip.members.viewer':
    'İzleyici: masraflar ve sohbet dahil geziyi okur ama hiçbir şeyi değiştirmez.',
  'help.article.sharing-a-trip.members.add':
    'Birini eklemek için sahip, Birini ekle bölümünde çalışma alanından bir kişi bulur, Şu rolle katılır alanında rol seçer ve Geziye ekle’yi seçer.',
  'help.article.sharing-a-trip.members.change':
    'Sahip bir üyenin rolünü değiştirebilir veya onu listeden çıkarabilir. Bir gezinin birden çok sahibi olabilir.',
  'help.article.sharing-a-trip.members.link':
    'Sahip ayrıca bir davet bağlantısı oluşturabilir. Bağlantıyı açan çalışma alanı üyeleri izleyici veya düzenleyici olarak katılabilir, asla sahip olarak katılamaz. Bağlantı değiştirilir veya kapatılırsa daha önce gönderilen kopyalar çalışmaz.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Çalışma alanı dışından biri',
  'help.article.sharing-a-trip.members.workspace.body':
    'Yalnızca çalışma alanınızdaki kişiler gezi üyesi olabilir. Yeni bir kişiyi önce çalışma alanının sahibi veya yöneticisi Ayarlar’dan davet eder.',
  'help.article.sharing-a-trip.guests.heading': 'Misafirler',
  'help.article.sharing-a-trip.guests.body':
    'Misafir, sizinle seyahat eden ama hesabı olmayan kişidir. Misafir yalnızca bir addır: oturum açamaz ve bildirim almaz.',
  'help.article.sharing-a-trip.guests.add':
    'Misafir eklemek için sahip, Seninle seyahat edenler bölümüne bir ad yazar ve Misafir ekle’yi seçer. Bir gezide iki misafir aynı adı taşıyamaz ve bir gezide en fazla 50 misafir olabilir.',
  'help.article.sharing-a-trip.guests.manage':
    'Sahip bir misafirin adını değiştirebilir veya onu çıkarabilir. Bu kişi sonradan üye olarak katılırsa sahip, misafiri o üyeyle birleştirebilir. Bu işlem geri alınamaz.',
  'help.article.sharing-a-trip.visibility.heading':
    'Bir geziyi kimler görebilir',
  'help.article.sharing-a-trip.visibility.private':
    'Yeni bir gezi özeldir: yalnızca üyeleri görür.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Sahip, Bu geziyi kimler bulabilir bölümünde Çalışma alanındaki herkese görünür seçeneğini açabilir. O zaman alandaki herkes geziyi açıp okuyabilir, ama planı yalnızca sahipler ve düzenleyiciler değiştirebilir.',
  'help.article.sharing-a-trip.leaving.heading': 'Geziden ayrılma',
  'help.article.sharing-a-trip.leaving.body':
    'Her üye ayrılabilir: Kişiler ekranında adınızın yanındaki Bu geziden ayrıl’ı seçip onaylayın.',
  'help.article.sharing-a-trip.leaving.private':
    'Eklediğiniz şeyler gezide kalır. Yeniden eklenmedikçe özel bir geziyi artık açamazsınız. Gezi çalışma alanına görünürse onu okumaya devam edebilirsiniz.',
  'help.article.sharing-a-trip.leaving.costs':
    'Ayrılmak masraflardaki yerinizi silmez: paylarınız korunur ve henüz kapatılmamış tutarlar bakiyelerde kalır.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Son sahip',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Bir gezinin her zaman en az bir sahibi olur. Tek sahip sizseniz önce başka birini sahip yapın.',
  'help.article.getting-started.next.sharing.label': 'Gezi paylaşma',
  'help.article.getting-started.next.sharing.description':
    'Kişi ekleyin, rol verin ve geziyi kimlerin göreceğini seçin.',
  'help.article.your-account-and-security.title': 'Hesabınız ve güvenlik',
  'help.article.your-account-and-security.summary':
    'Profiliniz, görünüm ve bildirimler, oturum açma ve çalışma alanınız.',
  'help.article.your-account-and-security.intro':
    'Hesap menüsündeki “Ayarlar”, hesabınızın ve çalışma alanınızın seçeneklerini bir arada sunar.',
  'help.article.your-account-and-security.profile.heading': 'Profiliniz',
  'help.article.your-account-and-security.profile.body':
    '“Profil” bölümü adınızı, e-posta adresinizi ve çalışma alanındaki rolünüzü gösterir. Ad ve e-posta, oturum açtığınız hesaptan gelir.',
  'help.article.your-account-and-security.profile.regional':
    '“Tarihler, tutarlar ve birimler” altında kendi saat diliminizi, para biriminizi, tarih biçiminizi, haftanın ilk gününü ve mesafe birimini seçebilirsiniz. Varsayılanda bıraktıklarınız çalışma alanını izler. Seçimlerinizi saklamak için “Değişiklikleri kaydet” düğmesini kullanın.',
  'help.article.your-account-and-security.preferences.heading':
    'Dil, görünüm ve bildirimler',
  'help.article.your-account-and-security.preferences.language':
    '“Dil” bölümünde ürünü okuyacağınız dili seçin. Seçiminiz yalnızca sizin için, oturum açtığınız her cihazda geçerlidir. “Çalışma alanını izle” sizi çalışma alanının diline döndürür.',
  'help.article.your-account-and-security.preferences.appearance':
    '“Görünüm” bölümünde şunları yapabilirsiniz:',
  'help.article.your-account-and-security.preferences.theme':
    '“Açık”, “Koyu” veya “Sistem” temasını seçmek. “Sistem” cihazınızı izler.',
  'help.article.your-account-and-security.preferences.layout':
    'Uygulamanın tüm genişliğini kullanmak için “Geniş düzen” seçeneğini açmak. Yalnızca bu tarayıcıda saklanır.',
  'help.article.your-account-and-security.preferences.motion':
    'Animasyonları azaltmak için “Hareketi azalt” seçeneğini açmak.',
  'help.article.your-account-and-security.preferences.map':
    'Planlayıcı ve atlas için “Harita stili” altından harita seçmek.',
  'help.article.your-account-and-security.preferences.codes':
    'Rezervasyon ve ulaşım onay kodlarını birine tıklayana veya dokunana kadar gizli tutmak için “Onay kodlarını ben isteyene kadar gizle” seçeneğini açmak.',
  'help.article.your-account-and-security.preferences.notifications':
    '“Bildirimler” bölümünde her olay türünün, “Uygulamada” ve “E-posta” dahil, kendi anahtarları vardır. Yalnızca sizin için geçerlidir: birini kapatmak neyin olduğunu değil, size neyin bildirildiğini değiştirir.',
  'help.article.your-account-and-security.security.heading':
    'Oturum açma ve güvenlik',
  'help.article.your-account-and-security.security.body':
    '“Güvenlik” bölümü e-posta adresinizin doğrulanıp doğrulanmadığını ve nasıl oturum açtığınızı gösterir.',
  'help.article.your-account-and-security.security.password':
    'Yeni parola belirlemek için “Şifreyi değiştir”, ardından “Yeni bağlantı isteyin” seçin. Bir kez çalışan ve bir saat sonra süresi dolan bir bağlantı e-postayla gönderilir.',
  'help.article.your-account-and-security.security.two-factor':
    '“İki adımlı doğrulama”, e-posta ve parolayla oturum açarken kimlik doğrulama uygulamasından bir kod ister. “Aç” seçin, parolanızı onaylayın, kurulum anahtarını uygulamaya ekleyin ve gösterdiği kodu girin.',
  'help.article.your-account-and-security.security.passkeys':
    '“Geçiş anahtarlarını yönet” bölümünde geçiş anahtarı ekler, adlandırır ve kaldırırsınız; bunlarla parmak iziniz, yüzünüz veya güvenlik anahtarıyla oturum açabilirsiniz.',
  'help.article.your-account-and-security.security.backup.title':
    'Yedek kodlarınızı saklayın',
  'help.article.your-account-and-security.security.backup.body':
    'İki adımlı doğrulamayı açtığınızda yalnızca o anda gösterilen yedek kodlar verilir. Kimlik doğrulama uygulamanızı kullanamazsanız her biri bir kez çalışır.',
  'help.article.your-account-and-security.security.sessions':
    '“Çıkış yap” kullandığınız tarayıcıdaki oturumu kapatır, diğer cihazlar açık kalır. Onları da kapatmak için sunulduğunda “Diğer cihazlardan çıkış yap” seçin.',
  'help.article.your-account-and-security.workspace.heading':
    'Çalışma alanınız',
  'help.article.your-account-and-security.workspace.body':
    'Her çalışma alanının kendi gezileri, yerleri ve kişileri vardır. Birden fazlasındaysanız hesap menüsünden aralarında geçiş yaparsınız.',
  'help.article.your-account-and-security.workspace.settings':
    '“Ayarlar” içindeki “Çalışma alanı” bölümü üyeleri ve rollerini, kullanılan koltukları ve bekleyen davetleri gösterir. “Ortak varsayılanlar” altında çalışma alanının sahibi veya yöneticisi, üyelerin başlayacağı para birimini, dili, saat dilimini, tarih biçimini, haftanın ilk gününü ve mesafe birimini belirler.',
  'help.article.your-account-and-security.workspace.invite':
    'Birini davet etmek için sahip veya yönetici hesap menüsünden “Yönetim”, ardından “Üyeler” bölümünü açar.',
  'help.article.your-account-and-security.workspace.leave':
    'Ayrılmak için üye listesinde adınızın yanındaki “Çalışma alanından ayrıl” seçeneğini kullanıp onaylayın. Çalışma alanına erişiminiz sona erer. Hesabınız ile çalışma alanının gezileri ve masraf kayıtları kalır.',
  'help.article.your-account-and-security.workspace.owner.title': 'Son sahip',
  'help.article.your-account-and-security.workspace.owner.body':
    'Bir çalışma alanının her zaman en az bir sahibi olur. Tek sahip sizseniz ayrılamazsınız.',
  'help.article.getting-started.next.account.label': 'Hesabınız ve güvenlik',
  'help.article.getting-started.next.account.description':
    'Dil ve temayı ayarlayın, oturum açma biçiminizi yönetin ve çalışma alanınızı görün.',
  'help.article.keyboard-shortcuts.title': 'Klavye kısayolları',
  'help.article.keyboard-shortcuts.summary':
    'Bir konuşmada yazarken, planlayıcıda öğeleri taşırken ve haritayı ile listelerini kullanırken çalışan tuşlar.',
  'help.article.keyboard-shortcuts.intro':
    'Ürünün tüm klavye kısayolları bunlardır. Hiçbiri her yerde çalışmaz: her biri yalnızca anlatıldığı yerde geçerlidir.',
  'help.article.keyboard-shortcuts.conv.heading': 'Bir konuşmada yazmak',
  'help.article.keyboard-shortcuts.conv.body':
    'Bir konuşmanın mesaj kutusunda, fare veya dokunmatik yüzeyi olan bir cihazda:',
  'help.article.keyboard-shortcuts.conv.send': 'Mesajı gönderir.',
  'help.article.keyboard-shortcuts.conv.line': 'Yeni bir satır ekler.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Bir mesajı düzenlerken veya birine yanıt verirken iptal eder.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Dokunmatik ekranda Enter bir satır ekler. Göndermek için gönder düğmesini kullanın.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Planlayıcıda öğeleri taşımak',
  'help.article.keyboard-shortcuts.planner.body':
    'Bir günün her durağı, notu ve ulaşımı bir sıralama tutamacına sahiptir. Bir tutamaç odaktayken:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Öğeyi kaldırır ve tutulduğu sürece, üzerinde bulunduğu güne bırakır. Enter aynı şeyi yapar.',
  'help.article.keyboard-shortcuts.planner.move':
    'Tutulan öğeyi güzergâhta yukarı ve aşağı, günler arasında taşır.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Tutulan öğeyi eski yerine koyar.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Hiçbir şey tutulmuyorken önce haritaya iğne yerleştirmeyi durdurur, sonra seçimi temizler.',
  'help.article.keyboard-shortcuts.map.heading': 'Harita ve listeleri',
  'help.article.keyboard-shortcuts.map.list':
    'Atlasta ülke listesi Tab tuşu için tek bir duraktır. Listedeki bir ülke odaktayken:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Listede yukarı ve aşağı, her seferinde bir ülke ilerler.',
  'help.article.keyboard-shortcuts.map.page':
    'Beş ülke yukarı gider. Page Down beş ülke aşağı gider.',
  'help.article.keyboard-shortcuts.map.home':
    'İlk ülkeye gider. End sonuncuya gider.',
  'help.article.keyboard-shortcuts.map.type':
    'Bir ülke adının başını yazmak o ülkeye atlar.',
  'help.article.keyboard-shortcuts.map.bars':
    'Haritanın üstündeki kategori filtresi ve haritanın denetimleri araç çubuklarıdır. Birindeki bir düğme odaktayken:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Düğmeler arasında gezer: filtre boyunca veya denetimlerde yukarı ve aşağı.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'İlk düğmeye gider. End sonuncuya gider.',
  'help.article.getting-started.next.shortcuts.label': 'Klavye kısayolları',
  'help.article.getting-started.next.shortcuts.description':
    'Hangi tuşların sizin yerinize yazdığını, taşıdığını ve gezdiğini görün.',
  'help.article.plans-and-billing.title': 'Planlar ve faturalama',
  'help.article.plans-and-billing.summary':
    'Çalışma alanının planını ve sınırlarını oku, planı değiştir ve ödemeyi yönet.',
  'help.article.plans-and-billing.intro':
    'Bir plan bir çalışma alanına aittir, kişiye değil. Hepsi Ayarlar’daki “Ödeme” ekranındadır.',
  'help.article.plans-and-billing.read.heading':
    'Planını ve sınırlarını okumak',
  'help.article.plans-and-billing.read.body':
    'Ekranın üstü geçerli planı ve yenilenip yenilenmediğini ya da bitip bitmediğini söyler. Altındaki kullanım, çalışma alanının her sınırdan ne kadarını kullandığını gösterir: üyeler, geziler, depolama ve yerler.',
  'help.article.plans-and-billing.read.live':
    'Kullanım canlı sayılır ve şu an geçerli planı izler. Bir ölçer, sınırı dolduğunda ve planın sınırı olmadığında bunu söyler.',
  'help.article.plans-and-billing.read.role.title':
    'Yalnızca sahipler ve yöneticiler değiştirebilir',
  'help.article.plans-and-billing.read.role.body':
    'Çalışma alanının üyesiysen “Ödeme” ekranını okuyabilirsin ama değiştiremezsin.',
  'help.article.plans-and-billing.change.heading': 'Plan değiştirmek',
  'help.article.plans-and-billing.change.interval.title':
    'Aylık ya da yıllık seç',
  'help.article.plans-and-billing.change.interval.detail':
    'Planların üstündeki “Ödeme aralığı” anahtarını kullan.',
  'help.article.plans-and-billing.change.members.title': 'Üyeleri ayarla',
  'help.article.plans-and-billing.change.members.detail':
    'Üye başına faturalanan bir planda önce üye sayısını seç. Çalışma alanındaki kişi sayısından az olamaz.',
  'help.article.plans-and-billing.change.choose.title': 'Planı seç',
  'help.article.plans-and-billing.change.choose.detail':
    'İstediğin planın düğmesine bas. Değişikliğe göre ödemek için Polar’a gidersin ya da değişiklik uygulanır ve buraya dönersin.',
  'help.article.plans-and-billing.change.confirm':
    'Ekran sonra yeni planı onaylar ya da değişikliğin planlandığını ve ne zaman geçerli olacağını söyler. Hâlâ bekliyorsa “Yenile” kullan.',
  'help.article.plans-and-billing.change.code':
    'Promosyon kodun mu var? Planların üstündeki “Promosyon kodunuz var mı?” bölümünü aç ve gir. Bir sonraki yenilemeden itibaren geçerli olur.',
  'help.article.plans-and-billing.pay.heading': 'Ödemeyi yönetmek',
  'help.article.plans-and-billing.pay.body':
    '“Faturalandırmayı yönet”, ödeme sağlayıcımız Polar’ın faturalama portalını açar. Kartını, fatura adresini ve makbuzlarını, iptali de orada yönetirsin.',
  'help.article.plans-and-billing.pay.none':
    'Bir çalışma alanı ücretli plan seçene kadar faturalama profili yoktur ve “Faturalandırmayı yönet” kapalıdır. Ücretli plan seçmek bir profil oluşturur.',
  'help.article.plans-and-billing.pay.orders':
    'Ekranın daha aşağısındaki “Siparişler”, çalışma alanının siparişlerini en yeniden başlayarak listeler.',
  'help.article.plans-and-billing.pay.failed':
    'Son ödeme geçmediyse üstteki plan bloğu bunu söyler. Kartını portalda güncelle.',
  'help.article.getting-started.next.billing.label': 'Planlar ve faturalama',
  'help.article.getting-started.next.billing.description':
    'Planını ve sınırlarını oku, planı değiştir ve ödemeyi yönet.',
} satisfies TranslationOf<typeof En>

export default messages
