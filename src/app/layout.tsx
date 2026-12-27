import type { Metadata } from "next";
import { Archivo_Black, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "JerinAja — Pendampingan Akademik, Analisis Data & Pengembangan Web",
  description:
    "Layanan pendampingan laporan PKL, makalah, tugas kuliah, konsultasi skripsi, penulisan artikel, olah data SPSS, dashboard Looker Studio, dan pembuatan website modern.",
  keywords: [
    "laporan PKL",
    "makalah",
    "tugas kuliah",
    "konsultasi skripsi",
    "artikel",
    "olah data SPSS",
    "dashboard Looker Studio",
    "pembuatan website Next.js",
  ],
  icons: {
    icon: "/logojerin.jpeg",
    shortcut: "/logojerin.jpeg",
    apple: "/logojerin.jpeg",
  },
  openGraph: {
    title: "JerinAja — Beres Hari Ini!",
    description:
      "Pendampingan akademik, olah data statistik, dan pembuatan website modern — dikerjakan terstruktur tanpa drama.",
    type: "website",
    locale: "id_ID",
    images: ["/logojerin.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${archivoBlack.variable} font-sans bg-[#FAF8F3] text-[#1F1A17] antialiased selection:bg-[#FDBA4B] selection:text-[#1F1A17]`}
      >
        {children}
      </body>
    </html>
  );
}
