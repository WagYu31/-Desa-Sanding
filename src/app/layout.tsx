import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DesaAiWidget } from "@/components/desa-ai-widget";
import { LicenseGate } from "@/components/license-gate";
import { ScrollProgressBar } from "@/components/ui/motion-primitives";
import { VILLAGE_PROFILE } from "@/lib/sanding-data";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(VILLAGE_PROFILE.siteUrl),
  title: {
    default: `${VILLAGE_PROFILE.name} | ${VILLAGE_PROFILE.motto}`,
    template: `%s | ${VILLAGE_PROFILE.name}`,
  },
  description:
    "Portal resmi Pemerintah Desa Sanding, Kecamatan Petir, Kabupaten Serang, Banten. Layanan mandiri 9 jenis surat online, transparansi APBDes 2026, dan potensi budidaya ikan lele BUMDes Sukses Bersama.",
  keywords: [
    "Desa Sanding",
    "Desa Sanding Petir",
    "Kabupaten Serang",
    "Sanding Tersenyum",
    "Budidaya Ikan Lele BUMDes Sukses Bersama",
    "APBDes Desa Sanding 2026",
    "Layanan Surat Desa Sanding",
  ],
  openGraph: {
    title: `${VILLAGE_PROFILE.fullName} | ${VILLAGE_PROFILE.motto}`,
    description:
      "Portal layanan mandiri warga, keterbukaan APBDes 2026, dan ekonomi budidaya lele Desa Sanding, Kecamatan Petir, Kabupaten Serang.",
    url: VILLAGE_PROFILE.siteUrl,
    siteName: VILLAGE_PROFILE.fullName,
    images: [
      {
        url: "/images/hero-sanding.jpg",
        width: 1408,
        height: 768,
        alt: "Panorama Desa Sanding Kecamatan Petir Kabupaten Serang",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#f6f8f7] text-[#071928] selection:bg-emerald-700 selection:text-white">
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <DesaAiWidget />
        <LicenseGate />
      </body>
    </html>
  );
}
