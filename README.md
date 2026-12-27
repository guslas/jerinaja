# JerinAja Studio

Landing page responsif untuk layanan pendampingan akademik, analisis data statistik (SPSS & Excel), dashboard Looker Studio, dan pengembangan website modern. Dibangun dengan gaya visual editorial hangat serta animasi *scroll-triggered* menggunakan **Next.js**, **Tailwind CSS**, dan **GSAP ScrollTrigger**.

## Fitur Utama

- **Bento Hero dengan Transisi Flood**: Layout bento asimetris di bagian atas yang otomatis membesar (*flood*) menjadi layar penuh saat di-scroll, lengkap dengan pergerakan stiker dan kartu samping.
- **Katalog Layanan Interaktif**: Accordion layanan dengan filter kategori (`Semua`, `Akademik & Riset`, `Data & Statistik`, `Web & Digital`) yang responsif untuk kursor desktop maupun sentuhan layar HP/tablet.
- **Alur Kerja "Dari Brief ke Beres"**: Timeline vertikal 4 langkah dengan garis putus-putus dan indikator bulat yang terisi mengikuti posisi scroll.
- **Portofolio Scatter-to-Grid**: Kartu proyek yang merapat rapi ke dalam grid saat di-scroll, dilengkapi tombol **Live Demo**.
- **Paket Bundling & Toggle Estimasi**: Pilihan paket harga dengan *fan-in animation* serta tombol switch antara harga **Reguler** dan **Prioritas Ekspres**.
- **Testimoni Stacked Deck & FAQ**: Kartu testimoni bertumpuk yang menempel (*sticky*) saat digulir serta bagian tanya jawab interaktif.
- **WhatsApp Brief Builder**: Formulir konsultasi yang otomatis memformat kebutuhan klien menjadi pesan siap kirim ke WhatsApp.
- **Dark / Light Mode**: Pengalih tema terang dan gelap yang halus di semua ukuran layar.

## Teknologi yang Digunakan

- **Framework**: [Next.js](https://nextjs.org/) (App Router) & React
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS
- **Animasi**: [GSAP](https://gsap.com/) (ScrollTrigger)
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## Struktur Proyek

```text
jerinaja/
├── public/
│   └── image/               # Aset gambar & screenshot preview
├── src/
│   ├── app/
│   │   ├── api/brief/       # Endpoint API brief (jika digunakan)
│   │   ├── globals.css      # Konfigurasi gaya global & Tailwind
│   │   ├── layout.tsx       # Root layout & font
│   │   └── page.tsx         # Halaman utama
│   ├── components/
│   │   ├── BriefForm.tsx            # Form brief ke WhatsApp
│   │   ├── FaqAccordion.tsx         # Komponen FAQ
│   │   └── JerinMotionLanding.tsx   # Komponen utama & animasi GSAP
│   └── data/
│       └── services.ts      # Data layanan, alur kerja, paket, & testimoni
└── package.json

git clone [https://github.com/guslas/jerinaja.git](https://github.com/guslas/jerinaja.git)


