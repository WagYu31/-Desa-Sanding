"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { EASE_CINEMATIC } from "@/components/ui/motion-primitives";
import { VILLAGE_PROFILE } from "@/lib/sanding-data";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/potensi", label: "Potensi" },
  { href: "/apbdes", label: "APBDes" },
  { href: "/berita", label: "Berita" },
];

export function Navbar() {
  const pathname = usePathname();
  const reduced = Boolean(useReducedMotion());
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isDarkHeroTop = !scrolled && !menuOpen;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 pointer-events-none">
        <nav
          aria-label="Navigasi utama Desa Sanding"
          className={cn(
            "pointer-events-auto mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between rounded-full px-3 sm:px-4 transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
            isDarkHeroTop ? "glass-dark text-white" : "glass-island text-[#071928]"
          )}
        >
          {/* Brand Crest */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white p-1 ring-1 ring-[#061826]/10 shadow-sm">
              <Image
                src="/images/logo-serang.png"
                alt="Lambang Kabupaten Serang"
                width={26}
                height={32}
                className="h-7 w-auto object-contain"
              />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight whitespace-nowrap">
                {VILLAGE_PROFILE.name}
              </span>
              <span
                className={cn(
                  "text-[10.5px] font-medium whitespace-nowrap",
                  isDarkHeroTop ? "text-emerald-200/90" : "text-slate-500"
                )}
              >
                {VILLAGE_PROFILE.motto}
              </span>
            </span>
          </Link>

          {/* Desktop Single-Line Links with shared layoutId indicator */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                      active
                        ? isDarkHeroTop
                          ? "text-[#061826]"
                          : "text-white"
                        : isDarkHeroTop
                        ? "text-slate-200 hover:text-white"
                        : "text-slate-600 hover:text-[#071928]"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sanding-nav-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className={cn(
                          "absolute inset-0 z-0 rounded-full",
                          isDarkHeroTop ? "bg-white" : "bg-[#061826]"
                        )}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Morphing Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/layanan"
              className={cn(
                "hidden sm:inline-flex group items-center gap-2 whitespace-nowrap rounded-full pl-4 pr-1.5 py-1.5 text-[13px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                isDarkHeroTop
                  ? "bg-emerald-500 text-[#04141f] hover:bg-emerald-400"
                  : "bg-[#061826] text-white hover:bg-emerald-800"
              )}
            >
              <span>Ajukan Surat</span>
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  isDarkHeroTop ? "bg-[#04141f]/12" : "bg-white/14 text-emerald-300"
                )}
              >
                <ArrowUpRight size={14} weight="bold" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-full md:hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                isDarkHeroTop
                  ? "bg-white/12 text-white hover:bg-white/20"
                  : "bg-[#061826]/6 text-[#061826] hover:bg-[#061826]/12"
              )}
            >
              <span
                className={cn(
                  "absolute h-[1.8px] w-4.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.8px] w-4.5 rounded-full bg-current transition-opacity duration-200",
                  menuOpen ? "opacity-0" : "opacity-100"
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.8px] w-4.5 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                  menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Fullscreen Glass Mobile Overlay with Staggered Mask Reveal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
            className="fixed inset-0 z-30 bg-[#061826]/95 backdrop-blur-2xl md:hidden flex flex-col justify-between px-6 pt-28 pb-10 text-white"
          >
            <nav aria-label="Menu mobile Desa Sanding" className="space-y-2">
              {[...NAV_ITEMS, { href: "/layanan", label: "Ajukan Surat" }].map((item, idx) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <div key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={reduced ? false : { y: 40, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.05,
                        ease: EASE_CINEMATIC,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between py-3 text-2xl font-bold tracking-tight transition-colors",
                          active ? "text-emerald-300" : "text-white/85 hover:text-white"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight size={20} weight="light" className="text-emerald-300/75" />
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </nav>

            <div className="border-t border-white/12 pt-5 text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-white">{VILLAGE_PROFILE.fullName}</p>
              <p>{VILLAGE_PROFILE.address}</p>
              <p className="text-emerald-300">WA Layanan: {VILLAGE_PROFILE.contact.whatsappDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
