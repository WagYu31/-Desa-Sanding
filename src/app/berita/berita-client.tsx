"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Eye, MagnifyingGlass, X } from "@phosphor-icons/react";
import { DepthSpotlightCard, EASE_CINEMATIC } from "@/components/ui/motion-primitives";
import {
  incrementNewsViews,
  useSandingCms,
  type ManagedNewsArticle,
} from "@/lib/sanding-store";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Semua",
  "Pembangunan",
  "Pengumuman",
  "Pemerintahan",
  "Ekonomi Desa",
  "Transparansi",
  "Kebencanaan",
] as const;

export function BeritaListClient() {
  const cms = useSandingCms();
  const searchParams = useSearchParams();
  const reduced = Boolean(useReducedMotion());
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("Semua");
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string | null>(searchParams.get("artikel"));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cms.news.filter((item) => {
      const catOk = category === "Semua" || item.category === category;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cms.news, category, query]);

  const activeArticle: ManagedNewsArticle | null = useMemo(
    () => cms.news.find((a) => a.slug === activeSlug) || null,
    [cms.news, activeSlug]
  );

  useEffect(() => {
    if (activeSlug) {
      incrementNewsViews(activeSlug);
    }
  }, [activeSlug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSlug(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#f6f8f7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "bg-[#061826] text-white"
                      : "border border-[#061826]/12 bg-white text-slate-700 hover:border-emerald-700/40"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="cari-berita" className="sr-only">
              Cari warta desa
            </label>
            <MagnifyingGlass
              size={16}
              weight="light"
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              id="cari-berita"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita atau pengumuman..."
              className="w-full rounded-full border border-[#061826]/15 bg-white pl-10 pr-4 py-2.5 text-xs text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            />
          </div>
        </div>

        {/* Articles Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#061826]/10 bg-white p-12 text-center space-y-3">
            <p className="text-base font-bold text-[#071928]">Belum ada warta yang cocok</p>
            <p className="text-sm text-slate-600">
              Coba ubah kata kunci pencarian atau pilih kategori Semua.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("Semua");
                setQuery("");
              }}
              className="rounded-full bg-[#061826] px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((article) => {
              const isDataUrl = article.image.startsWith("data:");
              return (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => setActiveSlug(article.slug)}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-[1.75rem]"
                >
                  <DepthSpotlightCard tilt={3} className="h-full" innerClassName="overflow-hidden">
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061826]">
                      {isDataUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={article.image}
                          alt={article.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />
                      ) : (
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <p className="font-semibold text-emerald-800">
                          {article.category} · {article.date}
                        </p>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                          <Eye size={13} weight="light" />
                          {article.views || 1}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold tracking-tight text-[#071928] group-hover:text-emerald-800 transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                    </div>
                  </DepthSpotlightCard>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Article Reader Overlay */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reader-title"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSlug(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061826]/75 backdrop-blur-md p-4"
          >
            <motion.article
              initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#061826]">
                {activeArticle.image.startsWith("data:") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveSlug(null)}
                  aria-label="Tutup artikel"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#061826]/80 text-white hover:bg-[#061826] transition-colors"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>
              <div className="p-6 sm:p-9 space-y-4">
                <p className="text-xs font-semibold text-emerald-800">
                  {activeArticle.category} · {activeArticle.date} · {activeArticle.author} ·{" "}
                  {activeArticle.views || 1} pembaca
                </p>
                <h2 id="reader-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-[#071928]">
                  {activeArticle.title}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-slate-700 pt-2">
                  {activeArticle.content.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
