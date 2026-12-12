/**
 * Everything the settings module says, in Indonesian.
 *
 * Authored from `../en/settings`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Indonesian does not inflect for number, so `Intl.PluralRules` reports the
 * single category `other` and every `one`/`other` pair collapses to one branch.
 * `count` still selects it and is never printed; every figure a reader sees
 * arrives already grouped for the locale under its own placeholder.
 *
 * **Currency names are lower case**, which is Indonesian orthography for a unit
 * of money: `dolar Australia`, `euro`, `yen Jepang`. Only the country keeps its
 * capital. The ISO code beside them is derived in the route and is not a key.
 *
 * **Two channel names are translated rather than borrowed.** English `Email`
 * and `Push` are the same shape in Indonesian technical writing, but a column
 * header is exactly where a language should use its own word — so the matrix
 * reads `Surel` and `Perangkat`, and the hints under them say plainly which
 * address and which devices are meant. Running prose still says `email`, which
 * is what a traveller actually calls their inbox.
 *
 * **Plan names are words, not identifiers.** `free`, `solo` and `crew` are the
 * ids Polar and the invoice carry and no reader ever sees; the words on the
 * screen are `Gratis`, `Perorangan` and `Rombongan`.
 *
 * **Two keys are cut to a measured budget.** Both live in a `.truncate` box
 * whose width the screen fixes, so length is a correctness question here and
 * not a matter of taste:
 *
 * - `nav.profile.hint` gets 198px. `Anda, serta cara tanggal dan uang terbaca`
 *   measured 258px, so the hint is `Anda, tanggal dan format uang` (187px),
 *   which names the same three things without the relative clause.
 * - `regional.workspaceDefault` fills a select trigger 206px wide, and the
 *   longest value it ever carries is a date. `Setelan ruang kerja — 23 Jun
 *   2026` measured 215px; `Setelan bersama — ` brings it to 200px and still
 *   says the value is the workspace's rather than the reader's own.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'Riwayat rilis',
  'nav.releases.hint': 'Lihat peningkatannya',
  'releases.title': 'Riwayat rilis',
  'releases.description':
    'Peningkatan dan perbaikan yang telah dirilis di planned.travel.',
  'releases.version': 'Versi {version}',
  'releases.shipped': 'Dirilis {date}',
  'releases.updated': 'Catatan diperbarui {date}',
  'releases.features': 'Peningkatan',
  'releases.fixes': 'Perbaikan',
  'releases.empty.title': 'Belum ada catatan rilis',
  'releases.empty.body':
    'Peningkatan dan perbaikan yang dipublikasikan akan muncul di sini.',
  'releases.error': 'Riwayat rilis tidak dapat dimuat. Coba lagi.',
  'releases.olderError':
    'Rilis sebelumnya tidak dapat dimuat. Daftar Anda saat ini tetap tersedia.',
  'releases.retry': 'Coba lagi',
  'releases.loading': 'Memuat riwayat rilis…',
  'releases.older': 'Tampilkan rilis sebelumnya',
  'releases.fallback': 'Catatan ini tersedia dalam bahasa Inggris.',
  'releases.loaded': { other: 'Rilis sebelumnya yang dimuat: {value}.' },

  'workspace.invite.invite': 'Undang',
  'workspace.invite.resend': 'Kirim ulang',
  'workspace.invite.revoke': 'Batalkan',
  'workspace.invite.confirm': 'Batalkan undangan',
  'workspace.invite.expired': 'Kedaluwarsa',
  'workspace.invite.by': 'Diundang oleh {name}',
  'workspace.invite.sent': 'Undangan terkirim',
  'workspace.invite.revoked': 'Undangan dibatalkan',
  'workspace.invite.delivery':
    'Undangan tersimpan, tetapi email gagal dikirim. Kirim ulang untuk mencoba lagi.',
  'workspace.invite.duplicate': 'Undangan tertunda sudah ada. Kirim ulang.',
  'workspace.invite.existing': 'Orang ini sudah menjadi anggota ruang kerja.',
  'workspace.invite.failed':
    'Undangan tidak tersedia. Muat ulang daftar dan coba lagi.',
  'workspace.invite.reload': 'Muat ulang undangan',

  'page.eyebrow': 'Akun',
  'page.title': 'Pengaturan',
  'page.description':
    'Semua tentang Anda, ruang kerja Anda dan cara planned.travel bekerja',
  'page.error': 'Pengaturan gagal dimuat',

  'nav.label': 'Bagian pengaturan',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Anda, tanggal dan format uang',
  'nav.language': 'Bahasa',
  'nav.language.hint': 'Bahasa yang dipakai setiap layar',
  'nav.appearance': 'Tampilan',
  'nav.appearance.hint': 'Tema, gerak dan peta',
  'nav.security': 'Keamanan',
  'nav.security.hint': 'Kata sandi, dua langkah, kunci sandi',
  'nav.notifications': 'Notifikasi',
  'nav.notifications.hint': 'Kotak masuk, surel dan perangkat',
  'nav.workspace': 'Ruang kerja',
  'nav.workspace.hint': 'Anggota dan setelan bersama',
  'nav.admin': 'Konsol ruang kerja',
  'nav.admin.hint': 'Anggota, undangan, dan aktivitas terbaru',
  'nav.billing': 'Tagihan',
  'nav.billing.hint': 'Paket, kursi dan faktur',

  'action.save': 'Simpan perubahan',
  'error.retryBody':
    'Tidak ada yang hilang. Periksa koneksi Anda lalu coba lagi.',
  'role.owner': 'Pemilik',
  'role.admin': 'Administrator',
  'role.member': 'Anggota',

  'regional.workspaceDefault': 'Setelan bersama — {value}',
  'regional.currency.AUD': 'dolar Australia',
  'regional.currency.CAD': 'dolar Kanada',
  'regional.currency.CHF': 'franc Swiss',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'poundsterling Inggris',
  'regional.currency.JPY': 'yen Jepang',
  'regional.currency.PLN': 'zloty Polandia',
  'regional.currency.SEK': 'krona Swedia',
  'regional.currency.USD': 'dolar AS',
  'regional.distance.metric': 'Kilometer',
  'regional.distance.imperial': 'Mil',

  'profile.error': 'Profil Anda gagal dimuat',
  'profile.account.title': 'Akun Anda',
  'profile.account.description':
    'Nama dan email Anda berasal dari akun yang Anda pakai untuk masuk.',
  'profile.email.verified': 'Email terverifikasi',
  'profile.email.unverified': 'Email belum terverifikasi',
  'profile.twoFactor.on': 'Dua langkah aktif',
  'profile.figure.workspace': 'Ruang kerja',
  'profile.figure.role': 'Peran',
  'profile.figure.joined': 'Anggota sejak',
  'profile.figure.joinedUnknown': 'Tidak tercatat',
  'profile.regional.title': 'Tanggal, uang dan satuan',
  'profile.regional.description':
    'Ini menimpa setelan ruang kerja untuk Anda seorang. Biarkan pada setelan bawaan dan ia ikut ruang kerja.',
  'profile.regional.saving': 'Menyimpan preferensi Anda',
  'profile.regional.saved': 'Preferensi Anda tersimpan',
  'profile.regional.saveFailed': 'Preferensi Anda gagal disimpan',
  'profile.language.label': 'Bahasa',
  'profile.language.hint':
    'Dipilih di layarnya sendiri, tempat setiap bahasa ditulis dengan aksaranya masing-masing.',
  'profile.language.action': 'Ubah',
  'profile.timezone.label': 'Zona waktu',
  'profile.timezone.hint':
    'Jam berangkat dan tiba ditampilkan menurut zona ini.',
  'profile.currency.label': 'Mata uang',
  'profile.currency.hint':
    'Perjalanan baru dimulai dengan mata uang ini; tiap perjalanan bisa menggantinya.',
  'profile.dateFormat.label': 'Format tanggal',
  'profile.weekStart.label': 'Pekan dimulai pada',
  'profile.weekStart.hint':
    'Berlaku untuk setiap kalender, termasuk kisi tahunan liburan.',
  'profile.distance.label': 'Jarak',

  'language.error': 'Pengaturan bahasa Anda gagal dimuat',
  'language.section.title': 'Bahasa',
  'language.section.description':
    'Setiap layar, setiap tombol dan setiap tanggal terbaca dalam bahasa yang Anda pilih di sini — dua puluh tiga bahasa, masing-masing ditulis dengan aksaranya sendiri.',
  'language.label': 'Pilih bahasa',
  'language.followWorkspace': 'Ikuti ruang kerja',
  'language.state.yours': 'Bahasa Anda',
  'language.state.workspace': 'Disediakan ruang kerja',
  'language.state.hint.override':
    'Pilihan Anda sendiri. Berlaku untuk Anda seorang, di semua perangkat tempat Anda masuk.',
  'language.state.hint.workspace':
    'Anda belum punya bahasa sendiri, jadi Anda membaca apa pun yang disetel ruang kerja. Pemilik atau administrator bisa mengubahnya lewat Ruang kerja.',
  'language.saved': 'planned.travel kini berbicara {language}',
  'language.saveFailed': 'Bahasa Anda tidak jadi diubah',
  'language.saveFailedBody':
    'Tidak ada yang hilang dan Anda masih membaca {language}. Periksa koneksi Anda, lalu pilih lagi.',
  'language.reload.title': 'Bahasa Anda sudah tersimpan',
  'language.reload.body':
    'Halaman ini tidak sempat beralih ke {language}. Muat ulang untuk membacanya dalam bahasa baru Anda.',
  'language.sample.title': 'Cara tanggal dan angka akan terbaca',
  'language.sample.description':
    'Tiga nilai yang sama, ditulis sebagaimana bahasa ini menuliskannya.',
  'language.sample.date': 'Sebuah tanggal',
  'language.sample.number': 'Sebuah angka',
  'language.sample.money': 'Sebuah nominal',
  'language.legal':
    'Ketentuan dan pemberitahuan privasi hanya diterbitkan dalam bahasa Inggris. Selebihnya diterjemahkan seluruhnya.',

  'appearance.layout.title': 'Tata letak',
  'appearance.layout.label': 'Tata letak lebar',
  'appearance.layout.hint':
    'Gunakan seluruh lebar aplikasi dan sejajarkan widget dasbor dengan perjalanan mendatang. Disimpan hanya di browser ini.',
  'appearance.error': 'Tampilan gagal dimuat',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'Kedua tema dirancang sendiri-sendiri, bukan sekadar dibalik. Pilih yang paling nyaman Anda baca.',
  'appearance.theme.light': 'Terang',
  'appearance.theme.lightHint': 'Kertas hangat, sepanjang hari',
  'appearance.theme.dark': 'Gelap',
  'appearance.theme.darkHint': 'Arang hangat, tak pernah hitam pekat',
  'appearance.theme.system': 'Sistem',
  'appearance.theme.systemHint': 'Ikuti perangkat',
  'appearance.theme.showing': 'Saat ini menampilkan palet {palette}.',
  'appearance.theme.showingSystem':
    'Saat ini menampilkan palet {palette}, mengikuti perangkat Anda.',
  'appearance.palette.light': 'terang',
  'appearance.palette.dark': 'gelap',
  'appearance.motion.title': 'Gerak dan peta',
  'appearance.motion.label': 'Kurangi gerak',
  'appearance.motion.hint':
    'Menyederhanakan animasi masuk menjadi pudar biasa. Setelan kurangi-gerak pada sistem operasi Anda tetap selalu dihormati.',
  'appearance.map.label': 'Gaya peta',
  'appearance.map.hint':
    'Peta dasar yang dipakai di perencana dan di peta dunia.',
  'appearance.map.workspace': 'Ikuti ruang kerja',
  'appearance.map.workspaceHint': 'Apa pun yang dipilih pemilik ruang kerja.',
  'appearance.map.auto': 'Otomatis',
  'appearance.map.autoHint': 'Mengikuti tema terang atau gelap kamu.',
  'appearance.map.paper': 'Kertas',
  'appearance.map.paperHint': 'Hangat dan terang, apa pun temanya.',
  'appearance.map.charcoal': 'Arang',
  'appearance.map.charcoalHint': 'Hangat dan gelap, apa pun temanya.',
  'appearance.map.quiet': 'Tenang',
  'appearance.map.quietHint':
    'Tanpa nama jalan, supaya pin kamu terbaca lebih dulu.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Di layar bersama',
  'appearance.privacy.codesLabel':
    'Sembunyikan kode konfirmasi sampai saya memintanya',
  'appearance.privacy.codesHint':
    'Referensi pemesanan dan nomor konfirmasi tetap tersamar di meja pemesanan dan di transportasi sampai Anda mengeklik atau mengetuknya, lalu tersamar lagi saat Anda beralih. Harga tidak pernah disembunyikan.',
  'appearance.saveFailed': 'Perubahan itu tidak tersimpan',
  'appearance.saveFailedBody':
    'Ia tampil di sini, tetapi perangkat berikutnya yang Anda pakai tidak akan mendapatkannya.',

  'security.error': 'Keamanan gagal dimuat',
  'security.unverified.title': 'Alamat email Anda belum terverifikasi',
  'security.unverified.body':
    'Pengaturan ulang kata sandi dan undangan perjalanan dikirim ke {email}. Verifikasi itulah yang membuktikan alamatnya milik Anda.',
  'security.unverified.action': 'Kirim tautannya lagi',
  'security.signin.title': 'Cara masuk',
  'security.signin.description':
    'Bagaimana Anda membuktikan diri. Verifikasi dua langkah dan kunci sandi sama-sama lebih kuat daripada kata sandi saja.',
  'security.email.label': 'Alamat email',
  'security.email.verified': 'Terverifikasi',
  'security.email.unverified': 'Belum terverifikasi',
  'security.password.label': 'Kata sandi',
  'security.password.hint':
    'Ubah kapan pun Anda mau — Anda akan dikirimi tautan sekali pakai, bukan ditanyai kata sandi lama.',
  'security.password.action': 'Ubah kata sandi',
  'security.twoFactor.label': 'Autentikasi dua langkah',
  'security.twoFactor.onHint':
    'Kode dari aplikasi diminta saat masuk dengan email dan kata sandi, kecuali browser ini dipercaya.',
  'security.twoFactor.offHint':
    'Tambahkan kode enam angka dari aplikasi autentikator di atas kata sandi Anda.',
  'security.twoFactor.on': 'Aktif',
  'security.twoFactor.off': 'Nonaktif',
  'security.twoFactor.manage': 'Kelola',
  'security.twoFactor.enable': 'Aktifkan',
  'security.passkeys.label': 'Kunci sandi',
  'security.passkeys.hint':
    'Masuk dengan sidik jari, wajah, atau kunci keamanan tanpa mengetik apa pun.',
  'security.passkeys.action': 'Kelola kunci sandi',
  'security.session.title': 'Sesi ini',
  'security.session.description': 'Peramban tempat Anda membaca ini.',
  'security.session.label': 'Masuk sebagai',
  'security.session.expires': 'Berakhir {date}',
  'security.session.expiresSoon': 'sebentar lagi',
  'security.session.noExpiry': 'Tidak ada catatan masa berlaku',
  'security.signOut.label': 'Keluar',
  'security.signOut.hint':
    'Mengakhiri sesi ini dan mengembalikan Anda ke halaman masuk. Perangkat lain tetap masuk.',
  'security.signOut.pending': 'Sedang keluar',
  'security.signOut.failed': 'Anda tidak jadi keluar',
  'security.signOut.failedBody': 'Periksa koneksi Anda lalu coba lagi.',

  'notifications.error': 'Pengaturan notifikasi gagal dimuat',
  'notifications.title': 'Notifikasi',
  'notifications.description':
    'Setiap sakelar berlaku untuk Anda seorang. Mematikannya tidak pernah menghentikan kejadiannya — hanya menghentikan kami memberi tahu Anda.',
  'notifications.caption': 'Notifikasi mana yang sampai ke tiap saluran',
  'notifications.event': 'Kejadian',
  'notifications.switch': '{event} lewat {channel}',
  'notifications.saveFailed': 'Preferensi itu tidak tersimpan',
  'notifications.saveFailedBody':
    'Sakelarnya sudah dikembalikan. Periksa koneksi Anda lalu coba lagi.',
  'notifications.channel.in_app': 'Aplikasi',
  'notifications.channel.in_app.hint': 'Lonceng di bilah atas',
  'notifications.channel.email': 'Surel',
  'notifications.channel.email.hint':
    'Dikirim ke alamat yang Anda pakai untuk masuk',
  'notifications.channel.push': 'Perangkat',
  'notifications.channel.push.hint': 'Di perangkat tempat Anda mengizinkannya',
  'notifications.event.trip.invited': 'Undangan perjalanan',
  'notifications.event.trip.invited.hint':
    'Seseorang menambahkan Anda ke perjalanan yang sedang ia susun.',
  'notifications.event.trip.updated': 'Perubahan rencana',
  'notifications.event.trip.updated.hint':
    'Satu hari, persinggahan atau tanggal bergeser pada perjalanan yang Anda ikuti.',
  'notifications.event.trip.starting_soon': 'Pengingat keberangkatan',
  'notifications.event.trip.starting_soon.hint':
    'Sentilan pada hari-hari menjelang perjalanan dimulai.',
  'notifications.event.reservation.reminder': 'Pengingat pemesanan',
  'notifications.event.reservation.reminder.hint':
    'Penginapan, meja atau tiket yang sudah dekat.',
  'notifications.event.expense.added': 'Pengeluaran baru',
  'notifications.event.expense.added.hint':
    'Seseorang mencatat uang yang dibelanjakan pada perjalanan bersama.',
  'notifications.event.expense.settled': 'Tagihan yang lunas',
  'notifications.event.expense.settled.hint':
    'Tagihan yang Anda ikut tanggung sudah dibayar.',
  'notifications.event.list.assigned': 'Tugas yang diberikan',
  'notifications.event.list.assigned.hint':
    'Sesuatu di daftar bawaan atau daftar kerja menjadi tanggung jawab Anda.',
  'notifications.event.collab.message': 'Obrolan perjalanan',
  'notifications.event.collab.message.hint':
    'Pesan baru di perjalanan yang sedang Anda tempuh.',
  'notifications.event.organization.invited': 'Undangan ruang kerja',
  'notifications.event.organization.invited.hint':
    'Anda diundang masuk ke sebuah ruang kerja.',

  'notifications.event.billing.plan_changed': 'Perubahan langganan',
  'notifications.event.billing.plan_changed.hint':
    'Ruang kerja Anda pindah ke paket lain.',
  'notifications.event.billing.invoice_paid': 'Bukti pembayaran',
  'notifications.event.billing.invoice_paid.hint':
    'Tagihan ruang kerja Anda sudah dibayar.',
  'notifications.event.billing.payment_failed': 'Masalah pembayaran',
  'notifications.event.billing.payment_failed.hint':
    'Penagihan untuk ruang kerja Anda gagal.',
  'workspace.error': 'Ruang kerja gagal dimuat',
  'workspace.summary.description': 'Paket {plan} · dibuat {date}',
  'workspace.summary.createdRecently': 'baru-baru ini',
  'workspace.summary.billingAction': 'Paket dan tagihan',
  'workspace.seats.label': 'Kursi terpakai',
  'workspace.seats.value': '{used} dari {limit}',
  'workspace.seats.note':
    'Undangan yang masih menggantung ikut memakai kursi, jadi sebuah ruang kerja tidak pernah bisa melampaui paket yang dibayarnya.',
  'workspace.seatsFull.title': 'Semua kursi pada paket ini sudah terisi',
  'workspace.seatsFull.body':
    '{members} dan {invitations} memenuhi seluruh {limit} kursi.',
  'workspace.seatsFull.action': 'Tambah kursi',
  'workspace.members.count': { other: '{value} anggota' },
  'workspace.invitations.count': { other: '{value} undangan tertunda' },
  'workspace.members.title': 'Anggota',
  'workspace.members.description':
    'Semua orang yang bisa melihat perjalanan, uang dan berkas di ruang kerja ini.',
  'workspace.members.tableLabel': 'Anggota ruang kerja ini',
  'workspace.members.person': 'Orang',
  'workspace.members.role': 'Peran',
  'workspace.members.joined': 'Bergabung',
  'workspace.invitations.title': 'Undangan',
  'workspace.invitations.description':
    'Orang-orang yang sudah diundang tetapi belum bergabung.',
  'workspace.invitations.emptyTitle': 'Tidak ada undangan yang menggantung',
  'workspace.invitations.emptyBody':
    'Semua yang diundang ke ruang kerja ini sudah bergabung.',
  'workspace.invitations.expires': 'Kedaluwarsa {date}',
  'workspace.invitations.expiresSoon': 'sebentar lagi',
  'workspace.defaults.title': 'Setelan bersama',
  'workspace.defaults.description':
    'Titik awal setiap perjalanan baru dan setiap anggota baru. Siapa pun bisa menggantinya untuk dirinya sendiri di profil.',
  'workspace.defaults.readOnly': 'Hanya baca',
  'workspace.defaults.saving': 'Menyimpan setelan ruang kerja',
  'workspace.defaults.saved': 'Setelan ruang kerja tersimpan',
  'workspace.defaults.saveFailed': 'Setelan ruang kerja gagal disimpan',
  'workspace.defaults.saveFailedBody':
    'Hanya pemilik atau administrator yang boleh mengubahnya. Periksa koneksi Anda, lalu coba lagi.',
  'workspace.currency.label': 'Mata uang bawaan',
  'workspace.currency.hint': 'Perjalanan baru dianggarkan dalam mata uang ini.',
  'workspace.language.label': 'Bahasa',
  'workspace.language.hint':
    'Yang dibaca anggota yang belum memilih bahasanya sendiri.',
  'workspace.timezone.label': 'Zona waktu',
  'workspace.dateFormat.label': 'Format tanggal',
  'workspace.weekStart.label': 'Pekan dimulai pada',
  'workspace.distance.label': 'Jarak',

  'billing.error': 'Tagihan gagal dimuat',
  'billing.loading': 'Memuat paket dan kuitansinya',
  'billing.status.none': 'Tanpa langganan',
  'billing.status.trialing': 'Masa coba',
  'billing.status.active': 'Aktif',
  'billing.status.past_due': 'Pembayaran gagal',
  'billing.status.unpaid': 'Belum dibayar',
  'billing.status.paused': 'Dijeda',
  'billing.status.canceled': 'Dibatalkan',
  'billing.status.incomplete': 'Belum tuntas',
  'billing.status.incomplete_expired': 'Kedaluwarsa',

  'billing.return.pending': 'Memeriksa perubahan paket',
  'billing.return.checking': 'Memeriksa status tagihan',
  'billing.return.confirmed': 'Paket dikonfirmasi',
  'billing.return.scheduled': 'Perubahan paket dijadwalkan',
  'billing.return.delayed': 'Konfirmasi memerlukan waktu lebih lama',
  'billing.return.body':
    'Muat ulang untuk memeriksa lagi. Jika perubahan belum dikonfirmasi, hubungi dukungan.',
  'billing.return.scheduledBody':
    'Perubahan berlaku pada {date}. Paket saat ini tetap berlaku hingga saat itu. Ini tidak mengonfirmasi perubahan jumlah kursi.',

  'billing.checkout.cancelledTitle': 'Pembayaran dibatalkan',
  'billing.checkout.cancelledBody':
    'Tidak ada yang ditagih dan paket Anda tidak berubah.',
  'billing.portal.backTitle': 'Kembali dari Polar',
  'billing.portal.backBody':
    'Apa pun yang Anda ubah di sana mendarat di sini begitu Polar mengonfirmasinya.',
  'billing.refresh': 'Segarkan',
  'billing.readOnly.title': 'Anda anggota di ruang kerja ini',
  'billing.readOnly.body':
    'Hanya pemilik atau administrator yang bisa mengubah langganan. Semua di bawah ini hanya bisa Anda baca.',

  'billing.hero.label': 'Paket saat ini',
  'billing.hero.endsAtPeriod': 'Berakhir di penutup periode',
  'billing.hero.perYear': '/ tahun',
  'billing.hero.perMonth': '/ bulan',
  'billing.hero.freeAllowance': '{trips} perjalanan, satu pelancong',
  'billing.hero.perSeatLine': '{seats} anggota × {price}',
  'billing.hero.singleTraveller': 'Satu pelancong',
  'billing.price.free': 'Gratis',
  'billing.provider.opening': 'Membuka Polar',
  'billing.renewal.trialEndsToday':
    'Masa uji cobamu berakhir hari ini. Tagihan pertama menyusul kecuali kamu membatalkannya sebelum itu.',
  'billing.renewal.trialEndsIn': {
    other:
      'Masa uji cobamu berakhir dalam {value} hari, lalu tagihan pertama menyusul kecuali kamu membatalkannya sebelum itu.',
  },
  'billing.renewal.trialEnded': 'Masa coba Anda sudah berakhir.',
  'billing.renewal.endsNoDate':
    'Paket ini disetel berakhir dan tidak akan diperpanjang.',
  'billing.renewal.endsOn':
    'Paket ini berakhir pada {date}. Tidak ada yang dihapus — modul berbayarnya sekadar terkunci.',
  'billing.renewal.pastDue':
    'Pembayaran terakhir tidak berhasil. Perbarui kartu Anda supaya modul berbayarnya tidak hilang.',
  'billing.renewal.unpaid':
    'Langganan ini belum dibayar dan modul berbayarnya terkunci.',
  'billing.renewal.paused':
    'Langganan ini dijeda. Lanjutkan kapan pun Anda siap bepergian lagi.',
  'billing.renewal.lapsed':
    'Pilih paket di bawah untuk membuka lagi pemesanan, jurnal.',
  'billing.renewal.incomplete':
    'Polar masih menunggu pembayaran ini dikonfirmasi.',
  'billing.renewal.free':
    'Dua perjalanan sekaligus, gratis. Naikkan paket kapan pun Anda merasa sempit.',
  'billing.renewal.auto': 'Diperpanjang otomatis.',
  'billing.renewal.renewsOn': 'Diperpanjang pada {date}.',

  'billing.usage.title': 'Pemakaian',
  'billing.usage.description':
    'Dihitung langsung, jadi meterannya tidak pernah basi. Batasnya mengikuti paket yang berlaku sekarang.',
  'billing.quota.seats': 'Anggota',
  'billing.quota.trips': 'Perjalanan',
  'billing.quota.storageBytes': 'Penyimpanan',
  'billing.quota.unlimited': 'Tanpa batas',
  'billing.quota.places': 'Tempat',
  'billing.quota.placesHint': 'Di semua perjalanan dalam ruang kerja ini',
  'billing.quota.exhausted.places': 'Kuota tempat telah habis',
  'billing.quota.over.places': 'Batas tempat terlampaui sebanyak {value}',
  'billing.quota.noLimit': 'Tidak ada batas pada paket ini',
  'billing.quota.used': '{quota} terpakai',
  'billing.quota.value': '{used} dari {limit}',
  'billing.quota.over.seats': {
    other: '{value} kursi melebihi batas paket ini',
  },
  'billing.quota.over.trips': {
    other: '{value} slot perjalanan melebihi batas paket ini',
  },
  'billing.quota.over.storage': '{value} melebihi batas paket ini',
  'billing.quota.exhausted.seats': 'Semua kursi pada paket ini sudah terisi',
  'billing.quota.exhausted.trips':
    'Semua slot perjalanan pada paket ini sedang terpakai',
  'billing.quota.exhausted.storage': 'Penyimpanan pada paket ini sudah penuh',
  'billing.quota.left': 'sisa {value}',

  'billing.plans.title': 'Paket',
  'billing.plans.description':
    'Ganti paket kapan pun Anda mau. Kenaikan dihitung prorata harian; penurunan menunggu sampai periode yang sudah Anda bayar habis.',
  'billing.interval.label': 'Selang penagihan',
  'billing.interval.monthly': 'Bulanan',
  'billing.interval.yearly': 'Tahunan',
  'billing.plan.free.name': 'Gratis',
  'billing.plan.free.tagline': 'Rencanakan dua perjalanan berikutnya',
  'billing.plan.free.feature.trips':
    'Dua perjalanan sekaligus dan hingga 150 tempat',
  'billing.plan.free.feature.itinerary': 'Rencana harian dan peta',
  'billing.plan.free.feature.lists': 'Daftar bawaan dan anggaran sederhana',
  'billing.plan.free.feature.atlas':
    'Peta dunia yang melacak ke mana saja Anda pernah pergi',
  'billing.plan.solo.name': 'Perorangan',
  'billing.plan.solo.tagline':
    'Untuk pelancong yang merencanakan segala sesuatunya',
  'billing.plan.solo.feature.trips': 'Perjalanan dan tempat tanpa batas',
  'billing.plan.solo.feature.modules':
    'Semua modul perencanaan — pemesanan, jurnal, anggaran, daftar bawaan',
  'billing.plan.solo.feature.storage': '5 GB untuk foto dan dokumen',
  'billing.plan.solo.feature.export': 'Ekspor PDF dan kalender',
  'billing.plan.crew.name': 'Rombongan',
  'billing.plan.crew.tagline': 'Untuk keluarga, sahabat dan tim kecil',
  'billing.plan.crew.feature.members':
    'Sampai sepuluh anggota, ditagih per orang',
  'billing.plan.crew.feature.realtime':
    'Kolaborasi seketika dengan kursor yang hidup',
  'billing.plan.crew.feature.everything':
    'Perjalanan dan tempat tanpa batas serta semua modul',
  'billing.plan.crew.feature.storage':
    'Ruang bersama untuk foto dan dokumen semua orang',

  'billing.plan.current': 'Paket saat ini',
  'billing.plan.currentBadge': 'Sekarang',
  'billing.plan.popular': 'Populer',
  'billing.plan.switchYearly': 'Ganti ke tahunan',
  'billing.plan.switchMonthly': 'Ganti ke bulanan',
  'billing.plan.upgradeTo': 'Naik ke {plan}',
  'billing.plan.changeTo': 'Ubah ke {plan}',
  'billing.plan.perMemberMonth': '/ anggota / bulan',
  'billing.plan.perMonth': '/ bulan',
  'billing.plan.alwaysFree': 'Selalu gratis, tanpa kartu',
  'billing.plan.billedYearly': '{amount} ditagih tahunan',
  'billing.plan.billedMonthly': '{amount} ditagih bulanan',
  'billing.plan.members': 'Anggota',
  'billing.plan.membersHint': 'Ubah kapan saja — tagihannya mengikuti.',
  'billing.plan.seatOption': { other: '{value} anggota' },

  'billing.invoices.number': 'Faktur',
  'billing.invoices.date': 'Tanggal',
  'billing.invoices.amount': 'Jumlah',
  'billing.invoices.status': 'Keadaan',
  'billing.invoice.paid': 'Lunas',
  'billing.invoice.draft': 'Konsep',
  'billing.invoice.void': 'Batal',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Penyedia pembayaran menolak permintaan itu. Coba lagi sebentar.',
  'billing.failure.reference': 'Referensi untuk dukungan: {reference}',
  'billing.failure.forbidden':
    'Peran Anda tidak mengizinkan hal itu pada penagihan ruang kerja ini. Minta pemilik atau admin.',
  'billing.failure.providerRefused':
    'Polar tidak menerima perubahan itu. Bandingkan jumlah kursi dengan anggota Anda, lalu coba lagi atau gunakan portal penagihan.',
  'billing.failure.rateLimited':
    'Polar sedang sibuk. Tidak ada yang berubah. Coba lagi dalam semenit.',
  'billing.failure.notConnected':
    'Penagihan belum terhubung pada penerapan ini, jadi tidak ada yang berubah. Hubungi dukungan.',
  'billing.failure.orderNotInvoiceable':
    'Polar tidak dapat menerbitkan faktur untuk pesanan ini. Jika nama atau alamat penagihan belum ada, tambahkan di portal penagihan lalu coba lagi; jika tidak, hubungi dukungan.',
  'billing.discount.toggle': 'Punya kode promo?',
  'billing.discount.label': 'Kode promo',
  'billing.discount.hint': 'Diterapkan ke paket yang Anda pilih berikutnya.',
  'billing.discount.hintCurrent':
    'Terapkan ke paket Anda saat ini, atau pilih paket di bawah.',
  'billing.discount.applyCurrent': 'Terapkan ke paket saat ini',
  'billing.discount.applying': 'Menerapkan kode…',
  'billing.discount.invalidFormat':
    'Kode terdiri dari 3 hingga 64 huruf dan angka.',
  'billing.discount.rejected.invalid':
    'Kode itu tidak valid. Periksa dan coba lagi.',
  'billing.discount.rejected.rateLimited':
    'Terlalu banyak kode dicoba. Coba lagi dalam satu jam.',
  'billing.discount.rejected.notApplicable':
    'Kode itu tidak berlaku untuk paket ini.',
  'billing.discount.rejected.busy':
    'Kode tidak dapat diperiksa sekarang. Coba lagi dalam satu menit.',
  'billing.discount.nextRenewal':
    'Kode promo Anda berlaku mulai perpanjangan berikutnya.',
  'billing.discount.appliedTitle': 'Kode promo diterapkan',
  'billing.hero.manage': 'Kelola penagihan',
  'billing.hero.manageHint':
    'Kartu, alamat penagihan, NPWP, tanda terima, dan pembatalan ada di Polar, yang menerbitkan tagihannya.',
  'billing.hero.manageHintNone':
    'Belum ada profil penagihan. Memilih paket berbayar di bawah akan membuatnya, dan sejak itu portalnya terbuka.',
  'billing.portal.opening': 'Membuka portal penagihan',
  'billing.plan.notApplied': 'Perubahan itu tidak diterapkan',
  'billing.plan.cancelInPortal': 'Batalkan di portal',
  'billing.plan.seatsOverMax': {
    other:
      'Ruang kerja ini punya {members} anggota dan {plan} menagih paling banyak {max}. Keluarkan {value} anggota sebelum berpindah.',
  },
  'billing.plan.seatsBelowMembers':
    'Kamu punya {members} anggota. Pilih setidaknya sebanyak itu kursi — Polar menolak langganan dengan kursi lebih sedikit daripada penugasan.',
  'billing.orders.title': 'Pesanan',
  'billing.orders.description': 'Setiap pesanan ruang kerja ini, terbaru dulu.',
  'billing.orders.receipts': 'Semua tanda terima',
  'billing.orders.unavailableTitle': 'Pesanan tidak termuat',
  'billing.orders.unavailableBody':
    'Polar tidak menjawab tepat waktu untuk riwayatnya. Semua di atas masih hidup — coba lagi sebentar, atau baca catatan lengkapnya di portal penagihan.',
  'billing.orders.emptyTitle': 'Belum ada pesanan',
  'billing.orders.emptyCustomer':
    'Tagihan pertama muncul di sini begitu satu periode penagihan ditutup.',
  'billing.orders.emptyNoCustomer':
    'Ruang kerja ini belum pernah ditagih. Pilih paket berbayar dan tagihannya akan berkumpul di sini.',
  'billing.orders.tableLabel': 'Riwayat pesanan',
  'billing.orders.document': 'Dokumen',
  'billing.orders.dateUnknown': 'Tanggal tidak diketahui',
  'billing.order.pending': 'Menunggu',
  'billing.order.refunded': 'Dikembalikan',
  'billing.order.partiallyRefunded': 'Dikembalikan sebagian',
  'billing.order.noInvoiceDraft': 'Tidak ada tagihan selama pesanan masih draf',
  'billing.order.preparing': 'Menyiapkan',
  'billing.order.renderingHint':
    'Polar masih membuat tagihan {number}. Unduhannya kembali dalam beberapa detik.',
  'billing.order.fetching': 'Mengambil tagihan',
  'billing.order.generating': 'Polar sedang menyiapkan tagihan',
  'billing.order.pdfLabel': 'Tagihan {number} sebagai PDF',
  'billing.order.stillWritingTitle': 'Polar masih menulis tagihan itu',
  'billing.order.stillWritingBody':
    'Tagihan {number} sedang dibuat. Unduhannya kembali sendiri dalam beberapa detik.',
  'billing.order.openFailed': 'Tagihan itu tidak terbuka',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Akun',
  'passkeys.page.title': 'Kunci sandi',
  'passkeys.page.description':
    'Kunci sandi memungkinkan Anda masuk dengan sidik jari, wajah, atau kunci keamanan tanpa mengetik apa pun.',
  'passkeys.page.back': 'Kembali ke keamanan',
  'passkeys.list.label': 'Kunci sandi Anda',
  'passkeys.add.action': 'Tambahkan kunci sandi',
  'passkeys.add.loading': 'Menunggu perangkat Anda',
  'passkeys.add.added': 'Kunci sandi ditambahkan',
  'passkeys.add.dismissed': 'Tidak ada kunci sandi yang ditambahkan',
  'passkeys.add.exists':
    'Perangkat ini sudah punya kunci sandi untuk akun Anda',
  'passkeys.add.failed': 'Kunci sandi tidak ditambahkan. Coba lagi.',
  'passkeys.add.stale':
    'Demi keamanan Anda, mengelola kunci sandi mengharuskan Anda baru saja masuk. Jika Anda memilih “Masuk lagi”, Anda akan keluar dulu, lalu dibawa ke halaman masuk.',
  'passkeys.error.sessionEnded':
    'Sesi Anda telah berakhir. Masuk lagi untuk melanjutkan pengelolaan kunci sandi Anda.',
  'passkeys.signInAgain': 'Masuk lagi',
  'passkeys.add.limit':
    'Anda telah mencapai batas {value} kunci sandi. Hapus satu untuk menambahkan yang lain.',
  'passkeys.add.unsupported':
    'Peramban ini tidak bisa membuat kunci sandi. Coba peramban atau perangkat lain.',
  'passkeys.empty.title': 'Belum ada kunci sandi',
  'passkeys.empty.body':
    'Tambahkan satu dan Anda bisa masuk dengan sidik jari, wajah, atau kunci keamanan tanpa mengetik apa pun.',
  'passkeys.row.fallbackName': 'Kunci sandi · ditambahkan {date}',
  'passkeys.row.added': 'Ditambahkan {date}',
  'passkeys.row.lastUsed': 'Terakhir dipakai {date}',
  'passkeys.row.neverUsed': 'Belum dipakai untuk masuk',
  'passkeys.badge.synced': 'Tersinkron',
  'passkeys.badge.singleDevice': 'Hanya di satu perangkat',
  'passkeys.error.title': 'Kunci sandi Anda tidak termuat',
  'passkeys.error.retry': 'Coba lagi',
  'passkeys.error.rateLimited':
    'Terlalu banyak percobaan. Coba lagi dalam beberapa menit.',
  'passkeys.error.generic': 'Periksa koneksi Anda lalu coba lagi.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Ganti nama {name}',
  'passkeys.rename.fieldLabel': 'Beri nama kunci sandi ini',
  'passkeys.rename.placeholder': 'Beri nama, misalnya Ponsel kerja',
  'passkeys.rename.saving': 'Menyimpan nama',
  'passkeys.rename.saved': 'Nama disimpan',
  'passkeys.rename.cancel': 'Batal',
  'passkeys.rename.save': 'Simpan',
  'passkeys.rename.failed': 'Nama tidak tersimpan. Coba lagi.',
  'passkeys.rename.missing':
    'Nama tidak tersimpan. Muat ulang halaman dan periksa daftar kunci sandi.',
  'passkeys.rename.unknown':
    'Penyimpanan tidak dapat dikonfirmasi. Muat ulang halaman dan periksa daftar kunci sandi Anda.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Hapus {name}',
  'passkeys.delete.title': 'Hapus kunci sandi ini?',
  'passkeys.delete.body':
    'Anda tidak bisa lagi masuk ke akun ini dengan {name}.',
  'passkeys.delete.password': 'Kata sandi',
  'passkeys.delete.passwordHint':
    'Masukkan kata sandi Anda untuk mengonfirmasi.',
  'passkeys.delete.unnamed': 'kunci sandi tanpa nama ini',
  'passkeys.delete.savedEntry':
    'Entri yang tersimpan mungkin masih ada di perangkat atau pengelola kata sandi Anda.',
  'passkeys.delete.confirmOnly':
    'Anda tetap dapat menggunakan metode masuk lain yang sudah disiapkan. Menghapus kunci sandi mengharuskan Anda baru saja masuk. Jika sesi sudah lama, Anda perlu masuk lagi.',
  'passkeys.delete.impersonated':
    'Anda tidak dapat menghapus kunci sandi saat bertindak sebagai akun lain.',
  'passkeys.delete.refreshed':
    'Kunci sandi itu tidak tersedia. Daftar telah diperbarui.',
  'passkeys.delete.unknown':
    'Penghapusan tidak dapat dikonfirmasi. Daftar kunci sandi telah dimuat ulang.',
  'passkeys.delete.confirm': 'Hapus kunci sandi',
  'passkeys.delete.cancel': 'Batal',
  'passkeys.delete.wrongPassword': 'Kata sandi itu tidak tepat.',
  'passkeys.delete.stale':
    'Demi keamanan Anda, menghapus kunci sandi mengharuskan Anda baru saja masuk. Jika Anda memilih “Masuk lagi”, Anda akan keluar dulu, lalu dibawa ke halaman masuk.',
  'passkeys.delete.removed': 'Kunci sandi dihapus',
  'passkeys.delete.failed': 'Kunci sandi tidak dihapus. Coba lagi.',
  'passkeys.delete.removing': 'Menghapus kunci sandi',
  'passkeys.delete.passwordRequired':
    'Masukkan kata sandi Anda untuk menghapus kunci sandi ini.',
  'workspace.departure.leave': 'Keluar dari ruang kerja',
  'workspace.departure.remove': 'Hapus anggota',
  'workspace.departure.title': 'Akhiri keanggotaan di {workspace}?',
  'workspace.departure.body':
    '{name} akan kehilangan akses ke {workspace}. Akun serta perjalanan dan catatan biaya yang disimpan akan tetap ada.',
  'workspace.departure.cancel': 'Batal',
  'workspace.departure.pending': 'Mengakhiri keanggotaan…',
  'workspace.departure.lastOwner':
    'Jadikan anggota lain sebagai pemilik sebelum keluar atau menghapus pemilik ini.',
  'workspace.departure.notPermitted':
    'Peran Anda saat ini tidak dapat menghapus anggota ini. Segarkan daftar anggota sebelum mencoba lagi.',
  'workspace.departure.notFound':
    'Orang ini bukan lagi anggota ruang kerja ini.',
  'workspace.departure.impersonated':
    'Hentikan penyamaran sebagai pengguna lain sebelum mengubah keanggotaan ruang kerja.',
  'workspace.departure.failed':
    'Hasilnya tidak dapat dikonfirmasi. Muat ulang ruang kerja sebelum mencoba lagi.',
  'workspace.departure.removed': 'Anggota dihapus',
  'workspace.departure.reload': 'Muat ulang ruang kerja',
  'workspace.departure.activationFailed':
    'Anda telah keluar dari ruang kerja ini. Buka ruang kerja berikutnya untuk melanjutkan.',
  'workspace.departure.recover': 'Buka ruang kerja berikutnya',
  'twoFactor.back': 'Kembali ke keamanan',
  'twoFactor.title': 'Autentikasi dua faktor',
  'twoFactor.description':
    'Tambahkan langkah kedua saat masuk dengan email dan kata sandi.',
  'twoFactor.error': 'Pengaturan dua faktor tidak dapat dimuat.',
  'twoFactor.steps.label': 'Siapkan dua faktor',
  'twoFactor.steps.password': 'Konfirmasi identitas Anda',
  'twoFactor.steps.key': 'Tambahkan ke aplikasi autentikator',
  'twoFactor.steps.confirm': 'Masukkan kode',
  'twoFactor.steps.state.done': 'Selesai',
  'twoFactor.steps.state.current': 'Langkah saat ini',
  'twoFactor.steps.state.todo': 'Belum dimulai',
  'twoFactor.password.label': 'Kata sandi Anda',
  'twoFactor.password.hint':
    'Kami memintanya lagi sebelum mengubah cara Anda masuk.',
  'twoFactor.password.submit': 'Lanjutkan',
  'twoFactor.password.pending': 'Menyiapkan',
  'twoFactor.password.invalid': 'Kata sandi itu salah.',
  'twoFactor.key.intro':
    'Tambahkan kunci baru ini ke aplikasi autentikator, lalu konfirmasi kode. Metode masuk saat ini tidak berubah hingga konfirmasi.',
  'twoFactor.key.matrixLabel':
    'Kode penyiapan. Kunci yang sama tersedia sebagai teks',
  'twoFactor.key.matrixFailed':
    'Kami tidak dapat membuat kode untuk kunci ini. Masukkan kunci penyiapan di aplikasi Anda.',
  'twoFactor.key.label': 'Kunci penyiapan',
  'twoFactor.key.copy': 'Salin kunci',
  'twoFactor.key.copied': 'Kunci disalin',
  'twoFactor.key.copyFailed':
    'Browser tidak dapat menyalin kunci. Pilih dan salin secara manual.',
  'twoFactor.key.open': 'Buka di aplikasi autentikator',
  'twoFactor.key.startOver': 'Mulai lagi',
  'twoFactor.key.startOverHint':
    'Membatalkan pengaturan ini tidak mengubah metode masuk saat ini.',
  'twoFactor.key.next': 'Sudah saya tambahkan',
  'twoFactor.code.label': 'Kode dari aplikasi',
  'twoFactor.code.submit': 'Aktifkan dua faktor',
  'twoFactor.code.pending': 'Memeriksa',
  'twoFactor.code.invalid':
    'Kode tidak cocok. Periksa waktu ponsel dan masukkan kode terbaru dari aplikasi.',
  'twoFactor.rateLimited.title': 'Terlalu banyak percobaan dalam waktu singkat',
  'twoFactor.rateLimited.password':
    'Tunggu hingga tindakan ini tersedia lagi, lalu coba kembali. Data yang Anda ketik tidak hilang.',
  'twoFactor.rateLimited.code':
    'Tunggu hingga tindakan ini tersedia lagi, lalu coba kembali. Data yang Anda ketik tidak hilang.',
  'twoFactor.codes.title': 'Kode cadangan Anda',
  'twoFactor.codes.body':
    'Setiap kode dapat digunakan sekali jika ponsel hilang. Kode hanya ditampilkan sekarang, jadi simpan di tempat aman.',
  'twoFactor.codes.copyAll': 'Salin semua',
  'twoFactor.codes.copied': 'Kode cadangan disalin',
  'twoFactor.codes.download': 'Unduh sebagai berkas teks',
  'twoFactor.codes.copyFailed':
    'Browser tidak dapat menyalin kode. Pilih dan salin secara manual.',
  'twoFactor.codes.stored': 'Saya sudah menyimpan kode cadangan ini',
  'twoFactor.codes.done': 'Tuntas',
  'twoFactor.codes.gate': 'Centang kotak untuk melanjutkan.',
  'twoFactor.codes.lost':
    'Jika meninggalkan halaman ini lebih dahulu, Anda dapat membuat kumpulan baru di sini. Kumpulan lama tidak akan berfungsi.',
  'twoFactor.codes.leave.title': 'Keluar tanpa menyimpan kode?',
  'twoFactor.codes.leave.body':
    'Kode cadangan hanya ditampilkan sekali. Jika keluar sekarang, Anda dapat membuat kumpulan baru di sini. Kumpulan lama tidak akan berfungsi.',
  'twoFactor.codes.leave.stay': 'Tetap di sini',
  'twoFactor.codes.leave.go': 'Keluar',
  'twoFactor.on.title': 'Dua faktor aktif',
  'twoFactor.codes.remaining': {
    other: 'Tersisa {value} kode cadangan',
  },
  'twoFactor.codes.none':
    'Kode cadanganmu sudah habis. Buat set baru selagi kamu masih bisa memakai aplikasi autentikator.',
  'twoFactor.codes.failed':
    'Kami tidak bisa memeriksa kode cadanganmu. Coba lagi.',
  'twoFactor.codes.checking': 'Memeriksa kode cadanganmu',
  'twoFactor.codes.generate': 'Buat kode cadangan baru',
  'twoFactor.codes.stale':
    'Masuk lagi untuk melihat berapa kode cadangan yang tersisa.',
  'twoFactor.on.badge': 'Aktif',
  'twoFactor.on.body':
    'Kami meminta kode dari aplikasi saat Anda masuk dengan email dan kata sandi, kecuali browser ini dipercaya. Masuk dengan Google, Apple, atau kunci sandi tidak meminta kode.',
  'twoFactor.replace.action': 'Ganti kode cadangan',
  'twoFactor.replace.title': 'Ganti kode cadangan Anda?',
  'twoFactor.replace.body':
    'Anda akan mendapat kumpulan baru. Kumpulan saat ini berhenti berfungsi segera setelah Anda melanjutkan.',
  'twoFactor.replace.confirm': 'Ganti',
  'twoFactor.replace.pending': 'Mengganti',
  'twoFactor.nopassword.title': 'Tetapkan kata sandi dahulu',
  'twoFactor.nopassword.body':
    'Dua faktor memerlukan kata sandi di akun ini. Halaman berikut meminta email dan mengirim tautan untuk menetapkannya. Menetapkan kata sandi mengeluarkan Anda dari semua sesi. Masuk lagi dan kembali ke sini.',
  'twoFactor.nopassword.action': 'Tetapkan kata sandi',
  'twoFactor.setup.pending': 'Memeriksa',
  'twoFactor.off.action': 'Nonaktifkan autentikasi dua faktor',
  'twoFactor.off.title': 'Nonaktifkan autentikasi dua faktor?',
  'twoFactor.off.body':
    'Siapa pun yang mengetahui kata sandi Anda dapat masuk tanpa kode.',
  'twoFactor.off.confirm': 'Nonaktifkan',
  'twoFactor.off.pending': 'Menonaktifkan',
  'twoFactor.off.cancel': 'Tetap aktifkan',
  'security.other.label': 'Keluar dari perangkat lain',
  'security.other.description':
    'Perangkat lain harus masuk lagi. Koneksi ditutup secara asinkron; browser tepercaya, Google, Apple, dan kunci sandi tetap tersedia.',
  'security.other.committed':
    'Perangkat lain telah keluar. Perangkat ini tetap masuk.',
  'security.other.refused':
    'Operasi ini tidak mengubah apa pun. Masuk lagi, lalu konfirmasi dalam lima menit.',
  'security.other.unknown':
    'Hasil belum diketahui. Periksa status sebelum memulai operasi lain.',
  'security.other.pending':
    'Sesi lain telah dicabut. Koneksi mungkin memerlukan waktu lebih lama untuk ditutup.',
  'security.other.check': 'Periksa status',
  'twoFactor.security.effect':
    'Perubahan ini mengeluarkan perangkat lain dan menghapus kepercayaan peramban sebelumnya. Perangkat ini menerima sesi baru.',
  'twoFactor.security.currentStep':
    'Gunakan kode autentikator saat ini. Tunggu kode baru jika kode tersebut sudah digunakan untuk perubahan keamanan.',
  'twoFactor.security.invalidProof':
    'Kode ini tidak valid atau sudah digunakan. Masukkan kode autentikator baru atau kode cadangan yang belum digunakan.',
  'twoFactor.security.replace': 'Ganti autentikator',
  'twoFactor.security.codesLost':
    'Perubahan selesai, tetapi kode cadangan baru tidak dapat ditampilkan lagi. Masuk kembali untuk memeriksa pengaturan.',
  'twoFactor.security.changed': 'Pengaturan keamanan Anda berubah.',
  'twoFactor.security.fresh':
    'Masuk kembali, lalu konfirmasikan perubahan keamanan ini dalam lima menit.',
  'twoFactor.security.expired':
    'Penyiapan ini kedaluwarsa. Mulai lagi; autentikator aktif Anda tidak berubah.',
  'twoFactor.security.stale':
    'Status keamanan Anda berubah. Muat ulang sebelum memulai perubahan lain.',
  'twoFactor.security.upgrade':
    'Segarkan halaman ini untuk menggunakan pemeriksaan keamanan terbaru.',
  'twoFactor.security.unavailable':
    'Perubahan keamanan tidak tersedia. Muat ulang untuk memeriksa lagi.',
  'workspace.delete.email.deleted': 'Ruang kerja dihapus',
  'workspace.delete.email.receipt':
    '{name} telah dihapus secara permanen. Akun Anda tetap aktif.',
  'workspace.delete.email.refused': 'Penghapusan ruang kerja ditolak',
  'workspace.delete.email.refusal': '{name} tidak dapat dihapus. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Penagihan tidak dapat diverifikasi. Silakan coba lagi.',
  'workspace.delete.email.live-subscription':
    'Langganan yang masih berlaku mencegah penghapusan.',
  'workspace.delete.email.has-other-members':
    'Masih ada anggota lain di ruang kerja ini.',
  'workspace.delete.email.footer': 'Anda meminta penghapusan ruang kerja ini.',

  'taxonomy.title': 'Kategori tempat',
  'taxonomy.description': 'Atur tempat di ruang kerja ini.',
  'taxonomy.addCategory': 'Tambah kategori',
  'taxonomy.readOnly':
    'Pemilik dan admin ruang kerja dapat mengelola kategori.',
  'taxonomy.empty': 'Belum ada kategori. Tempat dapat tetap tanpa kategori.',
  'taxonomy.placeCount': 'Tempat: {count}',
  'taxonomy.moveUp': 'Pindahkan {name} ke atas',
  'taxonomy.moveDown': 'Pindahkan {name} ke bawah',
  'taxonomy.rename': 'Ganti nama {name}',
  'taxonomy.delete': 'Hapus {name}',
  'taxonomy.deleteTitle': 'Hapus kategori {name}?',
  'taxonomy.deleteImpact': 'Tempat yang menjadi tanpa kategori: {count}.',
  'taxonomy.deletePreserves':
    'Tempat akan tetap disimpan. Jumlahnya dapat berubah saat orang lain mengedit. Tempat tersimpan yang memakai kategori ini juga menjadi tanpa kategori.',
  'taxonomy.loadFailed': 'Kategori tidak dapat dimuat. Coba lagi.',
  'taxonomy.unknownOutcome': 'Memeriksa apakah perubahan Anda tersimpan.',
  'taxonomy.reconcileFailed':
    'Status tersimpan tidak dapat dikonfirmasi. Muat ulang sebelum mencoba lagi.',
  'taxonomy.stale':
    'Kategori berubah saat Anda mengedit. Periksa daftar terbaru.',
  'taxonomy.permissionChanged':
    'Izin ruang kerja Anda berubah. Anda masih dapat melihat kategori.',
  'taxonomy.usage': '{used} dari {limit} slot kategori dan tag digunakan',
  'taxonomy.unlimited':
    'Slot kategori dan tag yang digunakan: {used}. Tanpa batas.',
  'taxonomy.limitReached':
    'Batas kategori dan tag tercapai. Hapus entri yang tidak digunakan sebelum menambah yang baru.',
  'taxonomy.moved': '{name} dipindahkan.',
  'taxonomy.saved': 'Kategori disimpan.',
  'taxonomy.deleted': 'Kategori dihapus. Tempat tetap disimpan.',
  'taxonomy.reload': 'Muat ulang',
  'taxonomy.review':
    'Periksa daftar terbaru sebelum mencoba lagi. Draf Anda tetap disimpan.',
  'taxonomy.colourInvalid': 'Masukkan warna heksadesimal, misalnya #3b82f6.',
  'taxonomy.categoryRemoved':
    'Kategori ini telah dihapus. Pilih kategori lain atau biarkan tempat tanpa kategori.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Buku panduan',
  'help.eyebrow': 'Buku panduan',
  'help.title': 'Menggunakan planned.travel',
  'help.description':
    'Bagaimana layar-layarnya saling terhubung, dengan bahasa sederhana.',
  'help.search.label': 'Cari artikel menurut judul',
  'help.search.placeholder': 'Cari menurut judul',
  'help.search.count': {
    other: '{count} artikel',
  },
  'help.search.clear': 'Hapus pencarian',
  'help.empty.title': 'Tidak ada yang cocok',
  'help.empty.body':
    'Coba kata yang lebih pendek, atau hapus pencarian untuk melihat semua artikel.',
  'help.contents': 'Daftar isi',
  'help.contents.label': 'Daftar isi buku panduan',
  'help.next': 'Berikutnya: {title}',
  'help.anchor.copy': 'Salin tautan ke {section}',
  'help.anchor.copied': 'Tautan disalin',
  'help.anchor.failed':
    'Tautan tidak dapat disalin. Bilah alamat sekarang mengarah ke bagian ini.',
  'help.notFound.title': 'Artikel itu tidak ada',
  'help.notFound.body':
    'Tautannya mungkin sudah lama atau salah ketik. Daftar terbaru ada di buku panduan.',
  'help.notFound.back': 'Kembali ke buku panduan',
  'help.error': 'Buku panduan tidak berhasil dimuat',
  'help.article.getting-started.title': 'Memulai',
  'help.article.getting-started.summary':
    'Ruang kerja Anda, perjalanan pertama Anda, dan letak semuanya.',
  'help.article.getting-started.intro':
    'planned.travel menyimpan perjalanan di satu tempat: hari-harinya, reservasi, barang bawaan, dan uangnya.',
  'help.article.getting-started.workspace.heading':
    'Ruang kerja dan perjalanan Anda',
  'help.article.getting-started.workspace.body':
    'Semua yang Anda rencanakan berada di ruang kerja, dan setiap perjalanan milik tepat satu ruang kerja. Perjalanan baru hanya terlihat oleh anggotanya sampai visibilitasnya diubah.',
  'help.article.getting-started.workspace.switch':
    'Anda bekerja di satu ruang kerja pada satu waktu. Menu akun mencantumkan ruang kerja yang Anda ikuti, jadi Anda bisa berpindah di antaranya atau membuat yang baru.',
  'help.article.getting-started.trip.heading': 'Memulai perjalanan',
  'help.article.getting-started.trip.open.title': 'Buka perjalanan Anda',
  'help.article.getting-started.trip.open.detail':
    'Pilih Perjalanan saya di navigasi, lalu Semua perjalanan. Jika Anda belum punya perjalanan, layar pertama menawarkan untuk memulainya.',
  'help.article.getting-started.trip.new.title': 'Pilih Perjalanan baru',
  'help.article.getting-started.trip.new.detail':
    'Beri nama perjalanan. Hanya itu yang diperlukan: tujuan, tanggal, dan mata uang anggaran bisa menyusul.',
  'help.article.getting-started.trip.create.title': 'Buat perjalanannya',
  'help.article.getting-started.trip.create.detail':
    'Pilih Buat perjalanan. Jika Anda mengisi tanggal, rencana per harinya disusun dari tanggal tersebut.',
  'help.article.getting-started.trip.undated.title': 'Belum ada tanggal?',
  'help.article.getting-started.trip.undated.body':
    'Perjalanan tanpa tanggal tetap memiliki hari bernomor, jadi Anda bisa mulai merencanakan sebelum memesan apa pun.',
  'help.article.getting-started.around.heading': 'Mengenal tata letak',
  'help.article.getting-started.around.body':
    'Empat bagian selalu ada di navigasi, di bagian atas pada layar lebar dan di bagian bawah pada ponsel:',
  'help.article.getting-started.around.trips':
    'Perjalanan saya: apa yang akan datang dan setiap perjalanan yang sedang Anda rencanakan.',
  'help.article.getting-started.around.vacay':
    'Liburan: hari-hari saat Anda pergi, disandingkan dengan hari orang lain.',
  'help.article.getting-started.around.atlas':
    'Peta dunia: peta negara-negara yang pernah Anda kunjungi.',
  'help.article.getting-started.around.journey':
    'Jurnal: catatan perjalanan yang disusun dari perjalanan Anda.',
  'help.article.getting-started.around.tabs':
    'Di dalam perjalanan, tabnya adalah Rencana, Transportasi, Pesan, Daftar, Biaya, Berkas, dan Bersama.',
  'help.article.getting-started.around.menu':
    'Menu akun, di balik foto Anda, berisi Pengaturan, Paket dan tagihan, serta buku panduan ini.',
  'help.article.getting-started.next.heading': 'Langkah selanjutnya',
  'help.article.getting-started.next.trips.label': 'Perjalanan Anda',
  'help.article.getting-started.next.trips.description':
    'Lihat semua perjalanan, atau mulai yang baru.',
  'help.article.getting-started.next.settings.label': 'Pengaturan',
  'help.article.getting-started.next.settings.description':
    'Profil, bahasa, tampilan, dan notifikasi Anda.',
  'help.article.planning-a-trip-day-by-day.title':
    'Merencanakan perjalanan hari demi hari',
  'help.article.planning-a-trip-day-by-day.summary':
    'Tambahkan tempat, beri harinya, dan simpan catatan serta perjalanan di sampingnya.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Tab Rencana pada sebuah perjalanan menyajikannya satu hari demi satu hari, di samping peta dan panel berisi tempat yang sudah Anda kumpulkan.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Hari dan perhentian',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Setiap hari memuat satu daftar sesuai urutan yang akan Anda ikuti: perhentian, catatan, dan perjalanan. Perhentian adalah tempat yang sudah Anda masukkan ke suatu hari.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Tempat tanpa hari menunggu di panel Tempat sampai Anda memberinya hari.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Siapa yang bisa mengubah rencana',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Pemilik dan editor perjalanan bisa mengubahnya. Orang lain hanya bisa membacanya, dan perjalanan yang diarsipkan hanya bisa dibaca.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Menambahkan tempat',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Pilih Tambahkan tempat',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Formulir untuk tempat baru akan terbuka.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Beri nama',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Nama saja sudah cukup untuk memulai. Posisinya bisa diatur nanti.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Pilih hari, atau biarkan belum dijadwalkan',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Jika diberi hari, tempat itu menjadi perhentian di hari tersebut. Tanpa hari, ia tetap di panel Tempat.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Jika ingin memulai dari peta, buka menu di samping Tambahkan tempat, pilih Letakkan di peta, lalu pilih titiknya.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Memindahkan antarhari',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Seret perhentian atau catatan pada pegangannya untuk mengubah urutan atau memindahkannya ke hari lain. Menu perhentian juga menyediakan Pindahkan ke hari lain dan Kembali ke belum dijadwalkan.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Sebuah tempat hanya bisa muncul sekali dalam satu hari, dan catatan selalu milik suatu hari.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Saat fokus berada pada pegangan pengurutan: angkat itemnya, pindahkan dengan tombol panah, lalu tekan lagi untuk meletakkannya. Escape mengembalikannya.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Perhentian dengan waktu',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Jika posisi baru bertentangan dengan waktu pada suatu item, Anda akan ditanya dulu. Memindahkannya akan menghapus waktunya.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Catatan',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Pilih Tambahkan catatan pada suatu hari untuk apa pun yang bukan tempat, misalnya pengingat untuk mengambil tiket.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Satu baris catatan itulah yang ditampilkan pada hari tersebut. Anda bisa menambahkan rincian lebih panjang, waktu, dan ikon.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reservasi dan transportasi dalam sehari',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Pilih suatu hari untuk melihat penginapan, catatan, dan reservasinya sekaligus. Anda bisa menambahkan penginapan dari sana.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Perjalanan yang Anda tambahkan di tab Transportasi muncul pada hari berlangsungnya. Hari sebuah perjalanan berasal dari tanggalnya, jadi ubah tanggalnya di tab tersebut.',
  'help.article.getting-started.next.planning.label':
    'Merencanakan perjalanan hari demi hari',
  'help.article.getting-started.next.planning.description':
    'Tambahkan tempat, urutkan hari Anda, dan simpan catatan.',
  'help.article.money-and-who-owes-what.title': 'Uang dan siapa berutang apa',
  'help.article.money-and-who-owes-what.summary':
    'Catat biaya perjalanan, bagi, dan lihat siapa berutang kepada siapa.',
  'help.article.money-and-who-owes-what.intro':
    'Buka perjalanan dan pilih Biaya. Di sana tercantum pengeluaran perjalanan, beserta utang dan piutang setiap orang.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Mencatat pengeluaran',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Pilih Tambah pengeluaran',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Tombolnya ada di bagian atas tab Biaya.',
  'help.article.money-and-who-owes-what.expense.what.title': 'Tulis untuk apa',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Beri nama dan jumlah. Anda juga bisa mengatur kategori dan tanggal, serta menambahkan catatan.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Pilih siapa yang membayar',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Dibayar oleh awalnya berisi Belum ada. Pilih orang yang membayar agar yang lain berutang kepadanya, lalu pilih Tambah pengeluaran.',
  'help.article.money-and-who-owes-what.expense.change':
    'Anda bisa mengedit atau menghapus pengeluaran dari barisnya. Penghapusan tidak bisa dibatalkan.',
  'help.article.money-and-who-owes-what.split.heading': 'Membaginya',
  'help.article.money-and-who-owes-what.split.body':
    'Pengeluaran baru dibagi rata di antara semua orang dalam perjalanan. Hilangkan centang pada orang yang tidak terkait, atau pilih cara pembagian lain.',
  'help.article.money-and-who-owes-what.split.equal':
    'Rata: setiap orang yang disertakan membayar sama besar.',
  'help.article.money-and-who-owes-what.split.exact':
    'Tepat: Anda mengetik utang setiap orang, dan jumlahnya harus sama dengan total.',
  'help.article.money-and-who-owes-what.split.shares':
    'Bagian: Anda memberi bobot, misalnya 2 bagian untuk pasangan dan 1 untuk setiap orang lain.',
  'help.article.money-and-who-owes-what.split.percent':
    'Persen: Anda memberi persentase kepada setiap orang, dan totalnya harus 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Mata uang',
  'help.article.money-and-who-owes-what.currency.budget':
    'Setiap perjalanan punya mata uang anggaran yang dipilih saat perjalanan dibuat. Total dan saldo memakai mata uang itu.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Jika Anda membayar dalam mata uang lain, pilih di pengeluaran dan masukkan nilainya dalam mata uang anggaran sesuai rekening koran Anda. Kedua jumlah disimpan, dan kurs di antaranya tidak berubah saat kurs pasar berubah. Jika perjalanan sudah punya kurs untuk mata uang itu, formulir menyarankan jumlah yang bisa Anda ubah.',
  'help.article.money-and-who-owes-what.currency.display':
    'Mata uang tampilan menambahkan angka kedua, perkiraan, dalam mata uang pilihan Anda, hanya untuk Anda. Angka tanpa kurs yang tercatat ditandai Belum dikonversi.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Mengubah mata uang anggaran',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Hanya pemilik perjalanan yang bisa melakukannya, dari tab Biaya. Pemilik mengonfirmasi satu kurs, lalu total dan saldo dikonversi dengan kurs itu.',
  'help.article.money-and-who-owes-what.settle.heading': 'Menyelesaikan utang',
  'help.article.money-and-who-owes-what.settle.body':
    'Penyelesaian menyarankan siapa membayar siapa agar semua impas. Saldo menunjukkan posisi setiap orang.',
  'help.article.money-and-who-owes-what.settle.record':
    'Setelah seseorang membayar, pilih Selesaikan di samping saran, periksa rinciannya, dan catat pembayarannya. Untuk pembayaran lain, pilih Tambah pembayaran.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Pembayaran tidak bisa diedit. Jika salah, hapus lalu catat lagi.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Tidak ada uang yang berpindah',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Mencatat pembayaran hanya memperbarui saldo. Anda sendiri yang mengirim uangnya, misalnya lewat transfer bank atau tunai.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Siapa yang bisa mengubah biaya',
  'help.article.money-and-who-owes-what.roles.write':
    'Pemilik dan editor perjalanan bisa menambah, mengedit, dan menghapus pengeluaran serta mencatat pembayaran.',
  'help.article.money-and-who-owes-what.roles.read':
    'Pelihat, dan anggota ruang kerja yang bisa melihat perjalanan tanpa ikut di dalamnya, bisa membaca biaya tetapi tidak mengubahnya. Pada perjalanan yang diarsipkan, tidak ada yang bisa mengubahnya sampai dipulihkan.',
  'help.article.getting-started.next.money.label':
    'Uang dan siapa berutang apa',
  'help.article.getting-started.next.money.description':
    'Catat biaya, bagi, dan selesaikan utang.',
  'help.article.packing-lists.title': 'Daftar berkemas',
  'help.article.packing-lists.summary':
    'Buat daftar berkemas dan daftar tugas, centang, dan salin perjalanan.',
  'help.article.packing-lists.intro':
    'Buka perjalanan lalu pilih Daftar. Daftar berkemas dan daftar tugas perjalanan ada di sana.',
  'help.article.packing-lists.packs.heading': 'Berkemas dan daftar tugas',
  'help.article.packing-lists.packs.add.title': 'Pilih Daftar baru',
  'help.article.packing-lists.packs.add.detail':
    'Tombolnya ada di bagian atas tab Daftar.',
  'help.article.packing-lists.packs.shape.title': 'Tentukan kegunaan daftar',
  'help.article.packing-lists.packs.shape.detail':
    'Beri nama dan pilih jenisnya: Berkemas, Daftar tugas, Belanja, atau Dokumen. Di Milik, biarkan Semua orang di perjalanan atau pilih satu orang.',
  'help.article.packing-lists.packs.items.title': 'Tambahkan isinya',
  'help.article.packing-lists.packs.items.detail':
    'Ketik satu item di kolom di bawah daftar lalu tekan Enter. Tombol di samping kolom membuka formulir lengkap, tempat Anda bisa mengisi berat, grup, atau penanggung jawab.',
  'help.article.packing-lists.packs.groups':
    'Pilih Tambah grup untuk menaruh item di bawah judul seperti Pakaian. Daftar berkemas yang kosong juga menawarkan Tambahkan set awal, berisi barang umum untuk memulai.',
  'help.article.packing-lists.packs.templates':
    'Untuk memakai daftar lagi, pilih Simpan sebagai templat di menunya. Semua orang di ruang kerja Anda dapat melihat templat itu, dan Dari templat menambahkan daftar baru darinya ke perjalanan.',
  'help.article.packing-lists.packs.roles.title':
    'Siapa yang bisa mengubah daftar',
  'help.article.packing-lists.packs.roles.body':
    'Pemilik dan editor perjalanan dapat mengubah daftar. Orang lain yang dapat melihat perjalanan bisa membacanya. Pada perjalanan yang diarsipkan, tak seorang pun dapat mengubahnya sampai dipulihkan.',
  'help.article.packing-lists.ticking.heading': 'Mencentang',
  'help.article.packing-lists.ticking.body':
    'Centang kotak di samping item saat sudah dikemas atau selesai. Semua orang yang membuka daftar melihat centang yang sama, dan bilah kemajuan ikut bergerak.',
  'help.article.packing-lists.ticking.filters':
    'Masih harus dikerjakan dan Selesai menyaring item menurut centangnya. Bersama menampilkan daftar untuk semua orang di perjalanan, dan Milikku menampilkan milik Anda.',
  'help.article.packing-lists.ticking.all':
    'Menu daftar berisi Centang semua, Lepas semua centang, dan Setel ulang untuk perjalanan berikutnya, yang mempertahankan item dan menghapus centangnya.',
  'help.article.packing-lists.copy.heading': 'Menyalin perjalanan',
  'help.article.packing-lists.copy.body':
    'Di Perjalanan saya, buka menu perjalanan lalu pilih Salin. Beri nama salinan, atur tanggalnya atau pilih Salin tanpa tanggal, lalu pilih Salin perjalanan. Siapa pun yang dapat melihat perjalanan bisa menyalinnya, dan salinan itu menjadi miliknya.',
  'help.article.packing-lists.copy.carries':
    'Hari, tempat, catatan, dan daftar ikut disalin, kecuali daftar tugas. Daftar salinan tiba tanpa centang dan tanpa orang yang ditugaskan.',
  'help.article.packing-lists.copy.stays.title': 'Yang tidak ikut',
  'help.article.packing-lists.copy.stays.body':
    'Reservasi, transportasi, penginapan, pengeluaran, berkas, dan orang-orang di perjalanan tidak disalin.',
  'help.article.getting-started.next.packing.label': 'Daftar berkemas',
  'help.article.getting-started.next.packing.description':
    'Berkemas, centang, dan salin perjalanan.',
  'help.article.sharing-a-trip.title': 'Membagikan perjalanan',
  'help.article.sharing-a-trip.summary':
    'Tambahkan orang ke perjalanan, pilih apa yang bisa mereka lakukan, dan tentukan siapa yang bisa melihatnya.',
  'help.article.sharing-a-trip.intro':
    'Bagikan, di bagian atas perjalanan, membuka layar Orang. Layar itu menunjukkan siapa yang ikut dan siapa yang bisa menemukan perjalanan.',
  'help.article.sharing-a-trip.members.heading':
    'Anggota perjalanan dan perannya',
  'help.article.sharing-a-trip.members.body':
    'Anggota perjalanan adalah orang yang memiliki akun dan ikut dalam perjalanan. Setiap anggota punya satu peran.',
  'help.article.sharing-a-trip.members.owner':
    'Pemilik: bisa melakukan semua yang bisa dilakukan penyunting, dan juga mengubah detail perjalanan, mengarsipkan atau menghapusnya, serta mengelola orang-orangnya.',
  'help.article.sharing-a-trip.members.editor':
    'Bisa mengedit: mengubah rencana dan biaya, serta ikut dalam percakapan, catatan, dan jajak pendapat perjalanan.',
  'help.article.sharing-a-trip.members.viewer':
    'Bisa melihat: membaca perjalanan, termasuk biaya dan percakapannya, tetapi tidak mengubah apa pun.',
  'help.article.sharing-a-trip.members.add':
    'Untuk menambahkan seseorang, pemilik membuka Tambahkan orang, mencari orang di ruang kerja, memilih peran di Bergabung sebagai, lalu memilih Tambahkan ke perjalanan.',
  'help.article.sharing-a-trip.members.change':
    'Pemilik bisa mengubah peran anggota atau mengeluarkannya dari daftar. Satu perjalanan bisa punya beberapa pemilik.',
  'help.article.sharing-a-trip.members.link':
    'Pemilik juga bisa membuat tautan undangan. Orang di ruang kerja yang membukanya bisa bergabung untuk melihat atau mengedit, tidak pernah sebagai pemilik. Jika tautan diganti atau dimatikan, salinan yang sudah dikirim tidak berfungsi lagi.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Orang di luar ruang kerja',
  'help.article.sharing-a-trip.members.workspace.body':
    'Hanya orang di ruang kerja Anda yang bisa menjadi anggota perjalanan. Pemilik atau admin ruang kerja harus mengundang orang baru dari Pengaturan terlebih dahulu.',
  'help.article.sharing-a-trip.guests.heading': 'Tamu',
  'help.article.sharing-a-trip.guests.body':
    'Tamu adalah orang yang bepergian bersama Anda dan tidak punya akun. Tamu hanya sebuah nama: ia tidak bisa masuk dan tidak menerima notifikasi.',
  'help.article.sharing-a-trip.guests.add':
    'Untuk menambahkannya, pemilik mengetik nama di Bepergian bersamamu, lalu memilih Tambah tamu. Dua tamu dalam satu perjalanan tidak boleh bernama sama, dan satu perjalanan menampung hingga 50 tamu.',
  'help.article.sharing-a-trip.guests.manage':
    'Pemilik bisa mengganti nama atau menghapus tamu. Jika orang itu kemudian bergabung sebagai anggota, pemilik bisa menggabungkan tamu ke anggota tersebut. Tindakan ini tidak bisa dibatalkan.',
  'help.article.sharing-a-trip.visibility.heading':
    'Siapa yang bisa melihat perjalanan',
  'help.article.sharing-a-trip.visibility.private':
    'Perjalanan baru bersifat pribadi: hanya anggotanya yang bisa melihatnya.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Di Siapa yang bisa menemukan perjalanan ini, pemilik bisa menyalakan Terlihat oleh semua orang di ruang kerja. Semua orang di sana lalu bisa membuka dan membacanya, tetapi hanya pemilik dan penyunting yang bisa mengubah rencana.',
  'help.article.sharing-a-trip.leaving.heading': 'Keluar dari perjalanan',
  'help.article.sharing-a-trip.leaving.body':
    'Setiap anggota bisa keluar: di layar Orang, pilih Keluar dari perjalanan ini di sebelah nama Anda, lalu konfirmasi.',
  'help.article.sharing-a-trip.leaving.private':
    'Yang Anda tambahkan tetap ada di perjalanan. Anda tidak bisa lagi membuka perjalanan pribadi kecuali ditambahkan kembali. Jika perjalanan terlihat oleh ruang kerja, Anda masih bisa membacanya.',
  'help.article.sharing-a-trip.leaving.costs':
    'Keluar tidak menghapus bagian Anda dalam biaya: porsi Anda tetap disimpan, dan uang yang belum dilunasi tetap ada di saldo.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Pemilik terakhir',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Perjalanan selalu memiliki setidaknya satu pemilik. Jika Anda satu-satunya, jadikan orang lain pemilik terlebih dahulu.',
  'help.article.getting-started.next.sharing.label': 'Membagikan perjalanan',
  'help.article.getting-started.next.sharing.description':
    'Tambahkan orang, beri peran, dan pilih siapa yang melihat perjalanan.',
  'help.article.your-account-and-security.title': 'Akun dan keamanan Anda',
  'help.article.your-account-and-security.summary':
    'Profil, tampilan dan notifikasi, masuk, serta ruang kerja Anda.',
  'help.article.your-account-and-security.intro':
    '“Pengaturan” di menu akun memuat pilihan untuk akun dan ruang kerja Anda.',
  'help.article.your-account-and-security.profile.heading': 'Profil Anda',
  'help.article.your-account-and-security.profile.body':
    '“Profil” menampilkan nama, alamat email, dan peran Anda di ruang kerja. Nama dan email berasal dari akun yang Anda pakai untuk masuk.',
  'help.article.your-account-and-security.profile.regional':
    'Di “Tanggal, uang dan satuan” Anda dapat memilih zona waktu, mata uang, format tanggal, hari pertama minggu, dan satuan jarak sendiri. Yang dibiarkan pada bawaan mengikuti ruang kerja. Pilih “Simpan perubahan” untuk menyimpan pilihan Anda.',
  'help.article.your-account-and-security.preferences.heading':
    'Bahasa, tampilan, dan notifikasi',
  'help.article.your-account-and-security.preferences.language':
    'Di “Bahasa”, pilih bahasa yang Anda pakai untuk membaca produk. Pilihan ini hanya berlaku untuk Anda, di setiap perangkat tempat Anda masuk. “Ikuti ruang kerja” mengembalikan Anda ke bahasa ruang kerja.',
  'help.article.your-account-and-security.preferences.appearance':
    'Di “Tampilan” Anda dapat:',
  'help.article.your-account-and-security.preferences.theme':
    'Memilih tema “Terang”, “Gelap”, atau “Sistem”. “Sistem” mengikuti perangkat Anda.',
  'help.article.your-account-and-security.preferences.layout':
    'Menyalakan “Tata letak lebar” untuk memakai seluruh lebar aplikasi. Hanya disimpan di peramban ini.',
  'help.article.your-account-and-security.preferences.motion':
    'Menyalakan “Kurangi gerak” untuk meredam animasi.',
  'help.article.your-account-and-security.preferences.map':
    'Memilih peta untuk perencana dan atlas di “Gaya peta”.',
  'help.article.your-account-and-security.preferences.codes':
    'Menyalakan “Sembunyikan kode konfirmasi sampai saya memintanya” agar kode konfirmasi pada reservasi dan transportasi tetap tersembunyi sampai Anda mengklik atau mengetuk salah satunya.',
  'help.article.your-account-and-security.preferences.notifications':
    'Di “Notifikasi”, setiap jenis peristiwa memiliki sakelarnya sendiri, termasuk “Aplikasi” dan “Surel”. Sakelar ini hanya berlaku untuk Anda: mematikannya mengubah apa yang diberitahukan kepada Anda, bukan apa yang terjadi.',
  'help.article.your-account-and-security.security.heading':
    'Masuk dan keamanan',
  'help.article.your-account-and-security.security.body':
    '“Keamanan” menunjukkan apakah email Anda sudah diverifikasi dan bagaimana Anda masuk.',
  'help.article.your-account-and-security.security.password':
    'Untuk membuat kata sandi baru, pilih “Ubah kata sandi”, lalu “Minta tautan baru”. Anda dikirimi tautan lewat email yang hanya berlaku sekali dan kedaluwarsa dalam satu jam.',
  'help.article.your-account-and-security.security.two-factor':
    '“Autentikasi dua langkah” meminta kode dari aplikasi autentikator saat Anda masuk dengan email dan kata sandi. Pilih “Aktifkan”, konfirmasi kata sandi, tambahkan kunci penyiapan ke aplikasi, lalu masukkan kode yang ditampilkan.',
  'help.article.your-account-and-security.security.passkeys':
    'Di “Kelola kunci sandi” Anda menambah, mengganti nama, dan menghapus kunci sandi, sehingga bisa masuk dengan sidik jari, wajah, atau kunci keamanan.',
  'help.article.your-account-and-security.security.backup.title':
    'Simpan kode cadangan Anda',
  'help.article.your-account-and-security.security.backup.body':
    'Saat menyalakan verifikasi dua langkah, Anda mendapat kode cadangan yang hanya ditampilkan saat itu. Setiap kode berlaku sekali jika Anda tidak bisa memakai aplikasi autentikator.',
  'help.article.your-account-and-security.security.sessions':
    '“Keluar” mengakhiri sesi di peramban yang Anda pakai, sementara perangkat lain tetap masuk. Untuk mengakhirinya, pilih “Keluar dari perangkat lain” bila tersedia.',
  'help.article.your-account-and-security.workspace.heading':
    'Ruang kerja Anda',
  'help.article.your-account-and-security.workspace.body':
    'Setiap ruang kerja memiliki perjalanan, tempat, dan orangnya sendiri. Jika Anda tergabung di lebih dari satu, beralihlah lewat menu akun.',
  'help.article.your-account-and-security.workspace.settings':
    '“Ruang kerja” di “Pengaturan” menampilkan anggota dan perannya, kursi terpakai, dan undangan yang masih menunggu. Di “Setelan bersama”, pemilik atau admin ruang kerja menetapkan mata uang, bahasa, zona waktu, format tanggal, hari pertama minggu, dan satuan jarak awal bagi anggota.',
  'help.article.your-account-and-security.workspace.invite':
    'Untuk mengundang seseorang, pemilik atau admin membuka “Administrator” di menu akun, lalu “Anggota”.',
  'help.article.your-account-and-security.workspace.leave':
    'Untuk keluar, pilih “Keluar dari ruang kerja” di samping nama Anda dalam daftar anggota, lalu konfirmasi. Anda kehilangan akses ke ruang kerja. Akun Anda tetap ada, begitu juga perjalanan dan catatan biaya ruang kerja.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Pemilik terakhir',
  'help.article.your-account-and-security.workspace.owner.body':
    'Ruang kerja selalu memiliki setidaknya satu pemilik. Jika Anda satu-satunya, Anda tidak bisa keluar.',
  'help.article.getting-started.next.account.label': 'Akun dan keamanan Anda',
  'help.article.getting-started.next.account.description':
    'Atur bahasa dan tema, kelola cara masuk, dan lihat ruang kerja Anda.',
  'help.article.keyboard-shortcuts.title': 'Pintasan keyboard',
  'help.article.keyboard-shortcuts.summary':
    'Tombol yang berfungsi saat Anda menulis di percakapan, memindahkan item di perencana, serta memakai peta dan daftarnya.',
  'help.article.keyboard-shortcuts.intro':
    'Inilah semua pintasan keyboard produk ini. Tidak ada yang berlaku di mana-mana: masing-masing hanya berlaku di tempat yang dijelaskan.',
  'help.article.keyboard-shortcuts.conv.heading': 'Menulis di percakapan',
  'help.article.keyboard-shortcuts.conv.body':
    'Di kotak pesan percakapan, pada perangkat dengan mouse atau trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Mengirim pesan.',
  'help.article.keyboard-shortcuts.conv.line': 'Menambahkan baris baru.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Membatalkan saat Anda mengedit pesan atau membalas pesan.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Di layar sentuh, Enter menambahkan baris. Gunakan tombol kirim untuk mengirim.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Memindahkan item di perencana',
  'help.article.keyboard-shortcuts.planner.body':
    'Setiap pemberhentian, catatan, dan transportasi pada satu hari punya gagang pengurut ulang. Dengan gagang terfokus:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Mengangkat item dan, selama dipegang, menjatuhkannya di hari tempat item berada. Enter melakukan hal yang sama.',
  'help.article.keyboard-shortcuts.planner.move':
    'Memindahkan item yang dipegang naik dan turun di itinerari dan antarhari.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Mengembalikan item yang dipegang ke tempat semula.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Saat tidak ada yang dipegang, pertama menghentikan penempatan pin di peta, lalu menghapus pilihan.',
  'help.article.keyboard-shortcuts.map.heading': 'Peta dan daftarnya',
  'help.article.keyboard-shortcuts.map.list':
    'Di atlas, daftar negara adalah satu perhentian untuk tombol Tab. Dengan sebuah negara di daftar terfokus:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Bergerak naik dan turun di daftar, satu negara setiap kali.',
  'help.article.keyboard-shortcuts.map.page':
    'Naik lima negara. Page Down turun lima.',
  'help.article.keyboard-shortcuts.map.home':
    'Ke negara pertama. End ke negara terakhir.',
  'help.article.keyboard-shortcuts.map.type':
    'Mengetik awal nama negara melompat ke negara itu.',
  'help.article.keyboard-shortcuts.map.bars':
    'Filter kategori di atas peta dan kontrol peta adalah bilah alat. Dengan sebuah tombol di salah satunya terfokus:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Berpindah antartombol: sepanjang filter, atau naik dan turun di kontrol.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Ke tombol pertama. End ke tombol terakhir.',
  'help.article.getting-started.next.shortcuts.label': 'Pintasan keyboard',
  'help.article.getting-started.next.shortcuts.description':
    'Lihat tombol mana yang menulis, memindahkan, dan menelusuri untuk Anda.',
  'help.article.plans-and-billing.title': 'Paket dan penagihan',
  'help.article.plans-and-billing.summary':
    'Baca paket dan batas ruang kerja, ganti paket, dan kelola pembayaran.',
  'help.article.plans-and-billing.intro':
    'Paket milik ruang kerja, bukan milik seseorang. Semuanya ada di layar “Tagihan” di Pengaturan.',
  'help.article.plans-and-billing.read.heading': 'Membaca paket dan batasnya',
  'help.article.plans-and-billing.read.body':
    'Bagian atas layar menyebut paket saat ini dan apakah diperpanjang atau berakhir. Di bawahnya, penggunaan menunjukkan berapa banyak tiap batas yang sudah dipakai ruang kerja: anggota, perjalanan, penyimpanan, dan tempat.',
  'help.article.plans-and-billing.read.live':
    'Penggunaan dihitung langsung dan mengikuti paket yang berlaku sekarang. Sebuah meter memberi tahu saat batasnya habis dan saat paket tidak punya batas.',
  'help.article.plans-and-billing.read.role.title':
    'Hanya pemilik dan admin yang dapat mengubah',
  'help.article.plans-and-billing.read.role.body':
    'Jika kamu anggota ruang kerja, kamu bisa membaca layar “Tagihan” tetapi tidak bisa mengubahnya.',
  'help.article.plans-and-billing.change.heading': 'Mengganti paket',
  'help.article.plans-and-billing.change.interval.title':
    'Pilih bulanan atau tahunan',
  'help.article.plans-and-billing.change.interval.detail':
    'Gunakan sakelar “Selang penagihan” di atas paket.',
  'help.article.plans-and-billing.change.members.title': 'Tetapkan anggota',
  'help.article.plans-and-billing.change.members.detail':
    'Pada paket yang ditagih per anggota, pilih jumlah anggota lebih dulu. Jumlahnya tidak boleh kurang dari orang yang sudah ada di ruang kerja.',
  'help.article.plans-and-billing.change.choose.title': 'Pilih paket',
  'help.article.plans-and-billing.change.choose.detail':
    'Tekan tombol pada paket yang kamu mau. Tergantung perubahannya, kamu menuju Polar untuk membayar, atau perubahan diterapkan dan kamu kembali ke sini.',
  'help.article.plans-and-billing.change.confirm':
    'Layar lalu mengonfirmasi paket baru, atau menyebut perubahan dijadwalkan beserta tanggal berlakunya. Jika masih menunggu, gunakan “Segarkan”.',
  'help.article.plans-and-billing.change.code':
    'Punya kode promosi? Buka “Punya kode promo?” di atas paket dan masukkan. Berlaku mulai perpanjangan berikutnya.',
  'help.article.plans-and-billing.pay.heading': 'Mengelola pembayaran',
  'help.article.plans-and-billing.pay.body':
    '“Kelola penagihan” membuka portal penagihan Polar, penyedia pembayaran kami. Kartu, alamat penagihan, dan tanda terima dikelola di sana, begitu juga pembatalan.',
  'help.article.plans-and-billing.pay.none':
    'Sebelum ruang kerja memilih paket berbayar, belum ada profil penagihan dan “Kelola penagihan” nonaktif. Memilih paket berbayar membuatnya.',
  'help.article.plans-and-billing.pay.orders':
    '“Pesanan”, di bagian bawah layar, mencantumkan pesanan ruang kerja, terbaru lebih dulu.',
  'help.article.plans-and-billing.pay.failed':
    'Jika pembayaran terakhir tidak berhasil, blok paket di atas memberi tahu. Perbarui kartumu di portal.',
  'help.article.getting-started.next.billing.label': 'Paket dan penagihan',
  'help.article.getting-started.next.billing.description':
    'Baca paket dan batas, ganti paket, dan kelola pembayaran.',
} satisfies TranslationOf<typeof En>

export default messages
