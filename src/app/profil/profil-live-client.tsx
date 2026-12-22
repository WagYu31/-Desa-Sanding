"use client";

import React from "react";
import { UsersThree, WhatsappLogo } from "@phosphor-icons/react";
import { DepthSpotlightCard, ScrollRevealBlock } from "@/components/ui/motion-primitives";
import { useSandingCms } from "@/lib/sanding-store";
import { formatPhoneDisplay, toWhatsAppUrl } from "@/lib/utils";

export function ProfilStatsLive() {
  const { profile } = useSandingCms();
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[
        { label: "Total Penduduk", value: profile.population.toLocaleString("id-ID"), sub: `${profile.households} Kepala Keluarga` },
        { label: "Komposisi Gender", value: `${profile.male.toLocaleString("id-ID")} L`, sub: `${profile.female.toLocaleString("id-ID")} Perempuan` },
        { label: "Luas Wilayah", value: `${profile.areaHa} Ha`, sub: `${profile.farmlandHa} Ha sawah produktif` },
        { label: "Wilayah Administratif", value: `${profile.hamlets} Dusun`, sub: `${profile.rt} RT / ${profile.rw} RW` },
      ].map((item, idx) => (
        <ScrollRevealBlock key={item.label} delay={idx * 0.05}>
          <DepthSpotlightCard tilt={4} className="h-full" innerClassName="p-5 sm:p-6">
            <p className="text-xs font-semibold text-slate-500">{item.label}</p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-bold text-[#071928] tabular-nums">
              {item.value}
            </p>
            <p className="mt-1 text-xs text-slate-600">{item.sub}</p>
          </DepthSpotlightCard>
        </ScrollRevealBlock>
      ))}
    </div>
  );
}

export function SotkGridLive() {
  const { officials } = useSandingCms();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {officials.map((person, idx) => {
        const initials = person.name
          .replace(/H\.|,.*$/g, "")
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase();
        const isLeader = person.tier === "pimpinan" || person.tier === "bpd";

        return (
          <ScrollRevealBlock key={person.id} delay={idx * 0.04}>
            <DepthSpotlightCard
              dark={isLeader}
              tilt={4}
              className="h-full"
              innerClassName="p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center gap-4">
                {person.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={person.photo}
                    alt={`${person.role} ${person.name}`}
                    className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-white/20"
                  />
                ) : (
                  <div
                    className={
                      isLeader
                        ? "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-300/30 font-bold text-lg text-amber-200"
                        : "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#061826] font-bold text-lg text-emerald-200"
                    }
                  >
                    {initials || <UsersThree size={22} weight="light" />}
                  </div>
                )}
                <div className="min-w-0">
                  <p
                    className={
                      isLeader
                        ? "text-xs font-semibold text-amber-300"
                        : "text-xs font-semibold text-emerald-800"
                    }
                  >
                    {person.role}
                  </p>
                  <h3
                    className={
                      isLeader
                        ? "mt-0.5 text-lg font-bold tracking-tight text-white truncate"
                        : "mt-0.5 text-lg font-bold tracking-tight text-[#071928] truncate"
                    }
                  >
                    {person.name}
                  </h3>
                </div>
              </div>

              <div
                className={
                  isLeader
                    ? "flex items-center justify-between pt-4 border-t border-white/12 text-xs"
                    : "flex items-center justify-between pt-4 border-t border-[#061826]/8 text-xs"
                }
              >
                <span
                  className={
                    isLeader
                      ? "font-mono text-slate-300 tabular-nums"
                      : "font-mono text-slate-600 tabular-nums"
                  }
                >
                  {formatPhoneDisplay(person.phone)}
                </span>
                <a
                  href={toWhatsAppUrl(
                    person.phone,
                    `Assalamualaikum ${person.role} Desa Sanding (${person.name}), saya warga Desa Sanding ingin berkonsultasi.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isLeader
                      ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 font-semibold text-[#04141f] hover:bg-emerald-400 transition-colors"
                      : "inline-flex items-center gap-1.5 rounded-full bg-emerald-700/10 px-3 py-1.5 font-semibold text-emerald-900 hover:bg-emerald-700 hover:text-white transition-colors"
                  }
                >
                  <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </DepthSpotlightCard>
          </ScrollRevealBlock>
        );
      })}
    </div>
  );
}
