import type { Metadata } from "next";
import React from "react";
import { PageIntro } from "@/components/ui/motion-primitives";
import { APBDES_2026 } from "@/lib/sanding-data";
import { ApbdesLiveClient } from "./apbdes-live-client";

export const metadata: Metadata = {
  title: "Transparansi APBDes 2026",
  description:
    "Keterbukaan Anggaran Pendapatan dan Belanja Desa (APBDes) Tahun Anggaran 2026 Pemerintah Desa Sanding Kecamatan Petir Kabupaten Serang.",
};

export default function ApbdesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Keterbukaan Anggaran"
        titleLines={["Transparansi APBDes", `Tahun Anggaran ${APBDES_2026.year}.`]}
        description="Wujud nyata pengelolaan keuangan dan aset Desa Sanding yang transparan, akuntabel, dan berimbang untuk kesejahteraan seluruh masyarakat."
      />
      <ApbdesLiveClient />
    </>
  );
}
