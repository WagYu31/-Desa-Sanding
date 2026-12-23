"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  APBDES_2026,
  INITIAL_NEWS,
  OFFICIALS_SOTK,
  POTENSI_DATA,
  VILLAGE_PROFILE,
} from "@/lib/sanding-data";
import type {
  ManagedApbdes,
  ManagedNewsArticle,
  ManagedOfficial,
  ManagedPotensi,
  ManagedProfileStats,
  SandingCmsState,
  SuratRequestLog,
} from "@/lib/neon";

export type {
  ManagedApbdes,
  ManagedNewsArticle,
  ManagedOfficial,
  ManagedPotensi,
  ManagedProfileStats,
  SandingCmsState,
  SuratRequestLog,
};

const STORAGE_KEY = "desasanding_cms_v1";
const STORE_EVENT = "desasanding:cms-updated";
const CURRENT_SEED_VERSION = 3;

export function getDefaultCmsState(): SandingCmsState {
  return {
    seedVersion: CURRENT_SEED_VERSION,
    storageMode: "local",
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

const SERVER_SNAPSHOT: SandingCmsState = getDefaultCmsState();
let memoryState: SandingCmsState | null = null;
let serverBootstrapped = false;
let bootstrapInFlight: Promise<void> | null = null;

function readLocalCmsState(): SandingCmsState {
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

    let mergedNews = existingNews;
    if ((parsed.seedVersion ?? 1) < CURRENT_SEED_VERSION) {
      const existingSlugs = new Set(existingNews.map((n) => n.slug));
      const newSeeds = fallback.news.filter((n) => !existingSlugs.has(n.slug));
      mergedNews = [...newSeeds, ...existingNews];
    }

    const seedOfficialById = new Map(fallback.officials.map((o) => [o.id, o]));
    const mergedOfficials = Array.isArray(parsed.officials)
      ? parsed.officials.map((o) => {
          const seed = seedOfficialById.get(o.id);
          return seed ? { ...seed, ...o } : o;
        })
      : fallback.officials;

    return {
      seedVersion: CURRENT_SEED_VERSION,
      storageMode: "local",
      news: mergedNews,
      officials: mergedOfficials,
      apbdes: parsed.apbdes ? { ...fallback.apbdes, ...parsed.apbdes } : fallback.apbdes,
      potensi: parsed.potensi ? { ...fallback.potensi, ...parsed.potensi } : fallback.potensi,
      profile: parsed.profile ? { ...fallback.profile, ...parsed.profile } : fallback.profile,
      suratLogs: Array.isArray(parsed.suratLogs) ? parsed.suratLogs : fallback.suratLogs,
    };
  } catch {
    return fallback;
  }
}

function setMemoryState(next: SandingCmsState) {
  memoryState = next;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
  }
}

function writeLocalCmsState(next: SandingCmsState): boolean {
  if (typeof window === "undefined") return false;
  try {
    const normalized = { ...next, storageMode: "local" as const, seedVersion: CURRENT_SEED_VERSION };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    setMemoryState(normalized);
    return true;
  } catch {
    return false;
  }
}

function getClientSnapshot(): SandingCmsState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (!memoryState) {
    memoryState = readLocalCmsState();
  }
  return memoryState;
}

function subscribeCms(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onLocalEvent = () => onStoreChange();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY && memoryState?.storageMode !== "neon") {
      memoryState = readLocalCmsState();
      onStoreChange();
    }
  };
  window.addEventListener(STORE_EVENT, onLocalEvent);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(STORE_EVENT, onLocalEvent);
    window.removeEventListener("storage", onStorage);
  };
}

export async function refreshCmsFromServer(): Promise<SandingCmsState | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/api/cms", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as SandingCmsState;
    if (data.storageMode === "neon") {
      setMemoryState(data);
      return data;
    }
    const localState = readLocalCmsState();
    setMemoryState(localState);
    return localState;
  } catch {
    return null;
  }
}

function ensureBootstrapped() {
  if (typeof window === "undefined" || serverBootstrapped || bootstrapInFlight) return;
  bootstrapInFlight = refreshCmsFromServer()
    .then(() => {
      serverBootstrapped = true;
    })
    .finally(() => {
      bootstrapInFlight = null;
    });
}

export function useSandingCms(): SandingCmsState {
  const snapshot = useSyncExternalStore(subscribeCms, getClientSnapshot, () => SERVER_SNAPSHOT);
  useEffect(() => {
    ensureBootstrapped();
  }, []);
  return snapshot;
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

  const current = getClientSnapshot();
  if (current.storageMode === "neon") {
    // Optimistic increment + atomic Neon update
    setMemoryState({
      ...current,
      news: current.news.map((item) =>
        item.slug === slug ? { ...item, views: (item.views || 0) + 1 } : item
      ),
    });
    fetch("/api/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "increment_views", slug }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("fail"))))
      .then((data: { views?: number | null }) => {
        if (typeof data.views === "number") {
          const latest = getClientSnapshot();
          setMemoryState({
            ...latest,
            news: latest.news.map((item) =>
              item.slug === slug ? { ...item, views: Math.max(item.views, data.views!) } : item
            ),
          });
        }
      })
      .catch(() => {
        window.sessionStorage.removeItem(sessionKey);
      });
    return;
  }

  writeLocalCmsState({
    ...current,
    news: current.news.map((item) =>
      item.slug === slug ? { ...item, views: (item.views || 0) + 1 } : item
    ),
  });
}

export function addSuratRequestLog(
  entry: Omit<SuratRequestLog, "id" | "status" | "createdAt">
): void {
  if (typeof window === "undefined") return;
  const current = getClientSnapshot();

  if (current.storageMode === "neon") {
    fetch("/api/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "submit_surat", entry }),
    }).catch(() => {});
    return;
  }

  const id = `SRT-${Date.now().toString(36).toUpperCase()}`;
  const createdAt = new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  writeLocalCmsState({
    ...current,
    suratLogs: [
      { ...entry, id, status: "Menunggu", createdAt },
      ...current.suratLogs,
    ],
  });
}

export async function mutateAdminCms(
  payload: Record<string, unknown>,
  localUpdater: (prev: SandingCmsState) => SandingCmsState
): Promise<{ ok: boolean; error?: string }> {
  const current = getClientSnapshot();

  if (current.storageMode === "neon") {
    try {
      const res = await fetch("/api/admin/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; state?: SandingCmsState; error?: string };
      if (!res.ok || !data.ok) {
        return { ok: false, error: data.error || "Gagal menyimpan ke Neon Postgres." };
      }
      if (data.state) {
        setMemoryState(data.state);
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Koneksi ke server gagal." };
    }
  }

  const ok = writeLocalCmsState(localUpdater(current));
  return ok
    ? { ok: true }
    : { ok: false, error: "Memori penyimpanan lokal penuh. Kecilkan ukuran gambar." };
}

/**
 * Client-side image resize & JPEG compression so payloads stay crisp and fast.
 */
export function compressImageToDataUrl(
  file: File,
  maxSide = 1200,
  maxBytes = 1_100_000
): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    const cleanup = () => URL.revokeObjectURL(objectUrl);

    img.onerror = () => {
      cleanup();
      reject(new Error("File bukan gambar yang valid."));
    };
    img.onload = () => {
      try {
        const largestSide = Math.max(img.width, img.height);
        const scale = largestSide > maxSide ? maxSide / largestSide : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          cleanup();
          reject(new Error("Canvas tidak tersedia."));
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        let quality = 0.84;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);
        while (dataUrl.length * 0.75 > maxBytes && quality > 0.48) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }

        cleanup();
        resolve(dataUrl);
      } catch {
        cleanup();
        reject(new Error("Gagal mengompresi gambar."));
      }
    };
    img.src = objectUrl;
  });
}
