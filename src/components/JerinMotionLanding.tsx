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
  Layers,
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
    accent: "#ffb951",
  },
  {
    id: "portal-rt02",
    tabLabel: "Next.js • PostgreSQL • Sheets",
    title: "Portal Warga RT 02 / RW 05",
    desc: "Sistem informasi & administrasi Bojongsalaman, Semarang: kas/jimpitan sinkron Google Sheets, CRUD warga, ekspor Excel/CSV, & galeri kegiatan.",
    demoUrl: "https://portal-warga-rt02-five.vercel.app/",
    bg: "#02614a",
    fg: "#FAF8F3",
    accent: "#ffb951",
  },
  {
    id: "jerinaja-web",
    tabLabel: "Next.js • Tailwind • GSAP",
    title: "JerinAja — Akademik, Data & Web",
    desc: "Landing page responsif dengan animasi GSAP ScrollTrigger, katalog layanan, paket reguler/ekspres, & brief otomatis ke WhatsApp.",
    demoUrl: "https://jerinaja.vercel.app/",
    bg: "#ffb951",
    fg: "#0a1317",
    accent: "#02614a",
  },
  {
    id: "skripsi-spss",
    tabLabel: "Olah Data SPSS & Excel",
    title: "Analisis Statistik Siap Sidang",
    desc: "Pembersihan data, uji asumsi klasik, regresi/SEM, & interpretasi Bab 4 yang rapi dan mudah dipahami penguji.",
    demoUrl: "#konsultasi",
    bg: "#77c1e3",
    fg: "#0a1317",
    accent: "#1F1A17",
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
    accent: "#0a1317",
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
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [isTestimonialPaused, setIsTestimonialPaused] = useState(false);
  const [year, setYear] = useState(2026);

  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    if (isTestimonialPaused || TESTIMONIALS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isTestimonialPaused]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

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

      // 1. HERO BENTO -> FLOOD
      const heroSec = rootRef.current?.querySelector(".hero-bento-sec");
      const heroMain = rootRef.current?.querySelector(".hero-main-tile");
      const heroFlood = rootRef.current?.querySelector(".hero-flood");
      const heroOthers = gsap.utils.toArray<HTMLElement>(".hero-side-tile");
      const heroFoot = rootRef.current?.querySelector(".hero-main-foot");
      const heroSticker = rootRef.current?.querySelector(".hero-sticker");

      if (heroSec && heroMain && heroFlood) {
        const heroTitleWrap = heroMain.querySelector(".hero-title-wrap");
        const heroBadge = heroMain.querySelector(".hero-badge");

        mm.add("(max-width: 767px)", () => {
          gsap.set(heroFlood, {
            opacity: 0,
            clipPath: "inset(14% 6% 26% 6% round 28px)",
          });
          if (heroTitleWrap) {
            gsap.set(heroTitleWrap, {
              scale: 1.05,
              y: 0,
              transformOrigin: "left center",
            });
          }

          const tlMobile = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: heroSec,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          });

          tlMobile.to(heroFlood, { opacity: 1, duration: 0.1 }, 0);
          tlMobile.to(
            heroMain,
            {
              borderColor: "transparent",
              boxShadow: "none",
              backgroundColor: "transparent",
              duration: 0.14,
            },
            0
          );
          tlMobile.to(
            heroFlood,
            { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.9 },
            0.03
          );
          heroOthers.forEach((tile, i) => {
            tlMobile.to(
              tile,
              {
                x: i === 0 ? -48 : 48,
                y: 44,
                rotation: i === 0 ? -4 : 4,
                opacity: 0,
                duration: 0.72,
              },
              0
            );
          });
          if (heroBadge) {
            tlMobile.to(heroBadge, { y: -10, opacity: 0, duration: 0.3 }, 0);
          }
          if (heroFoot) {
            tlMobile.to(heroFoot, { y: 18, opacity: 0, duration: 0.35 }, 0);
          }
          if (heroTitleWrap) {
            tlMobile.to(
              heroTitleWrap,
              { scale: 0.98, y: 14, duration: 0.9 },
              0.05
            );
          }
          if (heroSticker) {
            tlMobile.to(
              heroSticker,
              { rotation: 180, scale: 0.96, duration: 0.9 },
              0.05
            );
          }
        });

        mm.add("(min-width: 768px)", () => {
          gsap.set(heroFlood, {
            opacity: 0,
            clipPath: "inset(12% 10% 36% 24% round 28px)",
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

          heroOthers.forEach((tile, i) => {
            const dirX = i === 0 ? -120 : i === 1 ? -70 : i === 2 ? 0 : 120;
            const dirY = i === 0 ? 0 : 110;
            tlHero.to(
              tile,
              {
                x: dirX,
                y: dirY,
                rotation: i % 2 === 0 ? -8 : 8,
                opacity: 0,
                duration: 0.72,
              },
              0
            );
          });

          if (heroFoot) {
            tlHero.to(heroFoot, { y: 28, opacity: 0, duration: 0.3 }, 0);
          }
          if (heroBadge) {
            tlHero.to(heroBadge, { y: -16, opacity: 0, duration: 0.25 }, 0);
          }
          if (heroTitleWrap) {
            tlHero.to(
              heroTitleWrap,
              {
                x: "-2vw",
                y: "6vh",
                scale: 1.08,
                ease: "power2.inOut",
                duration: 0.95,
              },
              0.05
            );
          }
          if (heroSticker) {
            tlHero.to(
              heroSticker,
              {
                rotation: 220,
                scale: 1.1,
                x: "-2vw",
                y: "4vh",
                duration: 0.95,
              },
              0.05
            );
          }
        });
      }

      // 2. DARI BRIEF KE BERES (kartu berikutnya tersembunyi sampai di-scroll)
      const stepsTrack = rootRef.current?.querySelector(".steps-track");
      const stepsLine = rootRef.current?.querySelector(".steps-line-fill");
      const stepCards = gsap.utils.toArray<HTMLElement>(".step-card");

      if (stepsTrack && stepsLine && stepCards.length) {
        gsap.fromTo(
          stepsLine,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: stepsTrack,
              start: "top 86%",
              end: "bottom 60%",
              scrub: 0.35,
            },
          }
        );

        stepCards.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 38, scale: 0.94, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                end: "top 56%",
                scrub: 0.35,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }

      // 3. INTIP KARYA
      const peekSec = rootRef.current?.querySelector(".peek-sec");
      const peekCenter = rootRef.current?.querySelector(".peek-center");
      const peekCards = gsap.utils.toArray<HTMLElement>(".peek-card");

      if (peekSec && peekCards.length) {
        mm.add("(max-width: 767px)", () => {
          const mobileStarts = [
            { x: -20, y: 32, r: -2, s: 0.95 },
            { x: 20, y: 32, r: 2, s: 0.95 },
            { x: -20, y: 36, r: -1.5, s: 0.95 },
            { x: 20, y: 36, r: 1.5, s: 0.95 },
            { x: 0, y: 40, r: 0, s: 0.95 },
          ];

          if (peekCenter) {
            gsap.fromTo(
              peekCenter,
              { scale: 0.96, y: 18, opacity: 0.75 },
              {
                scale: 1,
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: peekSec,
                  start: "top 92%",
                  end: "top 45%",
                  scrub: 0.35,
                  invalidateOnRefresh: true,
                },
              }
            );
          }

          peekCards.forEach((card, i) => {
            const st = mobileStarts[i] || { x: 0, y: 32, r: 0, s: 0.95 };
            gsap.fromTo(
              card,
              {
                x: st.x,
                y: st.y,
                rotation: st.r,
                scale: st.s,
                opacity: 0.4,
              },
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 95%",
                  end: "top 58%",
                  scrub: 0.35,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        });

        mm.add("(min-width: 768px)", () => {
          const starts = [
            { x: 180, y: 110, r: -3, s: 0.86 },
            { x: 0, y: 140, r: 2, s: 0.85 },
            { x: -180, y: 110, r: 3, s: 0.86 },
            { x: 180, y: -90, r: 2, s: 0.86 },
            { x: -180, y: -90, r: -2, s: 0.86 },
          ];

          const tlPeek = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: peekSec,
              start: "top 80%",
              end: "bottom 60%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          if (peekCenter) {
            tlPeek.fromTo(
              peekCenter,
              { scale: 1.04, boxShadow: "0 18px 40px rgba(10,19,23,0.12)" },
              { scale: 1, boxShadow: "6px 6px 0 #0a1317", duration: 0.6 },
              0
            );
          }

          peekCards.forEach((card, i) => {
            const st = starts[i] || { x: 0, y: 90, r: 0, s: 0.88 };
            tlPeek.fromTo(
              card,
              {
                x: st.x,
                y: st.y,
                rotation: st.r,
                scale: st.s,
                opacity: 0,
              },
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                opacity: 1,
                duration: 1,
              },
              0.05 + i * 0.04
            );
          });
        });
      }

      // 4. PRICING MOTION
      const plansWrap = rootRef.current?.querySelector(".plans-wrap");
      const planCards = gsap.utils.toArray<HTMLElement>(".plan-card");
      if (plansWrap && planCards.length >= 2) {
        mm.add("(max-width: 899px)", () => {
          planCards.forEach((card, i) => {
            const isPopular = card.dataset.popular === "true";
            gsap.fromTo(
              card,
              {
                y: 40,
                scale: 0.93,
                rotation: i % 2 === 0 ? -3 : 3,
                opacity: 0.5,
              },
              {
                y: isPopular ? -4 : 0,
                scale: isPopular ? 1.02 : 1,
                rotation: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 94%",
                  end: "top 55%",
                  scrub: 0.35,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        });

        mm.add("(min-width: 900px)", () => {
          gsap.fromTo(
            planCards,
            {
              x: (i) => (i === 0 ? 110 : i === 2 ? -110 : 0),
              rotation: (i) => (i === 0 ? -5 : i === 2 ? 5 : 0),
              y: 52,
              scale: 0.96,
            },
            {
              x: 0,
              rotation: 0,
              y: (i) => (i === 1 ? -10 : 0),
              scale: (i) => (i === 1 ? 1.03 : 1),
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

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, rootRef);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.removeEventListener("load", handleLoad);
      ctx.revert();
    };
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
      className={`min-h-dvh overflow-x-clip transition-colors duration-300 ${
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
            <img
              src="/logojerin.jpeg"
              alt="JerinAja Logo"
              className="h-7 w-7 rounded-full border-2 border-[#0a1317] object-cover"
            />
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

      {/* 1. HERO BENTO -> FLOOD */}
      <section id="top" className="hero-bento-sec relative h-[135dvh] md:h-[175dvh]">
        <div className="sticky top-0 h-dvh w-full overflow-hidden flex p-3 sm:p-5 pt-20 sm:pt-24">
          <div className="hero-flood absolute inset-0 bg-[#ffb951] pointer-events-none z-0 opacity-0" />

          <div className="relative z-10 flex-1 grid grid-cols-2 lg:grid-cols-4 grid-rows-[1.55fr_1fr] lg:grid-rows-[1.62fr_1fr] gap-2.5 sm:gap-3.5 max-w-[1600px] mx-auto w-full">
            {/* Kartu Kiri UNGGULAN */}
            <a
              href="#layanan"
              className="hero-side-tile hidden lg:flex row-span-2 flex-col items-center justify-between rounded-[28px] border-2 border-[#0a1317] bg-white p-6 text-center text-[#0a1317] retro-shadow"
            >
              <div className="w-full flex items-center justify-between gap-2">
                <span className="rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3 py-1 text-[11px] font-extrabold uppercase">
                  Unggulan
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-60">
                  S1 • S2 • PKL
                </span>
              </div>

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
            <div className="hero-main-tile col-span-2 lg:col-span-3 relative rounded-[28px] border-2 border-[#0a1317] bg-[#ffb951] p-4 sm:p-8 flex flex-col justify-between overflow-visible text-[#0a1317] retro-shadow">
              <div className="hero-title-wrap relative z-10 max-w-2xl pr-14 sm:pr-28 space-y-1.5 sm:space-y-4">
                <span className="hero-badge inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-white px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-extrabold uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#fe8e49]" />
                  Akademik, Data &amp; Web
                </span>
                <h1 className="font-display text-[clamp(1.95rem,7.8vw,4.7rem)] leading-[0.96] text-white [text-shadow:3px_3px_0_#0a1317] sm:[text-shadow:4px_4px_0_#0a1317] wrap-break-word">
                  BERES
                  <br />
                  HARI INI!
                </h1>
              </div>

              <div className="hero-main-foot relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 pt-3">
                <p className="text-xs sm:text-base font-semibold max-w-md leading-snug">
                  Pendampingan laporan PKL, makalah, skripsi, olah data SPSS,
                  hingga pembuatan website modern tanpa drama.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="#konsultasi"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-[#0a1317] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-white"
                  >
                    Konsultasi
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#layanan"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a1317] bg-white px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#0a1317]"
                  >
                    Lihat Layanan
                  </a>
                </div>
              </div>

              <div className="hero-sticker flex absolute right-3 top-3 sm:right-6 sm:top-6 h-12 w-12 sm:h-20 sm:w-20 rounded-full border-2 border-[#0a1317] bg-[#02614a] flex-col items-center justify-center text-center -rotate-6 shadow-[2px_2px_0_#0a1317]">
                <span className="text-[8px] sm:text-[9px] font-extrabold text-white uppercase">
                  Mulai
                </span>
                <span className="font-display text-[11px] sm:text-lg text-[#ffb951] leading-none">
                  50RB
                </span>
              </div>
            </div>

            {/* 3 Kartu Bawah Bento */}
            <div className="hero-side-tile rounded-3xl border-2 border-[#0a1317] bg-[#fe8e49] p-3.5 sm:p-4 flex flex-col items-center justify-center text-center text-white retro-shadow-sm">
              <div className="font-display text-2xl sm:text-4xl">( 4.9 )</div>
              <div className="text-[11px] sm:text-xs font-bold mt-1">
                300+ mahasiswa &amp; klien
              </div>
            </div>

            <a
              href="#layanan"
              className="hero-side-tile hidden lg:flex flex-col justify-between rounded-3xl border-2 border-[#0a1317] bg-white p-5 text-[#0a1317] retro-shadow-sm"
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
              className="hero-side-tile rounded-3xl border-2 border-[#0a1317] bg-[#77c1e3] p-3.5 sm:p-4 flex flex-col justify-between text-[#0a1317] retro-shadow-sm"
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
              <span className="self-start mt-2 inline-flex items-center gap-1 rounded-full bg-white border border-[#0a1317] px-3 py-1 text-[10px] font-extrabold">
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
      <section className="bg-[#ffb951] text-[#0a1317] border-b-2 border-[#0a1317] px-4 sm:px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl space-y-8 sm:space-y-10">
          <h2 className="font-display text-[clamp(1.5rem,4vw,2.9rem)] leading-[1.18]">
            Kami mendampingi penyusunan naskah akademik, olah data statistik{" "}
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#77c1e3] px-3 sm:px-4 py-0.5 text-sm sm:text-2xl align-middle">
              SPSS &amp; Excel
            </span>{" "}
            yang akurat, dan pembangunan website{" "}
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#FF9ECD] px-3 sm:px-4 py-0.5 text-sm sm:text-2xl align-middle">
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
                className="rounded-3xl border-2 border-[#0a1317] bg-white p-5 sm:p-6 retro-shadow"
              >
                <div className="font-display text-3xl sm:text-5xl text-[#02614a]">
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

      {/* 3. PILIH SESUAI KEBUTUHAN */}
      <section
        id="layanan"
        className={`px-4 sm:px-6 py-12 sm:py-16 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#14110F]" : "bg-[#FAF8F3]"
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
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

      {/* 4. DARI BRIEF KE BERES */}
      <section
        id="alur"
        className={`px-4 sm:px-6 py-14 sm:py-16 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#1A1613] text-[#FAF8F3]" : "bg-[#e7e8de] text-[#0a1317]"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-9 space-y-3">
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#FF9ECD] px-3.5 py-1 text-xs font-extrabold uppercase text-[#0a1317]">
              Alur Kerja 4 Langkah
            </span>
            <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] leading-none">
              DARI BRIEF KE BERES
            </h2>
            <p className="text-sm sm:text-base font-medium opacity-75 max-w-md">
              Setiap tahap berjalan berurutan dan transparan dari awal diskusi
              sampai file beres.
            </p>
          </div>

          <div className="steps-track relative pl-9 sm:pl-12">
            <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-1 border-l-4 border-dashed border-[#02614a]/25" />
            <div className="steps-line-fill absolute left-3 sm:left-4 top-0 bottom-0 w-1 border-l-4 border-dashed border-[#02614a]" />

            <ol className="flex flex-col gap-5 sm:gap-6">
              {WORKFLOW_STEPS.map((step) => (
                <li
                  key={step.number}
                  style={{ backgroundColor: step.color }}
                  className="step-card relative rounded-[28px] border-2 border-[#0a1317] p-5 sm:p-7 text-[#0a1317] retro-shadow"
                >
                  <span className="absolute -left-7.75 sm:-left-10.75 top-7 h-5 w-5 rounded-full border-4 border-[#0a1317] bg-[#FAF8F3]" />
                  <div className="flex items-start gap-4">
                    <span className="font-display text-2xl sm:text-3xl opacity-85 shrink-0">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium opacity-85 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. INTIP KARYA (3x2 Collage Peek-Inside Reveal) */}
      <section
        id="galeri"
        className="peek-sec bg-[#e7e8de] text-[#0a1317] border-b-2 border-[#0a1317] px-3 sm:px-6 py-10 sm:py-16 overflow-x-clip"
      >
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 items-stretch">
          {PORTFOLIO_ITEMS.slice(0, 3).map((item) => (
            <article
              key={item.id}
              style={{ backgroundColor: item.bg, color: item.fg }}
              className="peek-card rounded-3xl border-2 border-[#0a1317] p-5 sm:p-6 min-h-52.5 sm:min-h-61.25 flex flex-col justify-between retro-shadow"
            >
              <div className="space-y-2.5">
                <span className="inline-block rounded-full border border-[#0a1317] bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0a1317]">
                  {item.tabLabel}
                </span>
                <h3 className="font-display text-lg sm:text-xl leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs opacity-85 leading-relaxed">{item.desc}</p>
              </div>
              <div className="pt-4">
                <a
                  href={item.demoUrl}
                  target={item.demoUrl.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.demoUrl.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-white px-4 py-1.5 text-xs font-extrabold text-[#0a1317] hover:-translate-y-0.5 transition"
                >
                  Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}

          <article
            style={{
              backgroundColor: PORTFOLIO_ITEMS[3].bg,
              color: PORTFOLIO_ITEMS[3].fg,
            }}
            className="peek-card order-2 md:order-none rounded-3xl border-2 border-[#0a1317] p-5 sm:p-6 min-h-52.5 sm:min-h-61.25 flex flex-col justify-between retro-shadow"
          >
            <div className="space-y-2.5">
              <span className="inline-block rounded-full border border-[#0a1317] bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0a1317]">
                {PORTFOLIO_ITEMS[3].tabLabel}
              </span>
              <h3 className="font-display text-lg sm:text-xl leading-snug">
                {PORTFOLIO_ITEMS[3].title}
              </h3>
              <p className="text-xs opacity-85 leading-relaxed">
                {PORTFOLIO_ITEMS[3].desc}
              </p>
            </div>
            <div className="pt-4">
              <a
                href={PORTFOLIO_ITEMS[3].demoUrl}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-white px-4 py-1.5 text-xs font-extrabold text-[#0a1317] hover:-translate-y-0.5 transition"
              >
                Konsultasi <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          <div className="peek-center order-1 md:order-none rounded-3xl border-2 border-[#0a1317] bg-white p-6 sm:p-7 min-h-52.5 sm:min-h-61.25 flex flex-col justify-between retro-shadow z-10">
            <div className="space-y-2.5">
              <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3 py-0.5 text-[10px] font-extrabold uppercase">
                Portofolio &amp; Live Demo
              </span>
              <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[0.94] tracking-tight">
                INTIP
                <br />
                KARYA
              </h2>
              <p className="text-xs sm:text-sm font-medium opacity-75 leading-relaxed">
                Dashboard BI, portal warga, dan landing page yang siap dibuka
                langsung.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between gap-2">
              <div className="flex -space-x-2">
                {PORTFOLIO_ITEMS.map((item) => (
                  <span
                    key={item.id}
                    style={{ backgroundColor: item.bg }}
                    className="h-8 w-8 rounded-full border-2 border-[#0a1317]"
                  />
                ))}
              </div>
              <a
                href="https://portofolio-neon-eta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border-2 border-[#0a1317] bg-[#FAF8F3] px-3.5 py-1.5 text-[11px] font-extrabold hover:bg-[#77c1e3] transition"
              >
                Arsip <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <article
            style={{
              backgroundColor: PORTFOLIO_ITEMS[4].bg,
              color: PORTFOLIO_ITEMS[4].fg,
            }}
            className="peek-card order-3 md:order-none rounded-3xl border-2 border-[#0a1317] p-5 sm:p-6 min-h-52.5 sm:min-h-61.25 flex flex-col justify-between retro-shadow"
          >
            <div className="space-y-2.5">
              <span className="inline-block rounded-full border border-[#0a1317] bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0a1317]">
                {PORTFOLIO_ITEMS[4].tabLabel}
              </span>
              <h3 className="font-display text-lg sm:text-xl leading-snug">
                {PORTFOLIO_ITEMS[4].title}
              </h3>
              <p className="text-xs opacity-85 leading-relaxed">
                {PORTFOLIO_ITEMS[4].desc}
              </p>
            </div>
            <div className="pt-4">
              <a
                href={PORTFOLIO_ITEMS[4].demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-white px-4 py-1.5 text-xs font-extrabold text-[#0a1317] hover:-translate-y-0.5 transition"
              >
                Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 6. PAKET HARGA */}
      <section
        id="paket"
        className={`px-4 sm:px-6 py-14 sm:py-16 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#14110F] text-[#FAF8F3]" : "bg-[#e7e8de] text-[#0a1317]"
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-9 space-y-3">
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3.5 py-1 text-xs font-extrabold uppercase text-[#0a1317]">
              Paket Bundling
            </span>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-tight">
              HARGA TRANSPARAN
            </h2>
            <p className="text-sm font-medium opacity-75">
              Pilih durasi pengerjaan sesuai deadline kamu.
            </p>

            <div className="inline-flex items-center rounded-full border-2 border-[#0a1317] bg-white p-1 retro-shadow-sm mt-2">
              <button
                type="button"
                onClick={() => setIsExpress(false)}
                className={`rounded-full px-5 py-2 text-xs font-extrabold transition ${
                  !isExpress
                    ? "bg-[#0a1317] text-[#ffb951]"
                    : "text-[#0a1317] hover:bg-[#ffb951]/30"
                }`}
              >
                Reguler
              </button>
              <button
                type="button"
                onClick={() => setIsExpress(true)}
                className={`rounded-full px-5 py-2 text-xs font-extrabold transition ${
                  isExpress
                    ? "bg-[#fe8e49] text-[#0a1317]"
                    : "text-[#0a1317] hover:bg-[#fe8e49]/30"
                }`}
              >
                Prioritas Ekspres
              </button>
            </div>
          </div>

          <div className="plans-wrap grid md:grid-cols-3 gap-5 items-stretch">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                data-popular={pkg.popular ? "true" : "false"}
                style={{ backgroundColor: pkg.bgColor }}
                className="plan-card rounded-3xl border-2 border-[#0a1317] p-6 sm:p-7 flex flex-col justify-between text-[#0a1317] retro-shadow transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-display text-xl">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="rounded-full border-2 border-[#0a1317] bg-[#02614a] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#ffb951]">
                        Populer
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium opacity-80 leading-relaxed">
                    {pkg.tagline}
                  </p>
                  <div className="mt-5 mb-5">
                    <span className="font-display text-4xl">
                      {isExpress ? pkg.expressPrice : pkg.regularPrice}
                    </span>
                    <span className="ml-1.5 text-xs font-bold opacity-70">
                      / mulai dari
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm font-medium">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#02614a]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseService(pkg.name)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#0a1317] bg-[#0a1317] px-5 py-3 text-sm font-bold text-white hover:bg-[#02614a] transition"
                >
                  Pilih Paket
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

                  {/* 7. TESTIMONI (STICKY FOLDER-TAB STACK) */}
      <section className="bg-[#02614a] text-[#FAF8F3] border-b-2 border-[#0a1317] px-4 sm:px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          {/* Header Section */}
          <div className="mb-10 sm:mb-12 text-center md:text-left space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0a1317] bg-[#ffb951] px-3 py-1 text-xs font-extrabold uppercase text-[#0a1317]">
              <Layers className="w-3.5 h-3.5" />
              Kata Mereka
            </span>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-tight">
              TESTIMONI KLIEN
            </h2>
            <p className="text-sm sm:text-base text-[#FAF8F3]/85 max-w-xl leading-relaxed">
              Cerita singkat dari mahasiswa dan klien yang sudah beresin tugas,
              olah data, hingga website bareng JerinAja.
            </p>
          </div>

          {/* Sticky Stacked Cards */}
          <div className="relative space-y-8 sm:space-y-12 pb-6 sm:pb-10">
            {TESTIMONIALS.map((t, idx) => {
              const total = TESTIMONIALS.length;
              // Stagger top offset agar tab/header kartu sebelumnya tetap terlihat rapi
              const topOffset = 88 + idx * 52;

              return (
                <article
                  key={t.id}
                  style={{
                    backgroundColor: t.bgColor,
                    top: `${topOffset}px`,
                    zIndex: 10 + idx,
                  }}
                  className="sticky rounded-3xl border-2 border-[#0a1317] text-[#0a1317] retro-shadow overflow-hidden transition-transform duration-300"
                >
                  {/* Header / Folder Tab Bar (selalu terlihat saat tertumpuk) */}
                  <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-3 sm:py-3.5 border-b-2 border-[#0a1317] bg-white/45 backdrop-blur-sm">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex items-center rounded-full border-2 border-[#0a1317] bg-white px-3 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase shrink-0">
                        {t.tag}
                      </span>
                      <span className="font-display text-xs sm:text-sm truncate opacity-90">
                        {t.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-extrabold opacity-75 shrink-0">
                      0{idx + 1} / 0{total}
                    </span>
                  </div>

                  {/* Isi Kartu */}
                  <div className="p-6 sm:p-8 space-y-5 min-h-[190px] sm:min-h-[210px] flex flex-col justify-between">
                    <p className="text-base sm:text-xl font-semibold leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="pt-4 border-t border-[#0a1317]/15 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-display text-sm sm:text-base">
                          {t.name}
                        </div>
                        <div className="text-xs sm:text-sm font-medium opacity-75">
                          {t.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>


      {/* 8. FAQ */}
      <section
        id="faq"
        className={`px-4 sm:px-6 py-14 sm:py-16 border-b-2 border-[#0a1317] transition-colors ${
          isDark ? "bg-[#1A1613] text-[#FAF8F3]" : "bg-[#FAF8F3] text-[#0a1317]"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-9 text-center">
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-[#77c1e3] px-3 py-1 text-xs font-extrabold uppercase text-[#0a1317] mb-3">
              Tanya Jawab
            </span>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] leading-tight">
              SERING DITANYAKAN
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 9. KONSULTASI & FORM BRIEF WA */}
      <section
        id="konsultasi"
        className="bg-[#ffb951] text-[#0a1317] border-b-2 border-[#0a1317] px-4 sm:px-6 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <span className="inline-block rounded-full border-2 border-[#0a1317] bg-white px-3 py-1 text-xs font-extrabold uppercase">
              Mulai Diskusi
            </span>
            <h2 className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95]">
              SIAP BANTU
              <br />
              BERESIN!
            </h2>
            <p className="text-sm font-semibold opacity-85 max-w-sm leading-relaxed">
              Isi brief singkat di samping, lalu pesan otomatis akan siap dikirim
              langsung ke WhatsApp kami.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold pt-2">
              <ShieldCheck className="w-5 h-5 text-[#02614a]" />
              Privasi dokumen &amp; dataset 100% aman.
            </div>
          </div>

          <div className="rounded-3xl border-2 border-[#0a1317] bg-white p-6 retro-shadow">
            <BriefForm
              selectedService={selectedService}
              onServiceChange={setSelectedService}
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a1317] text-[#FAF8F3] px-4 sm:px-6 py-10">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div className="flex items-center gap-2.5">
            <img
              src="/logojerin.jpeg"
              alt="JerinAja Logo"
              className="h-7 w-7 rounded-full border border-white/25 object-cover"
            />
            <span className="font-display text-sm tracking-tight">JERINAJA</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 opacity-80">
            <a
              href="https://portofolio-neon-eta.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffb951] transition"
            >
              Portofolio Utama
            </a>
            <a
              href="https://portal-warga-rt02-five.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffb951] transition"
            >
              Portal Warga RT 02
            </a>
          </div>
          <p className="opacity-70">
            © {year} JerinAja · Akademik, Data &amp; Web.
          </p>
        </div>
      </footer>
    </div>
  );
}
