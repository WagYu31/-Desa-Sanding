# Website Resmi Pemerintah Desa Sanding

Portal profil desa, layanan mandiri 9 jenis surat, transparansi APBDes 2026, etalase budidaya ikan lele BUMDes Sukses Bersama, dan Portal Administrator berbasis **Neon Postgres** untuk **Desa Sanding, Kecamatan Petir, Kabupaten Serang, Banten** (`desasanding.my.id`).

## Stack Utama
- **Next.js 16** (App Router) + **React 19** + **TypeScript** + **Tailwind CSS v4**
- **Neon Postgres** (`@neondatabase/serverless`) dengan prefix tabel terisolasi (`sanding_cms_settings`, `sanding_news`, `sanding_surat_logs`) yang otomatis terbuat saat pertama kali diakses
- **Auth Admin Server-Side** berbasis *HttpOnly signed cookie* (`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`)
- **Three.js** + **Motion** (`motion/react`) + **@phosphor-icons/react**

## Setup Neon Postgres & Vercel
1. Di dashboard Neon Anda, klik tombol **Connect** dan salin *Connection string* (`postgresql://...`).
2. Untuk lokal, salin `.env.example` menjadi `.env.local` lalu isi:
   ```env
   DATABASE_URL="postgresql://..."
   ADMIN_USERNAME="hermawati"
   ADMIN_PASSWORD="sandi-kuat-operator"
   ADMIN_SESSION_SECRET="string-acak-minimal-32-karakter"
   ```
3. Untuk deploy di **Vercel**, masukkan 4 variabel yang sama ke **Project Settings -> Environment Variables**, lalu *redeploy*.
4. Tabel `sanding_*` dan seluruh data awal Desa Sanding akan **otomatis dibuat & di-seed** saat web pertama kali dibuka—aman walau berada di project Neon yang sama dengan proyek lain.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` dan admin di `http://localhost:3000/admin`.
