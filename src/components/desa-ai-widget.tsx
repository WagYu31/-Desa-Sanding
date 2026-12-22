"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChatCircle,
  PaperPlaneRight,
  Sparkle,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import {
  APBDES_2026,
  OFFICIALS_SOTK,
  POTENSI_DATA,
  SURAT_TYPES,
  VILLAGE_PROFILE,
} from "@/lib/sanding-data";
import { formatRupiah, toWhatsAppUrl } from "@/lib/utils";
import { EASE_CINEMATIC } from "@/components/ui/motion-primitives";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  waText?: string;
}

const QUICK_PROMPTS = [
  "Syarat buat surat online",
  "APBDes 2026 Desa Sanding",
  "Pesan ikan lele BUMDes",
  "Jam layanan & alamat",
];

function buildGroundedReply(input: string): { text: string; waText?: string } {
  const q = input.toLowerCase();

  if (q.includes("surat") || q.includes("sku") || q.includes("skck") || q.includes("sktm") || q.includes("domisili") || q.includes("nikah") || q.includes("kematian") || q.includes("beda nama")) {
    const names = SURAT_TYPES.map((s) => s.name).join(", ");
    return {
      text: `Layanan Mandiri Desa Sanding menyediakan 9 jenis surat resmi (gratis / tanpa pungli): ${names}. Siapkan KTP, KK, dan pengantar RT/RW, lalu ajukan lewat halaman Ajukan Surat atau kirim berkas ke WA pelayanan ${VILLAGE_PROFILE.contact.whatsappDisplay}.`,
      waText: `Halo Pelayanan Desa Sanding, saya ingin bertanya tentang pengurusan surat: ${input}`,
    };
  }

  if (q.includes("apb") || q.includes("anggaran") || q.includes("dana") || q.includes("belanja")) {
    return {
      text: `APBDes Desa Sanding Tahun ${APBDES_2026.year}: Pendapatan ${formatRupiah(APBDES_2026.pendapatan)}, Belanja ${formatRupiah(APBDES_2026.belanja)}, Penerimaan Pembiayaan ${formatRupiah(APBDES_2026.penerimaanPembiayaan)}, dan Pengeluaran Pembiayaan ${formatRupiah(APBDES_2026.pengeluaranPembiayaan)}. Total sumber dana dan penggunaan berimbang (${formatRupiah(APBDES_2026.totalSumberDana)}, SiLPA Rp 0).`,
    };
  }

  if (q.includes("lele") || q.includes("bumdes") || q.includes("potensi") || q.includes("bibit") || q.includes("ikan")) {
    return {
      text: `Potensi unggulan Desa Sanding adalah ${POTENSI_DATA.mainTitle} yang dikelola ${POTENSI_DATA.manager}. Produk tersedia: Lele Konsumsi dan Bibit Lele. Pemesanan langsung via WA ${POTENSI_DATA.whatsappDisplay}.`,
      waText: `Halo BUMDes Sukses Bersama Desa Sanding, saya tertarik memesan produk lele.`,
    };
  }

  if (q.includes("jam") || q.includes("alamat") || q.includes("kantor") || q.includes("lokasi") || q.includes("buka")) {
    return {
      text: `Kantor Balai Desa Sanding beralamat di ${VILLAGE_PROFILE.address}. Jam layanan: Senin-Kamis 08:00-16:00 WIB, Jumat 08:00-11:30 & 13:30-16:00 WIB, sedangkan Sabtu-Minggu layanan online 24 jam via WA ${VILLAGE_PROFILE.contact.whatsappDisplay}.`,
    };
  }

  if (q.includes("kades") || q.includes("kepala") || q.includes("aparatur") || q.includes("sotk") || q.includes("sekdes") || q.includes("bpd")) {
    const top = OFFICIALS_SOTK.slice(0, 3)
      .map((o) => `${o.role}: ${o.name}`)
      .join(" | ");
    return {
      text: `Kepala Desa Sanding periode ${VILLAGE_PROFILE.leader.period} adalah ${VILLAGE_PROFILE.leader.name}. Pimpinan inti: ${top}. Daftar lengkap 9 aparatur beserta nomor kontak tersedia di halaman Profil & SOTK.`,
    };
  }

  if (q.includes("penduduk") || q.includes("statistik") || q.includes("luas") || q.includes("sejarah") || q.includes("visi") || q.includes("misi")) {
    return {
      text: `Desa Sanding memiliki ${VILLAGE_PROFILE.stats.population.toLocaleString("id-ID")} penduduk (${VILLAGE_PROFILE.stats.households} KK) di ${VILLAGE_PROFILE.stats.hamlets} dusun (${VILLAGE_PROFILE.stats.rt} RT / ${VILLAGE_PROFILE.stats.rw} RW) dengan luas wilayah ${VILLAGE_PROFILE.stats.areaHa} Ha dan lahan sawah ${VILLAGE_PROFILE.stats.farmlandHa} Ha. Visi desa: ${VILLAGE_PROFILE.vision}`,
    };
  }

  return {
    text: `Untuk pertanyaan khusus di luar informasi dasar portal, silakan hubungi petugas Pelayanan Desa Sanding (Sekretariat / PIC ${VILLAGE_PROFILE.contact.picName}) melalui WhatsApp resmi ${VILLAGE_PROFILE.contact.whatsappDisplay}.`,
    waText: `Halo Pemerintah Desa Sanding, saya ingin menanyakan: ${input}`,
  };
}

export function DesaAiWidget() {
  const pathname = usePathname();
  const reduced = Boolean(useReducedMotion());
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: `Halo warga! Saya Asisten Digital ${VILLAGE_PROFILE.name}. Tanyakan seputar 9 layanan surat, APBDes 2026, budidaya lele BUMDes, atau jam layanan kantor.`,
    },
  ]);

  if (pathname?.startsWith("/admin")) return null;

  function sendPrompt(rawText: string) {
    const text = rawText.trim();
    if (!text) return;
    const reply = buildGroundedReply(text);
    const idSeed = `${messages.length}-${text.slice(0, 8)}`;
    setMessages((prev) => [
      ...prev,
      { id: `u-${idSeed}`, role: "user", text },
      { id: `a-${idSeed}`, role: "assistant", text: reply.text, waText: reply.waText },
    ]);
    setQuery("");
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="Asisten Digital Desa Sanding"
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
            className="w-[min(92vw,370px)] overflow-hidden rounded-3xl border border-[#061826]/12 bg-white shadow-[0_28px_70px_-24px_rgba(6,24,38,0.45)]"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-[#061826] via-[#082438] to-[#064e3b] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/12 ring-1 ring-amber-300/35">
                  <ChatCircle size={20} weight="fill" className="text-white" />
                  <Sparkle size={10} weight="fill" className="absolute text-amber-300" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-tight">Asisten Desa Sanding</p>
                  <p className="text-[11px] text-emerald-200">Informasi Resmi &amp; Terverifikasi</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup asisten"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X size={16} weight="bold" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-4 space-y-3 bg-[#f6f8f7]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}
                >
                  <div
                    className={
                      msg.role === "user"
                        ? "max-w-[85%] rounded-2xl rounded-br-md bg-[#061826] px-3.5 py-2.5 text-xs leading-relaxed text-white"
                        : "max-w-[90%] rounded-2xl rounded-bl-md border border-[#061826]/8 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 shadow-xs"
                    }
                  >
                    <p>{msg.text}</p>
                    {msg.waText && (
                      <a
                        href={toWhatsAppUrl(
                          msg.text.includes(POTENSI_DATA.whatsappDisplay)
                            ? POTENSI_DATA.whatsapp
                            : VILLAGE_PROFILE.contact.whatsapp,
                          msg.waText
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800 transition-colors"
                      >
                        <WhatsappLogo size={14} weight="fill" />
                        <span>Lanjutkan ke WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#061826]/8 bg-white px-3.5 pt-2.5 pb-3 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendPrompt(chip)}
                    className="rounded-full border border-[#061826]/12 bg-[#f6f8f7] px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-emerald-700/40 hover:bg-emerald-50 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(query);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tulis pertanyaan Anda..."
                  className="w-full rounded-full border border-[#061826]/15 bg-[#f6f8f7] px-3.5 py-2 text-xs text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Kirim pesan"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                >
                  <PaperPlaneRight size={15} weight="fill" />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={reduced ? undefined : { scale: 1.05 }}
        whileTap={reduced ? undefined : { scale: 0.96 }}
        aria-label={open ? "Tutup Asisten Desa Sanding" : "Buka Asisten Desa Sanding"}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#061826] via-[#064e3b] to-amber-500 text-white shadow-[0_18px_40px_-12px_rgba(6,24,38,0.65)] ring-2 ring-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
      >
        <span className="relative flex items-center justify-center">
          <ChatCircle size={26} weight="fill" className="text-white" />
          <Sparkle size={11} weight="fill" className="absolute text-[#061826]" />
        </span>
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-white"
        />
      </motion.button>
    </div>
  );
}
