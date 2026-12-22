"use client";

import { useSyncExternalStore } from "react";
import {
  APBDES_2026,
  INITIAL_NEWS,
  OFFICIALS_SOTK,
  POTENSI_DATA,
  VILLAGE_PROFILE,
  type NewsArticle,
  type OfficialItem,
} from "@/lib/sanding-data";

export interface ManagedNewsArticle extends NewsArticle {
  views: number;
}

export interface ManagedOfficial extends OfficialItem {
  photo?: string;
}

export interface ManagedApbdes {
  year: number;
  pendapatan: number;
  belanja: number;
  penerimaanPembiayaan: number;
  pengeluaranPembiayaan: number;
  balihoImage?: string;
}

export interface ManagedPotensi {
  mainTitle: string;
  manager: string;
  whatsapp: string;
  whatsappDisplay: string;
  description: string;
}

export interface ManagedProfileStats {
  population: number;
  households: number;
  male: number;
  female: number;
  areaHa: number;
  farmlandHa: number;
  hamlets: number;
  rt: number;
  rw: number;
  motto: string;
  vision: string;
}

export interface SuratRequestLog {
  id: string;
  suratId: string;
  suratCode: string;
  suratName: string;
  nama: string;
  nik: string;
  rtrw: string;
  phone: string;
  details: string;
  status: "Menunggu" | "Diproses" | "Selesai";
  createdAt: string;
}

export interface SandingCmsState {
  seedVersion?: number;
  news: ManagedNewsArticle[];
  officials: ManagedOfficial[];
  apbdes: ManagedApbdes;
  potensi: ManagedPotensi;
  profile: ManagedProfileStats;
  suratLogs: SuratRequestLog[];
}

const STORAGE_KEY = "desasanding_cms_v1";
const STORE_EVENT = "desasanding:cms-updated";
const CURRENT_SEED_VERSION = 3;

export function getDefaultCmsState(): SandingCmsState {
  return {
    seedVersion: CURRENT_SEED_VERSION,
    news: INITIAL_NEWS.map((item) => ({ ...item, views: 1 })),
    officials: OFFICIALS_SOTK.map((item) => ({ ...item })),
    apbdes: {
      year: APBDES_2026.year,
      pendapatan: APBDES_2026.pendapatan,
      belanja: APBDES_2026.belanja,
      penerimaanPembiayaan: APBDES_2026.penerimaanPembiayaan,
      pengeluaranPembiayaan: APBDES_2026.pengeluaranPembiayaan,
      balihoImage: undefined,
    },
    potensi: {
      mainTitle: POTENSI_DATA.mainTitle,
      manager: POTENSI_DATA.manager,
      whatsapp: POTENSI_DATA.whatsapp,
      whatsappDisplay: POTENSI_DATA.whatsappDisplay,
      description: POTENSI_DATA.description,
    },
    profile: {
      population: VILLAGE_PROFILE.stats.population,
      households: VILLAGE_PROFILE.stats.households,
      male: VILLAGE_PROFILE.stats.male,
      female: VILLAGE_PROFILE.stats.female,
      areaHa: VILLAGE_PROFILE.stats.areaHa,
      farmlandHa: VILLAGE_PROFILE.stats.farmlandHa,
      hamlets: VILLAGE_PROFILE.stats.hamlets,
      rt: VILLAGE_PROFILE.stats.rt,
      rw: VILLAGE_PROFILE.stats.rw,
      motto: VILLAGE_PROFILE.motto,
      vision: VILLAGE_PROFILE.vision,
    },
    suratLogs: [],
  };
}

export function readCmsState(): SandingCmsState {
  const fallback = getDefaultCmsState();
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SandingCmsState>;
    const existingNews = Array.isArray(parsed.news)
      ? parsed.news.map((item) => ({
          ...item,
          image: item.image
            .replace("/images/potensi-lele.png", "/images/potensi-lele.jpg")
            .replace("/images/pertanian-sanding.png", "/images/pertanian-sanding.jpg"),
        }))
      : fallback.news;

    // One-time merge when new verified seed articles are added so existing local edits stay intact
    let mergedNews = existingNews;
    if ((parsed.seedVersion ?? 1) < CURRENT_SEED_VERSION) {
      const existingSlugs = new Set(existingNews.map((n) => n.slug));
      const newSeeds = fallback.news.filter((n) => !existingSlugs.has(n.slug));
      mergedNews = [...newSeeds, ...existingNews];
    }

    return {
      seedVersion: CURRENT_SEED_VERSION,
      news: mergedNews,
      officials: Array.isArray(parsed.officials) ? parsed.officials : fallback.officials,
      apbdes: parsed.apbdes ? { ...fallback.apbdes, ...parsed.apbdes } : fallback.apbdes,
      potensi: parsed.potensi ? { ...fallback.potensi, ...parsed.potensi } : fallback.potensi,
      profile: parsed.profile ? { ...fallback.profile, ...parsed.profile } : fallback.profile,
      suratLogs: Array.isArray(parsed.suratLogs) ? parsed.suratLogs : fallback.suratLogs,
    };
  } catch {
    return fallback;
  }
}

export function writeCmsState(next: SandingCmsState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function updateCmsState(
  updater: (prev: SandingCmsState) => SandingCmsState
): boolean {
  const current = readCmsState();
  return writeCmsState(updater(current));
}

export function resetCmsState(): boolean {
  const fresh = getDefaultCmsState();
  return writeCmsState(fresh);
}

export function computeApbdesBalance(apbdes: ManagedApbdes) {
  const totalSumberDana = apbdes.pendapatan + apbdes.penerimaanPembiayaan;
  const totalPenggunaan = apbdes.belanja + apbdes.pengeluaranPembiayaan;
  const pembiayaanNetto = apbdes.penerimaanPembiayaan - apbdes.pengeluaranPembiayaan;
  const silpa = totalSumberDana - totalPenggunaan;
  return { totalSumberDana, totalPenggunaan, pembiayaanNetto, silpa };
}

export function incrementNewsViews(slug: string): void {
  if (typeof window === "undefined") return;
  const sessionKey = `sanding_viewed_${slug}`;
  if (window.sessionStorage.getItem(sessionKey)) return;
  window.sessionStorage.setItem(sessionKey, "1");
  updateCmsState((prev) => ({
    ...prev,
    news: prev.news.map((item) =>
      item.slug === slug ? { ...item, views: (item.views || 0) + 1 } : item
    ),
  }));
}

export function addSuratRequestLog(entry: Omit<SuratRequestLog, "id" | "status" | "createdAt">): void {
  if (typeof window === "undefined") return;
  const id = `SRT-${Date.now().toString(36).toUpperCase()}`;
  const createdAt = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  updateCmsState((prev) => ({
    ...prev,
    suratLogs: [
      {
        ...entry,
        id,
        status: "Menunggu",
        createdAt,
      },
      ...prev.suratLogs,
    ],
  }));
}

/**
 * Client-side image resize & JPEG compression so localStorage stays lightweight.
 */
export function compressImageToDataUrl(file: File, maxWidth = 1100): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("File bukan gambar yang valid."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas tidak tersedia."));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

const SERVER_SNAPSHOT: SandingCmsState = getDefaultCmsState();
let cachedRaw: string | null = null;
let cachedSnapshot: SandingCmsState = SERVER_SNAPSHOT;

function getClientSnapshot(): SandingCmsState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedSnapshot;
    cachedRaw = raw;
    cachedSnapshot = readCmsState();
    return cachedSnapshot;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function subscribeCms(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const listener = () => {
    cachedRaw = null;
    onStoreChange();
  };
  window.addEventListener(STORE_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(STORE_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

export function useSandingCms(): SandingCmsState {
  return useSyncExternalStore(subscribeCms, getClientSnapshot, () => SERVER_SNAPSHOT);
}
