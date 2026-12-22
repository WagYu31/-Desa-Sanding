"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  CheckCircle,
  Copy,
  FileText,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { DepthSpotlightCard } from "@/components/ui/motion-primitives";
import { SURAT_TYPES, VILLAGE_PROFILE } from "@/lib/sanding-data";
import { addSuratRequestLog } from "@/lib/sanding-store";
import { cn, toWhatsAppUrl } from "@/lib/utils";

export function LayananFormClient() {
  const searchParams = useSearchParams();
  const initialJenis = searchParams.get("jenis");
  const validInitial = SURAT_TYPES.some((s) => s.id === initialJenis)
    ? (initialJenis as string)
    : SURAT_TYPES[0].id;

  const [selectedId, setSelectedId] = useState(validInitial);
  const [nama, setNama] = useState("");
  const [nik, setNik] = useState("");
  const [rtrw, setRtrw] = useState("");
  const [phone, setPhone] = useState("");
  const [extras, setExtras] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedSurat = useMemo(
    () => SURAT_TYPES.find((s) => s.id === selectedId) || SURAT_TYPES[0],
    [selectedId]
  );

  function buildMessage() {
    const lines = [
      `*PERMOHONAN LAYANAN SURAT DESA SANDING*`,
      `Jenis Surat: *${selectedSurat.name} (${selectedSurat.code})*`,
      `Nama Pemohon: ${nama.trim()}`,
      `NIK: ${nik.trim()}`,
      `Alamat RT/RW & Dusun: ${rtrw.trim()}`,
      `No. WhatsApp Pemohon: ${phone.trim()}`,
    ];

    selectedSurat.extraFields.forEach((field) => {
      const val = extras[field.key]?.trim();
      if (val) lines.push(`${field.label}: ${val}`);
    });

    lines.push(
      "",
      "Berkas pendukung (foto KTP/KK/pengantar RT) akan saya lampirkan menyusul di chat ini. Terima kasih."
    );
    return lines.join("\n");
  }

  function validate(): boolean {
    if (!nama.trim() || !nik.trim() || !rtrw.trim() || !phone.trim()) {
      setErrorMsg("Mohon lengkapi Nama, NIK, Alamat RT/RW, dan Nomor WhatsApp Anda.");
      return false;
    }
    if (!/^\d{16}$/.test(nik.replace(/\s/g, ""))) {
      setErrorMsg("NIK harus terdiri dari 16 digit angka sesuai KTP/KK.");
      return false;
    }
    for (const field of selectedSurat.extraFields) {
      if (field.required && !extras[field.key]?.trim()) {
        setErrorMsg(`Mohon isi kolom "${field.label}" terlebih dahulu.`);
        return false;
      }
    }
    setErrorMsg("");
    return true;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const details = selectedSurat.extraFields
      .map((field) => `${field.label}: ${extras[field.key]?.trim() || "-"}`)
      .join(" | ");
    addSuratRequestLog({
      suratId: selectedSurat.id,
      suratCode: selectedSurat.code,
      suratName: selectedSurat.name,
      nama: nama.trim(),
      nik: nik.trim(),
      rtrw: rtrw.trim(),
      phone: phone.trim(),
      details,
    });
    window.open(
      toWhatsAppUrl(VILLAGE_PROFILE.contact.whatsapp, buildMessage()),
      "_blank",
      "noopener,noreferrer"
    );
  }

  async function handleCopy() {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setErrorMsg("Browser tidak mengizinkan salin otomatis. Gunakan tombol kirim WhatsApp.");
    }
  }

  return (
    <section className="py-16 md:py-24 bg-[#f6f8f7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Selector for all 9 Surat Types */}
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-800 mb-3">
            Pilih 1 dari {SURAT_TYPES.length} Jenis Surat
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {SURAT_TYPES.map((surat) => {
              const active = surat.id === selectedSurat.id;
              return (
                <button
                  key={surat.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(surat.id);
                    setErrorMsg("");
                  }}
                  aria-pressed={active}
                  className={cn(
                    "relative w-full text-left rounded-2xl border p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600",
                    active
                      ? "border-[#061826] bg-[#061826] text-white shadow-[0_14px_32px_-18px_rgba(6,24,38,0.6)]"
                      : "border-[#061826]/10 bg-white text-[#071928] hover:border-emerald-700/40"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 font-mono text-[10.5px] font-bold",
                        active ? "bg-emerald-500 text-[#04141f]" : "bg-emerald-700/10 text-emerald-800"
                      )}
                    >
                      {surat.code}
                    </span>
                    <span
                      className={cn(
                        "text-[11px]",
                        active ? "text-slate-300" : "text-slate-500"
                      )}
                    >
                      {surat.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold">{surat.name}</p>
                  <p
                    className={cn(
                      "mt-1 text-xs leading-snug",
                      active ? "text-slate-300" : "text-slate-600"
                    )}
                  >
                    {surat.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Dynamic Form for Selected Surat */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <DepthSpotlightCard tilt={2} innerClassName="p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#061826]/10">
              <div>
                <p className="text-xs font-semibold text-emerald-800">
                  Formulir Digital · Gratis / Bebas Pungli
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#071928]">
                  {selectedSurat.name}
                </h2>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#061826] text-amber-300">
                <FileText size={20} weight="light" aria-hidden="true" />
              </span>
            </div>

            {/* Requirements Box */}
            <div className="rounded-2xl bg-[#f6f8f7] border border-[#061826]/8 p-4 space-y-2">
              <p className="text-xs font-bold text-[#071928]">Persyaratan yang Disiapkan:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                {selectedSurat.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-1.5">
                    <CheckCircle size={14} weight="fill" className="text-emerald-700 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="s-nama" className="block text-xs font-semibold text-[#071928] mb-1.5">
                    Nama Lengkap (sesuai KTP)
                  </label>
                  <input
                    id="s-nama"
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Masukkan nama lengkap"
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="s-nik" className="block text-xs font-semibold text-[#071928] mb-1.5">
                    NIK (16 Digit)
                  </label>
                  <input
                    id="s-nik"
                    type="text"
                    inputMode="numeric"
                    maxLength={16}
                    value={nik}
                    onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
                    placeholder="3604xxxxxxxxxxxx"
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 font-mono text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="s-rtrw" className="block text-xs font-semibold text-[#071928] mb-1.5">
                    Alamat RT / RW &amp; Dusun
                  </label>
                  <input
                    id="s-rtrw"
                    type="text"
                    value={rtrw}
                    onChange={(e) => setRtrw(e.target.value)}
                    placeholder="Contoh: RT 004 / RW 002, Dusun I"
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="s-wa" className="block text-xs font-semibold text-[#071928] mb-1.5">
                    No. WhatsApp Aktif Pemohon
                  </label>
                  <input
                    id="s-wa"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 font-mono text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  />
                </div>
              </div>

              {/* Surat-Specific Extra Fields */}
              <motion.div
                key={selectedSurat.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-4 pt-2 border-t border-[#061826]/8"
              >
                {selectedSurat.extraFields.map((field) => (
                  <div key={field.key}>
                    <label
                      htmlFor={`extra-${field.key}`}
                      className="block text-xs font-semibold text-[#071928] mb-1.5"
                    >
                      {field.label}
                    </label>
                    <input
                      id={`extra-${field.key}`}
                      type="text"
                      value={extras[field.key] || ""}
                      onChange={(e) =>
                        setExtras((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>
                ))}
              </motion.div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <WhatsappLogo size={18} weight="fill" />
                  <span>Kirim Permohonan via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-[#061826]/18 bg-white px-5 py-3 text-sm font-semibold text-[#071928] hover:bg-[#f6f8f7] active:scale-[0.98] transition-all"
                >
                  <Copy size={16} weight="light" />
                  <span>{copied ? "Teks Tersalin" : "Salin Ringkasan"}</span>
                </button>
              </div>
              <p className="text-[11.5px] text-slate-500">
                Tujuan resmi: Pelayanan Warga Desa Sanding ({VILLAGE_PROFILE.contact.whatsappDisplay}
                ). Jam proses kantor: Senin-Jumat 08:00-16:00 WIB.
              </p>
            </form>
          </DepthSpotlightCard>
        </div>
      </div>
    </section>
  );
}
