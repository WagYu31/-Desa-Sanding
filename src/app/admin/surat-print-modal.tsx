"use client";

import React, { useEffect, useState } from "react";
import { Printer, X } from "@phosphor-icons/react";
import { SURAT_TYPES, VILLAGE_PROFILE } from "@/lib/sanding-data";
import type { SuratRequestLog } from "@/lib/sanding-store";

const LETTER_PREFIX_BY_CODE: Record<string, { prefix: string; officialTitle: string }> = {
  SKU: { prefix: "500", officialTitle: "SURAT KETERANGAN USAHA" },
  SKCK: { prefix: "300", officialTitle: "SURAT PENGANTAR SKCK" },
  SKD: { prefix: "470", officialTitle: "SURAT KETERANGAN DOMISILI" },
  "SKTM-P": { prefix: "400", officialTitle: "SURAT KETERANGAN TIDAK MAMPU" },
  "SKTM-K": { prefix: "440", officialTitle: "SURAT KETERANGAN TIDAK MAMPU (PBI / BPJS)" },
  "SKTM-R": { prefix: "440", officialTitle: "SURAT KETERANGAN TIDAK MAMPU (PENGOBATAN RSUD)" },
  SKM: { prefix: "474-3", officialTitle: "SURAT KETERANGAN KEMATIAN" },
  SKBM: { prefix: "474-2", officialTitle: "SURAT KETERANGAN BELUM MENIKAH" },
  SKBN: { prefix: "490", officialTitle: "SURAT KETERANGAN BEDA BIODATA / NIK" },
};

const ROMAN_MONTHS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function getTodayDateId(): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export function SuratPrintModal({
  log,
  onClose,
}: {
  log: SuratRequestLog | null;
  onClose: () => void;
}) {
  const now = new Date();
  const defaultCode = log?.suratCode || "SKD";
  const meta = LETTER_PREFIX_BY_CODE[defaultCode] || {
    prefix: "470",
    officialTitle: (log?.suratName || "SURAT KETERANGAN").toUpperCase(),
  };

  const [suratCode, setSuratCode] = useState(defaultCode);
  const [seqNo, setSeqNo] = useState("001");
  const [nama, setNama] = useState(log?.nama || "");
  const [nik, setNik] = useState(log?.nik || "");
  const [ttl, setTtl] = useState("Serang, ");
  const [gender, setGender] = useState("Laki-laki");
  const [agama, setAgama] = useState("Islam");
  const [pekerjaan, setPekerjaan] = useState("Wiraswasta");
  const [alamat, setAlamat] = useState(
    log?.rtrw ? `${log.rtrw}, Desa Sanding, Kec. Petir, Kab. Serang` : "Desa Sanding, Kec. Petir, Kab. Serang"
  );
  const [keterangan, setKeterangan] = useState(
    log?.details ||
      "Nama tersebut di atas benar merupakan warga Desa Sanding, Kecamatan Petir, Kabupaten Serang dan surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya."
  );
  const [tanggalSurat, setTanggalSurat] = useState(getTodayDateId);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const activeMeta = LETTER_PREFIX_BY_CODE[suratCode] || meta;
  const romanMonth = ROMAN_MONTHS[now.getMonth()] || "XII";
  const year = now.getFullYear();
  const fullNumber = `${activeMeta.prefix}/${seqNo || "___"}/DS-2010/${romanMonth}/${year}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cetak Surat Resmi Desa Sanding"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061826]/80 backdrop-blur-md p-2 sm:p-5 print:static print:bg-white print:p-0"
    >
      <div className="flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-[2rem] bg-[#f6f8f7] shadow-2xl border border-white/15 print:max-h-none print:max-w-none print:rounded-none print:border-0 print:shadow-none print:bg-white">
        {/* Screen-only Top Bar */}
        <div className="flex items-center justify-between gap-3 bg-[#061826] px-6 py-4 text-white print:hidden">
          <div>
            <h3 className="text-base font-bold">
              Cetak Surat Resmi Desa Sanding (Kop DS-2010)
            </h3>
            <p className="text-[11px] text-slate-300">
              Lengkapi nomor urut &amp; biodata di kiri, lalu klik Cetak / Simpan PDF (A4)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-[#04141f] hover:bg-emerald-400"
            >
              <Printer size={15} weight="bold" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau cetak"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X size={18} weight="bold" />
            </button>
          </div>
        </div>

        {/* Body: Left Editor (hidden on print) + Right A4 Official Letter */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 print:block print:overflow-visible print:p-0">
          <div className="lg:col-span-5 space-y-3 rounded-2xl bg-white border border-[#061826]/10 p-5 print:hidden">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Isian Blanko Surat Resmi
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Jenis Surat
                </label>
                <select
                  value={suratCode}
                  onChange={(e) => setSuratCode(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-2.5 py-2 text-xs font-semibold text-[#071928]"
                >
                  {SURAT_TYPES.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} - {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  No. Urut Register
                </label>
                <input
                  type="text"
                  value={seqNo}
                  onChange={(e) => setSeqNo(e.target.value)}
                  placeholder="001"
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-xs text-[#071928]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  NIK (16 Digit)
                </label>
                <input
                  type="text"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-xs text-[#071928]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Tempat, Tgl Lahir
                </label>
                <input
                  type="text"
                  value={ttl}
                  onChange={(e) => setTtl(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Jenis Kelamin
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Agama
                </label>
                <input
                  type="text"
                  value={agama}
                  onChange={(e) => setAgama(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Pekerjaan
                </label>
                <input
                  type="text"
                  value={pekerjaan}
                  onChange={(e) => setPekerjaan(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Alamat Lengkap
              </label>
              <input
                type="text"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Isi Keterangan / Keperluan
              </label>
              <textarea
                rows={4}
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
                className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs leading-relaxed text-[#071928]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Tanggal Dikeluarkan
              </label>
              <input
                type="text"
                value={tanggalSurat}
                onChange={(e) => setTanggalSurat(e.target.value)}
                className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-[#071928]"
              />
            </div>
          </div>

          {/* Right: Official A4 Letterhead Print Sheet */}
          <div className="lg:col-span-7 print:w-full">
            <div
              id="sanding-print-sheet"
              className="mx-auto bg-white text-black p-8 sm:p-12 shadow-lg border border-slate-200 rounded-2xl print:shadow-none print:border-0 print:rounded-none print:p-6 font-serif"
            >
              {/* Official Kop Surat Desa Sanding */}
              <div className="flex items-center gap-4 pb-3 border-b-[3px] border-double border-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo-serang.png"
                  alt="Lambang Kabupaten Serang"
                  className="h-20 w-auto object-contain shrink-0"
                />
                <div className="flex-1 text-center leading-tight">
                  <p className="text-sm sm:text-base font-bold tracking-wide">
                    PEMERINTAH KABUPATEN SERANG
                  </p>
                  <p className="text-sm sm:text-base font-bold tracking-wide">
                    KECAMATAN PETIR
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold tracking-widest mt-0.5">
                    DESA SANDING
                  </p>
                  <p className="text-[11px] italic mt-1">
                    Jl. Raya Petir - Cadasari Km. 2 No. 2010 Sanding - Petir - 42172
                  </p>
                </div>
              </div>

              {/* Letter Title & Official DS-2010 Number */}
              <div className="text-center mt-6 mb-5">
                <h4 className="text-base sm:text-lg font-bold underline underline-offset-4 tracking-wide">
                  {activeMeta.officialTitle}
                </h4>
                <p className="text-xs sm:text-sm mt-1">Nomor : {fullNumber}</p>
              </div>

              {/* Opening Statement */}
              <p className="text-xs sm:text-sm leading-relaxed text-justify mb-4">
                Yang bertanda tangan di bawah ini Kepala Desa Sanding, Kecamatan Petir, Kabupaten
                Serang, Provinsi Banten menerangkan dengan sebenarnya bahwa:
              </p>

              {/* Citizen Data Table */}
              <table className="w-full text-xs sm:text-sm leading-relaxed mb-5">
                <tbody>
                  {[
                    ["Nama Lengkap", nama || ".............................................."],
                    ["NIK", nik || ".............................................."],
                    ["Tempat, Tanggal Lahir", ttl || ".............................................."],
                    ["Jenis Kelamin", gender],
                    ["Agama", agama],
                    ["Pekerjaan", pekerjaan],
                    ["Alamat", alamat],
                  ].map(([label, val]) => (
                    <tr key={label} className="align-top">
                      <td className="w-40 py-1 font-medium">{label}</td>
                      <td className="w-4 py-1">:</td>
                      <td className="py-1 font-semibold">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Body Keterangan */}
              <p className="text-xs sm:text-sm leading-relaxed text-justify mb-4">{keterangan}</p>
              <p className="text-xs sm:text-sm leading-relaxed text-justify mb-10">
                Demikian surat keterangan ini dibuat dengan sebenarnya agar dapat dipergunakan
                sebagaimana mestinya.
              </p>

              {/* Signature Block */}
              <div className="flex justify-end">
                <div className="w-60 text-center text-xs sm:text-sm">
                  <p>Sanding, {tanggalSurat}</p>
                  <p className="font-bold mt-0.5">Kepala Desa Sanding</p>
                  <div className="h-20" />
                  <p className="font-bold underline underline-offset-4">
                    {VILLAGE_PROFILE.leader.name.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
