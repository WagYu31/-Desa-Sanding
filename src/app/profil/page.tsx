import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import { CheckCircle, MapPin } from "@phosphor-icons/react/dist/ssr";
import {
  DepthSpotlightCard,
  MaskTextReveal,
  PageIntro,
  ParallaxImage,
  ScrollRevealBlock,
} from "@/components/ui/motion-primitives";
import { HARMONIS_PILLARS, VILLAGE_PROFILE } from "@/lib/sanding-data";
import { ProfilStatsLive, SotkGridLive } from "./profil-live-client";

export const metadata: Metadata = {
  title: "Profil & SOTK",
  description:
    "Profil lengkap, sejarah pemekaran 1982, visi HARMONIS, misi, dan struktur 9 aparatur Pemerintah Desa Sanding Kecamatan Petir Kabupaten Serang.",
};

export default function ProfilPage() {
  const { leader, history, vision, missions } = VILLAGE_PROFILE;

  return (
    <>
      <PageIntro
        eyebrow="Profil Pemerintahan"
        titleLines={["Profil & Aparatur", "Desa Sanding."]}
        description={`Mengenal sejarah sejak ${history.splitYear}, visi HARMONIS, data kependudukan, serta struktur aparatur Pemerintah Desa Sanding di Kecamatan Petir, Kabupaten Serang.`}
      />

      {/* Demografi & Wilayah */}
      <section className="py-20 bg-[#f6f8f7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProfilStatsLive />

          {/* Sambutan Kepala Desa & Sejarah 1982 */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              {/* Foto Resmi Kepala Desa H. Rosid */}
              <div className="p-1.5 rounded-[2rem] bg-[#061826]/[0.05] ring-1 ring-[#061826]/10 shadow-[0_24px_60px_-34px_rgba(6,24,38,0.28)]">
                <div className="overflow-hidden rounded-[calc(2rem-0.375rem)] bg-white">
                  <div className="relative aspect-[4/4.4] w-full bg-gradient-to-b from-[#f8faf9] via-white to-[#eef4f1] flex items-end justify-center pt-4">
                    <Image
                      src={leader.photo}
                      alt={`${leader.title} ${leader.name}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-contain object-bottom"
                    />
                  </div>
                  <div className="bg-[#061826] px-6 py-4 text-white flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-amber-300">{leader.title}</p>
                      <p className="text-lg font-bold tracking-tight">{leader.name}</p>
                    </div>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-200">
                      {leader.period}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white border border-[#061826]/10 p-6 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <MapPin size={15} weight="fill" aria-hidden="true" />
                  <span>Sejarah Singkat ({history.splitYear})</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{history.summary}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <MaskTextReveal
                as="h2"
                lines={["Sambutan Kepala Desa", `${leader.name} (${leader.period})`]}
                className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.1] text-[#071928]"
              />
              <div className="space-y-4 text-base leading-relaxed text-slate-700">
                {leader.greeting.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <ParallaxImage
                src="/images/balai-sanding.jpg"
                alt="Balai Desa Sanding Kecamatan Petir Kabupaten Serang"
                aspectClass="aspect-[16/9]"
                offset={22}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visi HARMONIS & 5 Misi */}
      <section className="py-20 bg-white border-y border-[#061826]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <MaskTextReveal
              as="h2"
              lines={["Visi HARMONIS &", "Lima Misi Pembangunan."]}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071928]"
            />
            <p className="text-lg font-medium leading-relaxed text-emerald-900">{vision}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HARMONIS_PILLARS.map((pillar, idx) => (
              <ScrollRevealBlock key={pillar.word} delay={idx * 0.04}>
                <DepthSpotlightCard tilt={4} className="h-full" innerClassName="p-5 space-y-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#061826] font-mono text-sm font-bold text-amber-300">
                    {pillar.letter}
                  </span>
                  <h3 className="text-base font-bold text-[#071928]">{pillar.word}</h3>
                  <p className="text-xs leading-relaxed text-slate-600">{pillar.summary}</p>
                </DepthSpotlightCard>
              </ScrollRevealBlock>
            ))}
          </div>

          <div className="p-1.5 rounded-[2rem] bg-[#061826]/[0.04] ring-1 ring-[#061826]/10">
            <div className="rounded-[calc(2rem-0.375rem)] bg-[#061826] p-7 sm:p-10 text-white">
              <h3 className="text-xl font-bold tracking-tight text-amber-200 mb-6">
                Misi Pemerintah Desa Sanding
              </h3>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {missions.map((mission, idx) => (
                  <li
                    key={mission}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-relaxed text-slate-200"
                  >
                    <CheckCircle
                      size={18}
                      weight="fill"
                      className="text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-white mr-1.5">{idx + 1}.</strong>
                      {mission}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Struktur Aparatur Desa (Live SOTK) */}
      <section id="sotk" className="py-24 bg-[#f6f8f7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <MaskTextReveal
              as="h2"
              lines={["Struktur Aparatur Desa", "(SOTK Desa Sanding)."]}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071928]"
            />
            <p className="mt-3 text-base text-slate-600">
              Seluruh aparatur dan pimpinan lembaga Desa Sanding siap melayani masyarakat dengan
              ramah dan akuntabel.
            </p>
          </div>
          <SotkGridLive />
        </div>
      </section>
    </>
  );
}
