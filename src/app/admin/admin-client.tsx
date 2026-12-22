"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowCounterClockwise,
  ArrowSquareOut,
  ChartPieSlice,
  CheckCircle,
  DownloadSimple,
  Eye,
  FileText,
  Fish,
  LockSimple,
  Newspaper,
  PencilSimple,
  Plus,
  SignOut,
  Trash,
  UploadSimple,
  UsersThree,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  compressImageToDataUrl,
  computeApbdesBalance,
  resetCmsState,
  updateCmsState,
  useSandingCms,
  type ManagedNewsArticle,
  type ManagedOfficial,
  type SuratRequestLog,
} from "@/lib/sanding-store";
import { VILLAGE_PROFILE, type NewsArticle } from "@/lib/sanding-data";
import { cn, formatPhoneDisplay, formatRupiah, toWhatsAppUrl } from "@/lib/utils";

const AUTH_SESSION_KEY = "desasanding_admin_session_v1";
const AUTH_EVENT = "desasanding:auth-updated";
// shortcut: client-side demo operator gate; replace with Supabase Auth + server session before public production use
const DEMO_USERS = ["admin", "hermawati", "operator"];
const DEMO_PASS = "sanding2026";

type AdminTab = "surat" | "berita" | "sotk" | "apbdes" | "profil";

function getAuthSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.sessionStorage.getItem(AUTH_SESSION_KEY) === "1";
}

function subscribeAuth(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(AUTH_EVENT, cb);
  return () => window.removeEventListener(AUTH_EVENT, cb);
}

function setAuthSession(loggedIn: boolean) {
  if (typeof window === "undefined") return;
  if (loggedIn) window.sessionStorage.setItem(AUTH_SESSION_KEY, "1");
  else window.sessionStorage.removeItem(AUTH_SESSION_KEY);
  window.dispatchEvent(new CustomEvent(AUTH_EVENT));
}

export function AdminPortalClient() {
  const cms = useSandingCms();
  const isAuthed = useSyncExternalStore(subscribeAuth, getAuthSnapshot, () => false);

  const [username, setUsername] = useState("hermawati");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<AdminTab>("surat");
  const [toast, setToast] = useState("");

  // News form state
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState("");
  const [newsCategory, setNewsCategory] = useState<NewsArticle["category"]>("Pengumuman");
  const [newsAuthor, setNewsAuthor] = useState("Operator Desa Sanding");
  const [newsExcerpt, setNewsExcerpt] = useState("");
  const [newsBody, setNewsBody] = useState("");
  const [newsImage, setNewsImage] = useState("/images/balai-sanding.jpg");

  // SOTK form state
  const [editingOfficialId, setEditingOfficialId] = useState<string | null>(null);
  const [offRole, setOffRole] = useState("");
  const [offName, setOffName] = useState("");
  const [offPhone, setOffPhone] = useState("");
  const [offTier, setOffTier] = useState<ManagedOfficial["tier"]>("kasi");
  const [offPhoto, setOffPhoto] = useState<string | undefined>(undefined);

  // APBDes local draft synced on user edits
  const [apbDraft, setApbDraft] = useState<{
    year: number;
    pendapatan: number;
    belanja: number;
    penerimaanPembiayaan: number;
    pengeluaranPembiayaan: number;
  } | null>(null);

  // Profile & Potensi local draft
  const [profDraft, setProfDraft] = useState<typeof cms.profile | null>(null);
  const [potDraft, setPotDraft] = useState<typeof cms.potensi | null>(null);

  const currentApb = apbDraft ?? cms.apbdes;
  const currentProfile = profDraft ?? cms.profile;
  const currentPotensi = potDraft ?? cms.potensi;
  const balance = computeApbdesBalance({ ...cms.apbdes, ...currentApb });

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 3000);
  }

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const u = username.trim().toLowerCase();
    if (DEMO_USERS.includes(u) && password === DEMO_PASS) {
      setLoginError("");
      setAuthSession(true);
      setPassword("");
      notify("Berhasil masuk ke Portal Administrator Desa Sanding.");
    } else {
      setLoginError("Username atau kata sandi salah. Gunakan akun operator demo di bawah.");
    }
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(cms, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "backup-website-desa-sanding.json";
    a.click();
    URL.revokeObjectURL(url);
    notify("File backup JSON berhasil diunduh.");
  }

  function handleResetDefault() {
    if (!window.confirm("Kembalikan seluruh data website ke data awal Desa Sanding?")) return;
    resetCmsState();
    setApbDraft(null);
    setProfDraft(null);
    setPotDraft(null);
    notify("Seluruh data berhasil dikembalikan ke bawaan awal.");
  }

  // --- NEWS HANDLERS ---
  function resetNewsForm() {
    setEditingSlug(null);
    setNewsTitle("");
    setNewsCategory("Pengumuman");
    setNewsAuthor("Operator Desa Sanding");
    setNewsExcerpt("");
    setNewsBody("");
    setNewsImage("/images/balai-sanding.jpg");
  }

  function startEditNews(article: ManagedNewsArticle) {
    setEditingSlug(article.slug);
    setNewsTitle(article.title);
    setNewsCategory(article.category);
    setNewsAuthor(article.author);
    setNewsExcerpt(article.excerpt);
    setNewsBody(article.content.join("\n\n"));
    setNewsImage(article.image);
  }

  async function handleNewsImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 1200);
      setNewsImage(dataUrl);
      notify("Foto sampul berita siap disimpan.");
    } catch {
      notify("Gagal memproses gambar. Pilih file JPG/PNG.");
    }
  }

  function handleSaveNews(e: React.FormEvent) {
    e.preventDefault();
    if (!newsTitle.trim() || !newsBody.trim()) {
      notify("Judul dan isi berita wajib diisi.");
      return;
    }
    const paragraphs = newsBody
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const excerpt = newsExcerpt.trim() || paragraphs[0].slice(0, 155);
    const slug =
      editingSlug ||
      `${newsTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}-${Date.now().toString(36)}`;
    const dateStr = new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date());

    const ok = updateCmsState((prev) => {
      if (editingSlug) {
        return {
          ...prev,
          news: prev.news.map((item) =>
            item.slug === editingSlug
              ? {
                  ...item,
                  title: newsTitle.trim(),
                  category: newsCategory,
                  author: newsAuthor.trim() || "Operator Desa Sanding",
                  excerpt,
                  content: paragraphs,
                  image: newsImage,
                }
              : item
          ),
        };
      }
      const nextArticle: ManagedNewsArticle = {
        slug,
        title: newsTitle.trim(),
        category: newsCategory,
        date: dateStr,
        readTime: `${Math.max(1, Math.ceil(newsBody.split(/\s+/).length / 180))} menit baca`,
        author: newsAuthor.trim() || "Operator Desa Sanding",
        image: newsImage,
        excerpt,
        content: paragraphs,
        views: 1,
      };
      return { ...prev, news: [nextArticle, ...prev.news] };
    });

    if (ok) {
      resetNewsForm();
      notify(editingSlug ? "Warta desa diperbarui." : "Warta baru berhasil dipublikasikan.");
    } else {
      notify("Penyimpanan penuh. Gunakan ukuran gambar yang lebih kecil.");
    }
  }

  function handleDeleteNews(slug: string) {
    if (!window.confirm("Hapus berita ini dari website?")) return;
    updateCmsState((prev) => ({
      ...prev,
      news: prev.news.filter((n) => n.slug !== slug),
    }));
    if (editingSlug === slug) resetNewsForm();
    notify("Berita dihapus.");
  }

  // --- SOTK HANDLERS ---
  function resetOfficialForm() {
    setEditingOfficialId(null);
    setOffRole("");
    setOffName("");
    setOffPhone("");
    setOffTier("kasi");
    setOffPhoto(undefined);
  }

  function startEditOfficial(person: ManagedOfficial) {
    setEditingOfficialId(person.id);
    setOffRole(person.role);
    setOffName(person.name);
    setOffPhone(person.phone);
    setOffTier(person.tier);
    setOffPhoto(person.photo);
  }

  async function handleOfficialPhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 640);
      setOffPhoto(dataUrl);
      notify("Foto aparatur siap disimpan.");
    } catch {
      notify("Gagal memproses foto aparatur.");
    }
  }

  function handleSaveOfficial(e: React.FormEvent) {
    e.preventDefault();
    if (!offRole.trim() || !offName.trim()) {
      notify("Jabatan dan nama lengkap wajib diisi.");
      return;
    }
    const ok = updateCmsState((prev) => {
      if (editingOfficialId) {
        return {
          ...prev,
          officials: prev.officials.map((o) =>
            o.id === editingOfficialId
              ? {
                  ...o,
                  role: offRole.trim(),
                  name: offName.trim(),
                  phone: offPhone.trim(),
                  tier: offTier,
                  photo: offPhoto,
                }
              : o
          ),
        };
      }
      return {
        ...prev,
        officials: [
          ...prev.officials,
          {
            id: `off-${Date.now().toString(36)}`,
            role: offRole.trim(),
            name: offName.trim(),
            phone: offPhone.trim(),
            tier: offTier,
            photo: offPhoto,
          },
        ],
      };
    });

    if (ok) {
      resetOfficialForm();
      notify(editingOfficialId ? "Data aparatur diperbarui." : "Aparatur baru ditambahkan.");
    } else {
      notify("Gagal menyimpan (memori browser penuh).");
    }
  }

  function handleDeleteOfficial(id: string) {
    if (!window.confirm("Hapus aparatur ini dari daftar SOTK?")) return;
    updateCmsState((prev) => ({
      ...prev,
      officials: prev.officials.filter((o) => o.id !== id),
    }));
    if (editingOfficialId === id) resetOfficialForm();
    notify("Aparatur dihapus.");
  }

  // --- APBDES HANDLERS ---
  async function handleBalihoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 1400);
      const ok = updateCmsState((prev) => ({
        ...prev,
        apbdes: { ...prev.apbdes, balihoImage: dataUrl },
      }));
      notify(ok ? "Baliho APBDes berhasil ditayangkan di /apbdes." : "Ukuran gambar terlalu besar.");
    } catch {
      notify("Gagal membaca gambar baliho.");
    }
  }

  function handleSaveApbdes(e: React.FormEvent) {
    e.preventDefault();
    const ok = updateCmsState((prev) => ({
      ...prev,
      apbdes: {
        ...prev.apbdes,
        year: Number(currentApb.year) || 2026,
        pendapatan: Math.max(0, Number(currentApb.pendapatan) || 0),
        belanja: Math.max(0, Number(currentApb.belanja) || 0),
        penerimaanPembiayaan: Math.max(0, Number(currentApb.penerimaanPembiayaan) || 0),
        pengeluaranPembiayaan: Math.max(0, Number(currentApb.pengeluaranPembiayaan) || 0),
      },
    }));
    if (ok) {
      setApbDraft(null);
      notify("Angka APBDes 2026 berhasil disimpan dan tampil di halaman publik.");
    }
  }

  // --- PROFILE & POTENSI HANDLER ---
  function handleSaveProfilePotensi(e: React.FormEvent) {
    e.preventDefault();
    const cleanWa = currentPotensi.whatsapp.replace(/\D/g, "");
    const ok = updateCmsState((prev) => ({
      ...prev,
      profile: { ...currentProfile },
      potensi: {
        ...currentPotensi,
        whatsapp: cleanWa || prev.potensi.whatsapp,
        whatsappDisplay: formatPhoneDisplay(cleanWa || prev.potensi.whatsapp),
      },
    }));
    if (ok) {
      setProfDraft(null);
      setPotDraft(null);
      notify("Data Profil dan Potensi Lele berhasil diperbarui.");
    }
  }

  // --- SURAT LOG HANDLERS ---
  function handleSuratStatus(id: string, status: SuratRequestLog["status"]) {
    updateCmsState((prev) => ({
      ...prev,
      suratLogs: prev.suratLogs.map((row) => (row.id === id ? { ...row, status } : row)),
    }));
    notify(`Status permohonan diubah ke ${status}.`);
  }

  function handleDeleteSurat(id: string) {
    updateCmsState((prev) => ({
      ...prev,
      suratLogs: prev.suratLogs.filter((row) => row.id !== id),
    }));
    notify("Riwayat permohonan dihapus.");
  }

  // --- LOGIN GATE ---
  if (!isAuthed) {
    return (
      <section className="min-h-[100dvh] bg-[#061826] bg-civic-grid-dark flex items-center justify-center px-4 pt-24 pb-16">
        <div className="w-full max-w-md p-1.5 rounded-[2rem] bg-white/[0.08] ring-1 ring-white/15 shadow-2xl">
          <div className="rounded-[calc(2rem-0.375rem)] bg-white p-7 sm:p-8 text-[#071928]">
            <div className="flex items-center gap-3 pb-5 border-b border-[#061826]/10">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#061826] p-1.5">
                <Image
                  src="/images/logo-serang.png"
                  alt="Lambang Kabupaten Serang"
                  width={30}
                  height={36}
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">Portal Administrator</h1>
                <p className="text-xs text-slate-600">{VILLAGE_PROFILE.fullName}</p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="adm-user" className="block text-xs font-semibold text-[#071928] mb-1.5">
                  Username Operator
                </label>
                <input
                  id="adm-user"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
              <div>
                <label htmlFor="adm-pass" className="block text-xs font-semibold text-[#071928] mb-1.5">
                  Kata Sandi
                </label>
                <input
                  id="adm-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi operator"
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3.5 py-2.5 text-sm text-[#071928] placeholder:text-slate-500 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              {loginError && (
                <p role="alert" className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-800">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#061826] px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 active:scale-[0.98] transition-all"
              >
                <LockSimple size={16} weight="bold" />
                <span>Masuk Dashboard</span>
              </button>
            </form>

            <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 p-3.5 text-xs text-emerald-950 space-y-1">
              <p className="font-semibold">Akses Operator Demo (Mode Lokal):</p>
              <p>
                Username: <code className="font-mono font-bold">hermawati</code> atau{" "}
                <code className="font-mono font-bold">admin</code> · Sandi:{" "}
                <code className="font-mono font-bold">sanding2026</code>
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const totalViews = cms.news.reduce((sum, n) => sum + (n.views || 0), 0);

  return (
    <div className="min-h-screen bg-[#f6f8f7] pt-24 pb-20">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#061826] px-5 py-3 text-xs font-semibold text-white shadow-xl ring-1 ring-emerald-400/30"
        >
          <CheckCircle size={16} weight="fill" className="text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Header Bar */}
        <div className="rounded-3xl bg-[#061826] p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-300">
              Panel Pengelola Konten · Mode Penyimpanan Lokal (Siap Sambung Supabase)
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Dashboard Admin {VILLAGE_PROFILE.name}
            </h1>
            <p className="text-xs text-slate-300">
              Operator PIC: {VILLAGE_PROFILE.contact.picName} ({VILLAGE_PROFILE.contact.picPhoneDisplay})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <ArrowSquareOut size={15} weight="light" />
              <span>Lihat Web</span>
            </Link>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <DownloadSimple size={15} weight="light" />
              <span>Backup JSON</span>
            </button>
            <button
              type="button"
              onClick={handleResetDefault}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/25 transition-colors"
            >
              <ArrowCounterClockwise size={15} weight="light" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthSession(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 border border-red-400/35 px-4 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/30 transition-colors"
            >
              <SignOut size={15} weight="light" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* 4 Summary KPI Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-white border border-[#061826]/10 p-5">
            <p className="text-xs font-medium text-slate-500">Permohonan Surat</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-[#071928] tabular-nums">
              {cms.suratLogs.length}
            </p>
            <p className="mt-1 text-[11.5px] text-emerald-800">Tercatat otomatis dari /layanan</p>
          </div>
          <div className="rounded-2xl bg-white border border-[#061826]/10 p-5">
            <p className="text-xs font-medium text-slate-500">Warta &amp; Pembaca</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-[#071928] tabular-nums">
              {cms.news.length} <span className="text-sm font-normal text-slate-500">artikel</span>
            </p>
            <p className="mt-1 text-[11.5px] text-slate-600">{totalViews} total pembaca</p>
          </div>
          <div className="rounded-2xl bg-white border border-[#061826]/10 p-5">
            <p className="text-xs font-medium text-slate-500">Aparatur SOTK</p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-[#071928] tabular-nums">
              {cms.officials.length}
            </p>
            <p className="mt-1 text-[11.5px] text-slate-600">
              {cms.officials.filter((o) => o.photo).length} sudah ada foto
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[#061826]/10 p-5">
            <p className="text-xs font-medium text-slate-500">Neraca APBDes {cms.apbdes.year}</p>
            <p className="mt-1.5 font-mono text-xl font-bold text-emerald-800 tabular-nums">
              {formatRupiah(balance.silpa)}
            </p>
            <p className="mt-1 text-[11.5px] text-slate-600">
              {balance.silpa === 0 ? "Berimbang" : "Selisih anggaran"}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "surat", label: "Layanan Surat", Icon: FileText },
              { id: "berita", label: "Warta & Berita", Icon: Newspaper },
              { id: "sotk", label: "Aparatur SOTK", Icon: UsersThree },
              { id: "apbdes", label: "APBDes & Baliho", Icon: ChartPieSlice },
              { id: "profil", label: "Profil & Potensi Lele", Icon: Fish },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#061826] text-white"
                    : "border border-[#061826]/12 bg-white text-slate-700 hover:border-emerald-700/40"
                )}
              >
                <item.Icon size={15} weight={active ? "fill" : "light"} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: LAYANAN SURAT MASUK */}
        {tab === "surat" && (
          <div className="rounded-3xl bg-white border border-[#061826]/10 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#071928]">Riwayat Permohonan Surat Warga</h2>
                <p className="text-xs text-slate-500">
                  Setiap pengajuan dari halaman /layanan otomatis muncul di daftar ini.
                </p>
              </div>
              <Link
                href="/layanan"
                className="rounded-full border border-[#061826]/15 bg-[#f6f8f7] px-4 py-2 text-xs font-semibold text-[#071928] hover:bg-emerald-50"
              >
                Buka Form /layanan
              </Link>
            </div>

            {cms.suratLogs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#061826]/20 bg-[#f6f8f7] p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-[#071928]">Belum ada pengajuan surat masuk</p>
                <p className="text-xs text-slate-600">
                  Coba ajukan 1 contoh surat di halaman <strong>/layanan</strong> untuk melihat data masuk secara otomatis.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {cms.suratLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl border border-[#061826]/10 bg-[#f6f8f7] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-emerald-700/12 px-2 py-0.5 font-mono font-bold text-emerald-900">
                          {log.suratCode}
                        </span>
                        <span className="font-bold text-sm text-[#071928]">{log.suratName}</span>
                        <span className="text-slate-500">· {log.createdAt}</span>
                      </div>
                      <p className="text-slate-700">
                        <strong>{log.nama}</strong> (NIK: <span className="font-mono">{log.nik}</span>) ·{" "}
                        {log.rtrw}
                      </p>
                      {log.details && <p className="text-slate-600">{log.details}</p>}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        aria-label={`Ubah status ${log.id}`}
                        value={log.status}
                        onChange={(e) =>
                          handleSuratStatus(log.id, e.target.value as SuratRequestLog["status"])
                        }
                        className="rounded-full border border-[#061826]/18 bg-white px-3 py-1.5 text-xs font-semibold text-[#071928]"
                      >
                        <option value="Menunggu">Menunggu</option>
                        <option value="Diproses">Diproses</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                      <a
                        href={toWhatsAppUrl(
                          log.phone,
                          `Halo ${log.nama}, permohonan ${log.suratName} (${log.id}) di Desa Sanding saat ini berstatus: ${log.status}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        <WhatsappLogo size={14} weight="fill" />
                        <span>Hubungi</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteSurat(log.id)}
                        aria-label="Hapus riwayat"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 hover:bg-red-50"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: KELOLA WARTA & BERITA */}
        {tab === "berita" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveNews}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#061826]/10 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#071928]">
                  {editingSlug ? "Edit Warta Desa" : "Tulis Warta Baru"}
                </h2>
                {editingSlug && (
                  <button
                    type="button"
                    onClick={resetNewsForm}
                    className="text-xs font-semibold text-slate-500 hover:text-[#071928]"
                  >
                    Batal Edit
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="n-title" className="block text-xs font-semibold text-[#071928] mb-1">
                  Judul Berita
                </label>
                <input
                  id="n-title"
                  type="text"
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder="Contoh: Kerja Bakti Saluran Irigasi Dusun II"
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="n-cat" className="block text-xs font-semibold text-[#071928] mb-1">
                    Kategori
                  </label>
                  <select
                    id="n-cat"
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value as NewsArticle["category"])}
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                  >
                    <option value="Pengumuman">Pengumuman</option>
                    <option value="Pembangunan">Pembangunan</option>
                    <option value="Pemerintahan">Pemerintahan</option>
                    <option value="Ekonomi Desa">Ekonomi Desa</option>
                    <option value="Transparansi">Transparansi</option>
                    <option value="Kebencanaan">Kebencanaan</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="n-author" className="block text-xs font-semibold text-[#071928] mb-1">
                    Penulis
                  </label>
                  <input
                    id="n-author"
                    type="text"
                    value={newsAuthor}
                    onChange={(e) => setNewsAuthor(e.target.value)}
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="n-photo" className="block text-xs font-semibold text-[#071928] mb-1">
                  Upload Foto Cover (opsional)
                </label>
                <input
                  id="n-photo"
                  type="file"
                  accept="image/*"
                  onChange={handleNewsImageUpload}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-slate-700"
                />
              </div>

              <div>
                <label htmlFor="n-excerpt" className="block text-xs font-semibold text-[#071928] mb-1">
                  Ringkasan Singkat
                </label>
                <input
                  id="n-excerpt"
                  type="text"
                  value={newsExcerpt}
                  onChange={(e) => setNewsExcerpt(e.target.value)}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu berita"
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>

              <div>
                <label htmlFor="n-body" className="block text-xs font-semibold text-[#071928] mb-1">
                  Isi Berita (pisahkan paragraf dengan Enter)
                </label>
                <textarea
                  id="n-body"
                  rows={5}
                  value={newsBody}
                  onChange={(e) => setNewsBody(e.target.value)}
                  placeholder="Tulis isi lengkap berita desa..."
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <Plus size={16} weight="bold" />
                <span>{editingSlug ? "Simpan Perubahan" : "Publikasikan Berita"}</span>
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#061826]/10 p-6 space-y-3">
              <h2 className="text-base font-bold text-[#071928]">Daftar Warta Terpublikasi ({cms.news.length})</h2>
              {cms.news.map((article) => (
                <div
                  key={article.slug}
                  className="rounded-2xl border border-[#061826]/10 bg-[#f6f8f7] p-4 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-semibold text-emerald-800">{article.category}</span>
                      <span className="text-slate-500">· {article.date}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 font-mono text-slate-700 border border-[#061826]/10">
                        <Eye size={12} />
                        {article.views || 1} kali
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#071928] truncate">{article.title}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditNews(article)}
                      aria-label="Edit berita"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#061826]/15 bg-white text-[#071928] hover:bg-emerald-50"
                    >
                      <PencilSimple size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNews(article.slug)}
                      aria-label="Hapus berita"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 hover:bg-red-50"
                    >
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: APARATUR SOTK */}
        {tab === "sotk" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveOfficial}
              className="lg:col-span-5 rounded-3xl bg-white border border-[#061826]/10 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#071928]">
                  {editingOfficialId ? "Edit Aparatur SOTK" : "Tambah Aparatur SOTK"}
                </h2>
                {editingOfficialId && (
                  <button
                    type="button"
                    onClick={resetOfficialForm}
                    className="text-xs font-semibold text-slate-500 hover:text-[#071928]"
                  >
                    Batal
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="o-role" className="block text-xs font-semibold text-[#071928] mb-1">
                  Jabatan
                </label>
                <input
                  id="o-role"
                  type="text"
                  value={offRole}
                  onChange={(e) => setOffRole(e.target.value)}
                  placeholder="Contoh: Kepala Dusun I"
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>

              <div>
                <label htmlFor="o-name" className="block text-xs font-semibold text-[#071928] mb-1">
                  Nama Lengkap
                </label>
                <input
                  id="o-name"
                  type="text"
                  value={offName}
                  onChange={(e) => setOffName(e.target.value)}
                  placeholder="Nama lengkap beserta gelar"
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="o-phone" className="block text-xs font-semibold text-[#071928] mb-1">
                    No. WhatsApp
                  </label>
                  <input
                    id="o-phone"
                    type="tel"
                    value={offPhone}
                    onChange={(e) => setOffPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
                <div>
                  <label htmlFor="o-tier" className="block text-xs font-semibold text-[#071928] mb-1">
                    Kelompok
                  </label>
                  <select
                    id="o-tier"
                    value={offTier}
                    onChange={(e) => setOffTier(e.target.value as ManagedOfficial["tier"])}
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                  >
                    <option value="pimpinan">Pimpinan (Kades)</option>
                    <option value="bpd">BPD</option>
                    <option value="sekretariat">Sekretariat</option>
                    <option value="kaur">Kaur</option>
                    <option value="kasi">Kasi / Kadus</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="o-photo" className="block text-xs font-semibold text-[#071928] mb-1">
                  Upload Foto Potret Aparatur
                </label>
                <input
                  id="o-photo"
                  type="file"
                  accept="image/*"
                  onChange={handleOfficialPhotoUpload}
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-xs text-slate-700"
                />
                {offPhoto && (
                  <div className="mt-2 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={offPhoto} alt="Preview foto aparatur" className="h-12 w-12 rounded-xl object-cover" />
                    <button
                      type="button"
                      onClick={() => setOffPhoto(undefined)}
                      className="text-xs font-semibold text-red-700 hover:underline"
                    >
                      Hapus Foto
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                <Plus size={16} weight="bold" />
                <span>{editingOfficialId ? "Simpan Data Aparatur" : "Tambah Aparatur"}</span>
              </button>
            </form>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#061826]/10 p-6 space-y-3">
              <h2 className="text-base font-bold text-[#071928]">
                Daftar Struktur Aparatur ({cms.officials.length} Orang)
              </h2>
              <div className="space-y-2.5">
                {cms.officials.map((person) => (
                  <div
                    key={person.id}
                    className="rounded-2xl border border-[#061826]/10 bg-[#f6f8f7] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {person.photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={person.photo}
                          alt={person.name}
                          className="h-11 w-11 rounded-xl object-cover shrink-0"
                        />
                      ) : (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#061826] text-xs font-bold text-amber-300">
                          {person.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-emerald-800">{person.role}</p>
                        <p className="text-sm font-bold text-[#071928] truncate">{person.name}</p>
                        <p className="font-mono text-[11px] text-slate-500">
                          {formatPhoneDisplay(person.phone)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditOfficial(person)}
                        aria-label={`Edit ${person.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#061826]/15 bg-white text-[#071928] hover:bg-emerald-50"
                      >
                        <PencilSimple size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOfficial(person.id)}
                        aria-label={`Hapus ${person.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 hover:bg-red-50"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: APBDES 2026 & UPLOAD BALIHO */}
        {tab === "apbdes" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveApbdes}
              className="lg:col-span-6 rounded-3xl bg-white border border-[#061826]/10 p-6 sm:p-7 space-y-4"
            >
              <h2 className="text-base font-bold text-[#071928]">Edit Angka APBDes {currentApb.year}</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="a-year" className="block text-xs font-semibold text-[#071928] mb-1">
                    Tahun Anggaran
                  </label>
                  <input
                    id="a-year"
                    type="number"
                    value={currentApb.year}
                    onChange={(e) =>
                      setApbDraft({ ...currentApb, year: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
                <div>
                  <label htmlFor="a-pend" className="block text-xs font-semibold text-[#071928] mb-1">
                    Total Pendapatan (Rp)
                  </label>
                  <input
                    id="a-pend"
                    type="number"
                    value={currentApb.pendapatan}
                    onChange={(e) =>
                      setApbDraft({ ...currentApb, pendapatan: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
                <div>
                  <label htmlFor="a-bel" className="block text-xs font-semibold text-[#071928] mb-1">
                    Total Belanja (Rp)
                  </label>
                  <input
                    id="a-bel"
                    type="number"
                    value={currentApb.belanja}
                    onChange={(e) =>
                      setApbDraft({ ...currentApb, belanja: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
                <div>
                  <label htmlFor="a-pin" className="block text-xs font-semibold text-[#071928] mb-1">
                    Penerimaan Pembiayaan (Rp)
                  </label>
                  <input
                    id="a-pin"
                    type="number"
                    value={currentApb.penerimaanPembiayaan}
                    onChange={(e) =>
                      setApbDraft({
                        ...currentApb,
                        penerimaanPembiayaan: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="a-pout" className="block text-xs font-semibold text-[#071928] mb-1">
                    Pengeluaran Pembiayaan (Rp)
                  </label>
                  <input
                    id="a-pout"
                    type="number"
                    value={currentApb.pengeluaranPembiayaan}
                    onChange={(e) =>
                      setApbDraft({
                        ...currentApb,
                        pengeluaranPembiayaan: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#f6f8f7] border border-[#061826]/10 p-4 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Sumber Dana</span>
                  <span className="font-mono font-bold text-[#071928]">
                    {formatRupiah(balance.totalSumberDana)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Total Penggunaan</span>
                  <span className="font-mono font-bold text-[#071928]">
                    {formatRupiah(balance.totalPenggunaan)}
                  </span>
                </div>
                <div className="flex justify-between pt-1.5 border-t border-[#061826]/10">
                  <span className="font-semibold text-emerald-800">Neraca / SiLPA</span>
                  <span className="font-mono font-bold text-emerald-800">
                    {formatRupiah(balance.silpa)} {balance.silpa === 0 ? "(Berimbang)" : ""}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Simpan Angka APBDes
              </button>
            </form>

            <div className="lg:col-span-6 rounded-3xl bg-white border border-[#061826]/10 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 text-[#071928]">
                <UploadSimple size={20} weight="light" />
                <h2 className="text-base font-bold">Upload Gambar Baliho APBDes HD</h2>
              </div>
              <p className="text-xs text-slate-600">
                Gambar baliho yang diunggah di sini akan langsung tampil pada halaman publik{" "}
                <Link href="/apbdes" className="font-semibold text-emerald-800 underline">
                  /apbdes
                </Link>
                .
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleBalihoUpload}
                className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2.5 text-xs text-slate-700"
              />
              {cms.apbdes.balihoImage ? (
                <div className="space-y-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cms.apbdes.balihoImage}
                    alt="Preview Baliho APBDes Desa Sanding"
                    className="w-full max-h-72 object-contain rounded-2xl border border-[#061826]/10 bg-[#f6f8f7]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      updateCmsState((prev) => ({
                        ...prev,
                        apbdes: { ...prev.apbdes, balihoImage: undefined },
                      }));
                      notify("Gambar baliho dihapus.");
                    }}
                    className="text-xs font-semibold text-red-700 hover:underline"
                  >
                    Hapus Gambar Baliho
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#061826]/20 bg-[#f6f8f7] p-8 text-center text-xs text-slate-500">
                  Belum ada gambar baliho yang diunggah.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: PROFIL & POTENSI LELE */}
        {tab === "profil" && (
          <form
            onSubmit={handleSaveProfilePotensi}
            className="rounded-3xl bg-white border border-[#061826]/10 p-6 sm:p-8 space-y-6"
          >
            <h2 className="text-base font-bold text-[#071928]">
              Edit Statistik Desa &amp; Potensi Budidaya Lele
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {(
                [
                  { key: "population", label: "Total Penduduk" },
                  { key: "households", label: "Jumlah KK" },
                  { key: "male", label: "Laki-laki" },
                  { key: "female", label: "Perempuan" },
                  { key: "areaHa", label: "Luas Wilayah (Ha)" },
                  { key: "farmlandHa", label: "Luas Sawah (Ha)" },
                  { key: "hamlets", label: "Jumlah Dusun" },
                  { key: "rt", label: "Jumlah RT" },
                ] as const
              ).map((field) => (
                <div key={field.key}>
                  <label
                    htmlFor={`p-${field.key}`}
                    className="block text-xs font-semibold text-[#071928] mb-1"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`p-${field.key}`}
                    type="number"
                    value={currentProfile[field.key]}
                    onChange={(e) =>
                      setProfDraft({
                        ...currentProfile,
                        [field.key]: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#061826]/10">
              <div>
                <label htmlFor="pot-title" className="block text-xs font-semibold text-[#071928] mb-1">
                  Judul Potensi Utama
                </label>
                <input
                  id="pot-title"
                  type="text"
                  value={currentPotensi.mainTitle}
                  onChange={(e) =>
                    setPotDraft({ ...currentPotensi, mainTitle: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>
              <div>
                <label htmlFor="pot-wa" className="block text-xs font-semibold text-[#071928] mb-1">
                  No. WhatsApp Pemesanan BUMDes
                </label>
                <input
                  id="pot-wa"
                  type="tel"
                  value={currentPotensi.whatsapp}
                  onChange={(e) =>
                    setPotDraft({ ...currentPotensi, whatsapp: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 font-mono text-sm text-[#071928]"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="pot-desc" className="block text-xs font-semibold text-[#071928] mb-1">
                  Deskripsi Potensi Unggulan
                </label>
                <textarea
                  id="pot-desc"
                  rows={3}
                  value={currentPotensi.description}
                  onChange={(e) =>
                    setPotDraft({ ...currentPotensi, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#061826]/20 bg-[#f6f8f7] px-3 py-2 text-sm text-[#071928]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Simpan Perubahan Profil &amp; Potensi
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
