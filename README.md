# Website Resmi Pemerintah Desa Sanding

Portal profil desa, layanan mandiri 9 jenis surat, transparansi APBDes 2026, dan etalase potensi budidaya ikan lele BUMDes Sukses Bersama untuk **Desa Sanding, Kecamatan Petir, Kabupaten Serang, Banten** (`desasanding.my.id`).

## Stack Utama
- **Next.js 16** (App Router) + **React 19** + **TypeScript** + **Tailwind CSS v4**
- **Three.js** (`ThreeDepthHero`) untuk hero panorama 3D interaktif berbasis depth & partikel
- **Motion** (`motion/react`) untuk *Masking Text Animation*, *Image Parallax*, *3D Depth Spotlight*, *Magnetic Button*, dan *Page Transition*
- **Native CSS View Transitions & Scroll-Driven Animations** (dengan *fallback* Motion)
- **@phosphor-icons/react**

## Menjalankan Secara Lokal
Pastikan menggunakan Node.js v22+:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Penggantian Aset Foto Asli Desa
Saat operator desa (**Hermawati**, WA `0838-9853-8666`) mengirim foto HD asli, cukup ganti file di `public/images/` dengan nama yang sama:
- `public/images/hero-sanding.jpg` — Panorama 16:9 desa / sawah & kolam
- `public/images/balai-sanding.jpg` — Foto Kantor Balai Desa Sanding
- `public/images/potensi-lele.jpg` — Foto kolam budidaya lele BUMDes Sukses Bersama
- `public/images/pertanian-sanding.jpg` — Foto persawahan / kegiatan warga
- `public/images/baliho-apbdes-2026.jpg` — File baliho APBDes 2026 HD (opsional untuk ditampilkan di `/apbdes`)
