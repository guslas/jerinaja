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

export const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WA kamu (format 62...)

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
      "Pendampingan penyusunan, revisi bab, konsultasi alur/metode, hingga olah data & interpretasi hasil.",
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
      "Penyusunan laporan magang/PKL, makalah, literature review, dan tugas terstruktur siap kumpul.",
    deliverables: [
      "Format sesuai pedoman kampus",
      "Makalah & kajian pustaka rapi",
      "Revisi minor sampai tuntas",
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
      "Penyusunan proposal penelitian/bisnis serta penulisan dan perapian artikel ilmiah maupun populer.",
    deliverables: [
      "Template jurnal nasional/kampus",
      "Parafrase & perapian bahasa akademik",
      "Daftar pustaka terstandar APA/IEEE",
    ],
    accentColor: "#FF9ECD",
  },
  {
    id: "presentasi-canva",
    title: "Presentasi Canva",
    category: "Akademik & Riset",
    badge: "Visual Tajam",
    priceStart: "Mulai 60K",
    summary:
      "Desain slide deck sidang skripsi, presentasi tugas, atau pitch deck bisnis yang bersih dan persuasif.",
    deliverables: [
      "Link editable Canva + ekspor PDF",
      "Visualisasi poin & grafik rapi",
      "Alur slide siap dipresentasikan",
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
      "Merapikan data mentah dari CSV, Excel, Python (Pandas), atau SQL agar bersih dan siap dianalisis.",
    deliverables: [
      "Deduplikasi & handling missing value",
      "Standarisasi format & struktur tabel",
      "File output siap olah statistik / BI",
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
      "Uji deskriptif, normalitas, homogenitas, T-test, N-Gain, hingga regresi menggunakan IBM SPSS.",
    deliverables: [
      "File output SPSS (.spv / .xlsx)",
      "Interpretasi hasil dalam narasi rapi",
      "Tabel siap tempel ke Bab IV",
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
      "Pembuatan dashboard interaktif di Looker Studio atau Excel untuk memantau KPI dan laporan rutin.",
    deliverables: [
      "Filter dinamis & visualisasi KPI",
      "Koneksi data mudah diperbarui",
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
      "Company profile, landing page, hingga sistem informasi sederhana menggunakan Next.js, PHP/Laravel, & MySQL.",
    deliverables: [
      "Desain responsif mobile & desktop",
      "Integrasi database MySQL / API",
      "Panduan deploy & serah terima source code",
    ],
    accentColor: "#FF9ECD",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Kirim Brief & Deadline",
    description:
      "Ceritakan kebutuhan laporan PKL, makalah, konsultasi skripsi, olah data, atau proyek web beserta target waktu Anda.",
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
    id: "paket-kilat",
    name: "Paket Tugas / Kilat",
    tagline: "Cocok untuk laporan PKL, makalah, dan tugas kuliah harian.",
    regularPrice: "Rp 50K",
    expressPrice: "Rp 85K",
    bgColor: "#FAF8F3",
    features: [
      "Makalah, tugas terstruktur, atau laporan PKL",
      "Perapian format & sitasi rapi",
      "Free 2x revisi minor",
      "Estimasi 1–3 hari kerja",
    ],
  },
  {
    id: "paket-skripsi",
    name: "Paket Pejuang Skripsi",
    tagline: "Pendampingan menyeluruh dari Bab 1–5 sampai siap sidang.",
    regularPrice: "Rp 290K",
    expressPrice: "Rp 420K",
    popular: true,
    bgColor: "#FDBA4B",
    features: [
      "Konsultasi alur, metode & revisi bab",
      "Olah data SPSS + interpretasi hasil",
      "Bonus slide deck presentasi Canva",
      "Prioritas komunikasi & revisi terarah",
    ],
  },
  {
    id: "paket-custom",
    name: "Paket Custom Data / Web",
    tagline: "Untuk dashboard interaktif, data cleaning, atau pembuatan website.",
    regularPrice: "Rp 350K",
    expressPrice: "Rp 550K",
    bgColor: "#7CC4FA",
    features: [
      "Next.js / Laravel / MySQL atau Looker Studio",
      "Pembersihan & transformasi dataset",
      "Source code rapi & dokumentasi singkat",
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
    question: "Apakah menerima laporan PKL, makalah, tugas kuliah, dan konsultasi skripsi?",
    answer:
      "Ya, kami melayani pendampingan laporan PKL/magang, makalah, literature review, tugas harian, proposal & artikel, hingga konsultasi skripsi dari penentuan alur sampai olah data SPSS.",
  },
  {
    id: "f2",
    question: "Bagaimana batas revisi yang diberikan?",
    answer:
      "Setiap layanan sudah termasuk revisi minor agar hasil sesuai brief awal atau catatan pembimbing (maksimal 2–3 kali revisi sesuai paket). Perubahan ruang lingkup besar akan didiskusikan terlebih dahulu.",
  },
  {
    id: "f3",
    question: "Apakah kerahasiaan data dan dokumen saya aman?",
    answer:
      "Pasti aman. Seluruh file, dataset mentah, dan identitas klien dijaga kerahasiaannya serta tidak dibagikan ke pihak lain maupun dipublikasikan tanpa izin Anda.",
  },
  {
    id: "f4",
    question: "Berapa lama estimasi waktu pengerjaan?",
    answer:
      "Tergantung tingkat kerumitan: tugas/makalah umumnya 1–3 hari kerja, olah data statistik 2–4 hari, sedangkan dashboard dan pembuatan website berkisar 5–14 hari kerja. Tersedia opsi prioritas ekspres jika deadline mendesak.",
  },
];
