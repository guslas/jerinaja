"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Zap,
  Check,
  BarChart3,
  FileText,
  ShieldCheck,
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  WORKFLOW_STEPS,
  PACKAGES,
  TESTIMONIALS,
  type ServiceCategory,
} from "@/data/services";
import BriefForm from "./BriefForm";
import FaqAccordion from "./FaqAccordion";

// Data Portofolio (ganti demoUrl dengan link asli proyek kamu)
const PORTFOLIO_ITEMS = [
  {
    id: "undip-bi",
    tabLabel: "Python • Pandas • Looker Studio",
    title: "UNDIP Academic Assessment BI",
    desc: "Pipeline ETL otomatis mengolah 507 CSV LMS (24.291 data TOEFL, 12 fakultas) jadi dashboard 2 halaman; waktu rekap turun dari 2–3 hari ke <2 menit.",
    demoUrl:
      "https://datastudio.google.com/reporting/c6db0e63-9c56-4ed8-89ce-be4f234d4d51",
    bg: "#1F1A17",
    fg: "#FAF8F3",
  },
  {
    id: "portal-rt02",
    tabLabel: "Next.js • PostgreSQL • Sheets",
    title: "Portal Warga RT 02 / RW 05",
    desc: "Sistem informasi & administrasi Bojongsalaman, Semarang: kas/jimpitan sinkron Google Sheets, CRUD warga, ekspor Excel/CSV, & galeri kegiatan.",
    demoUrl: "https://portal-warga-rt02-five.vercel.app/",
    bg: "#02614a",
    fg: "#FAF8F3",
  },
  {
    id: "jerinaja-web",
    tabLabel: "Next.js • Tailwind • GSAP",
    title: "JerinAja — Akademik, Data & Web",
    desc: "Landing page responsif dengan animasi GSAP ScrollTrigger, katalog layanan, paket reguler/ekspres, & brief otomatis ke WhatsApp.",
    demoUrl: "https://jerinaja.vercel.app/",
    bg: "#ffb951",
    fg: "#0a1317",
  },
  {
    id: "skripsi-spss",
    tabLabel: "Olah Data SPSS & Excel",
    title: "Analisis Statistik Siap Sidang",
    desc: "Pembersihan data, uji asumsi klasik, regresi/SEM, & interpretasi Bab 4 yang rapi dan mudah dipahami penguji.",
    demoUrl: "#konsultasi",
    bg: "#77c1e3",
    fg: "#0a1317",
  },
  {
    id: "presentasi-laporan",
    tabLabel: "Laporan PKL & Slide Deck",
    title: "Dokumen & Presentasi Rapi",
    desc: "Format APA/IEEE, sitasi Mendeley/Zotero, serta slide sidang & deck ringkasan visual (tersedia juga preview Canva).",
    demoUrl:
      "https://www.canva.com/design/DAHdHxV0iYU/LfnTvKJgSY1Pt4Br6GYvSg/edit?utm_content=DAHdHxV0iYU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    bg: "#FF9ECD",
    fg: "#0a1317",
  },
];


export default function JerinMotionLanding() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Semua");
  const [hoveredServiceId, setHoveredServiceId] = useState<string | null>(
    SERVICES[0].id
  );
  const [isExpress, setIsExpress] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Progress Bar paling atas
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      // 1. HERO BENTO -> FLOOD FULL-BLEED (tanpa bocor kuning & border menyatu)
      const heroSec = rootRef.current?.querySelector(".hero-bento-sec");
      const heroMain = rootRef.current?.querySelector(".hero-main-tile");
      const heroFlood = rootRef.current?.querySelector(".hero-flood");
      const heroOthers = gsap.utils.toArray<HTMLElement>(".hero-side-tile");
      const heroFoot = rootRef.current?.querySelector(".hero-main-foot");
      const heroSticker = rootRef.current?.querySelector(".hero-sticker");

      if (heroSec && heroMain && heroFlood) {
        const heroTitleWrap = heroMain.querySelector(".hero-title-wrap");
        const heroBadge = heroMain.querySelector(".hero-badge");

        gsap.set(heroFlood, {
          opacity: 0,
          clipPath: "inset(12% 10% 40% 26% round 28px)",
        });

        const tlHero = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: heroSec,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // Munculkan flood kuning & hilangkan border/shadow kotak utama agar menyatu mulus
        tlHero.to(heroFlood, { opacity: 1, duration: 0.08 }, 0);
        tlHero.to(
          heroMain,
          {
            borderColor: "transparent",
            boxShadow: "none",
            backgroundColor: "transparent",
            duration: 0.12,
          },
          0
        );
        tlHero.to(
          heroFlood,
          { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.9 },
          0.02
        );

        // Kartu samping terbang keluar
        heroOthers.forEach((tile, i) => {
          const dirX = i === 0 ? -180 : i === 1 ? -100 : i === 2 ? 0 : 180;
          const dirY = i === 0 ? 0 : 140;
          tlHero.to(
            tile,
            {
              x: dirX,
              y: dirY,
              rotation: i % 2 === 0 ? -10 : 10,
              opacity: 0,
              duration: 0.75,
            },
            0
          );
        });

        // Teks & badge bawah memudar
        if (heroFoot) {
          tlHero.to(heroFoot, { y: 40, opacity: 0, duration: 0.3 }, 0);
        }
        if (heroBadge) {
          tlHero.to(heroBadge, { y: -20, opacity: 0, duration: 0.25 }, 0);
        }

        // Judul "BERES HARI INI!" ikut geser ke tengah & sedikit zoom in
        if (heroTitleWrap) {
          tlHero.to(
            heroTitleWrap,
            {
              x: "-10vw",
              y: "14vh",
              scale: 1.25,
              ease: "power2.inOut",
              duration: 0.95,
            },
            0.05
          );
        }

        // Stiker bulat ikut membesar & berputar
        if (heroSticker) {
          tlHero.to(
            heroSticker,
            { rotation: 340, scale: 1.25, x: "-4vw", y: "10vh", duration: 0.95 },
            0.05
          );
        }
      }

      // 2. DARI BRIEF KE BERES (Vertikal, garis putus-putus & kartu ikut scroll)
      const stepsTrack = rootRef.current?.querySelector(".steps-track");
      const stepsLine = rootRef.current?.querySelector(".steps-line-fill");
      const stepCards = gsap.utils.toArray<HTMLElement>(".step-card");

      if (stepsTrack && stepsLine && stepCards.length) {
        const tlSteps = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stepsTrack,
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        });

        tlSteps.fromTo(
          stepsLine,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1 },
          0
        );

        stepCards.forEach((card, i) => {
          tlSteps.fromTo(
            card,
            { y: 40, scale: 0.92, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "back.out(1.5)",
              duration: 0.2,
            },
            i * 0.22
          );
        });
      }

      // 3. GALLERY / PORTOFOLIO (Scatter-to-Grid)
      const galSec = rootRef.current?.querySelector(".gal-sec");
      const galCards = gsap.utils.toArray<HTMLElement>(".gal-card");

      if (galSec && galCards.length) {
        const tlGal = gsap.timeline({
          scrollTrigger: {
            trigger: galSec,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        const offsets = [
          { x: -120, y: 120, r: -8 },
          { x: 0, y: 150, r: 6 },
          { x: 120, y: 120, r: -6 },
          { x: -90, y: 140, r: 7 },
          { x: 90, y: 140, r: -7 },
        ];

        galCards.forEach((card, i) => {
          const off = offsets[i] || { x: 0, y: 100, r: 0 };
          tlGal.fromTo(
            card,
            {
              x: off.x,
              y: off.y,
              rotation: off.r,
              scale: 0.72,
              opacity: 0.25,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              ease: "power3.inOut",
              duration: 0.65,
            },
            i * 0.08
          );
        });
      }

      // 4. PRICING FAN-IN (Desktop >= 900px)
      const plansWrap = rootRef.current?.querySelector(".plans-wrap");
      const planCards = gsap.utils.toArray<HTMLElement>(".plan-card");
      if (plansWrap && planCards.length >= 2) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 900px)", () => {
          gsap.fromTo(
            planCards,
            {
              x: (i) => (i === 0 ? 120 : i === 2 ? -120 : 0),
              rotation: (i) => (i === 0 ? -6 : i === 2 ? 6 : 0),
              y: 60,
            },
            {
              x: 0,
              rotation: 0,
              y: 0,
              ease: "power2.inOut",
              scrollTrigger: {
                trigger: plansWrap,
                start: "top 92%",
                end: "top 35%",
                scrub: true,
              },
            }
          );
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const filteredServices =
    activeCategory === "Semua"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const handleChooseService = (title: string) => {
    setSelectedService(title);
    document
      .getElementById("konsultasi")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { href: "#layanan", label: "Layanan" },
    { href: "#galeri", label: "Portofolio" },
    { href: "#alur", label: "Alur Kerja" },
    { href: "#paket", label: "Paket" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <div
      ref={rootRef}
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "dark bg-[#14110F] text-[#FAF8F3]"
          : "bg-[#e7e8de] text-[#0a1317]"
      }`}
    >
      {/* Scroll Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#02614a] origin-left z-50"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Floating Pill Navbar */}
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-2">
          <a
            href="#top"
            className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border-2 px-3.5 sm:px-4 py-1.5 sm:py-2 retro-shadow-sm transition-colors ${
              isDark
                ? "border-[#FAF8F3]/25 bg-[#1F1A17] text-[#FAF8F3]"
                : "border-[#0a1317] bg-white text-[#0a1317]"
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0a1317] bg-[#ffb951] font-display text-xs text-[#0a1317]">
              J
            </span>
            <span className="font-display text-sm tracking-tight">JERINAJA</span>
          </a>

          <nav
            className={`pointer-events-auto hidden md:flex items-center gap-1 rounded-full border-2 px-2 py-1.5 retro-shadow-sm text-sm font-bold transition-colors ${
              isDark
                ? "border-[#FAF8F3]/25 bg-[#1F1A17] text-[#FAF8F3]"
                : "border-[#0a1317] bg-white text-[#0a1317]"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full hover:bg-[#ffb951]/40 transition"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label="Toggle Dark Mode"
              className="mx-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0a1317] bg-[#ffb951] text-[#0a1317] hover:scale-105 transition"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="#konsultasi"
              className="ml-1 rounded-full border-2 border-[#0a1317] bg-[#02614a] px-4 py-1.5 text-[#ffb951] hover:bg-[#fe8e49] hover:text-[#0a1317] transition"
            >
              Konsultasi
            </a>
          </nav>

          <div className="pointer-events-auto flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label="Toggle Dark Mode"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0a1317] bg-[#ffb951] text-[#0a1317] retro-shadow-sm"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Buka Menu"
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 retro-shadow-sm ${
                isDark
                  ? "border-[#FAF8F3]/30 bg-[#1F1A17] text-[#FAF8F3]"
                  : "border-[#0a1317] bg-white text-[#0a1317]"
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`pointer-events-auto md:hidden mt-3 mx-auto max-w-sm rounded-3xl border-2 p-4 retro-shadow flex flex-col gap-1 font-bold text-sm ${
              isDark
                ? "border-[#FAF8F3]/25 bg-[#1F1A17] text-[#FAF8F3]"
                : "border-[#0a1317] bg-white text-[#0a1317]"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-2.5 hover:bg-[#ffb951]/40 transition"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#konsultasi"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 text-center rounded-full border-2 border-[#0a1317] bg-[#02614a] px-4 py-2.5 text-[#ffb951]"
            >
              Konsultasi WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* 1. HERO BENTO -> FLOOD FULL-BLEED */}
      <section id="top" className="hero-bento-sec relative h-[180vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex p-3 sm:p-5 pt-[74px] sm:pt-[82px]">
          <div className="hero-flood absolute inset-0 bg-[#ffb951] pointer-events-none z-0 opacity-0" />

          <div className="relative z-10 flex-1 grid grid-cols-2 lg:grid-cols-4 grid-rows-[1.6fr_1fr] lg:grid-rows-[1.62fr_1fr] gap-2.5 sm:gap-3.5 max-w-[1600px] mx-auto w-full">
            {/* Kartu Kiri UNGGULAN */}
                        {/* Kartu Kiri UNGGULAN */}
            <a
              href="#layanan"
              className="hero-side-tile hidden lg:flex row-span-2 flex-col items-center justify-between rounded-[28px] border-2 border-[#0a1317] bg-white p-6 text-center text-[#0a1317] retro-shadow"
            >
              {/* Baris Atas */}
              <div className="w-full flex items-center justify-between gap-2">
                <span className="rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3 py-1 text-[11px] font-extrabold uppercase">
                  Unggulan
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-60">
                  S1 • S2 • PKL
                </span>
              </div>

              {/* Konten Tengah */}
              <div className="space-y-4 w-full">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-[#0a1317] bg-[#77c1e3] shadow-[3px_3px_0_#0a1317]">
                  <BarChart3 className="w-11 h-11 text-[#0a1317]" />
                </div>

                <div>
                  <h2 className="font-display text-xl">SKRIPSI &amp; PKL</h2>
                  <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
                    Pendampingan bab 1–5, laporan magang, &amp; olah data siap
                    sidang.
                  </p>
                </div>

                                {/* Poin Ringkas (selaras gaya neo-brutalist JerinAja) */}
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  {[
                    { label: "Bab 1–5", bg: "#ffb951", text: "#0a1317" },
                    { label: "Olah Data SPSS", bg: "#77c1e3", text: "#0a1317" },
                    { label: "Mendeley", bg: "#FF9ECD", text: "#0a1317" },
                    { label: "Free Revisi", bg: "#02614a", text: "#FAF8F3" },
                  ].map((item) => (
                    <span
                      key={item.label}
                      style={{ backgroundColor: item.bg, color: item.text }}
                      className="inline-flex items-center gap-1 rounded-full border-2 border-[#0a1317] px-3 py-1 text-[10px] font-extrabold uppercase tracking-tight shadow-[2px_2px_0_#0a1317]"
                    >
                      <Check className="w-3 h-3 shrink-0" />
                      {item.label}
                    </span>
                  ))}
                </div>

              </div>

              {/* Baris Bawah */}
              <div className="w-full pt-4 border-t-2 border-dashed border-[#0a1317]/15 flex items-center justify-between">
                <div className="text-left">
                  <div className="text-[10px] font-bold uppercase opacity-60">
                    Biaya
                  </div>
                  <div className="font-display text-lg text-[#02614a] leading-none">
                    Mulai 150K
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#0a1317] bg-[#0a1317] px-3 py-1.5 text-[10px] font-extrabold text-[#ffb951]">
                  Detail <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </a>


            {/* Kartu Kuning Utama */}
            <div className="hero-main-tile col-span-2 lg:col-span-3 relative rounded-[28px] border-2 border-[#0a1317] bg-[#ffb951] p-5 sm:p-8 flex flex-col justify-between overflow-visible text-[#0a1317] retro-shadow">
              <div className="hero-title-wrap relative z-10 max-w-xl space-y-2.5 sm:space-y-4 origin-left">
                <span className="hero-badge inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-white px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#fe8e49]" />
                  Studio Akademik, Data &amp; Web
                </span>
                <h1 className="font-display text-[clamp(2.4rem,6.4vw,5.2rem)] leading-[0.9] text-white [text-shadow:4px_4px_0_#0a1317]">
                  BERES
                  <br />
                  HARI INI!
                </h1>
              </div>

              <div className="hero-main-foot relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-4">
                <p className="text-xs sm:text-base font-semibold max-w-md leading-snug">
                  Pendampingan laporan PKL, makalah, skripsi, olah data SPSS,
                  hingga pembuatan website modern tanpa drama.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="#konsultasi"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-[#0a1317] px-5 py-2.5 text-xs sm:text-sm font-bold text-white"
                  >
                    Konsultasi
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#layanan"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0a1317]"
                  >
                    Lihat Layanan
                  </a>
                </div>
              </div>

              <div className="hero-sticker hidden sm:flex absolute right-6 top-6 h-20 w-20 rounded-full border-2 border-[#0a1317] bg-[#02614a] flex-col items-center justify-center text-center -rotate-6">
                <span className="text-[9px] font-extrabold text-white uppercase">
                  Mulai
                </span>
                <span className="font-display text-lg text-[#ffb951] leading-none">
                  50RB
                </span>
              </div>
            </div>

            {/* 3 Kartu Bawah Bento */}
            <div className="hero-side-tile rounded-[24px] border-2 border-[#0a1317] bg-[#fe8e49] p-4 flex flex-col items-center justify-center text-center text-white retro-shadow-sm">
              <div className="font-display text-2xl sm:text-4xl">( 4.9 )</div>
              <div className="text-[11px] sm:text-xs font-bold mt-1">
                300+ mahasiswa &amp; klien
              </div>
            </div>

            <a
              href="#layanan"
              className="hero-side-tile hidden lg:flex flex-col justify-between rounded-[24px] border-2 border-[#0a1317] bg-white p-5 text-[#0a1317] retro-shadow-sm"
            >
              <div>
                <div className="font-display text-lg">TOP PICKS</div>
                <p className="text-xs opacity-75 mt-1">
                  Skripsi, SPSS, Dashboard &amp; Web.
                </p>
              </div>
              <div className="flex -space-x-2">
                {["#77c1e3", "#fe8e49", "#ffb951", "#02614a"].map((bg, i) => (
                  <span
                    key={i}
                    style={{ backgroundColor: bg }}
                    className="h-9 w-9 rounded-full border-2 border-[#0a1317]"
                  />
                ))}
              </div>
            </a>

            <a
              href="#galeri"
              className="hero-side-tile rounded-[24px] border-2 border-[#0a1317] bg-[#77c1e3] p-4 flex flex-col justify-between text-[#0a1317] retro-shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-sm sm:text-lg">
                    PORTOFOLIO
                  </div>
                  <p className="text-[11px] sm:text-xs font-semibold mt-0.5">
                    Cek live demo karya kami.
                  </p>
                </div>
                <Zap className="w-5 h-5 shrink-0" />
              </div>
              <span className="self-start inline-flex items-center gap-1 rounded-full bg-white border border-[#0a1317] px-3 py-1 text-[10px] font-extrabold">
                Lihat Demo <ArrowUpRight className="w-3 h-3" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="w-full overflow-hidden border-y-2 border-[#0a1317] bg-[#02614a] py-3 text-[#ffb951]">
        <div className="animate-marquee font-display text-xs sm:text-sm tracking-wider uppercase">
          {[
            "KONSULTASI SKRIPSI",
            "OLAH DATA SPSS",
            "DASHBOARD LOOKER STUDIO",
            "WEBSITE NEXT.JS & LARAVEL",
            "LAPORAN PKL & MAKALAH",
            "PRESENTASI CANVA",
            "KONSULTASI SKRIPSI",
            "OLAH DATA SPSS",
            "DASHBOARD LOOKER STUDIO",
            "WEBSITE NEXT.JS & LARAVEL",
            "LAPORAN PKL & MAKALAH",
            "PRESENTASI CANVA",
          ].map((item, i) => (
            <span
              key={i}
              className="mx-5 sm:mx-6 inline-flex items-center gap-5 sm:gap-6"
            >
              {item}
              <Sparkles className="w-4 h-4 text-white" />
            </span>
          ))}
        </div>
      </div>

      {/* 2. RINGKASAN & METRIK */}
      <section className="bg-[#ffb951] text-[#0a1317] border-b-2 border-[#0a1317] px-5 sm:px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 sm:space-y-12">
          <h2 className="font-display text-[clamp(1.7rem,4.2vw,3rem)] leading-[1.18]">
            Kami mendampingi penyusunan naskah akademik, olah data statistik{" "}
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#77c1e3] px-3 sm:px-4 py-0.5 text-base sm:text-2xl align-middle">
              SPSS &amp; Excel
            </span>{" "}
            yang akurat, dan pembangunan website{" "}
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#FF9ECD] px-3 sm:px-4 py-0.5 text-base sm:text-2xl align-middle">
              Next.js
            </span>{" "}
            modern.
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { value: "2023", label: "Tahun Mulai Berkarya" },
              { value: "100K+", label: "Baris Data & Dokumen Ditangani" },
              { value: "8", label: "Varian Layanan Utama" },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-3xl border-2 border-[#0a1317] bg-white p-6 retro-shadow"
              >
                <div className="font-display text-4xl sm:text-5xl text-[#02614a]">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-bold opacity-80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PILIH SESUAI KEBUTUHAN (Accordion Hitam-Kuning) */}
      <section
        id="layanan"
        className={`px-5 sm:px-6 py-16 sm:py-20 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#14110F]" : "bg-[#FAF8F3]"
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#FF9ECD] px-3 py-1 text-xs font-extrabold uppercase text-[#0a1317] mb-3">
                Katalog Layanan
              </span>
              <h2 className="font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-tight">
                PILIH SESUAI KEBUTUHAN
              </h2>
              <p className="mt-2 text-sm font-medium opacity-75">
                Arahkan kursor (atau ketuk di HP/tablet) pada layanan di bawah
                untuk membuka detail secara otomatis.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full border-2 px-4 py-2 text-xs font-extrabold transition ${
                    activeCategory === cat
                      ? "border-[#0a1317] bg-[#0a1317] text-[#ffb951] retro-shadow-sm"
                      : isDark
                      ? "border-[#FAF8F3]/25 bg-[#1F1A17] text-[#FAF8F3] hover:bg-[#ffb951] hover:text-[#0a1317]"
                      : "border-[#0a1317] bg-white text-[#0a1317] hover:bg-[#ffb951]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredServices.map((service) => {
              const isOpen = hoveredServiceId === service.id;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setHoveredServiceId(service.id)}
                  onClick={() =>
                    setHoveredServiceId(isOpen ? null : service.id)
                  }
                  className={`rounded-3xl border-2 transition-all duration-300 overflow-hidden cursor-pointer ${
                    isOpen
                      ? "bg-[#1F1A17] text-[#FAF8F3] border-[#ffb951] shadow-[0_6px_0_#ffb951]"
                      : isDark
                      ? "bg-[#1F1A17]/80 text-[#FAF8F3] border-[#FAF8F3]/15 hover:border-[#ffb951]"
                      : "bg-white text-[#0a1317] border-[#0a1317] retro-shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-5">
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#0a1317]"
                        style={{ backgroundColor: service.accentColor }}
                      >
                        <FileText className="w-5 h-5 text-[#0a1317]" />
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-[11px] font-extrabold uppercase tracking-wider ${
                            isOpen ? "text-[#ffb951]" : "opacity-60"
                          }`}
                        >
                          {service.category} · {service.priceStart}
                        </div>
                        <h3 className="font-display text-base sm:text-2xl truncate">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[#ffb951]" : ""
                      }`}
                    />
                  </div>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-white/15 px-5 sm:px-7 py-5 space-y-4">
                        <p className="text-sm font-medium text-[#FAF8F3]/85 max-w-2xl leading-relaxed">
                          {service.summary}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {service.deliverables.map((deliv, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#FAF8F3]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#ffb951]" />
                              {deliv}
                            </span>
                          ))}
                        </div>

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleChooseService(service.title);
                            }}
                            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-5 py-2.5 text-sm font-bold text-[#0a1317] hover:-translate-y-0.5 transition"
                          >
                            Pilih Layanan
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DARI BRIEF KE BERES (Vertikal 1 kolom + garis putus-putus animasi scroll) */}
      <section
        id="alur"
        className={`px-5 sm:px-6 py-20 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#1A1613] text-[#FAF8F3]" : "bg-[#e7e8de] text-[#0a1317]"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 space-y-3">
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#FF9ECD] px-3.5 py-1 text-xs font-extrabold uppercase text-[#0a1317]">
              Alur Kerja 4 Langkah
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.8rem)] leading-none">
              DARI BRIEF KE BERES
            </h2>
            <p className="text-sm sm:text-base font-medium opacity-75 max-w-md">
              Setiap tahap berjalan berurutan dan transparan dari awal diskusi
              sampai file beres.
            </p>
          </div>

          <div className="steps-track relative pl-10 sm:pl-12">
            {/* Garis putus-putus latar */}
            <div className="absolute left-3.5 sm:left-4 top-0 bottom-0 w-1 border-l-4 border-dashed border-[#02614a]/25" />

            {/* Garis putus-putus aktif (terisi saat scroll) */}
            <div className="steps-line-fill absolute left-3.5 sm:left-4 top-0 bottom-0 w-1 border-l-4 border-dashed border-[#02614a]" />

            <ol className="flex flex-col gap-5 sm:gap-6">
              {WORKFLOW_STEPS.map((step) => (
                <li
                  key={step.number}
                  style={{ backgroundColor: step.color }}
                  className="step-card relative rounded-[28px] border-2 border-[#0a1317] p-6 sm:p-7 text-[#0a1317] retro-shadow"
                >
                  <span className="absolute -left-[35px] sm:-left-[41px] top-7 h-6 w-6 rounded-full border-4 border-[#02614a] bg-[#ffb951]" />
                  <div
                    className={`font-display text-4xl mb-3 ${
                      step.color === "#0F5C3E" ? "text-[#ffb951]" : ""
                    }`}
                  >
                    {step.number}
                  </div>
                  <h3
                    className={`font-display text-lg sm:text-xl mb-2 ${
                      step.color === "#0F5C3E" ? "text-white" : ""
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm font-medium leading-relaxed ${
                      step.color === "#0F5C3E" ? "text-white/90" : "opacity-85"
                    }`}
                  >
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. HASIL KARYA / PORTOFOLIO — Scatter-to-Grid + Live Demo */}
      <section
        id="galeri"
        className={`gal-sec relative h-[200vh] border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#14110F]" : "bg-[#e7e8de]"
        }`}
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center px-4 sm:px-6 pt-16">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch">
            <div className="col-span-2 lg:col-span-2 rounded-[28px] border-2 border-[#0a1317] bg-white p-6 flex flex-col justify-center text-[#0a1317] retro-shadow">
              <span className="self-start rounded-full border-2 border-[#0a1317] bg-[#77c1e3] px-3 py-1 text-[10px] font-extrabold uppercase mb-3">
                Portofolio &amp; Live Demo
              </span>
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,3.2rem)] leading-tight">
                HASIL KARYA
                <br />
                SIAP DICOBA
              </h2>
              <p className="text-xs sm:text-sm opacity-75 mt-2 max-w-md">
                Scroll ke bawah untuk merapikan semua kartu portofolio. Klik{" "}
                <strong>Live Demo</strong> di setiap proyek untuk mencoba
                langsung.
              </p>
            </div>

            {PORTFOLIO_ITEMS.slice(0, 2).map((item) => (
              <div
                key={item.id}
                style={{ backgroundColor: item.bg, color: item.fg }}
                className="gal-card rounded-[24px] border-2 border-[#0a1317] p-4 sm:p-5 flex flex-col justify-between retro-shadow"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#0a1317] bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0a1317] mb-2">
                    {item.tabLabel}
                  </span>
                  <h3 className="font-display text-base sm:text-lg leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs opacity-85 mt-1.5">
                    {item.desc}
                  </p>
                </div>
                <a
                  href={item.demoUrl}
                  target={item.demoUrl.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.demoUrl.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-3 self-start inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0a1317]"
                >
                  Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}

            {PORTFOLIO_ITEMS.slice(2).map((item) => (
              <div
                key={item.id}
                style={{ backgroundColor: item.bg, color: item.fg }}
                className={`gal-card rounded-[24px] border-2 border-[#0a1317] p-4 sm:p-5 flex flex-col justify-between retro-shadow ${
                  item.id === "laporan-pkl" ? "col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <span className="inline-block rounded-full border border-[#0a1317] bg-white px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0a1317] mb-2">
                    {item.tabLabel}
                  </span>
                  <h3 className="font-display text-base sm:text-lg leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs opacity-85 mt-1.5">
                    {item.desc}
                  </p>
                </div>
                <a
                  href={item.demoUrl}
                  target={item.demoUrl.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.demoUrl.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-3 self-start inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0a1317]"
                >
                  Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PAKET BUNDLING (Fan-in) */}
      <section
        id="paket"
        className={`px-5 sm:px-6 py-16 sm:py-20 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#1A1613]" : "bg-[#FAF8F3]"
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3 py-1 text-xs font-extrabold uppercase text-[#0a1317] mb-3">
                Paket Bundling
              </span>
              <h2 className="font-display text-[clamp(1.8rem,4.5vw,3rem)] leading-tight">
                PILIHAN HEMAT &amp; JELAS
              </h2>
            </div>

            <div className="inline-flex self-start md:self-auto rounded-full border-2 border-[#0a1317] bg-white p-1 retro-shadow-sm text-[#0a1317]">
              <button
                type="button"
                onClick={() => setIsExpress(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                  !isExpress ? "bg-[#0a1317] text-[#ffb951]" : "text-[#0a1317]"
                }`}
              >
                Reguler
              </button>
              <button
                type="button"
                onClick={() => setIsExpress(true)}
                className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                  isExpress ? "bg-[#fe8e49] text-white" : "text-[#0a1317]"
                }`}
              >
                Prioritas Ekspres
              </button>
            </div>
          </div>

          <div className="plans-wrap grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-[#0a1317]">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                style={{ backgroundColor: pkg.bgColor }}
                className="plan-card relative rounded-[28px] border-2 border-[#0a1317] p-6 sm:p-7 retro-shadow flex flex-col justify-between"
              >
                <div>
                  {pkg.popular && (
                    <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#02614a] px-3 py-1 text-[10px] font-extrabold text-[#ffb951] uppercase mb-3">
                      Paling Populer
                    </span>
                  )}
                  <h3 className="font-display text-xl sm:text-2xl">{pkg.name}</h3>
                  <p className="mt-2 text-sm font-medium opacity-80">
                    {pkg.tagline}
                  </p>
                  <div className="mt-5 font-display text-3xl sm:text-4xl">
                    {isExpress ? pkg.expressPrice : pkg.regularPrice}
                  </div>
                  <div className="text-xs font-bold opacity-65 mb-6">
                    {isExpress
                      ? "Estimasi prioritas ekspres"
                      : "Estimasi reguler"}
                  </div>

                  <ul className="space-y-2.5 mb-8">
                    {pkg.features.map((feat, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm font-semibold"
                      >
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#02614a]" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseService(pkg.name)}
                  className="w-full rounded-full border-2 border-[#0a1317] bg-[#0a1317] py-3 text-sm font-bold text-white hover:-translate-y-0.5 transition"
                >
                  Pilih Paket Ini
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONI (STACKED DECK) */}
      <section className="bg-[#02614a] px-5 sm:px-6 py-16 sm:py-20 border-b-2 border-[#0a1317]">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="text-center text-white mb-10">
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3 py-1 text-xs font-extrabold text-[#0a1317] uppercase mb-3">
              Testimoni Singkat
            </span>
            <h2 className="font-display text-[clamp(2rem,5vw,3rem)]">
              KATA MEREKA
            </h2>
          </div>

          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              style={{
                backgroundColor: t.bgColor,
                top: `${88 + idx * 20}px`,
              }}
              className="sticky rounded-[28px] border-2 border-[#0a1317] p-6 sm:p-9 retro-shadow text-[#0a1317]"
            >
              <span className="inline-block rounded-full border border-[#0a1317] bg-white px-3 py-1 text-[10px] font-extrabold uppercase mb-4">
                {t.tag}
              </span>
              <p className="text-base sm:text-2xl font-bold leading-snug">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 font-display text-sm">
                {t.name}{" "}
                <span className="font-sans font-semibold opacity-75">
                  — {t.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FAQ */}
      <section
        id="faq"
        className={`px-5 sm:px-6 py-16 sm:py-20 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#14110F]" : "bg-[#FAF8F3]"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#77c1e3] px-3 py-1 text-xs font-extrabold uppercase text-[#0a1317] mb-3">
            FAQ
          </span>
          <h2 className="font-display text-[clamp(2rem,5vw,3rem)] mb-8">
            PERTANYAAN UMUM
          </h2>
          <FaqAccordion />
        </div>
      </section>

      {/* 9. FORM BRIEF */}
      <section
        id="konsultasi"
        className="bg-[#ffb951] text-[#0a1317] px-5 sm:px-6 py-16 sm:py-20 border-b-2 border-[#0a1317]"
      >
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-[clamp(2.8rem,6vw,4rem)] leading-none echo-text">
              HALO
              <br />
              JERIN!
            </h2>
            <p className="text-sm sm:text-base font-semibold opacity-85">
              Ceritakan kebutuhan laporan PKL, makalah, konsultasi skripsi, olah
              data, atau pembuatan website Anda. Pesan akan terformat rapi dan
              siap dikirim ke WhatsApp.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-white px-4 py-2 text-xs font-extrabold">
              <ShieldCheck className="w-4 h-4 text-[#02614a]" />
              Privasi dokumen &amp; dataset terjamin aman
            </div>
          </div>

          <div className="lg:col-span-7">
            <BriefForm
              selectedService={selectedService}
              onServiceChange={setSelectedService}
            />
          </div>
        </div>
      </section>

      {/* GIANT FOOTER */}
      <footer className="bg-[#02614a] text-[#FAF8F3] px-6 pt-14 sm:pt-16 pb-8 overflow-hidden">
        <div className="mx-auto max-w-7xl text-center">
          <div className="font-display text-[17vw] leading-[0.82] tracking-tighter text-[#ffb951] select-none">
            JERINAJA
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#FAF8F3]/20 pt-6 text-xs font-semibold text-[#FAF8F3]/80">
            <span>
              © 2026 JerinAja Studio. Pendampingan Akademik, Data &amp; Web.
            </span>
            <a href="#top" className="hover:text-[#ffb951] transition">
              Kembali ke atas ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
