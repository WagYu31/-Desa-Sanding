import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageIntro } from "@/components/ui/motion-primitives";
import { LayananFormClient } from "./layanan-client";

export const metadata: Metadata = {
  title: "Layanan Surat Mandiri",
  description:
    "Pengajuan mandiri 9 jenis surat resmi Pemerintah Desa Sanding: SKU, SKCK, Domisili, SKTM Pendidikan, SKTM BPJS, SKTM RSUD, Kematian, Belum Menikah, dan Beda Nama/NIK.",
};

export default function LayananPage() {
  return (
    <>
      <PageIntro
        eyebrow="Pelayanan Publik 24 Jam"
        titleLines={["Ajukan 9 Jenis Surat", "Secara Mandiri."]}
        description="Isi data permohonan surat resmi dari rumah dan kirim langsung ke WhatsApp Pelayanan Desa Sanding tanpa antre lama dan bebas pungutan liar."
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 h-96 rounded-3xl bg-slate-200/70 animate-pulse" />
            <div className="lg:col-span-7 h-96 rounded-3xl bg-slate-200/70 animate-pulse" />
          </div>
        }
      >
        <LayananFormClient />
      </Suspense>
    </>
  );
}
