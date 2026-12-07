import type { Post, ServiceItem, Inquiry, SiteConfig, UserProfile, WakafProgram } from '../types';

// Foto Resmi Unit PAUDQu GMQ
import paud1 from '../assets/paud/GMQ-Paud-01.jpg';
import paud2 from '../assets/paud/GMQ-Paud-02.jpg';
import paud3 from '../assets/paud/GMQ-Paud-03.jpg';
import paud4 from '../assets/paud/GMQ-Paud-04.jpg';
import paud5 from '../assets/paud/GMQ-Paud-05.jpg';

// Foto Resmi Unit SDQu GMQ
import sdqu1 from '../assets/sdqu/GMQ-SDQU-01.jpeg';
import sdqu4 from '../assets/sdqu/GMQ-SDQU-04.jpg';
import sdqu5 from '../assets/sdqu/GMQ-SDQU-05.jpg';
import sdqu7 from '../assets/sdqu/GMQ-SDQU-07.jpg';
import sdqu8 from '../assets/sdqu/GMQ-SDQU-08.jpg';

// Foto Resmi Unit RTQ GMQ
import rtq1 from '../assets/rtq/GMQ-RTQ-01.jpg';
import rtq2 from '../assets/rtq/GMQ-RTQ-02.jpg';
import rtq3 from '../assets/rtq/GMQ-RTQ-03.jpg';
import rtq4 from '../assets/rtq/GMQ-RTQ-04.jpg';
import rtq8 from '../assets/rtq/GMQ-RTQ-08.jpg';

// Foto Resmi Unit Majelis Ta'lim Al-Qur'an (MTQ GMQ)
import mtq1 from '../assets/majlis_taklim/GMQ-MTQ-01.jpg';
import mtq2 from '../assets/majlis_taklim/GMQ-MTQ-02.jpg';
import mtq3 from '../assets/majlis_taklim/GMQ-MTQ-03.jpg';
import mtq4 from '../assets/majlis_taklim/GMQ-MTQ-04.jpg';
import mtqMain from '../assets/majlis_taklim/MTQ.jpg';

// Foto Resmi Unit Klinik Al-Qur'an (KLINIKQu GMQ)
import klinik1 from '../assets/klinikqu/GMQ-KlinikQu-01.jpg';
import klinik2 from '../assets/klinikqu/IMG-20261125-WA0048.jpg';
import klinik3 from '../assets/klinikqu/IMG-20261125-WA0049.jpg';
import klinik4 from '../assets/klinikqu/IMG-20261125-WA0050.jpg';

// Foto Resmi Unit GMQ Travel & Lembaga Wakaf GMQ
import travel0 from '../assets/travel/Rihlah_Cirebon_2026_0.jpg';
import travel1 from '../assets/travel/Rihlah_Cirebon_2026_1.jpg';
import travel2 from '../assets/travel/Rihlah_Cirebon_2026_2.jpg';
import wakafLahan1 from '../assets/wakaf/aset-wakaf-1.jpg';
import wakafLahan2 from '../assets/wakaf/aset-wakaf-2.jpg';
import wakafMushaf from '../assets/wakaf/wakaf-mushaf.jpg';

// Foto Resmi Wisuda III GMQ (Maret 2026)
import fotoUtamaWisuda from '../assets/wisuda-3-gmq-2026/foto_utama_wisuda.jpg';

const wisudaModules = import.meta.glob('../assets/wisuda-3-gmq-2026/*.{jpg,jpeg,png}', {
  eager: true,
  import: 'default'
}) as Record<string, string>;

export const wisudaGalleryPhotos: string[] = [
  fotoUtamaWisuda,
  ...Object.entries(wisudaModules)
    .filter(([path]) => !path.endsWith('foto_utama_wisuda.jpg'))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url)
];

export const initialSiteConfig: SiteConfig = {
  site_name: "Yayasan Griya Mahir Al-Qur'an (YGMQ)",
  tagline: "Membina Generasi Qur'ani yang Berkarakter, Mahir Membaca, Menghafal, dan Mengamalkan Al-Qur'an",
  description: "Lembaga pendidikan, dakwah, dan pemberdayaan Al-Qur'an yang menaungi PAUDQu, SDQu, Rumah Tahfidz (RTQ), Majelis Ta'lim (MTQ), KlinikQu, Lembaga Wakaf GMQ, serta Unit Travel di Cileungsi, Kab. Bogor.",
  phone: '+62 857-7014-6814',
  email: 'griyamahiralquran@gmail.com',
  address: 'Perum. Duta Mekar Asri, Blok R4 No 32 RT 003/RW 018, Desa Cileungsi Kidul, Kec. Cileungsi, Kab. Bogor, Jawa Barat 16820',
  whatsapp: '+6285770146814',
  social_links: {
    linkedin: 'https://youtube.com/@KanalGMQ',
    instagram: 'https://instagram.com/griyamahiralquran',
    facebook: 'https://facebook.com/griya.m.alquran.5'
  }
};

export const foundationProfileData = {
  visi: "Terbentuknya masyarakat yang bertakwa dan berakhlak mulia dalam sinaran atau naungan Al-Qur'an (fi zilalil qur'an) dan menjadikan Al-Qur'an sebagai pijakan awal (starting point) dalam setiap pengembangan keilmuan dan penerapan tata nilai Islam dalam kehidupan.",
  misi: [
    "Melakukan kegiatan pembelajaran Al-Qur'an di masyarakat melalui Griya Mahir Al-Qur'an (GMQ).",
    "Melakukan pengembangan keilmuan Islam berbasis Al-Qur'an melalui pengajaran dan pendidikan, baik melalui jalur pendidikan formal maupun informal di pondok pesantren.",
    "Melakukan penetrasi media dalam mempromosikan gerakan dakwah Al-Qur'an yang lebih luas.",
    "Bekerja sama dengan semua pihak dalam menggerakkan dakwah Al-Qur'an."
  ],
  legalitas: [
    { label: 'Nama Resmi Lembaga', value: "Yayasan Griya Mahir Al-Qur'an (YGMQ)" },
    { label: 'Akta Notaris Pendirian', value: 'Nomor: 39 | Tanggal: 24-11-2020' },
    { label: 'SK Kemenkumham RI', value: 'Nomor: AHU-0022753.AH.01.04.Tahun 2020' },
    { label: 'NPWP Yayasan', value: '41.141.549.0-436.000 a.n. YAYASAN GRIYA MAHIR AL QURAN' },
    { label: 'Nomor Induk Berusaha (NIB)', value: 'BKPM: 1255000220427' }
  ],
  bank: {
    name: 'Bank Syariah Indonesia (BSI)',
    shortName: 'BSI',
    account: '7149283751',
    holder: 'GRIYA MAHIR AL QURAN YYS'
  },
  serviceHours: {
    weekdays: 'Senin – Sabtu: 08.00 – 16.30 WIB',
    weekend: 'Hari Ahad & Libur Nasional: Melalui janji temu WhatsApp'
  },
  stats: {
    totalSantriJamaah: '217+',
    totalUnits: '6 Unit',
    sanad: '30 Juz',
    riwayat: "Sanad Hafsh 'An 'Ashim"
  },
  leadership: [
    { role: 'Pendiri & Penasihat Utama', name: 'Ustadz Ahmad Jaeni, M.A.', scope: 'Pendiri Yayasan, Kepala Unit KlinikQu & Ketua Lembaga Wakaf GMQ' },
    { role: 'Dewan Pembina', name: 'H. Wahyu Sulistiyo, S.Sos., M.M.', scope: 'Pembina Yayasan' },
    { role: 'Dewan Pengawas', name: 'Choirul Anwar, S.E. & Zulbahri', scope: 'Pengawas Internal & Kepatuhan' },
    { role: 'Ketua Yayasan', name: 'Ringo Noer Junaedi, A.Md.', scope: 'Pimpinan Eksekutif Yayasan' },
    { role: 'Sekretaris Yayasan', name: 'Indra Nurzaman, S.Pd.', scope: 'Administrasi & Kesekretariatan Pusat' },
    { role: 'Bendahara Yayasan', name: 'Dedi Suryadi, S.T.', scope: 'Manajemen Keuangan & Anggaran Pusat' },
    { role: 'Kabid Pendidikan & Penjamin Mutu', name: 'Ustadzah Siti Nazrotul Khaerot, M.Pd.', scope: 'Koordinator Kurikulum & Koordinator Unit SDQu' },
    { role: 'Kabid Sarana & Prasarana', name: 'Saryanto', scope: 'Pengelolaan Gedung, Aset & Fasilitas' },
    { role: 'Kepala Unit PAUDQu', name: 'Ustadzah Dyah Eka Sari, S.Pd.', scope: 'Didukung Staff Admin: Ayu Gilang Romana, S.Farm.' },
    { role: 'Kepala Unit RTQ', name: 'Ustadzah Winny Rakhmawati, S.Pd.', scope: 'Didukung Staff Admin: Ustadzah Adelina & 9 Muhaffizhah' },
    { role: "Kepala Unit Majelis Ta'lim (MTQ)", name: 'Ibu Rani Purwanto', scope: 'Sekretaris: Ibu Mia Indriasari | Bendahara: Ibu Rini Astuti' },
    { role: 'Kepala Unit Travel & Bendahara Wakaf', name: 'Ibu Rike Leny, S.E.', scope: 'Unit GMQ Travel & Bendahara Lembaga Wakaf GMQ' }
  ],
  metodologi: [
    { title: 'Talaqqi & Musyafahah', desc: "Setiap santri dan jama'ah menyetorkan bacaan secara berhadapan langsung dengan guru untuk memastikan ketepatan makharijul huruf dan sifatul huruf." },
    { title: "Sabaq, Sabqi & Manzil", desc: "Sistem penjagaan hafalan 3 lapis: Sabaq (hafalan baru harian), Sabqi (pengulangan 5 halaman terakhir), dan Manzil (muraja'ah juz yang telah lulus)." },
    { title: 'Standarisasi & Sertifikasi Guru', desc: "Seluruh asatidz di bawah koordinasi Bidang Pendidikan & Penjamin Mutu mengikuti pembinaan rutin, tahsin guru, serta dauroh matan tajwid bersanad." },
    { title: "Evaluasi Tasmi' Berkala", desc: "Setiap kenaikan jilid atau perpindahan juz wajib melalui ujian tasmi' sekali duduk dengan indikator penilaian kelancaran, tajwid, dan fashahah." }
  ],
  digitalInovasi: [
    { title: 'GMQ Super App (GMQ Absensi V2)', desc: "Aplikasi multiplatform (Android & Web) terintegrasi database cloud untuk pencatatan kehadiran real-time asatidz dan santri lintas unit (PAUDQu, SDQu, RTQ, MTQ, KlinikQu), dilengkapi fitur Offline-First Sync." },
    { title: 'Portal Resmi & CMS Yayasan GMQ', desc: "Website portal informasi publik dan Content Management System (CMS) untuk publikasi kabar santri, katalog unit pendidikan, pendaftaran santri baru (PSB) via WhatsApp Direct, serta transparansi laporan wakaf." }
  ]
};

export const mockUsers: UserProfile[] = [
  {
    id: 'usr-admin-1',
    email: 'griyamahiralquran@gmail.com',
    full_name: 'Ringo Noer Junaedi, A.Md. (Ketua Yayasan)',
    role: 'superadmin',
    avatar_url: sdqu4,
    created_at: '2026-01-10T08:00:00Z'
  },
  {
    id: 'usr-editor-1',
    email: 'pendidikan@griyamahirquran.or.id',
    full_name: 'Ustadzah Siti Nazrotul Khaerot, M.Pd. (Kabid Pendidikan)',
    role: 'editor',
    avatar_url: paud1,
    created_at: '2026-02-01T09:30:00Z'
  }
];

export const initialServices: ServiceItem[] = [
  {
    id: 'unit-1',
    title: "PAUD Al-Qur'an (PAUDQu GMQ)",
    slug: 'paud-al-quran-paudqu-gmq',
    category: 'Unit Formal',
    iconName: 'BookOpen',
    head_unit: 'Ustadzah Dyah Eka Sari, S.Pd.',
    schedule: "Senin – Jum'at, 07.30 – 11.00 WIB",
    student_count: '35 Santri Aktif (Kelas A: 15, Kelas B: 12, Akselerasi: 8)',
    short_desc: "Pendidikan anak usia dini yang memadukan Kurikulum Merdeka PAUD dengan Tahfiz Balita, BANA/Iqra', Bahasa Inggris komunikatif, dan stimulasi karakter Islami.",
    full_desc: "PAUD Al-Qur'an (PAUDQu) Griya Mahir Al-Qur'an dirancang untuk mengoptimalkan masa periode emas (golden age) anak usia dini melalui kegiatan bermain yang menyenangkan, pembiasaan adab Islami, hafalan surat pendek Juz 30, doa harian, serta ekstrakurikuler Rebana, Menari, dan Berenang.",
    features: [
      "Program Tahfiz Balita Juz 30 & Doa Harian (Talaqqi, Tikrar, Voice Note Monitoring)",
      "Pembelajaran Akademik & Keislaman Terpadu (Kurikulum Merdeka PAUD, BANA, Iqra' & P5 Islami)",
      "Program Bahasa Inggris Anak Usia Dini (Fun English Conversation 2–3x/minggu)",
      "Ekstrakurikuler Pengembangan Bakat: Rebana Islami, Seni Menari & Berenang"
    ],
    image_url: paud1,
    gallery: [paud1, paud2, paud3, paud4, paud5]
  },
  {
    id: 'unit-2',
    title: "SD Al-Qur'an (SDQu GMQ)",
    slug: 'sd-al-quran-sdqu-gmq',
    category: 'Unit Formal',
    iconName: 'School',
    head_unit: 'Ustadzah Siti Nazrotul Khaerot, M.Pd.',
    schedule: "Senin – Jum'at, 07.30 – 14.00 WIB",
    student_count: '26 Santri Aktif (Kelas I s.d. Kelas VI)',
    short_desc: "Sekolah dasar Islam terpadu yang mengintegrasikan Kurikulum Nasional (Diknas), Tahfiz Al-Qur'an bersanad (2x/hari), Bahasa Arab & Kitab Kuning, serta 2 Rapor Resmi.",
    full_desc: "SD Al-Qur'an (SDQu) Griya Mahir Al-Qur'an membina peserta didik usia 6–12 tahun agar unggul dalam hafalan Al-Qur'an dan prestasi akademik. Setiap semester, santri menerima 2 rapor resmi: Rapor Diknas (Kurikulum Nasional) dan Rapor Kurikulum Keagamaan Khas GMQ.",
    features: [
      "Program Tahfiz Al-Qur'an Bersanad (2x pertemuan/hari @ 2 jam Ziyadah & Muroja'ah, Ujian LPMQ/LPMA)",
      "Pembelajaran Materi Diknas Terpadu dengan Media Interaktif (TV Android) & PjBL",
      "Program Bahasa Arab & Kitab Kuning (Metode Tamyiz, Jurumiyah, Safinatun Najah) + Bahasa Inggris",
      "4 Rumpun Ekstrakurikuler Holistik (Sains, Sempoa, Bahasa Jepang, Hadroh, Muhadhoroh, Olahraga) & 7 Agenda Tahunan"
    ],
    image_url: sdqu1,
    gallery: [sdqu1, sdqu4, sdqu5, sdqu7, sdqu8]
  },
  {
    id: 'unit-3',
    title: "Rumah Tahfidz Al-Qur'an (RTQ GMQ)",
    slug: 'rumah-tahfidz-al-quran-rtq-gmq',
    category: 'Unit Non-Formal',
    iconName: 'Users',
    head_unit: 'Ustadzah Winny Rakhmawati, S.Pd.',
    schedule: "Senin – Jum'at, Ba'da Maghrib – Isya WIB",
    student_count: '83 Santri Aktif (45 Putri, 38 Putra | Termasuk 2 Yatim & 7 Duafa)',
    short_desc: "Pusat pembinaan dan akselerasi penghafal Al-Qur'an untuk anak usia sekolah dan remaja (usia 5–17 tahun) dengan metode 3M dan bimbingan 10 asatidz/muhaffizhah.",
    full_desc: "Rumah Tahfidz Al-Qur'an (RTQ) Griya Mahir Al-Qur'an mewadahi anak-anak usia sekolah dan remaja untuk menghafal Al-Qur'an secara terarah di luar jam sekolah formal. Setiap santri dibimbing dalam halaqah kecil agar bacaannya lurus sesuai tajwid sebelum menambah hafalan.",
    features: [
      "Halaqah Tahfidz Reguler dengan Buku Mutaba'ah Santri & Pantauan Aplikasi GMQ",
      "Metode 3M (Membaca, Menghafal, Muraja'ah Mutqin): Sabaq, Sabqi, dan Manzil",
      "Tasmi' Akhir Juz & Wisuda Akbar Tahfidz sebagai syarat kenaikan juz",
      "Dauroh & Karantina Tahfidz Liburan Sekolah serta Program Pembinaan Santri Yatim & Duafa"
    ],
    image_url: rtq1,
    gallery: [rtq1, rtq2, rtq3, rtq4, rtq8]
  },
  {
    id: 'unit-4',
    title: "Majelis Ta'lim Al-Qur'an (MTQ GMQ)",
    slug: 'majelis-talim-al-quran-mtq-gmq',
    category: 'Unit Non-Formal',
    iconName: 'HeartHandshake',
    head_unit: 'Ibu Rani Purwanto',
    schedule: "Senin – Jum'at, 09.00 – Dzuhur WIB",
    student_count: "73 Jama'ah Aktif (60 Menikah & 13 Janda/Widow)",
    short_desc: "Wadah pembinaan bacaan Al-Qur'an, pemberantasan buta aksara Al-Qur'an, tadabbur, dan kajian keislaman bagi jama'ah dewasa/ibu-ibu.",
    full_desc: "Majelis Ta'lim Al-Qur'an (MTQ) Griya Mahir Al-Qur'an menjadi motor penggerak dakwah keluarga di Cileungsi. Unit ini mendampingi para ibu—termasuk kelompok janda/widow—melalui kelas pra-tahsin hingga tartil, kajian parenting Qur'ani, dan bakti sosial.",
    features: [
      "Tahsin & Tilawah Jama'ah Berjenjang (ramah bagi dewasa, pemula, dan lansia)",
      "Halaqah Tadarus & Khataman Al-Qur'an Berkala dengan koreksi langsung asatidz",
      "Kajian Tafsir Ringkas, Fiqih Wanita & Parenting Qur'ani",
      "Bakti Sosial, Santunan Yatim/Dhuafa & Pemberdayaan Jama'ah"
    ],
    image_url: mtq1,
    gallery: [mtq1, mtq2, mtq3, mtq4, mtqMain]
  },
  {
    id: 'unit-5',
    title: "Klinik Al-Qur'an (KLINIKQu GMQ)",
    slug: 'klinik-al-quran-klinikqu-gmq',
    category: 'Unit Non-Formal',
    iconName: 'Award',
    head_unit: 'Ustadz Ahmad Jaeni, M.A.',
    schedule: 'Jadwal fleksibel sesuai kelompok belajar (Privat, Reguler & Eksekutif)',
    student_count: 'Kelas Privat, Reguler, Eksekutif & Dauroh Bersanad',
    short_desc: "Pusat diagnosa & terapi bacaan Al-Qur'an, talaqqi makharijul huruf, tahsin eksekutif, serta dauroh sanad Matan Tuhfatul Athfal & Al-Jazariyyah.",
    full_desc: "Klinik Al-Qur'an (KLINIKQu) dipimpin langsung oleh Pendiri Yayasan, Ustadz Ahmad Jaeni, M.A., berfungsi layaknya klinik terapi bagi bacaan Al-Qur'an. Peserta mendapatkan pemetaan detail kendala makharijul huruf, sifat huruf, mad, hingga waqaf wal ibtida'.",
    features: [
      "Diagnosa & Terapi Makharijul Huruf (perbaikan lahn jali & lahn khafi secara musyafahah)",
      "Talaqqi Bacaan Al-Qur'an 30 Juz Bersanad Riwayat Hafsh 'an 'Ashim",
      "Dauroh Matan Tajwid Klasik (Tuhfatul Athfal & Al-Jazariyyah)",
      "Kelas Tahsin Eksekutif & Privat Fleksibel (pagi, malam, atau akhir pekan)"
    ],
    image_url: klinik1,
    gallery: [klinik1, klinik2, klinik3, klinik4]
  },
  {
    id: 'unit-6',
    title: 'Lembaga Wakaf GMQ & Unit GMQ Travel',
    slug: 'lembaga-wakaf-dan-gmq-travel',
    category: 'Unit Non-Formal',
    iconName: 'GraduationCap',
    head_unit: 'Ustadz Ahmad Jaeni, M.A. (Wakaf) & Ibu Rike Leny, S.E. (Travel)',
    schedule: 'Layanan Wakif/Muhsinin & Rihlah Ibadah Sepanjang Tahun',
    student_count: 'Pilar Kemandirian & Perluasan Dakwah YGMQ',
    short_desc: "Penghimpunan wakaf produktif, pembebasan lahan, pembangunan sarana dakwah, wakaf mushaf, serta layanan perjalanan ibadah & rihlah Qur'ani.",
    full_desc: "Lembaga Wakaf GMQ menghimpun dan mengelola harta benda wakaf umat secara produktif dan amanah untuk sarana belajar, beasiswa yatim/dhuafa, dan pengadaan mushaf. Sementara Unit GMQ Travel menyelenggarakan perjalanan ibadah umrah, ziarah, dan rihlah edukasi Islami.",
    features: [
      "Wakaf Pembebasan Lahan & Pembangunan Gedung/Ruang Halaqah",
      "Wakaf Mushaf Al-Qur'an Standar Hafalan untuk santri & majelis taklim",
      "Wakaf Produktif untuk Beasiswa Santri Yatim & Dhuafa",
      "Layanan GMQ Travel: Umrah, Ziarah & Rihlah Qur'ani bersama Asatidz"
    ],
    image_url: travel0,
    gallery: [travel0, travel1, travel2, wakafLahan1, wakafMushaf]
  }
];

export const initialPosts: Post[] = [
  {
    id: 'post-quran-1',
    title: "Penerimaan Santri Baru (PSB) PAUDQu, SDQu & RTQ Yayasan Griya Mahir Al-Qur'an",
    slug: 'penerimaan-santri-baru-psb-gmq',
    excerpt: "Daftarkan putra-putri tercinta di PAUD Al-Qur'an (PAUDQu), SD Al-Qur'an (SDQu), dan Rumah Tahfidz (RTQ) GMQ Cileungsi.",
    content: `Alhamdulillah, Yayasan Griya Mahir Al-Qur'an (YGMQ) Cileungsi membuka pendaftaran Santri Baru (PSB) untuk seluruh jenjang pembinaan Al-Qur'an:

### Unit Pendidikan yang Dibuka:
1. **PAUD Al-Qur'an (PAUDQu GMQ)** — Kelas A, Kelas B, dan Akselerasi (Senin–Jum'at, 07.30–11.00 WIB). Memadukan Kurikulum Merdeka PAUD, Tahfiz Balita, BANA/Iqra', Bahasa Inggris, serta ekstrakurikuler Rebana, Menari & Berenang.
2. **SD Al-Qur'an (SDQu GMQ)** — Kelas I s.d. VI (Senin–Jum'at, 07.30–14.00 WIB). Mengintegrasikan Kurikulum Nasional (Diknas), Tahfiz Bersanad 2x/hari, Bahasa Arab & Kitab Kuning (Metode Tamyiz), serta penerbitan 2 Rapor Resmi setiap semester.
3. **Rumah Tahfidz Al-Qur'an (RTQ GMQ)** — Program sore/malam (Ba'da Maghrib–Isya) untuk usia 5–17 tahun dengan metode 3M (Sabaq, Sabqi, Manzil).

### Layanan Dewasa & Masyarakat:
- **Majelis Ta'lim Al-Qur'an (MTQ GMQ)** setiap Senin–Jum'at pukul 09.00–Dzuhur WIB.
- **Klinik Al-Qur'an (KLINIKQu)** untuk terapi makharijul huruf, tahsin eksekutif, dan dauroh sanad.

Untuk informasi persyaratan dan jadwal observasi santri, silakan hubungi Sekretariat YGMQ di +62 857-7014-6814 atau kunjungi sekretariat di Perum. Duta Mekar Asri Blok R4 No. 32, Cileungsi Kidul.`,
    category: 'Agenda & PSB',
    author: 'Sekretariat YGMQ',
    featured_image: paud2,
    status: 'published',
    views_count: 842,
    created_at: '2026-11-24T08:00:00Z',
    published_at: '2026-11-24T08:00:00Z'
  },
  {
    id: 'post-quran-2',
    title: "Wisuda III Griya Mahir Al-Qur'an: Semarak Penampilan Santri PAUDQu, SDQu, RTQ & MTQ",
    slug: 'wisuda-iii-griya-mahir-al-quran-2026',
    excerpt: "Momen penuh syukur wisuda angkatan ke-3 YGMQ pada Maret 2026 yang menampilkan capaian hafalan santri lintas unit dari balita hingga dewasa.",
    content: `Suasana haru dan penuh keberkahan menyelimuti gelaran Wisuda III Yayasan Griya Mahir Al-Qur'an (YGMQ) yang dilaksanakan pada Maret 2026. Acara ini diikuti oleh para santri berprestasi dari unit PAUDQu, SDQu, Rumah Tahfidz (RTQ), hingga jama'ah Majelis Ta'lim (MTQ).

Dalam sambutannya, Pendiri Yayasan Ustadz Ahmad Jaeni, M.A. bersama Ketua Yayasan Bapak Ringo Noer Junaedi, A.Md. menyampaikan apresiasi setinggi-tingginya kepada para asatidz, orang tua, dan donatur yang terus mendukung perjuangan membumikan Al-Qur'an di Cileungsi dan sekitarnya.

Acara dimeriahkan dengan tasmi' hafalan Juz 30 dan juz pilihan, penampilan rebana serta seni islami santri PAUDQu dan SDQu, dan penyerahan syahadah kepada para wisudawan.`,
    category: 'Berita Yayasan',
    author: 'Bidang Pendidikan YGMQ',
    featured_image: fotoUtamaWisuda,
    gallery: wisudaGalleryPhotos,
    status: 'published',
    views_count: 1250,
    created_at: '2026-11-20T10:30:00Z',
    published_at: '2026-11-20T10:30:00Z'
  },
  {
    id: 'post-quran-3',
    title: "Metode 3M (Sabaq, Sabqi & Manzil): Kunci Menjaga Hafalan Al-Qur'an Tetap Mutqin",
    slug: 'metode-3m-sabaq-sabqi-manzil-gmq',
    excerpt: "Standar penjagaan hafalan Al-Qur'an di unit RTQ dan SDQu GMQ agar hafalan santri melekat kuat dan tidak mudah lupa.",
    content: `Menghafal Al-Qur'an adalah sebuah kemuliaan, namun menjaga hafalan tersebut (muraja'ah) adalah komitmen seumur hidup. Di Yayasan Griya Mahir Al-Qur'an, seluruh unit tahfidz menerapkan sistem penjagaan hafalan 3 lapis (Metode 3M):

1. **Sabaq (Hafalan Baru):** Setoran ayat baru setiap hari secara talaqqi dan musyafahah langsung di hadapan muhaffizh/muhaffizhah.
2. **Sabqi (Pengulangan Dekat):** Mengulang hafalan 5 halaman terakhir sebelum menyetorkan hafalan baru agar ikatan ayat tetap segar.
3. **Manzil (Muraja'ah Juz):** Penjadwalan pengulangan juz-juz yang telah lulus melalui tasmi' sekali duduk secara berkala.

Seluruh perkembangan setoran santri dicatat dalam Buku Mutaba'ah dan dipantau secara digital melalui GMQ Super App.`,
    category: 'Wawasan Qurani',
    author: 'Ustadzah Siti Nazrotul Khaerot, M.Pd.',
    featured_image: rtq3,
    status: 'published',
    views_count: 670,
    created_at: '2026-11-15T14:15:00Z',
    published_at: '2026-11-15T14:15:00Z'
  },
  {
    id: 'post-quran-4',
    title: "KLINIKQu GMQ: Layanan Diagnosa Makharijul Huruf, Tahsin Eksekutif & Dauroh Sanad",
    slug: 'klinikqu-diagnosa-makharijul-huruf-sanad',
    excerpt: "Program bimbingan bacaan Al-Qur'an intensif di bawah pimpinan langsung Pendiri Yayasan Ustadz Ahmad Jaeni, M.A.",
    content: `Klinik Al-Qur'an (KLINIKQu) hadir sebagai pusat terapi dan standarisasi bacaan Al-Qur'an bagi masyarakat umum, mahasiswa, profesional, hingga para guru ngaji.

Peserta akan mendapatkan pemetaan detail atas kendala pelafalan huruf (lahn jali dan lahn khafi), sifatul huruf, konsistensi mad, hingga waqaf wal ibtida'. Tersedia pula program Dauroh Matan Tajwid (Tuhfatul Athfal dan Al-Jazariyyah) serta talaqqi bacaan 30 juz bersanad riwayat Hafsh 'an 'Ashim.`,
    category: 'Program Dauroh',
    author: 'Tim KLINIKQu GMQ',
    featured_image: klinik1,
    status: 'published',
    views_count: 420,
    created_at: '2026-11-10T09:00:00Z',
    published_at: '2026-11-10T09:00:00Z'
  },
  {
    id: 'post-quran-5',
    title: "Rihlah Edukasi & Silaturahmi Jama'ah GMQ Travel dan Majelis Ta'lim",
    slug: 'rihlah-edukasi-silaturahmi-gmq-travel',
    excerpt: "Mempererat ukhuwah jama'ah Majelis Ta'lim dan keluarga besar YGMQ melalui perjalanan wisata religi dan rihlah Qur'ani.",
    content: `Unit GMQ Travel bekerja sama dengan Majelis Ta'lim Al-Qur'an (MTQ) secara berkala menyelenggarakan kegiatan rihlah edukasi Islami dan ziarah religi, termasuk Rihlah Cirebon 2026 yang diikuti dengan penuh antusias oleh jama'ah dan pengurus yayasan.

Program ini menjadi sarana penyegaran ruhani sekaligus memperkuat soliditas jama'ah dalam mendukung dakwah Al-Qur'an di lingkungan masyarakat.`,
    category: 'Berita Yayasan',
    author: 'Unit GMQ Travel',
    featured_image: travel0,
    status: 'published',
    views_count: 385,
    created_at: '2026-11-05T11:00:00Z',
    published_at: '2026-11-05T11:00:00Z'
  }
];

export const initialInquiries: Inquiry[] = [
  {
    id: 'inq-q1',
    name: 'Ibu Rahmawati',
    email: 'rahmawati.cileungsi@gmail.com',
    phone: '081287654321',
    subject: "Pendaftaran Santri Baru SD Al-Qur'an (SDQu GMQ)",
    message: "Assalamu'alaikum, kami ingin menanyakan jadwal observasi dan persyaratan pendaftaran SDQu GMQ untuk anak kami yang akan masuk Kelas 1.",
    status: 'new',
    created_at: '2026-11-24T08:15:00Z'
  },
  {
    id: 'inq-q2',
    name: 'Bapak Agus Setiawan',
    email: 'agus.setiawan@gmail.com',
    phone: '081399887766',
    subject: "Pendaftaran PAUD Al-Qur'an (PAUDQu GMQ)",
    message: "Bismillah, kami berdomisili di Duta Mekar Asri dan ingin mendaftarkan putri kami ke kelas A PAUDQu GMQ. Mohon info biaya masuk dan jadwal masuknya.",
    status: 'in_progress',
    created_at: '2026-11-22T11:20:00Z'
  },
  {
    id: 'inq-q3',
    name: 'Ustadz Ridwan Kamil',
    email: 'ridwan.tajwid@gmail.com',
    phone: '081122334455',
    subject: 'Konsultasi Dauroh Sanad & Kelas KLINIKQu',
    message: "Assalamu'alaikum ustadz, saya ingin mengikuti program talaqqi makharijul huruf dan dauroh matan Al-Jazariyyah di KLINIKQu. Mohon informasi jadwal terdekat.",
    status: 'resolved',
    created_at: '2026-11-19T14:40:00Z'
  }
];

export const initialWakafPrograms: WakafProgram[] = [
  {
    id: 'wkf-1',
    title: "Wakaf Pembebasan Lahan & Pengembangan Aset Dakwah YGMQ",
    slug: 'pembebasan-lahan-aset-dakwah-ygmq',
    category: 'Wakaf Pembebasan Lahan',
    short_desc: "Perluasan lahan pendidikan untuk ruang kelas PAUDQu, SDQu, dan halaqah Rumah Tahfidz di Cileungsi, Kab. Bogor.",
    full_desc: "Seiring bertambahnya jumlah santri aktif di PAUDQu (35 santri), SDQu (26 santri), RTQ (83 santri), dan jama'ah MTQ (73 jama'ah), Yayasan Griya Mahir Al-Qur'an terus mengikhtiarkan perluasan lahan dan aset wakaf.\n\nSetiap jengkal tanah yang diwakafkan akan menjadi tempat sujud, ruang belajar, dan lantunan ayat suci Al-Qur'an yang pahalanya terus mengalir abadi bagi para wakif.",
    flyer_image: wakafLahan1,
    target_amount: 1250000000,
    collected_amount: 875000000,
    donaturs_count: 482,
    bank_name: 'Bank Syariah Indonesia (BSI)',
    bank_account: '7149283751',
    bank_holder: 'GRIYA MAHIR AL QURAN YYS',
    status: 'active',
    created_at: '2026-01-15T08:00:00Z'
  },
  {
    id: 'wkf-2',
    title: "Wakaf Pembangunan Gedung Belajar & Ruang Halaqah Representatif",
    slug: 'pembangunan-gedung-belajar-halaqah',
    category: 'Wakaf Pembangunan Gedung',
    short_desc: "Pembangunan dan renovasi ruang belajar yang nyaman dan kondusif bagi santri PAUDQu, SDQu, serta Rumah Tahfidz GMQ.",
    full_desc: "Program pembangunan dan peningkatan sarana gedung belajar YGMQ ditujukan untuk menghadirkan ruang kelas yang aman, bersih, dan dilengkapi perangkat media pembelajaran interaktif bagi para santri penghafal Al-Qur'an.\n\nDukungan wakaf tunai maupun material sangat berarti untuk mempercepat tersedianya fasilitas belajar yang layak.",
    flyer_image: wakafLahan2,
    target_amount: 850000000,
    collected_amount: 520000000,
    donaturs_count: 315,
    bank_name: 'Bank Syariah Indonesia (BSI)',
    bank_account: '7149283751',
    bank_holder: 'GRIYA MAHIR AL QURAN YYS',
    status: 'active',
    created_at: '2026-02-01T09:00:00Z'
  },
  {
    id: 'wkf-3',
    title: "Wakaf Mushaf Al-Qur'an Standar Hafalan & Iqra' Santri",
    slug: 'wakaf-mushaf-alquran-hafalan-gmq',
    category: "Wakaf Al-Qur'an & Mushaf",
    short_desc: "Pengadaan dan distribusi mushaf Al-Qur'an standar hafalan serta buku BANA/Iqra' untuk santri RTQ, PAUDQu, dan jama'ah MTQ.",
    full_desc: "Program wakaf pengadaan mushaf Al-Qur'an standar hafalan yang nyaman dibaca, serta buku pembelajaran BANA/Iqra' bagi santri baru PAUDQu, SDQu, RTQ, dan kelas pemberantasan buta aksara Al-Qur'an di Majelis Ta'lim.\n\nSetiap huruf yang dibaca dan dihafal oleh para santri serta ibu-ibu jama'ah insya Allah menjadi amal jariyah berlipat ganda bagi para wakif.",
    flyer_image: wakafMushaf,
    target_amount: 100000000,
    collected_amount: 100000000,
    donaturs_count: 240,
    bank_name: 'Bank Syariah Indonesia (BSI)',
    bank_account: '7149283751',
    bank_holder: 'GRIYA MAHIR AL QURAN YYS',
    status: 'completed',
    created_at: '2026-01-05T08:00:00Z'
  },
  {
    id: 'wkf-4',
    title: "Wakaf Produktif & Beasiswa Santri Yatim, Duafa serta Jama'ah Rentan",
    slug: 'wakaf-produktif-beasiswa-yatim-duafa',
    category: 'Wakaf Produktif & Sarpras',
    short_desc: "Pemberdayaan wakaf produktif yang hasilnya disalurkan untuk beasiswa santri yatim/duafa di RTQ & dukungan pembinaan ibu janda/widow di MTQ.",
    full_desc: "Lembaga Wakaf GMQ mengembangkan program wakaf produktif untuk menopang kemandirian operasional pendidikan. Surplus yang dihasilkan disalurkan untuk membiayai pendidikan santri yatim dan duafa (termasuk santri binaan khusus di RTQ GMQ) serta program pemberdayaan jama'ah rentan di Majelis Ta'lim.\n\nPokok wakaf tetap terjaga utuh, sementara manfaatnya terus mengalir membiayai dakwah Al-Qur'an.",
    flyer_image: rtq4,
    target_amount: 350000000,
    collected_amount: 210000000,
    donaturs_count: 168,
    bank_name: 'Bank Syariah Indonesia (BSI)',
    bank_account: '7149283751',
    bank_holder: 'GRIYA MAHIR AL QURAN YYS',
    status: 'active',
    created_at: '2026-02-18T10:00:00Z'
  }
];
