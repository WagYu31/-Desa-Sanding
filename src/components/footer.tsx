import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  PhoneCall,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { POTENSI_DATA, VILLAGE_PROFILE } from "@/lib/sanding-data";
import { toWhatsAppUrl } from "@/lib/utils";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 focus-visible:ring-offset-white";

export function Footer() {
  const { lat, lng, label: coordLabel } = VILLAGE_PROFILE.coordinates;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`;
  const mapDirectUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <footer
      id="peta-wilayah"
      className="relative bg-white text-[#071928] border-t border-[#061826]/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f6f8f7] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-20 md:pb-14">
        {/* Top Row: Identity + Interactive Google Maps Tray */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#061826]/10">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="p-1 rounded-2xl bg-[#061826]/[0.04] ring-1 ring-[#061826]/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <Image
                      src="/images/logo-serang.png"
                      alt="Lambang Kabupaten Serang"
                      width={34}
                      height={42}
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-[#071928]">
                    {VILLAGE_PROFILE.fullName}
                  </h2>
                  <p className="text-xs font-medium text-slate-600">
                    {VILLAGE_PROFILE.subdistrict}, {VILLAGE_PROFILE.regency},{" "}
                    {VILLAGE_PROFILE.province} {VILLAGE_PROFILE.postalCode}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 max-w-md">
                {VILLAGE_PROFILE.motto}. Portal resmi pelayanan administrasi warga, keterbukaan
                APBDes 2026, dan etalase budidaya ikan lele {POTENSI_DATA.manager}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={VILLAGE_PROFILE.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border border-[#061826]/12 bg-[#f6f8f7] px-3.5 py-2 text-xs font-semibold text-[#071928] hover:border-emerald-700/40 hover:bg-emerald-50 transition-colors ${FOCUS_RING}`}
              >
                <InstagramLogo size={15} weight="light" aria-hidden="true" />
                <span>{VILLAGE_PROFILE.contact.instagramHandle}</span>
              </a>
              <a
                href={VILLAGE_PROFILE.contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full border border-[#061826]/12 bg-[#f6f8f7] px-3.5 py-2 text-xs font-semibold text-[#071928] hover:border-emerald-700/40 hover:bg-emerald-50 transition-colors ${FOCUS_RING}`}
              >
                <FacebookLogo size={15} weight="light" aria-hidden="true" />
                <span>{VILLAGE_PROFILE.contact.facebookHandle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-1.5 rounded-[1.75rem] bg-[#061826]/[0.04] ring-1 ring-[#061826]/10">
              <div className="rounded-[calc(1.75rem-0.375rem)] bg-[#f4f6f5] p-3">
                <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-2xl border border-[#061826]/10 bg-slate-200">
                  <iframe
                    title="Peta Lokasi Balai Desa Sanding Kecamatan Petir Kabupaten Serang"
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-[#071928]">Balai Desa Sanding</span>
                    <span className="mx-2 text-slate-400">·</span>
                    <span className="font-mono text-[11px] tabular-nums">{coordLabel}</span>
                  </div>
                  <a
                    href={mapDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-2 rounded-full bg-[#061826] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors ${FOCUS_RING}`}
                  >
                    <span>Petunjuk Arah</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-emerald-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={13} weight="bold" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle 4-Column Civic Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-12 border-b border-[#061826]/10">
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#071928] mb-4">
              Portal Desa
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-slate-600">
              {[
                { href: "/profil", label: "Profil & SOTK" },
                { href: "/potensi", label: "Budidaya Lele" },
                { href: "/apbdes", label: "APBDes 2026" },
                { href: "/layanan", label: "Ajukan Surat" },
                { href: "/berita", label: "Warta Desa" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`hover:text-emerald-800 hover:underline underline-offset-4 transition-colors ${FOCUS_RING}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#071928] mb-4">
              Jam Layanan Kantor
            </h3>
            <div className="rounded-2xl bg-[#f6f8f7] border border-[#061826]/8 p-4 space-y-2.5 text-[13px]">
              {VILLAGE_PROFILE.hours.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-3">
                  <span className="text-slate-600">{row.day}</span>
                  {"highlight" in row && row.highlight ? (
                    <span className="rounded-full bg-emerald-700/10 px-2.5 py-0.5 text-[11.5px] font-semibold text-emerald-800">
                      {row.time}
                    </span>
                  ) : (
                    <span className="font-mono text-[12px] font-medium tabular-nums text-[#071928]">
                      {row.time}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#071928] mb-4">
              Kontak Kantor
            </h3>
            <address className="not-italic space-y-3 text-[13px] text-slate-600">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin size={15} weight="light" aria-hidden="true" className="text-slate-400 shrink-0 mt-0.5" />
                <span>{VILLAGE_PROFILE.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <WhatsappLogo size={15} weight="light" aria-hidden="true" className="text-emerald-700 shrink-0" />
                <a
                  href={toWhatsAppUrl(VILLAGE_PROFILE.contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`tabular-nums font-medium text-[#071928] hover:text-emerald-800 hover:underline underline-offset-4 ${FOCUS_RING}`}
                >
                  {VILLAGE_PROFILE.contact.whatsappDisplay}
                </a>
                <span className="text-[11.5px] text-slate-500">(Warga)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <EnvelopeSimple size={15} weight="light" aria-hidden="true" className="text-slate-400 shrink-0" />
                <a
                  href={`mailto:${VILLAGE_PROFILE.contact.email}`}
                  className={`text-[#071928] hover:text-emerald-800 hover:underline underline-offset-4 break-all ${FOCUS_RING}`}
                >
                  {VILLAGE_PROFILE.contact.email}
                </a>
              </p>
            </address>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#071928] mb-4">
              Kontak Cepat &amp; BUMDes
            </h3>
            <div className="space-y-2.5">
              <a
                href={`tel:+62${VILLAGE_PROFILE.contact.bhabinkamtibmas.replace(/^0/, "")}`}
                className={`flex items-center justify-between rounded-2xl bg-[#f6f8f7] border border-[#061826]/8 px-3.5 py-2.5 hover:border-emerald-700/35 transition-colors ${FOCUS_RING}`}
              >
                <div>
                  <p className="text-[11px] font-medium text-slate-500">Bhabinkamtibmas</p>
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#071928]">
                    {VILLAGE_PROFILE.contact.bhabinkamtibmasDisplay}
                  </p>
                </div>
                <PhoneCall size={16} weight="light" className="text-slate-500" aria-hidden="true" />
              </a>
              <a
                href={toWhatsAppUrl(
                  POTENSI_DATA.whatsapp,
                  "Halo BUMDes Sukses Bersama Desa Sanding, saya ingin menanyakan ketersediaan lele."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between rounded-2xl bg-[#f6f8f7] border border-[#061826]/8 px-3.5 py-2.5 hover:border-emerald-700/35 transition-colors ${FOCUS_RING}`}
              >
                <div>
                  <p className="text-[11px] font-medium text-slate-500">BUMDes Sukses Bersama</p>
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#071928]">
                    {POTENSI_DATA.whatsappDisplay}
                  </p>
                </div>
                <WhatsappLogo size={16} weight="light" className="text-emerald-700" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>
              © 2026 {VILLAGE_PROFILE.fullName}, {VILLAGE_PROFILE.subdistrict},{" "}
              {VILLAGE_PROFILE.regency}.
            </p>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link
              href="/admin"
              className={`font-medium text-slate-600 hover:text-emerald-800 hover:underline underline-offset-4 transition-colors ${FOCUS_RING}`}
            >
              Portal Administrator
            </Link>
          </div>
          <p className="font-medium text-[#071928]">
            {VILLAGE_PROFILE.motto} · {VILLAGE_PROFILE.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
