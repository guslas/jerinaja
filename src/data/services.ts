export type ServiceCategory =
  | "Semua"
  | "Akademik & Riset"
  | "Data & Statistik"
  | "Web & Digital";

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "Semua">;
  badge: string;
  priceStart: string;
  summary: string;
  deliverables: string[];
  accentColor: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  color: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  regularPrice: string;
  expressPrice: string;
  popular?: boolean;
  bgColor: string;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  bgColor: string;
  tag: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = "62895428839913"; // Ganti dengan nomor WA kamu (format 62...)

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Semua",
  "Akademik & Riset",
  "Data & Statistik",
  "Web & Digital",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "skripsi-s1",
    title: "Thesis & Skripsi S1",
    category: "Akademik & Riset",
    badge: "Paling Dicari",
    priceStart: "Mulai 150K",
    summary:
      "Pendampingan Bab 1–5, revisi dosen, konsultasi alur/metode, hingga olah data & interpretasi hasil. S1 mulai Rp150K/bab (Full Rp1,5jt) · S2/Tesis mulai Rp400K/bab (Full Rp3,8jt).",
    deliverables: [
      "Struktur & kerangka Bab 1–5",
      "Perapian sitasi (Mendeley / Zotero)",
      "Pendampingan revisi & persiapan sidang",
    ],
    accentColor: "#FDBA4B",
  },
  {
    id: "laporan-pkl",
    title: "Laporan PKL & Tugas Kuliah",
    category: "Akademik & Riset",
    badge: "Respons Cepat",
    priceStart: "Mulai 50K",
    summary:
      "Penyusunan laporan magang/PKL (mulai Rp120K), makalah/essay/review jurnal (mulai Rp50K–65K), dan perapian dokumen Word siap kumpul.",
    deliverables: [
      "Format APA / IEEE & daftar isi otomatis",
      "Rapikan file Word & PDF siap cetak",
      "Revisi minor 2x sampai tuntas",
    ],
    accentColor: "#7CC4FA",
  },
  {
    id: "proposal-artikel",
    title: "Proposal & Artikel",
    category: "Akademik & Riset",
    badge: "Publikasi",
    priceStart: "Mulai 100K",
    summary:
      "Penyusunan proposal penelitian (Sempro), review jurnal nasional/internasional, literature review, dan artikel ilmiah siap submit.",
    deliverables: [
      "Referensi jurnal terbaru (Sinta / Scopus)",
      "Parafrase & cek kemiripan rapi",
      "Daftar pustaka terstandar APA/IEEE (Mendeley)",
    ],
    accentColor: "#FF9ECD",
  },
  {
    id: "presentasi-canva",
    title: "Presentasi Canva",
    category: "Akademik & Riset",
    badge: "Visual Tajam",
    priceStart: "Mulai 50K",
    summary:
      "Desain slide deck sidang skripsi/tesis, sempro, presentasi tugas, atau pitch deck bisnis yang bersih dan persuasif (10–15 slide custom).",
    deliverables: [
      "Link editable Canva + ekspor PDF",
      "Visualisasi poin & grafik rapi",
      "Poin bicara singkat (speaker notes)",
    ],
    accentColor: "#FDBA4B",
  },
  {
    id: "data-cleaning",
    title: "Data Cleaning & Preparation",
    category: "Data & Statistik",
    badge: "Excel / Python / SQL",
    priceStart: "Mulai 75K",
    summary:
      "Merapikan data mentah kuesioner, CSV, atau Excel yang berantakan agar bersih, terstruktur, dan siap diolah ke SPSS maupun dashboard BI.",
    deliverables: [
      "Hapus duplikat, missing value & outlier",
      "Reverse coding item negatif & total skor",
      "File Excel (.xlsx) rapi siap olah",
    ],
    accentColor: "#7CC4FA",
  },
  {
    id: "olah-data-statistik",
    title: "Olah Data Statistik",
    category: "Data & Statistik",
    badge: "IBM SPSS",
    priceStart: "Mulai 120K",
    summary:
      "Uji satuan SPSS (mulai Rp25K–60K/uji: Validitas, Reliabilitas, Asumsi Klasik, Korelasi, Regresi, t/F/R², Non-Parametrik) atau paket lengkap + narasi Bab 4 (S1 Rp350K / S2 Rp750K).",
    deliverables: [
      "File Input (.sav) & Output SPSS (.spv)",
      "Tabel rekap rapi standar penulisan ilmiah",
      "Interpretasi Bab 4 & tanya-jawab sampai paham",
    ],
    accentColor: "#FF7A2F",
  },
  {
    id: "dashboard-visualisasi",
    title: "Dashboard Visualisasi",
    category: "Data & Statistik",
    badge: "Looker / Excel",
    priceStart: "Mulai 150K",
    summary:
      "Pembuatan dashboard interaktif di Looker Studio atau Excel untuk memantau KPI penjualan, absensi, dan laporan evaluasi rutin.",
    deliverables: [
      "Filter dinamis & visualisasi KPI utama",
      "Koneksi otomatis ke Google Sheets",
      "Panduan singkat penggunaan dashboard",
    ],
    accentColor: "#0F5C3E",
  },
  {
    id: "pembuatan-website",
    title: "Pembuatan Website",
    category: "Web & Digital",
    badge: "Full-Stack",
    priceStart: "Mulai 350K",
    summary:
      "Landing page & portofolio Next.js (mulai Rp350K–450K) hingga sistem web admin custom dengan database (mulai Rp1,2jt) yang responsif dan siap online.",
    deliverables: [
      "Desain responsif mobile & desktop (Dark/Light)",
      "Integrasi WhatsApp / Database MySQL / API",
      "Deploy Vercel & serah terima source code",
    ],
    accentColor: "#FF9ECD",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Kirim Brief & Deadline",
    description:
      "Ceritakan kebutuhan laporan PKL, makalah, konsultasi skripsi/tesis, olah data, atau proyek web beserta target waktu Anda.",
    color: "#FDBA4B",
  },
  {
    number: "02",
    title: "Cek Scope & Estimasi",
    description:
      "Tim kami meninjau struktur dokumen, dataset, atau fitur web lalu memberi estimasi biaya dan jadwal yang transparan.",
    color: "#7CC4FA",
  },
  {
    number: "03",
    title: "Pengerjaan & Update Progress",
    description:
      "Proses dilakukan bertahap dengan update progres berkala agar Anda bisa memantau hasil sejak awal tanpa was-was.",
    color: "#FF9ECD",
  },
  {
    number: "04",
    title: "Revisi & Serah Terima",
    description:
      "Setelah pengecekan kualitas dan revisi minor selesai, seluruh file final diserahkan rapi dan siap langsung digunakan.",
    color: "#0F5C3E",
  },
];

export const PACKAGES: PricingPackage[] = [
  {
    id: "paket-sempro",
    name: "Paket Sempro (Bab 1–3)",
    tagline: "Pendampingan lengkap proposal penelitian sampai siap seminar.",
    regularPrice: "Rp 450K",
    expressPrice: "Rp 650K",
    bgColor: "#FAF8F3",
    features: [
      "Penyusunan / pendampingan Bab 1–3 (S1)",
      "Referensi jurnal terbaru & sitasi Mendeley",
      "Bonus slide deck presentasi Sempro (Canva)",
      "Free 2x revisi minor",
    ],
  },
  {
    id: "paket-olah-data",
    name: "Olah Data + Bab 4 & 5",
    tagline: "Paling pas untuk pejuang skripsi yang mau hasil SPSS & narasi beres.",
    regularPrice: "Rp 550K",
    expressPrice: "Rp 790K",
    popular: true,
    bgColor: "#FDBA4B",
    features: [
      "Data cleaning + olah data SPSS lengkap",
      "Tabel rekap ilmiah & narasi Bab 4 + Bab 5",
      "Bonus slide presentasi Sidang Akhir",
      "Konsultasi hasil uji sampai paham & 3x revisi",
    ],
  },
  {
    id: "paket-custom",
    name: "Paket Web & Dashboard",
    tagline: "Untuk landing page modern, sistem admin, atau dashboard BI.",
    regularPrice: "Rp 450K",
    expressPrice: "Rp 690K",
    bgColor: "#7CC4FA",
    features: [
      "Next.js / Laravel atau Looker Studio",
      "Pembersihan & integrasi data Google Sheets",
      "Source code rapi & deploy online (Vercel)",
      "Sesi serah terima & panduan pakai",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Raka P.",
    role: "Mahasiswa Teknik, Semarang",
    quote:
      "Alur konsultasi skripsinya enak banget, revisi dosen dibantu bedah satu-satu sampai uji SPSS Bab IV beres dan paham pas sidang.",
    bgColor: "#FDBA4B",
    tag: "Skripsi & SPSS",
  },
  {
    id: "t2",
    name: "Nadia A.",
    role: "Mahasiswi Manajemen",
    quote:
      "Laporan PKL dan slide presentasi Canva selesai tepat waktu, tampilannya rapi banget dan langsung ACC tanpa banyak catatan.",
    bgColor: "#FF9ECD",
    tag: "Laporan PKL",
  },
  {
    id: "t3",
    name: "Dimas S.",
    role: "Founder UMKM Lokal",
    quote:
      "Minta dibuatkan landing page Next.js + dashboard penjualan Excel. Komunikasi santai, hasil bersih, dan gampang dikelola sendiri.",
    bgColor: "#7CC4FA",
    tag: "Web & Dashboard",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "Apakah menerima laporan PKL, makalah, skripsi S1, hingga tesis S2?",
    answer:
      "Ya, kami melayani pendampingan laporan PKL/magang, makalah, literature review, proposal & artikel, skripsi S1, hingga tesis S2 serta olah data SPSS (satuan maupun paket lengkap + Bab 4).",
  },
  {
    id: "f2",
    question: "Bagaimana sistem pembayarannya?",
    answer:
      "Pembayaran menggunakan DP 50% setelah scope & estimasi biaya disepakati, lalu pelunasan 50% setelah hasil akhir dicek sebelum seluruh file final dikirim.",
  },
  {
    id: "f3",
    question: "Bagaimana batas revisi yang diberikan?",
    answer:
      "Setiap layanan sudah termasuk revisi minor agar hasil sesuai brief awal atau catatan pembimbing (maksimal 2–3 kali revisi sesuai paket). Perubahan ruang lingkup besar akan didiskusikan terlebih dahulu.",
  },
  {
    id: "f4",
    question: "Apakah kerahasiaan data dan dokumen saya aman?",
    answer:
      "Pasti aman. Seluruh file, dataset mentah, dan identitas klien dijaga kerahasiaannya serta tidak dibagikan ke pihak lain maupun dipublikasikan tanpa izin Anda.",
  },
  {
    id: "f5",
    question: "Berapa lama estimasi waktu pengerjaan?",
    answer:
      "Tergantung tingkat kerumitan: tugas/makalah umumnya 1–3 hari kerja, olah data statistik 2–4 hari, sedangkan dashboard dan pembuatan website berkisar 5–14 hari kerja. Tersedia opsi Prioritas Ekspres (+30%–50%) jika deadline mendesak.",
  },
];
