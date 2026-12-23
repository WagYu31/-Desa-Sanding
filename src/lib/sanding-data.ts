export interface OfficialItem {
  id: string;
  role: string;
  name: string;
  phone: string;
  tier: "pimpinan" | "bpd" | "sekretariat" | "kaur" | "kasi" | "kadus";
  photo?: string;
  period?: string;
  nipd?: string;
  education?: string;
  workArea?: string;
  duties?: string;
  status?: "Aktif" | "Plt." | "Cuti" | "Nonaktif";
  showPhonePublic?: boolean;
}

export interface SuratType {
  id: string;
  code: string;
  name: string;
  shortDesc: string;
  category: "Umum" | "Kesejahteraan" | "Kependudukan";
  requirements: string[];
  extraFields: { key: string; label: string; placeholder: string; required?: boolean }[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  category:
    | "Pengumuman"
    | "Pemerintahan"
    | "Pembangunan"
    | "Ekonomi Desa"
    | "Transparansi"
    | "Kebencanaan";
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  content: string[];
  status?: "published" | "draft";
  featured?: boolean;
  youtubeUrl?: string;
}

export interface HarmonisPillar {
  letter: string;
  word: string;
  summary: string;
}

export const VILLAGE_PROFILE = {
  name: "Desa Sanding",
  fullName: "Pemerintah Desa Sanding",
  subdistrict: "Kecamatan Petir",
  regency: "Kabupaten Serang",
  province: "Provinsi Banten",
  postalCode: "42172",
  motto: "Sanding Tersenyum",
  domain: "desasanding.my.id",
  siteUrl: "https://desasanding.my.id",
  address: "Jl. Raya Petir-Cadasari KM.2, Sanding, Kec. Petir, Kab. Serang, Banten 42172",
  coordinates: {
    lat: -6.244219389274344,
    lng: 106.19132559547869,
    label: "-6.244219, 106.191326",
  },
  contact: {
    whatsapp: "081210016388",
    whatsappDisplay: "0812-1001-6388",
    email: "desasandingpetir@gmail.com",
    instagram: "https://www.instagram.com/desa_sanding",
    instagramHandle: "@desa_sanding",
    facebook: "https://www.facebook.com/5anding",
    facebookHandle: "Desa Sanding",
    bhabinkamtibmas: "087788613010",
    bhabinkamtibmasDisplay: "0877-8861-3010",
    picName: "Hermawati",
    picPhone: "083898538666",
    picPhoneDisplay: "0838-9853-8666",
  },
  hours: [
    { day: "Senin - Kamis", time: "08:00 - 16:00 WIB" },
    { day: "Jumat", time: "08:00 - 11:30 & 13:30 - 16:00 WIB" },
    { day: "Sabtu - Minggu", time: "Layanan online 24 jam", highlight: true },
  ],
  stats: {
    population: 3468,
    households: 896,
    male: 1786,
    female: 1682,
    areaHa: 279,
    farmlandHa: 111,
    hamlets: 3,
    rt: 14,
    rw: 3,
  },
  leader: {
    name: "H. Rosid",
    title: "Kepala Desa Sanding",
    period: "2021 - 2029",
    photo: "/images/sotk/kades-rosid-sambutan.jpg",
    quote:
      "Hadirnya Undang-Undang Nomor 6 Tahun 2014 tentang Desa memberikan daulat penuh bagi desa untuk mengatur rumah tangga desa, mengelola anggaran secara transparan, serta melaksanakan pembangunan dari perencanaan hingga pelestarian.",
    greeting: [
      "Desa adalah kesatuan masyarakat hukum yang memiliki batas wilayah yang berwenang untuk mengatur dan mengurus urusan pemerintahan serta kepentingan masyarakat setempat berdasarkan prakarsa masyarakat, hak asal usul, dan hak tradisional yang diakui dan dihormati dalam sistem pemerintahan Negara Kesatuan Republik Indonesia.",
      "Lahirnya desa jauh lebih dahulu daripada hadirnya Negara Kesatuan Republik Indonesia. Hadirnya Undang-Undang Nomor 6 Tahun 2014 tentang Desa telah memberikan daulat kepada desa untuk mengatur rumah tangga desa, mengelola anggaran, dan melaksanakan proses pembangunan desa sejak tahap perencanaan hingga pelestarian, sekaligus menghilangkan dikotomi otonomi desa dan otonomi daerah.",
    ],
  },
  vision:
    "Mewujudkan Desa Sanding yang HARMONIS (Handal, Aman, Religius, Makmur, Objektif, Nasionalis, Indah, dan Sejahtera).",
  missions: [
    "Meningkatkan kemampuan pengelolaan keuangan dan aset desa.",
    "Meningkatkan peran lembaga yang ada di desa yaitu BPD, LPM, PKK, dan Karang Taruna dalam membangun Pemerintahan Desa Sanding yang transparan dan akuntabel.",
    "Mewujudkan kualitas pembangunan infrastruktur yang terarah.",
    "Meningkatkan mutu pendidikan dan pelayanan kesehatan.",
    "Meningkatkan pelayanan kepada masyarakat secara prima.",
  ],
  history: {
    splitYear: 1982,
    summary:
      "Sebelum tahun 1982, Desa Sanding di Kecamatan Petir, Kabupaten Serang masih menjadi satu kesatuan wilayah dengan Desa Sindangsari yang saat itu dipimpin oleh Kepala Desa Bapak Iim. Pemekaran wilayah membentuk Desa Sanding sebagai desa mandiri yang terus bertumbuh hingga hari ini.",
  },
} as const;

export const HARMONIS_PILLARS: HarmonisPillar[] = [
  {
    letter: "H",
    word: "Handal",
    summary: "Aparatur dan tata kelola pemerintahan yang tanggap, profesional, dan terpercaya.",
  },
  {
    letter: "A",
    word: "Aman",
    summary: "Lingkungan desa yang kondusif, rukun, dan bersinergi bersama unsur keamanan warga.",
  },
  {
    letter: "R",
    word: "Religius",
    summary: "Kehidupan bermasyarakat yang menjunjung nilai keagamaan dan kearifan lokal Banten.",
  },
  {
    letter: "M",
    word: "Makmur",
    summary: "Penguatan ekonomi produktif melalui BUMDes Sukses Bersama, budidaya lele, dan pertanian.",
  },
  {
    letter: "O",
    word: "Objektif",
    summary: "Pengambilan keputusan pembangunan berdasarkan musyawarah dan data kebutuhan nyata warga.",
  },
  {
    letter: "N",
    word: "Nasionalis",
    summary: "Memperkokoh persatuan warga dan gotong royong dalam bingkai Negara Kesatuan Republik Indonesia.",
  },
  {
    letter: "I",
    word: "Indah",
    summary: "Penataan infrastruktur, lingkungan pemukiman, dan bentang lahan pertanian yang asri.",
  },
  {
    letter: "S",
    word: "Sejahtera",
    summary: "Meningkatnya mutu pendidikan, kesehatan, dan taraf hidup seluruh keluarga Desa Sanding.",
  },
];

export const OFFICIALS_SOTK: OfficialItem[] = [
  {
    id: "kades",
    role: "Kepala Desa",
    name: "H. Rosid",
    phone: "085196108403",
    tier: "pimpinan",
    photo: "/images/sotk/kades-rosid-avatar.jpg",
    period: "2021 - 2029",
    workArea: "Pemerintah Desa Sanding",
    duties:
      "Menyelenggarakan pemerintahan desa, pelaksanaan pembangunan, pembinaan kemasyarakatan, dan pemberdayaan masyarakat Desa Sanding.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "bpd",
    role: "Ketua BPD",
    name: "Ahmad Apriyani, S.Pd",
    phone: "085210655212",
    tier: "bpd",
    education: "S1 Pendidikan",
    workArea: "Badan Permusyawaratan Desa",
    duties:
      "Membahas dan menyepakati rancangan peraturan desa, menampung serta menyalurkan aspirasi warga, dan mengawasi kinerja pemerintah desa.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "sekdes",
    role: "Sekretaris Desa",
    name: "Muhamad Daud",
    phone: "081210016388",
    tier: "sekretariat",
    photo: "/images/sotk/sekdes-muhamad-daud.jpg",
    workArea: "Sekretariat Desa",
    duties:
      "Membantu Kepala Desa di bidang administrasi pemerintahan, koordinasi perangkat desa, dan pengawasan tertib arsip kantor desa.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "kaur-keuangan",
    role: "Kaur Keuangan",
    name: "Zaenal Abidin",
    phone: "085940643733",
    tier: "kaur",
    workArea: "Urusan Keuangan & APBDes",
    duties:
      "Melaksanakan fungsi kebendaharaan, penatausahaan penerimaan dan pengeluaran APBDes, serta pelaporan realisasi anggaran desa.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "kaur-perencanaan",
    role: "Kaur Perencanaan",
    name: "Ahmad Lamsunar",
    phone: "087876416050",
    tier: "kaur",
    workArea: "Urusan Perencanaan Pembangunan",
    duties:
      "Menyusun rencana anggaran, RKPDes, RPJMDes, inventarisasi data pembangunan, serta monitoring evaluasi kegiatan fisik desa.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "kaur-tu",
    role: "Kaur TU & Umum",
    name: "Hermawati",
    phone: "083898538666",
    tier: "kaur",
    workArea: "Tata Usaha, Aset & Umum",
    duties:
      "Mengelola ketatausahaan, surat-menyurat, inventaris aset kantor desa, dokumentasi resmi, serta administrasi umum pemerintahan.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "kasi-pemerintahan",
    role: "Kasi Pemerintahan",
    name: "Hamdani Amin",
    phone: "083813957915",
    tier: "kasi",
    workArea: "Seksi Pemerintahan & RT/RW",
    duties:
      "Menangani administrasi kependudukan, tata praja pemerintahan, koordinasi 14 RT dan 3 RW, serta ketertiban wilayah desa.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "kasi-kesra",
    role: "Kasi Kesejahteraan",
    name: "Suherman",
    phone: "081990613565",
    tier: "kasi",
    photo: "/images/sotk/kasi-kesra-suherman.jpg",
    workArea: "Seksi Kesejahteraan Rakyat",
    duties:
      "Melaksanakan program pembangunan sarana desa, pemberdayaan ekonomi masyarakat, kesehatan Posyandu, pendidikan, dan keagamaan.",
    status: "Aktif",
    showPhonePublic: true,
  },
  {
    id: "kasi-pelayanan",
    role: "Kasi Pelayanan",
    name: "Winda Fajarsari",
    phone: "087772250060",
    tier: "kasi",
    workArea: "Seksi Pelayanan Warga",
    duties:
      "Melayani pengajuan 9 jenis surat keterangan warga, penyuluhan sosial, serta fasilitasi layanan administrasi kependudukan.",
    status: "Aktif",
    showPhonePublic: true,
  },
];

export const POTENSI_DATA = {
  mainTitle: "Budidaya Ikan Lele",
  manager: "BUMDes Sukses Bersama & Kelompok Masyarakat",
  whatsapp: "081299116630",
  whatsappDisplay: "0812-9911-6630",
  description:
    "Unit usaha unggulan Desa Sanding yang memadukan pengelolaan kolam profesional BUMDes Sukses Bersama bersama kelompok pembudidaya masyarakat setempat.",
  products: [
    {
      id: "lele-konsumsi",
      name: "Lele Konsumsi",
      subtitle: "Segar panen langsung dari kolam desa",
      description:
        "Ikan lele konsumsi berkualitas dengan pemeliharaan pakan terukur, siap memenuhi kebutuhan rumah tangga, warung kuliner, dan pasar lokal Kecamatan Petir serta Serang.",
      highlights: ["Panen rutin segar", "Ukuran seragam siap olah", "Pemesanan eceran & partai"],
      image: "/images/potensi-lele.jpg",
    },
    {
      id: "bibit-lele",
      name: "Bibit Lele",
      subtitle: "Benih unggul sehat untuk pembesaran",
      description:
        "Penyediaan bibit ikan lele sehat, lincah, dan terseleksi untuk mendukung pembudidaya pemula maupun kelompok ternak ikan di sekitar Kabupaten Serang.",
      highlights: ["Sortir ukuran rapi", "Daya tahan tinggi", "Konsultasi tebar bersama BUMDes"],
      image: "/images/pertanian-sanding.jpg",
    },
  ],
  agriculture: {
    areaHa: 111,
    totalAreaHa: 279,
    summary:
      "Selain sektor perikanan air tawar, Desa Sanding memiliki 111 Ha lahan sawah dan pertanian produktif dari total luas wilayah 279 Ha yang menopang ketahanan pangan warga.",
  },
} as const;

export const APBDES_2026 = {
  year: 2026,
  pendapatan: 939_261_003,
  belanja: 982_625_920,
  penerimaanPembiayaan: 48_364_917,
  pengeluaranPembiayaan: 5_000_000,
  pembiayaanNetto: 48_364_917 - 5_000_000,
  totalSumberDana: 939_261_003 + 48_364_917,
  totalPenggunaan: 982_625_920 + 5_000_000,
  silpa: 939_261_003 + 48_364_917 - (982_625_920 + 5_000_000),
  balihoStatus: "File baliho APBDes 2026 resolusi HD siap ditayangkan setelah finalisasi unggah operator.",
  pillars: [
    {
      label: "Total Pendapatan Desa",
      amount: 939_261_003,
      share: 95.1,
      note: "Dana Desa, Alokasi Dana Desa (ADD), dan sumber pendapatan sah desa.",
      tone: "emerald" as const,
    },
    {
      label: "Total Belanja Desa",
      amount: 982_625_920,
      share: 99.5,
      note: "Penyelenggaraan pemerintahan, pembangunan infrastruktur, pembinaan, dan pemberdayaan.",
      tone: "navy" as const,
    },
    {
      label: "Penerimaan Pembiayaan",
      amount: 48_364_917,
      share: 4.9,
      note: "SiLPA tahun anggaran sebelumnya dan penerimaan pembiayaan desa.",
      tone: "amber" as const,
    },
    {
      label: "Pengeluaran Pembiayaan",
      amount: 5_000_000,
      share: 0.5,
      note: "Penyertaan modal usaha desa / BUMDes dan pos pembiayaan lainnya.",
      tone: "slate" as const,
    },
  ],
};

export const SURAT_TYPES: SuratType[] = [
  {
    id: "sku",
    code: "SKU",
    name: "Surat Keterangan Usaha",
    shortDesc: "Pengantar resmi kegiatan usaha, UMKM, atau persyaratan perbankan.",
    category: "Umum",
    requirements: ["KTP Elektronik pemohon", "Kartu Keluarga (KK)", "Alamat & jenis usaha aktif"],
    extraFields: [
      { key: "nama_usaha", label: "Nama / Jenis Usaha", placeholder: "Contoh: Budidaya Lele / Warung Sembako", required: true },
      { key: "lokasi_usaha", label: "Alamat Lokasi Usaha", placeholder: "RT/RW dan Dusun di Desa Sanding", required: true },
    ],
  },
  {
    id: "skck",
    code: "SKCK",
    name: "Surat Pengantar SKCK",
    shortDesc: "Pengantar kepolisian untuk melamar pekerjaan atau keperluan resmi.",
    category: "Umum",
    requirements: ["KTP Elektronik pemohon", "Kartu Keluarga (KK)", "Keterangan keperluan SKCK"],
    extraFields: [
      { key: "keperluan", label: "Keperluan Pengurusan SKCK", placeholder: "Contoh: Melamar pekerjaan / pendaftaran instansi", required: true },
    ],
  },
  {
    id: "domisili",
    code: "SKD",
    name: "Surat Keterangan Domisili",
    shortDesc: "Keterangan tempat tinggal resmi warga tetap maupun pendatang.",
    category: "Kependudukan",
    requirements: ["KTP Elektronik / Surat Pindah", "Kartu Keluarga (KK)", "Keterangan RT/RW setempat"],
    extraFields: [
      { key: "status_tinggal", label: "Status Tempat Tinggal", placeholder: "Warga tetap / Warga pendatang", required: true },
      { key: "keperluan", label: "Keperluan Surat", placeholder: "Contoh: Administrasi bank / sekolah", required: true },
    ],
  },
  {
    id: "sktm-pendidikan",
    code: "SKTM-P",
    name: "SKTM Pendidikan",
    shortDesc: "Keterangan tidak mampu untuk sekolah, beasiswa, atau KIP.",
    category: "Kesejahteraan",
    requirements: ["Kartu Keluarga (KK)", "KTP orang tua / wali", "Nama sekolah atau perguruan tinggi"],
    extraFields: [
      { key: "nama_siswa", label: "Nama Siswa / Mahasiswa", placeholder: "Nama lengkap peserta didik", required: true },
      { key: "sekolah", label: "Nama Sekolah / Kampus", placeholder: "Contoh: SMAN 1 Petir / Universitas ...", required: true },
    ],
  },
  {
    id: "sktm-bpjs",
    code: "SKTM-K",
    name: "SKTM PBI / BPJS",
    shortDesc: "Pengajuan bantuan iuran jaminan kesehatan pemerintah.",
    category: "Kesejahteraan",
    requirements: ["KTP Elektronik", "Kartu Keluarga (KK)", "Pengantar RT/RW setempat"],
    extraFields: [
      { key: "faskes", label: "Puskesmas / Faskes Tujuan", placeholder: "Contoh: Puskesmas Petir", required: true },
    ],
  },
  {
    id: "sktm-rsud",
    code: "SKTM-RS",
    name: "SKTM Pengobatan RSUD",
    shortDesc: "Rekomendasi keringanan biaya perawatan rumah sakit rujukan.",
    category: "Kesejahteraan",
    requirements: ["KTP pasien & penanggung jawab", "Kartu Keluarga (KK)", "Surat rujukan / keterangan RSUD"],
    extraFields: [
      { key: "nama_pasien", label: "Nama Pasien", placeholder: "Nama lengkap sesuai KTP/KK", required: true },
      { key: "rumah_sakit", label: "Rumah Sakit Rujukan", placeholder: "Contoh: RSUD dr. Drajat Prawiranegara", required: true },
    ],
  },
  {
    id: "kematian",
    code: "SKM",
    name: "Surat Keterangan Kematian",
    shortDesc: "Pelaporan dan pengurusan administrasi kematian warga desa.",
    category: "Kependudukan",
    requirements: ["KTP / KK almarhum(ah)", "KTP pelapor", "Tanggal & tempat meninggal dunia"],
    extraFields: [
      { key: "nama_almarhum", label: "Nama Lengkap Almarhum / Almarhumah", placeholder: "Sesuai dokumen kependudukan", required: true },
      { key: "waktu_wafat", label: "Hari, Tanggal & Tempat Meninggal", placeholder: "Contoh: Senin, 10 Desember 2026 di Desa Sanding", required: true },
    ],
  },
  {
    id: "belum-menikah",
    code: "SKBM",
    name: "Keterangan Belum Menikah",
    shortDesc: "Pernyataan status lajang untuk syarat pernikahan, kerja, atau studi.",
    category: "Kependudukan",
    requirements: ["KTP Elektronik pemohon", "Kartu Keluarga (KK)", "Pengantar RT/RW setempat"],
    extraFields: [
      { key: "keperluan", label: "Keperluan Surat", placeholder: "Contoh: Persyaratan nikah KUA / lamaran kerja", required: true },
    ],
  },
  {
    id: "beda-nama",
    code: "SKBN",
    name: "Keterangan Beda Nama / NIK",
    shortDesc: "Penyesuaian data nama atau NIK yang berbeda antar dokumen resmi.",
    category: "Kependudukan",
    requirements: ["KTP Elektronik & KK", "Dokumen pembanding (ijazah / akta / buku nikah)", "Rincian perbedaan penulisan"],
    extraFields: [
      { key: "data_benar", label: "Nama / NIK yang Benar (Sesuai KTP/KK)", placeholder: "Tulis nama atau NIK acuan resmi", required: true },
      { key: "data_berbeda", label: "Nama / NIK yang Tercantum Berbeda", placeholder: "Contoh: Tercantum di Ijazah / Buku Tabungan sebagai ...", required: true },
    ],
  },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    slug: "layanan-adminduk-digital-disdukcapil-desa-sanding",
    title: "Kantor Desa Sanding Buka Layanan Adminduk Digital Terintegrasi Disdukcapil Kab. Serang",
    category: "Pengumuman",
    date: "20 Desember 2026",
    readTime: "3 menit baca",
    author: "Kasi Pelayanan Desa Sanding",
    image: "/images/balai-sanding.jpg",
    excerpt:
      "Desa Sanding masuk daftar desa di Kabupaten Serang yang melayani pengurusan dokumen kependudukan seperti KK dan Akta Kelahiran secara digital langsung di kantor desa.",
    content: [
      "Masyarakat Desa Sanding kini semakin dimudahkan dalam mengurus dokumen kependudukan setelah Desa Sanding tercatat dalam daftar desa yang mendukung layanan administrasi kependudukan (Adminduk) digital bersama Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil) Kabupaten Serang.",
      "Melalui inovasi pelayanan tersebut, warga dapat memproses pengajuan dokumen penting seperti Kartu Keluarga (KK), Akta Kelahiran, serta layanan pencatatan sipil lainnya langsung di Kantor Balai Desa Sanding, Jl. Raya Petir-Cadasari KM.2, tanpa harus selalu menempuh perjalanan jauh ke kantor dinas kabupaten.",
      "Pemerintah Desa Sanding memadukan kemudahan ini dengan formulir Layanan Mandiri online di desasanding.my.id agar warga dapat melengkapi berkas awal dari rumah sebelum verifikasi petugas.",
      "Sumber rujukan: Pemberitaan Layanan Adminduk Desa Kabupaten Serang (Banten Raya, bantenraya.com).",
    ],
  },
  {
    slug: "rekonstruksi-jalan-desa-sanding-dpupr-serang-2026",
    title: "Rekonstruksi Jalan Desa Sanding Masuk Program Infrastruktur DPUPR Kabupaten Serang 2026",
    category: "Pembangunan",
    date: "20 September 2026",
    readTime: "3 menit baca",
    author: "Redaksi Desa Sanding",
    image: "/images/jalan-sanding.jpg",
    excerpt:
      "Ruas Jalan Desa Sanding Kecamatan Petir masuk paket pekerjaan rekonstruksi jalan Dinas PUPR Kabupaten Serang bersumber DAU APBD 2026 dengan pagu sekitar Rp 330 juta.",
    content: [
      "Akses mobilitas masyarakat Desa Sanding mendapat dukungan peningkatan infrastruktur melalui paket pekerjaan Rekonstruksi Jalan Desa Sanding Kecamatan Petir yang dikelola Dinas Pekerjaan Umum dan Penataan Ruang (DPUPR) Kabupaten Serang.",
      "Berdasarkan catatan pengadaan publik Kabupaten Serang (SPSE / INAPROC) Tahun Anggaran 2026, proyek peningkatan jalan tersebut didanai melalui Dana Alokasi Umum (DAU) APBD Kabupaten Serang dengan pagu anggaran sekitar Rp 330.000.000 dan jadwal tahapan kontrak pada paruh kedua 2026.",
      "Pelaksanaan rekonstruksi jalan yang didampingi paket pengawasan teknis supervisi ini diharapkan semakin melancarkan konektivitas warga antar desa di wilayah Kecamatan Petir, termasuk ruas penghubung Sanding, Petir, dan Sindangsari, serta mempermudah distribusi hasil pertanian dan budidaya ikan lele warga.",
      "Sumber rujukan: Data Pengadaan Publik SPSE / INAPROC Kabupaten Serang (DPUPR Kab. Serang TA 2026).",
    ],
  },
  {
    slug: "portal-layanan-mandiri-9-surat-desa-sanding",
    title: "Layanan Mandiri 9 Jenis Surat Resmi Desa Sanding Kini Bisa Diajukan Secara Online",
    category: "Pengumuman",
    date: "22 Desember 2026",
    readTime: "3 menit baca",
    author: "Kasi Pelayanan Desa Sanding",
    image: "/images/balai-sanding.jpg",
    excerpt:
      "Warga Desa Sanding kini dapat mengisi permohonan SKU, SKCK, Domisili, SKTM, Surat Kematian, Belum Menikah, hingga Beda Nama/NIK langsung dari ponsel.",
    content: [
      "Pemerintah Desa Sanding menghadirkan kanal Layanan Mandiri digital melalui desasanding.my.id untuk mempercepat administrasi warga di 14 RT dan 3 RW secara transparan dan bebas pungutan liar.",
      "Melalui halaman Layanan, warga cukup memilih salah satu dari 9 jenis surat resmi yang tersedia, melengkapi identitas sesuai KTP dan KK, lalu mengirim ringkasan permohonan ke WhatsApp resmi pelayanan desa di nomor 0812-1001-6388.",
      "Petugas pelayanan kantor desa di Jl. Raya Petir-Cadasari KM.2 siap memverifikasi berkas pada hari kerja Senin sampai Jumat, sementara pengiriman permohonan online terbuka 24 jam termasuk akhir pekan.",
    ],
  },
  {
    slug: "penguatan-budidaya-ikan-lele-bumdes-sukses-bersama",
    title: "BUMDes Sukses Bersama Dorong Produksi Lele Konsumsi dan Bibit Lele Desa Sanding",
    category: "Ekonomi Desa",
    date: "18 Desember 2026",
    readTime: "4 menit baca",
    author: "Redaksi Desa Sanding",
    image: "/images/potensi-lele.jpg",
    excerpt:
      "Sinergi BUMDes Sukses Bersama dan kelompok pembudidaya masyarakat menjadikan budidaya ikan lele sebagai penggerak ekonomi lokal unggulan.",
    content: [
      "Budidaya ikan lele menjadi sektor unggulan ekonomi Desa Sanding yang dikelola secara berkelanjutan oleh BUMDes Sukses Bersama berdampingan dengan kelompok masyarakat pembudidaya.",
      "Dua lini produk utama yang tersedia bagi pembeli lokal maupun mitra usaha mencakup Lele Konsumsi siap olah dan Bibit Lele terseleksi untuk kebutuhan pembesaran kolam baru.",
      "Masyarakat, pelaku usaha kuliner, maupun calon pembudidaya dapat menghubungi langsung layanan pemesanan BUMDes Sukses Bersama melalui WhatsApp 0812-9911-6630.",
    ],
  },
  {
    slug: "transparansi-apbdes-2026-desa-sanding-berimbang",
    title: "Publikasi APBDes Tahun Anggaran 2026 Desa Sanding Resmi Dibuka Untuk Publik",
    category: "Transparansi",
    date: "12 Desember 2026",
    readTime: "3 menit baca",
    author: "Kaur Keuangan Desa Sanding",
    image: "/images/hero-sanding.jpg",
    excerpt:
      "Komitmen pemerintahan desa yang transparan dan akuntabel diwujudkan melalui keterbukaan realisasi anggaran pendapatan, belanja, dan pembiayaan 2026.",
    content: [
      "Sebagai wujud penerapan Misi Desa Sanding HARMONIS dalam pengelolaan keuangan dan aset desa secara akuntabel, rincian APBDes Tahun Anggaran 2026 kini dapat diakses langsung oleh seluruh warga.",
      "Total pendapatan desa tahun 2026 tercatat sebesar Rp 939.261.003 dengan penerimaan pembiayaan Rp 48.364.917, sehingga total sumber dana mencapai Rp 987.625.920.",
      "Alokasi belanja desa ditetapkan sebesar Rp 982.625.920 ditambah pengeluaran pembiayaan Rp 5.000.000, mewujudkan postur anggaran berimbang dengan sisa anggaran Rp 0.",
    ],
  },
  {
    slug: "perbaikan-pju-penerangan-jalan-umum-desa-sanding",
    title: "Pemkab Serang Lakukan Perbaikan Penerangan Jalan Umum (PJU) di Wilayah Desa Sanding",
    category: "Pembangunan",
    date: "14 November 2026",
    readTime: "3 menit baca",
    author: "Redaksi Desa Sanding",
    image: "/images/jalan-sanding.jpg",
    excerpt:
      "Penanganan dan perbaikan titik Penerangan Jalan Umum di Desa Sanding Kecamatan Petir meningkatkan keselamatan serta kenyamanan aktivitas warga pada malam hari.",
    content: [
      "Pemerintah Kabupaten Serang melalui perangkat dinas terkait melaksanakan kegiatan penanganan dan perbaikan Penerangan Jalan Umum (PJU) di sejumlah titik strategis Kecamatan Petir, termasuk di wilayah Desa Sanding.",
      "Berfungsinya kembali lampu penerangan jalan utama di koridor desa mendukung keselamatan pengguna jalan, menekan risiko gangguan keamanan lingkungan, serta menghidupkan aktivitas ekonomi warga di sore hingga malam hari.",
      "Pemerintah Desa Sanding mengajak masyarakat untuk turut menjaga fasilitas umum yang telah diperbaiki dan segera melaporkan kepada perangkat desa apabila ditemukan titik lampu jalan yang padam.",
      "Sumber rujukan: Portal Resmi Pemerintah Kabupaten Serang (serangkab.go.id).",
    ],
  },
  {
    slug: "sosialisasi-pencegahan-stunting-untirta-desa-sanding",
    title: "Sosialisasi Pencegahan Stunting dan Edukasi Gizi Keluarga Bersama Akademisi UNTIRTA",
    category: "Pengumuman",
    date: "19 Juli 2023",
    readTime: "4 menit baca",
    author: "Kasi Kesejahteraan Desa Sanding",
    image: "/images/posyandu-sanding.jpg",
    excerpt:
      "Program pengabdian masyarakat Universitas Sultan Ageng Tirtayasa (UNTIRTA) memperkuat edukasi gizi seimbang, pola asuh anak, dan PHBS bagi warga Desa Sanding.",
    content: [
      "Upaya peningkatan mutu kesehatan keluarga di Desa Sanding turut diperkuat melalui kegiatan pengabdian masyarakat bertajuk Sosialisasi Pencegahan Stunting di Desa Sanding, Kecamatan Petir, Kabupaten Serang bersama akademisi Universitas Sultan Ageng Tirtayasa (UNTIRTA).",
      "Kegiatan edukasi yang juga didokumentasikan dalam publikasi pengabdian masyarakat oleh Devi Faustine Elvina Nuryadin (Juli 2023) tersebut menyasar para orang tua, ibu rumah tangga, dan kader kesehatan desa mengenai pemenuhan gizi seimbang, pemberian ASI eksklusif, imunisasi, pemantauan tumbuh kembang balita, serta Perilaku Hidup Bersih dan Sehat (PHBS).",
      "Langkah ini selaras dengan misi keempat Pemerintah Desa Sanding untuk meningkatkan mutu pendidikan dan pelayanan kesehatan masyarakat melalui kolaborasi rutin kader Posyandu dan TP PKK di seluruh dusun.",
      "Sumber rujukan: Publikasi Pengabdian Masyarakat UNTIRTA (ResearchGate, Juli 2023) dan Portal Pemkab Serang.",
    ],
  },
  {
    slug: "sinergi-tata-kelola-akuntabel-dan-jumat-bersih-petir",
    title: "Desa Sanding Dukung Tata Kelola Akuntabel Kecamatan Petir dan Aksi Jumat Bersih",
    category: "Pemerintahan",
    date: "08 Oktober 2026",
    readTime: "3 menit baca",
    author: "Sekretariat Desa Sanding",
    image: "/images/pertanian-sanding.jpg",
    excerpt:
      "Sebagai bagian dari 15 desa di Kecamatan Petir peraih Juara 1 SAKIP Award Kabupaten Serang, Desa Sanding mendorong akuntabilitas kerja dan gerakan kebersihan lingkungan.",
    content: [
      "Desa Sanding (kode wilayah Kemendagri 36.04.19.2010) sebagai salah satu dari 15 desa di Kecamatan Petir terus memperkuat budaya tata kelola pemerintahan yang tertib, transparan, dan akuntabel.",
      "Semangat tersebut sejalan dengan prestasi Kecamatan Petir yang meraih Juara 1 SAKIP Award tingkat kecamatan se-Kabupaten Serang atas kinerja perencanaan hingga evaluasi program pemerintahan yang terukur.",
      "Di bidang lingkungan hidup, Pemerintah Desa Sanding bersama BPD, LPM, PKK, dan Karang Taruna juga mendukung gerakan Jumat Bersih dan kebersihan pemukiman menuju lingkungan desa yang asri serta bebas sampah.",
      "Sumber rujukan: Portal Resmi Pemerintah Kabupaten Serang (serangkab.go.id).",
    ],
  },
  {
    slug: "penanganan-cuaca-ekstrem-bpbd-tagana-desa-sanding",
    title: "Sinergi BPBD dan Tagana Tangani Dampak Cuaca Ekstrem di Kp. Sanding Nyomplong dan Sanding Lebak",
    category: "Kebencanaan",
    date: "18 November 2021",
    readTime: "3 menit baca",
    author: "Kasi Kesejahteraan Desa Sanding",
    image: "/images/pertanian-sanding.jpg",
    excerpt:
      "BPBD bersama Tagana Kabupaten Serang mendata dan menangani kerusakan rumah warga akibat hujan deras disertai angin kencang di Kp. Sanding Nyomplong dan Kp. Sanding Lebak.",
    content: [
      "Hujan deras disertai angin kencang yang melanda wilayah Kecamatan Petir sempat berdampak pada dua rumah warga di Desa Sanding, yakni di Kampung Sanding Nyomplong (RT 001/RW 001) dan Kampung Sanding Lebak (RT 006/RW 002).",
      "Berdasarkan catatan laporan kebencanaan melalui petugas Tagana Kabupaten Serang (Bapak Dede Safaat) dan BPBD Kabupaten Serang, satu rumah permanen di Kp. Sanding Nyomplong mengalami kerusakan sedang di bagian depan, sementara satu rumah semi-permanen di Kp. Sanding Lebak mengalami kerusakan berat.",
      "Unsur BPBD, Tagana, aparat desa, serta warga setempat segera melakukan pendataan dan langkah tanggap darurat. Pemerintah Desa Sanding mengimbau warga untuk selalu waspada menghadapi musim hujan angin kencang serta segera menghubungi perangkat desa atau Bhabinkamtibmas (0877-8861-3010) bila terjadi kondisi darurat.",
      "Sumber rujukan: Arsip Laporan Kebencanaan BPBD & Tagana Kabupaten Serang (serangkab.go.id).",
    ],
  },
  {
    slug: "profil-kepemimpinan-h-rosid-kepala-desa-sanding",
    title: "Kepemimpinan H. Rosid Mengawal Visi HARMONIS Desa Sanding Periode 2021-2029",
    category: "Pemerintahan",
    date: "15 Desember 2021",
    readTime: "3 menit baca",
    author: "Sekretariat Desa Sanding",
    image: "/images/balai-sanding.jpg",
    excerpt:
      "Terpilih melalui Pilkades Serentak Kabupaten Serang dan dilantik Bupati Serang Ratu Tatu Chasanah pada akhir 2021, H. Rosid membawa arah pembangunan Desa Sanding HARMONIS.",
    content: [
      "Kepala Desa Sanding, H. Rosid, terpilih melalui ajang Pemilihan Kepala Desa (Pilkades) Serentak Kabupaten Serang dan resmi dilantik oleh Bupati Serang Ratu Tatu Chasanah pada akhir tahun 2021.",
      "Selama masa bakti 2021 hingga 2029, kepemimpinan H. Rosid bersama jajaran 9 aparatur desa serta BPD memfokuskan pembangunan pada visi Desa Sanding yang HARMONIS: Handal, Aman, Religius, Makmur, Objektif, Nasionalis, Indah, dan Sejahtera.",
      "Prioritas utama diarahkan pada transparansi keuangan desa, peningkatan infrastruktur lingkungan, layanan administrasi prima, serta pengembangan usaha ekonomi masyarakat seperti budidaya ikan lele bersama BUMDes Sukses Bersama.",
      "Sumber rujukan: Arsip Pelantikan Pilkades Serentak Kabupaten Serang (BantenNews & HarianExpose, 2021).",
    ],
  },
];
