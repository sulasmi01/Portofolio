export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface SkillItem {
  index: string;
  title: string;
  detail: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface PortfolioProfile {
  fullName: string;
  shortName: string;
  headline: string;
  summary: string;
  location: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
  email: string;
  linkedinDisplay: string;
  linkedinUrl: string;
  githubDisplay: string;
  githubUrl: string;
  photoUrl: string;
  cvUrl: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    gpa: string;
  };
  metrics: Array<{ value: string; label: string }>;
}

export const DASHBOARD_PROJECT = {
  id: 'looker-dashboard',
  category: 'dashboard' as const,
  title: 'Dashboard Pelaporan Interaktif',
  platform: 'Looker Studio (Google Data Studio)',
  year: 'Proyek Nyata',
  description:
    'Dashboard visualisasi data dan pelaporan operasional yang dirancang menggunakan Google Looker Studio untuk membantu pemantauan data secara terstruktur, cepat dibaca, dan mendukung pengambilan keputusan.',
  editUrl:
    'https://datastudio.google.com/reporting/c0fe4754-e93b-4b32-9ea8-b65c00ad3a11/page/p_zhpqxb389d',
  embedUrl:
    'https://datastudio.google.com/embed/reporting/c0fe4754-e93b-4b32-9ea8-b65c00ad3a11/page/p_zhpqxb389d',
  viewUrl:
    'https://datastudio.google.com/reporting/c0fe4754-e93b-4b32-9ea8-b65c00ad3a11/page/p_zhpqxb389d',
  tools: 'Looker Studio · Spreadsheet · Analisis Data',
};

export const RESEARCH_PROJECT = {
  id: 'palm-oil-simclr',
  category: 'research' as const,
  title:
    'Klasifikasi Kematangan Buah Kelapa Sawit dengan SimCLR Berbasis HSV Controlled Augmentation',
  venue: 'Publikasi Ilmiah Nasional · Jurnal Sinta 3',
  year: '2026',
  summary:
    'Menerapkan pengolahan citra digital dan Self-Supervised Learning dengan Python untuk membangun model klasifikasi gambar; menunjukkan kemampuan analisis dan ketekunan dalam mengolah data.',
  methodology: [
    'Pengolahan citra digital pada dataset buah kelapa sawit menggunakan ruang warna HSV.',
    'Penerapan skema augmentasi terkontrol (HSV Controlled Augmentation) untuk menjaga informasi warna kematangan.',
    'Pelatihan representasi visual dengan pendekatan Self-Supervised Learning (SimCLR) berbasis Python.',
    'Evaluasi performa klasifikasi sebagai bukti ketelitian analisis dan pemahaman pengolahan data.',
  ],
  tools: 'Python · Pengolahan Citra · Self-Supervised Learning',
  journalUrl:
    'https://ejurnal.stmik-budidarma.ac.id/index.php/jurikom/article/view/9794',
};

export const PROFILE: PortfolioProfile = {
  fullName: 'Sulasmi Harahap, S.Kom.',
  shortName: 'Sulasmi Harahap',
  headline: 'Administrasi & Pengolahan Data',
  summary:
    'Lulusan S1 Sistem Informasi (IPK 3.49) dengan pengalaman kerja lebih dari 5 tahun di bidang operasional, administrasi bisnis, dan rekapitulasi data. Terampil mengolah spreadsheet (MS Excel/Google Sheets), memahami dasar SQL dan Python. Terbiasa mencatat stok, transaksi harian, dan data pelanggan secara teliti dan terstruktur di lingkungan kerja yang dinamis.',
  location: 'Medan, Sumatera Utara',
  phoneDisplay: '081 262867577',
  phoneRaw: '081262867577',
  whatsappUrl: 'https://wa.me/6281262867577',
  email: 'sulasmiharahap01@gmail.com',
  linkedinDisplay: 'linkedin.com/in/sulasmi-harahap-9a359a36a',
  linkedinUrl: 'https://www.linkedin.com/in/sulasmi-harahap-9a359a36a/',
  githubDisplay: 'github.com/sulasmi01',
  githubUrl: 'https://github.com/sulasmi01',
  photoUrl: '/assets/aistudio/Sulasmi__1__3fbd0e9e.png',
  cvUrl: '/assets/aistudio/CV_Sulasmi_Harahap_8c006ab4.pdf',
  education: {
    degree: 'S1 Sistem Informasi (S.Kom.)',
    institution: 'STMIK Triguna Dharma, Medan',
    period: '2022 – 2026',
    gpa: '3.49 / 4.00',
  },
  metrics: [
    { value: '5+ Tahun', label: 'Pengalaman operasional & administrasi' },
    { value: '3.49 / 4.00', label: 'IPK S1 Sistem Informasi' },
    { value: 'Sinta 3', label: 'Publikasi ilmiah nasional' },
    { value: 'SQL & Python', label: 'Fondasi pengolahan & visualisasi data' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ikan-segar-bunda',
    role: 'Admin Operasional',
    company: 'Ikan Segar Bunda',
    period: 'Jun 2026 – Sekarang',
    type: 'Operasional & Rekap Data',
    highlights: [
      'Melayani pelanggan melalui WhatsApp: menjawab pertanyaan, menerima dan mencatat pesanan ikan secara teliti, serta menjaga komunikasi tetap cepat dan ramah.',
      'Membuat invoice dan melakukan follow up ke pelanggan agar pesanan terkonfirmasi dan terproses dengan baik.',
      'Menyusun laporan rekap penjualan dan stok ikan setiap bulan menggunakan spreadsheet sebagai bahan evaluasi operasional.',
      'Menjaga keakuratan pencatatan pesanan dan stok agar sesuai dengan laporan penjualan.',
    ],
  },
  {
    id: 'batang-pane',
    role: 'Waiter (Part Time)',
    company: 'Batang Pane Food & Drink',
    period: 'Des 2020 – Okt 2026',
    type: 'Layanan & Pencatatan Harian',
    highlights: [
      'Membangun komunikasi yang efektif dengan pelanggan dan memproses pesanan.',
      'Mencatat transaksi harian serta stok bahan baku.',
      'Menjaga kebersihan area outlet.',
      'Menjaga komitmen kerja secara konsisten sambil menyelesaikan studi S1 tepat waktu.',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    index: '01.',
    title: 'MS Excel & Google Sheets',
    detail: 'Rekapitulasi penjualan, laporan bulanan, pengolahan tabel, dan kerapian data operasional.',
  },
  {
    index: '02.',
    title: 'Administrasi & Rekap Data',
    detail: 'Pembuatan invoice, pencatatan pesanan, arsip transaksi, dan dokumentasi terstruktur.',
  },
  {
    index: '03.',
    title: 'Manajemen Stok / Inventori',
    detail: 'Pemantauan stok barang dan bahan baku agar pencatatan sesuai dengan penjualan harian.',
  },
  {
    index: '04.',
    title: 'Python & Dasar SQL',
    detail: 'Pemahaman dasar kueri data, pemrosesan Python, serta visualisasi laporan di Looker Studio.',
  },
  {
    index: '05.',
    title: 'Layanan Pelanggan',
    detail: 'Komunikasi cepat, ramah, dan responsif melalui WhatsApp maupun interaksi langsung di outlet.',
  },
  {
    index: '06.',
    title: 'Akurasi & Ketelitian Data',
    detail: 'Verifikasi konsisten antara pesanan, stok, invoice, dan laporan akhir untuk meminimalkan selisih.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-ai',
    title: 'AI Intro (IBM SkillsBuild)',
    issuer: 'IBM',
    period: 'Apr 2026',
  },
  {
    id: 'dqlab-sql',
    title: 'Fundamental SQL & Data Science',
    issuer: 'DQLab',
    period: 'Mar – Agu 2025',
  },
  {
    id: 'dicoding-viz',
    title: 'Visualisasi Data & Python',
    issuer: 'Dicoding',
    period: 'Nov 2023 – Feb 2024',
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'Indonesia',
    level: 'Penutur asli',
  },
  {
    name: 'Inggris',
    level: 'Pasif: mampu membaca dan memahami dokumen kerja',
  },
];

export const MARQUEE_ITEMS = [
  'Administrasi Operasional',
  'Rekapitulasi Data',
  'Manajemen Stok',
  'Looker Studio',
  'MS Excel & Google Sheets',
  'Python & Dasar SQL',
  'Layanan Pelanggan',
];
