"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  ArrowUpRight,
  Buildings,
  ChartPieSlice,
  CheckCircle,
  Eye,
  FileText,
  Fish,
  Newspaper,
  Plant,
  UsersThree,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  AnimatedCounter,
  DepthSpotlightCard,
  EASE_CINEMATIC,
  MagneticButton,
  MaskTextReveal,
  ParallaxImage,
  ScrollRevealBlock,
} from "@/components/ui/motion-primitives";
import {
  APBDES_2026,
  HARMONIS_PILLARS,
  POTENSI_DATA,
  SURAT_TYPES,
  VILLAGE_PROFILE,
} from "@/lib/sanding-data";
import { computeApbdesBalance, useSandingCms } from "@/lib/sanding-store";
import { cn, formatRupiah, toWhatsAppUrl } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Single Scroll-Responsive Civic Ribbon (Max 1 marquee per page)          */
/* -------------------------------------------------------------------------- */
export function CivicVelocityRibbon() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  const items = [
    "DESA SANDING",
    "KECAMATAN PETIR",
    "KABUPATEN SERANG",
    "3.468 PENDUDUK",
    "279 HA WILAYAH",
    "111 HA SAWAH PRODUKTIF",
    "BUDIDAYA LELE BUMDES SUKSES BERSAMA",
    "APBDES 2026 BERIMBANG",
    "9 LAYANAN SURAT MANDIRI",
  ];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden bg-[#051624] border-y border-white/10 py-4 select-none"
    >
      <motion.div
        style={reduced ? undefined : { x }}
        className="flex items-center gap-8 whitespace-nowrap will-change-transform px-6"
      >
        {[...items, ...items].map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="inline-flex items-center gap-8 text-xs sm:text-[13px] font-semibold tracking-[0.22em] text-emerald-200/85"
          >
            <span>{text}</span>
            <span className="text-amber-400/70">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Scroll-Scrubbed Word-by-Word Visi HARMONIS + 3D Depth Metrics           */
/* -------------------------------------------------------------------------- */
function ScrubWord({
  word,
  index,
  total,
  progress,
  highlight,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  highlight: boolean;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={cn(
        "inline-block mr-[0.26em] will-change-transform",
        highlight
          ? "bg-gradient-to-r from-emerald-300 via-amber-200 to-emerald-200 bg-clip-text text-transparent"
          : "text-white"
      )}
    >
      {word}
    </motion.span>
  );
}

export function HarmonisManifestoSection() {
  const { profile } = useSandingCms();
  const reduced = Boolean(useReducedMotion());
  const manifestoRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 0.85", "center 0.35"],
  });

  const manifestoWords =
    "Mewujudkan Desa Sanding yang HARMONIS: Handal, Aman, Religius, Makmur, Objektif, Nasionalis, Indah, dan Sejahtera.".split(
      " "
    );

  const currentPillar = HARMONIS_PILLARS[activeIdx];

  const stats = [
    {
      label: "Total Penduduk",
      value: profile.population,
      suffix: "",
      detail: `${profile.households} Kepala Keluarga`,
      Icon: UsersThree,
    },
    {
      label: "Luas Wilayah",
      value: profile.areaHa,
      suffix: " Ha",
      detail: `${profile.farmlandHa} Ha lahan sawah`,
      Icon: Plant,
    },
    {
      label: "Wilayah Administratif",
      value: profile.rt,
      suffix: " RT",
      detail: `${profile.rw} RW di ${profile.hamlets} Dusun`,
      Icon: Buildings,
    },
    {
      label: "Layanan Mandiri",
      value: SURAT_TYPES.length,
      suffix: " Surat",
      detail: "Pengajuan online 24 jam",
      Icon: FileText,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-navy-cinema text-white py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-civic-grid-dark opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Word-by-Word Scroll Scrubbed Vision */}
        <div ref={manifestoRef} className="max-w-5xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            Visi Pemerintah Desa Sanding
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.15]">
            {reduced
              ? manifestoWords.join(" ")
              : manifestoWords.map((word, idx) => (
                  <ScrubWord
                    key={`${word}-${idx}`}
                    word={word}
                    index={idx}
                    total={manifestoWords.length}
                    progress={scrollYProgress}
                    highlight={word.includes("HARMONIS")}
                  />
                ))}
          </h2>
        </div>

        {/* Interactive 8-Letter HARMONIS Depth Explorer + Kades Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 border-beam rounded-[2rem] bg-white/[0.05] p-6 sm:p-7 backdrop-blur-md">
            <p className="text-xs font-semibold text-emerald-300 mb-4">
              Jelajahi 8 Nilai Utama HARMONIS
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {HARMONIS_PILLARS.map((pillar, i) => {
                const selected = i === activeIdx;
                return (
                  <button
                    key={pillar.word}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    aria-pressed={selected}
                    className={cn(
                      "relative h-12 rounded-2xl text-base font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                      selected
                        ? "text-[#04141f]"
                        : "bg-white/[0.06] text-slate-200 hover:bg-white/[0.12]"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="harmonis-cinema-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 z-0 rounded-2xl bg-gradient-to-br from-emerald-400 to-amber-300"
                      />
                    )}
                    <span className="relative z-10">{pillar.letter}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 min-h-[76px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.word}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
                >
                  <p className="text-xl font-bold text-amber-200">{currentPillar.word}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {currentPillar.summary}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5">
            <DepthSpotlightCard
              dark
              tilt={4}
              className="h-full"
              innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <blockquote className="text-sm sm:text-base leading-relaxed text-slate-100">
                &ldquo;Undang-Undang Desa memberi daulat bagi Desa Sanding untuk mengelola
                anggaran secara transparan dan membangun kesejahteraan warga bersama.&rdquo;
              </blockquote>
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/12">
                <div>
                  <p className="text-sm font-bold text-white">{VILLAGE_PROFILE.leader.name}</p>
                  <p className="text-xs text-emerald-300">
                    {VILLAGE_PROFILE.leader.title} ({VILLAGE_PROFILE.leader.period})
                  </p>
                </div>
                <MagneticButton
                  href="/profil"
                  variant="glass"
                  icon={<ArrowUpRight size={15} weight="bold" />}
                >
                  Profil
                </MagneticButton>
              </div>
            </DepthSpotlightCard>
          </div>
        </div>

        {/* 4 Luminous Dark Depth Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, idx) => (
            <ScrollRevealBlock key={item.label} delay={idx * 0.06} y={20}>
              <DepthSpotlightCard dark tilt={5} className="h-full" innerClassName="p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-300">{item.label}</p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <item.Icon size={18} weight="light" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  <AnimatedCounter value={item.value} suffix={item.suffix} />
                </p>
                <p className="mt-1.5 text-xs text-slate-400">{item.detail}</p>
              </DepthSpotlightCard>
            </ScrollRevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Sticky-Stacking 3D Depth Story Cards (Physical Scroll Depth)            */
/* -------------------------------------------------------------------------- */
function StickyDepthPanel({
  index,
  total,
  children,
}: {
  index: number;
  total: number;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });

  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.58]);

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative",
        !isLast && "lg:pb-12"
      )}
    >
      <motion.div
        style={reduced ? undefined : { scale, opacity }}
        className="lg:sticky lg:top-24 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

export function StickyDepthShowcase() {
  const { potensi } = useSandingCms();

  return (
    <section className="relative bg-emerald-mesh bg-civic-dots py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <MaskTextReveal
            as="h2"
            lines={["Tiga Pilar Nyata", "Desa Sanding."]}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-[#071928]"
          />
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl">
            Perpaduan sejarah desa mandiri sejak 1982, ekonomi budidaya ikan lele BUMDes Sukses
            Bersama, dan ketahanan pangan 111 Ha sawah produktif.
          </p>
        </div>

        <div className="space-y-8 lg:space-y-10">
          {/* Sticky Depth Card 1: Budidaya Ikan Lele BUMDes */}
          <StickyDepthPanel index={0} total={3}>
            <div className="p-2 rounded-[2.25rem] bg-[#061826]/10 ring-1 ring-[#061826]/15 shadow-[0_36px_90px_-36px_rgba(6,24,38,0.45)]">
              <div className="rounded-[calc(2.25rem-0.5rem)] bg-gradient-to-br from-[#041827] via-[#072638] to-[#06382d] p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/12 px-3.5 py-1 text-xs font-semibold text-amber-200">
                    <Fish size={15} weight="fill" aria-hidden="true" />
                    <span>Potensi Unggulan · BUMDes Sukses Bersama</span>
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                    {potensi.mainTitle}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                    {potensi.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {POTENSI_DATA.products.map((prod) => (
                      <div
                        key={prod.id}
                        className="rounded-2xl border border-white/12 bg-white/[0.06] p-4"
                      >
                        <p className="text-sm font-bold text-emerald-300">{prod.name}</p>
                        <p className="mt-1 text-xs text-slate-300">{prod.subtitle}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={toWhatsAppUrl(
                        potensi.whatsapp,
                        "Halo BUMDes Sukses Bersama Desa Sanding, saya ingin memesan Lele Konsumsi / Bibit Lele."
                      )}
                      external
                      variant="primary"
                      icon={<WhatsappLogo size={16} weight="fill" />}
                    >
                      Pesan ({potensi.whatsappDisplay})
                    </MagneticButton>
                    <MagneticButton
                      href="/potensi"
                      variant="glass"
                      icon={<ArrowUpRight size={16} weight="bold" />}
                    >
                      Lihat Etalase
                    </MagneticButton>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <ParallaxImage
                    src="/images/potensi-lele.jpg"
                    alt="Kolam budidaya ikan lele BUMDes Sukses Bersama Desa Sanding"
                    aspectClass="aspect-[16/11]"
                    offset={26}
                    darkFrame
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>
              </div>
            </div>
          </StickyDepthPanel>

          {/* Sticky Depth Card 2: Balai Desa & Sejarah 1982 */}
          <StickyDepthPanel index={1} total={3}>
            <div className="p-2 rounded-[2.25rem] bg-emerald-950/12 ring-1 ring-emerald-900/15 shadow-[0_36px_90px_-36px_rgba(6,24,38,0.38)]">
              <div className="rounded-[calc(2.25rem-0.5rem)] bg-gradient-to-br from-[#064e3b] via-[#046c4e] to-[#063a33] p-6 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <ParallaxImage
                    src="/images/balai-sanding.jpg"
                    alt="Balai Desa Sanding Kecamatan Petir Kabupaten Serang"
                    aspectClass="aspect-[16/11]"
                    offset={-24}
                    darkFrame
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>

                <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
                  <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-100">
                    Pemekaran Mandiri Sejak 1982
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                    Tata Kelola Prima &amp; 9 Aparatur SOTK.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-emerald-50/90">
                    {VILLAGE_PROFILE.history.summary}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-emerald-50">
                    {VILLAGE_PROFILE.missions.slice(0, 3).map((m) => (
                      <li key={m} className="flex items-start gap-2.5">
                        <CheckCircle size={17} weight="fill" className="text-amber-300 shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <MagneticButton
                      href="/profil#sotk"
                      variant="primary"
                      icon={<ArrowUpRight size={16} weight="bold" />}
                    >
                      Profil &amp; SOTK
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </StickyDepthPanel>

          {/* Sticky Depth Card 3: 111 Ha Lahan Sawah & Ketahanan Pangan */}
          <StickyDepthPanel index={2} total={3}>
            <div className="p-2 rounded-[2.25rem] bg-[#061826]/10 ring-1 ring-[#061826]/12 shadow-[0_36px_90px_-36px_rgba(6,24,38,0.3)]">
              <div className="rounded-[calc(2.25rem-0.5rem)] bg-gradient-to-br from-[#fffdf8] via-[#f3f8f5] to-[#e7f3ec] p-6 sm:p-10 lg:p-12 text-[#071928] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-emerald-700/10 px-3.5 py-1 text-xs font-semibold text-emerald-900">
                    <Plant size={15} weight="fill" aria-hidden="true" />
                    <span>Ketahanan Pangan · 111 Ha Sawah</span>
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.08]">
                    Asri, Produktif, &amp; Gotong Royong.
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {POTENSI_DATA.agriculture.summary} Didukung kolaborasi aktif BPD, LPM, PKK,
                    dan Karang Taruna di 3 dusun (14 RT / 3 RW).
                  </p>
                  <div className="pt-2">
                    <MagneticButton
                      href="/berita"
                      variant="dark"
                      icon={<Newspaper size={16} weight="light" />}
                    >
                      Kabar Pembangunan
                    </MagneticButton>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <ParallaxImage
                    src="/images/pertanian-sanding.jpg"
                    alt="Hamparan 111 hektar sawah irigasi Desa Sanding di pagi hari"
                    aspectClass="aspect-[16/11]"
                    offset={22}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </div>
              </div>
            </div>
          </StickyDepthPanel>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. APBDes 2026 Animated Transparency Vault (Border Beam + Live Flows)      */
/* -------------------------------------------------------------------------- */
export function ApbdesVaultSection() {
  const { apbdes } = useSandingCms();
  const balance = computeApbdesBalance(apbdes);
  const [view, setView] = useState<"ringkasan" | "neraca">("ringkasan");
  const reduced = Boolean(useReducedMotion());

  const pendapatanPct =
    balance.totalSumberDana > 0
      ? Math.round((apbdes.pendapatan / balance.totalSumberDana) * 1000) / 10
      : 0;
  const belanjaPct =
    balance.totalPenggunaan > 0
      ? Math.round((apbdes.belanja / balance.totalPenggunaan) * 1000) / 10
      : 0;

  return (
    <section className="relative overflow-hidden bg-navy-cinema text-white py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-civic-grid-dark opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
              Transparansi Keuangan Desa
            </p>
            <MaskTextReveal
              as="h2"
              lines={[`APBDes Tahun ${apbdes.year},`, "Terbuka & Berimbang."]}
              className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white"
            />
          </div>

          <div className="inline-flex self-start rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-md">
            {(
              [
                { id: "ringkasan", label: "Postur Utama" },
                { id: "neraca", label: "Total Sumber & Belanja" },
              ] as const
            ).map((tab) => {
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active ? "text-[#04141f]" : "text-slate-200 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="apbdes-vault-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-full bg-emerald-400"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Cell 1: Luminous Emerald Pendapatan Card */}
          <ScrollRevealBlock className="lg:col-span-7 h-full">
            <div className="h-full rounded-[2rem] bg-gradient-to-br from-emerald-600 via-emerald-700 to-[#064e3b] p-7 sm:p-9 shadow-[0_28px_70px_-30px_rgba(16,185,129,0.45)] flex flex-col justify-between gap-6 border border-emerald-400/25">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-100">
                    {view === "ringkasan" ? `Total Pendapatan Desa ${apbdes.year}` : "Total Sumber Dana Desa"}
                  </p>
                  <p className="mt-2 font-mono text-3xl sm:text-5xl font-bold tracking-tight tabular-nums text-white">
                    {formatRupiah(
                      view === "ringkasan" ? apbdes.pendapatan : balance.totalSumberDana
                    )}
                  </p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-amber-200">
                  <ChartPieSlice size={24} weight="light" aria-hidden="true" />
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex justify-between text-xs text-emerald-100">
                  <span>Pendapatan ({pendapatanPct}%)</span>
                  <span>Penerimaan Pembiayaan (+{formatRupiah(apbdes.penerimaanPembiayaan)})</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/25 flex">
                  <motion.div
                    initial={reduced ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
                    style={{ width: `${pendapatanPct}%` }}
                    className="h-full origin-left bg-emerald-300"
                  />
                  <div className="h-full flex-1 bg-amber-300" />
                </div>
              </div>
            </div>
          </ScrollRevealBlock>

          {/* Cell 2: Deep Navy Belanja Card */}
          <ScrollRevealBlock delay={0.07} className="lg:col-span-5 h-full">
            <DepthSpotlightCard
              dark
              tilt={4}
              className="h-full"
              innerClassName="p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="text-xs font-semibold text-slate-300">
                  {view === "ringkasan" ? `Total Belanja Desa ${apbdes.year}` : "Total Penggunaan Dana"}
                </p>
                <p className="mt-2 font-mono text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                  {formatRupiah(
                    view === "ringkasan" ? apbdes.belanja : balance.totalPenggunaan
                  )}
                </p>
              </div>
              <div className="space-y-2.5 pt-4 border-t border-white/12 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Belanja ({belanjaPct}%)</span>
                  <span className="font-mono text-white tabular-nums">
                    {formatRupiah(apbdes.belanja)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pengeluaran Pembiayaan</span>
                  <span className="font-mono text-amber-300 tabular-nums">
                    {formatRupiah(apbdes.pengeluaranPembiayaan)}
                  </span>
                </div>
              </div>
            </DepthSpotlightCard>
          </ScrollRevealBlock>

          {/* Cell 3: Border Beam Balanced Verification Tile */}
          <ScrollRevealBlock delay={0.12} className="lg:col-span-5 h-full">
            <div className="h-full border-beam rounded-[2rem] bg-gradient-to-br from-[#0b2538] via-[#082230] to-[#0c2d27] p-7 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  Neraca Akhir (SiLPA Tahun Berjalan)
                </p>
                <p className="mt-2 font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                  {formatRupiah(balance.silpa)}
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Pembiayaan netto {formatRupiah(balance.pembiayaanNetto)} menutup selisih belanja
                  secara tepat sehingga APBDes {apbdes.year} berimbang.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                <CheckCircle size={16} weight="fill" aria-hidden="true" />
                <span>Total Seimbang ({formatRupiah(balance.totalSumberDana)})</span>
              </div>
            </div>
          </ScrollRevealBlock>

          {/* Cell 4: Breakdown Summary + Detail CTA */}
          <ScrollRevealBlock delay={0.16} className="lg:col-span-7 h-full">
            <DepthSpotlightCard
              dark
              tilt={3}
              className="h-full"
              innerClassName="p-7 flex flex-col justify-between gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  { ...APBDES_2026.pillars[0], amount: apbdes.pendapatan },
                  { ...APBDES_2026.pillars[1], amount: apbdes.belanja },
                  { ...APBDES_2026.pillars[2], amount: apbdes.penerimaanPembiayaan },
                  { ...APBDES_2026.pillars[3], amount: apbdes.pengeluaranPembiayaan },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <p className="text-[11px] font-medium text-emerald-300">{item.label}</p>
                    <p className="mt-1 font-mono text-base font-bold text-white tabular-nums">
                      {formatRupiah(item.amount)}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-snug text-slate-400">{item.note}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <span className="text-xs text-slate-300">
                  Akses rincian lengkap &amp; baliho APBDes HD
                </span>
                <MagneticButton
                  href="/apbdes"
                  variant="primary"
                  icon={<ArrowUpRight size={15} weight="bold" />}
                >
                  Detail APBDes
                </MagneticButton>
              </div>
            </DepthSpotlightCard>
          </ScrollRevealBlock>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. 21st.dev Interactive Split Dock for 9 Layanan Surat (Zero Flat Grid!)   */
/* -------------------------------------------------------------------------- */
export function LayananInteractiveDock() {
  const [category, setCategory] = useState<"Semua" | "Umum" | "Kependudukan" | "Kesejahteraan">(
    "Semua"
  );
  const [selectedId, setSelectedId] = useState(SURAT_TYPES[0].id);
  const reduced = Boolean(useReducedMotion());

  const visibleSurat =
    category === "Semua"
      ? SURAT_TYPES
      : SURAT_TYPES.filter((item) => item.category === category);

  const activeSurat =
    visibleSurat.find((s) => s.id === selectedId) || visibleSurat[0] || SURAT_TYPES[0];

  return (
    <section className="relative bg-emerald-mesh py-24 md:py-32 border-y border-[#061826]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <MaskTextReveal
            as="h2"
            lines={["9 Jenis Surat Resmi,", "Ajukan Dari Ponsel."]}
            className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#071928]"
          />
          <p className="mt-4 text-base text-slate-600 max-w-2xl">
            Pilih jenis surat di sebelah kiri untuk melihat syarat lengkapnya, lalu kirim
            permohonan langsung ke WhatsApp Pelayanan Desa Sanding (
            {VILLAGE_PROFILE.contact.whatsappDisplay}).
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(["Semua", "Umum", "Kependudukan", "Kesejahteraan"] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "text-white"
                    : "border border-[#061826]/14 bg-white/80 text-slate-700 hover:border-emerald-700/40"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="layanan-dock-cat"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#061826]"
                  />
                )}
                <span className="relative z-10">
                  {cat === "Semua" ? `Semua (${SURAT_TYPES.length})` : cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {visibleSurat.map((surat) => {
              const selected = surat.id === activeSurat.id;
              return (
                <button
                  key={surat.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(surat.id)}
                  onClick={() => setSelectedId(surat.id)}
                  aria-pressed={selected}
                  className={cn(
                    "group text-left rounded-2xl p-4 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600",
                    selected
                      ? "bg-[#061826] text-white shadow-[0_20px_44px_-22px_rgba(6,24,38,0.65)] ring-1 ring-emerald-400/40"
                      : "bg-white/85 text-[#071928] border border-[#061826]/10 hover:bg-white hover:border-emerald-700/35"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold",
                        selected
                          ? "bg-emerald-400 text-[#04141f]"
                          : "bg-emerald-700/10 text-emerald-900"
                      )}
                    >
                      {surat.code}
                    </span>
                    <span className={cn("text-[11px]", selected ? "text-slate-300" : "text-slate-500")}>
                      {surat.category}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-bold leading-snug">{surat.name}</p>
                </button>
              );
            })}
          </div>

          {/* Sticky Dark Glass Live Preview with Border Beam */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="border-beam rounded-[2rem] bg-gradient-to-br from-[#051827] via-[#072435] to-[#06362c] p-7 sm:p-9 text-white shadow-[0_32px_80px_-30px_rgba(6,24,38,0.65)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSurat.id}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
                  className="space-y-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex rounded-full bg-emerald-400/15 border border-emerald-300/30 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
                        {activeSurat.code} · {activeSurat.category}
                      </span>
                      <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        {activeSurat.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {activeSurat.shortDesc}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                      <FileText size={22} weight="light" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-300">
                      Berkas Persyaratan
                    </p>
                    <ul className="space-y-2 text-sm text-slate-100">
                      {activeSurat.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2.5">
                          <CheckCircle
                            size={16}
                            weight="fill"
                            className="text-emerald-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/12">
                    <div className="text-xs text-slate-300">
                      <p className="font-semibold text-white">Gratis · Tanpa Pungli</p>
                      <p>Kirim online 24 jam via WA {VILLAGE_PROFILE.contact.whatsappDisplay}</p>
                    </div>
                    <MagneticButton
                      href={`/layanan?jenis=${activeSurat.id}`}
                      variant="primary"
                      icon={<ArrowUpRight size={16} weight="bold" />}
                    >
                      Ajukan Surat
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Warta Desa Sanding Editorial Showcase                                   */
/* -------------------------------------------------------------------------- */
export function WartaEditorialSection() {
  const { news } = useSandingCms();
  const publishedNews = news
    .filter((item) => item.status !== "draft")
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  const [featured, ...rest] = publishedNews.slice(0, 4);
  if (!featured) return null;

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#e9f2ed] via-[#f2f7f4] to-[#f6f8f7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <MaskTextReveal
            as="h2"
            lines={["Kabar & Pengumuman", "Desa Sanding."]}
            className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#071928]"
          />
          <MagneticButton
            href="/berita"
            variant="dark"
            icon={<Newspaper size={16} weight="light" />}
          >
            Semua Warta ({publishedNews.length})
          </MagneticButton>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ScrollRevealBlock className="lg:col-span-7">
            <Link
              href={`/berita?artikel=${featured.slug}`}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-[2rem]"
            >
              <ParallaxImage
                src={featured.image}
                alt={featured.title}
                aspectClass="aspect-[16/10]"
                offset={28}
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="mt-5 px-1 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  {featured.featured && (
                    <span className="rounded-full bg-amber-400/25 border border-amber-500/35 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                      Berita Utama
                    </span>
                  )}
                  <span className="font-semibold text-emerald-800">
                    {featured.category} · {featured.date}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-slate-500">
                    <Eye size={13} />
                    {featured.views || 1}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#071928] group-hover:text-emerald-800 transition-colors">
                  {featured.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 max-w-2xl">
                  {featured.excerpt}
                </p>
              </div>
            </Link>
          </ScrollRevealBlock>

          <div className="lg:col-span-5 space-y-4">
            {rest.map((article, idx) => {
              const useNativeImg =
                article.image.startsWith("data:") || article.image.startsWith("http");
              return (
                <ScrollRevealBlock key={article.slug} delay={idx * 0.08}>
                  <Link
                    href={`/berita?artikel=${article.slug}`}
                    className="group block rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <DepthSpotlightCard tilt={3} innerClassName="p-4 flex gap-4 items-center">
                      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#061826]">
                        {useNativeImg ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={article.image}
                            alt={article.title}
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                          />
                        ) : (
                          <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            sizes="120px"
                            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                          />
                        )}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p className="text-[11px] font-semibold text-emerald-800">
                          {article.category} · {article.date}
                        </p>
                        <h3 className="text-sm font-bold leading-snug text-[#071928] group-hover:text-emerald-800 transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-2">{article.excerpt}</p>
                      </div>
                    </DepthSpotlightCard>
                  </Link>
                </ScrollRevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
