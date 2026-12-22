"use client";

import React, { useState } from "react";
import { CheckCircle, Fish, Plant, WhatsappLogo } from "@phosphor-icons/react";
import {
  DepthSpotlightCard,
  MagneticButton,
  MaskTextReveal,
  PageIntro,
  ParallaxImage,
  ScrollRevealBlock,
} from "@/components/ui/motion-primitives";
import { POTENSI_DATA } from "@/lib/sanding-data";
import { useSandingCms } from "@/lib/sanding-store";
import { toWhatsAppUrl } from "@/lib/utils";

export default function PotensiPage() {
  const { potensi } = useSandingCms();
  const [selectedProduct, setSelectedProduct] = useState("Lele Konsumsi");
  const [buyerName, setBuyerName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = [
      "Halo BUMDes Sukses Bersama Desa Sanding,",
      `Saya ${buyerName.trim() || "Calon Pembeli"} ingin menanyakan/memesan:`,
      `- Produk: ${selectedProduct}`,
      quantity.trim() ? `- Perkiraan Jumlah: ${quantity.trim()}` : null,
      notes.trim() ? `- Catatan: ${notes.trim()}` : null,
      "Mohon info ketersediaan dan harganya. Terima kasih.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(toWhatsAppUrl(potensi.whatsapp, msg), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <PageIntro
        eyebrow="Potensi Ekonomi Lokal"
        titleLines={[`${potensi.mainTitle},`, "BUMDes Sukses Bersama."]}
        description={potensi.description}
      >
        <MagneticButton
          href={toWhatsAppUrl(
            potensi.whatsapp,
            "Halo BUMDes Sukses Bersama Desa Sanding, saya ingin memesan produk budidaya lele."
          )}
          external
          variant="primary"
          icon={<WhatsappLogo size={16} weight="fill" />}
        >
          Hubungi BUMDes ({potensi.whatsappDisplay})
        </MagneticButton>
      </PageIntro>

      <section className="py-20 bg-[#f6f8f7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {POTENSI_DATA.products.map((product, idx) => (
              <ScrollRevealBlock key={product.id} delay={idx * 0.08}>
                <DepthSpotlightCard tilt={4} innerClassName="p-6 sm:p-8 space-y-6">
                  <ParallaxImage
                    src={product.image}
                    alt={`${product.name} Desa Sanding`}
                    aspectClass="aspect-[16/10]"
                    offset={24}
                  />
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">{product.subtitle}</p>
                    <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#071928]">
                      {product.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {product.description}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle size={16} weight="fill" className="text-emerald-700" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(product.name);
                      document.getElementById("form-pesan")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#061826] px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <Fish size={15} weight="light" />
                    <span>Pilih {product.name} untuk Dipesan</span>
                  </button>
                </DepthSpotlightCard>
              </ScrollRevealBlock>
            ))}
          </div>

          {/* Sektor Pertanian + Form Pemesanan Cepat */}
          <div id="form-pesan" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <MaskTextReveal
                as="h2"
                lines={["Pesan Langsung", "Ke BUMDes Desa."]}
                className="text-3xl font-bold tracking-tight text-[#071928]"
              />
              <p className="text-sm leading-relaxed text-slate-600">
                Pemesanan Lele Konsumsi maupun Bibit Lele langsung terhubung ke pengurus{" "}
                <strong>{potensi.manager}</strong> di nomor WhatsApp{" "}
                <strong className="font-mono">{potensi.whatsappDisplay}</strong>.
              </p>
              <div className="rounded-3xl bg-[#061826] p-6 text-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <Plant size={16} weight="light" />
                  <span>Penopang Pangan · {POTENSI_DATA.agriculture.areaHa} Ha Sawah</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {POTENSI_DATA.agriculture.summary}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <DepthSpotlightCard tilt={2} innerClassName="p-6 sm:p-8">
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="produk-lele"
                      className="block text-xs font-semibold text-[#071928] mb-1.5"
                    >
                      Pilih Produk Unggulan
                    </label>
                    <select
                      id="produk-lele"
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="w-full rounded-xl border border-[#061826]/18 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    >
                      <option value="Lele Konsumsi">Lele Konsumsi (BUMDes Sukses Bersama)</option>
                      <option value="Bibit Lele">Bibit Lele Unggul</option>
                      <option value="Lele Konsumsi & Bibit Lele">Lele Konsumsi &amp; Bibit Lele</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="nama-pembeli"
                        className="block text-xs font-semibold text-[#071928] mb-1.5"
                      >
                        Nama Pemesan / Usaha
                      </label>
                      <input
                        id="nama-pembeli"
                        type="text"
                        required
                        value={buyerName}
                        onChange={(e) => setBuyerName(e.target.value)}
                        placeholder="Nama lengkap atau nama warung"
                        className="w-full rounded-xl border border-[#061826]/18 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="jumlah-pesanan"
                        className="block text-xs font-semibold text-[#071928] mb-1.5"
                      >
                        Perkiraan Jumlah (kg / ekor)
                      </label>
                      <input
                        id="jumlah-pesanan"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="Contoh: 25 kg atau 2.000 ekor bibit"
                        className="w-full rounded-xl border border-[#061826]/18 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="catatan-pesanan"
                      className="block text-xs font-semibold text-[#071928] mb-1.5"
                    >
                      Alamat Pengantaran / Catatan Tambahan
                    </label>
                    <textarea
                      id="catatan-pesanan"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Jadwal pengambilan di kolam Desa Sanding atau alamat kirim..."
                      className="w-full rounded-xl border border-[#061826]/18 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <WhatsappLogo size={18} weight="fill" />
                    <span>Kirim Pesanan ke WhatsApp BUMDes</span>
                  </button>
                </form>
              </DepthSpotlightCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
