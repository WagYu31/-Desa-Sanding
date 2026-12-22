import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageIntro } from "@/components/ui/motion-primitives";
import { BeritaListClient } from "./berita-client";

export const metadata: Metadata = {
  title: "Warta & Pengumuman Desa",
  description:
    "Kabar pembangunan, pengumuman layanan mandiri, kegiatan BUMDes, dan keterbukaan informasi Pemerintah Desa Sanding Kecamatan Petir.",
};

export default function BeritaPage() {
  return (
    <>
      <PageIntro
        eyebrow="Informasi Publik"
        titleLines={["Warta & Pengumuman", "Desa Sanding."]}
        description="Berita resmi pemerintahan desa, agenda lembaga masyarakat, dan publikasi program unggulan untuk warga Desa Sanding."
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-80 rounded-3xl bg-slate-200/70 animate-pulse" />
            <div className="h-80 rounded-3xl bg-slate-200/70 animate-pulse" />
          </div>
        }
      >
        <BeritaListClient />
      </Suspense>
    </>
  );
}
