# Nexus Tech Society — Landing Page (IT FEST 2026)

Landing page organisasi kampus, dibangun dengan **Next.js 14 (App Router) + TypeScript + Tailwind CSS**,
menggunakan sistem **i18n dictionary** (ID/EN) sehingga seluruh teks konten terpisah total dari kode UI.

## 🚀 Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` — middleware otomatis mengarahkan ke `/id` (atau `/en` sesuai bahasa browser).

```bash
npm run build   # build produksi
npm run start   # jalankan hasil build
```

> Catatan: proses build mengunduh font **Plus Jakarta Sans** dari Google Fonts saat build time
> (`next/font/google`), jadi pastikan komputer/CI Anda terkoneksi internet saat `npm run build`.

## 🗂️ Struktur Folder

```
project-it-fest
┣ app
┃ ┗ [locale]
┃   ┣ layout.tsx      → Global layout, memuat font & metadata per-locale
┃   ┗ page.tsx         → Server Component, mengambil dictionary lalu merender HomeClient
┣ components
┃ ┣ home-client.tsx    → Client Component utama, berisi 7 section wajib lomba
┃ ┣ site-header.tsx    → Navbar glass, smooth scroll, hamburger menu mobile
┃ ┣ site-footer.tsx    → Footer, quick links, copyright
┃ ┗ language-switcher.tsx → Toggle ID/EN yang mempertahankan path & anchor aktif
┣ dictionaries
┃ ┣ id.json            → Seluruh teks Bahasa Indonesia
┃ ┗ en.json            → Seluruh teks Bahasa Inggris (struktur identik)
┣ lib
┃ ┗ dictionary.ts      → Loader dictionary (server-only, code-split per locale)
┗ middleware.ts        → Deteksi & redirect otomatis ke /id atau /en
```

### Kenapa struktur ini?

- **Pemisahan konten & UI**: mengganti/menambah teks (misal event baru, anggota baru)
  cukup edit `dictionaries/*.json` — tidak perlu sentuh komponen React sama sekali.
- **Server Component untuk data fetching** (`page.tsx`) + **Client Component untuk interaktivitas**
  (`home-client.tsx`) mengikuti pola App Router yang direkomendasikan Next.js: bundle JS client
  tetap kecil karena hanya bagian yang butuh state (menu mobile, filter galeri, form) yang
  di-hydrate di browser.
- **`lib/dictionary.ts`** memakai dynamic `import()` per locale sehingga Next.js otomatis
  melakukan code-splitting — pengguna `/en` tidak pernah mengunduh `id.json`, begitu pula sebaliknya.

## 🧩 7 Section Wajib (di dalam `home-client.tsx`)

1. **Header** — `site-header.tsx`: logo, nav smooth-scroll, CTA, hamburger responsif.
2. **Hero** — headline, sub-headline, dua CTA, panel statistik glassmorphism mengambang.
3. **Tentang** — Visi, Misi, dan 4 kartu Nilai (dengan ikon `lucide-react`).
4. **Program/Kegiatan** — grid kartu (judul, tanggal, status, kategori, deskripsi).
5. **Dokumentasi** — grid galeri dengan filter kategori interaktif (state React).
6. **Kontak** — formulir (validasi HTML5 + state konfirmasi) + info sekretariat, email, sosial media.
7. **Footer** — `site-footer.tsx`: brand, quick links, copyright.

## 🎨 Sistem Desain

Palet dan gaya visual diturunkan dari referensi yang diberikan:

| Token | Nilai | Sumber referensi |
|---|---|---|
| `primary` | `#4B3FE4` (indigo-violet) | Gradient biru-ungu pada kartu "Focus" glass button |
| `accent` | `#007BFF` → `#B0E0E6` | Palet warna "Sexy Blue" |
| `ink` / `surface` | `#0A0B1E` / `#F6F7FC` | Kontras teks & latar bersih ala referensi landing page Stacker |
| Font | **Plus Jakarta Sans** | Sesuai permintaan, dipakai untuk seluruh heading & body |
| Signature element | Panel kaca (glassmorphism) mengambang di hero, mengikuti bentuk pill si "Glass Button" | — |

Efek glass (`.glass-panel`, `.glass-panel-light` di `globals.css`), tombol pill membulat penuh,
dan dropdown lembut pada navbar mobile semuanya terinspirasi dari referensi gambar yang Anda kirim.

## ♿ Aksesibilitas & Performa

- Fokus keyboard terlihat jelas (`:focus-visible`) di semua elemen interaktif.
- `prefers-reduced-motion` dihormati — animasi otomatis dimatikan untuk pengguna yang sensitif gerakan.
- Gambar galeri memakai `next/image` (lazy-load & optimasi otomatis).
- Mobile-first: seluruh grid dan tipografi diuji dari lebar 360px ke atas.

## ✏️ Menambah Bahasa Baru

1. Tambahkan `dictionaries/xx.json` dengan struktur yang sama persis dengan `id.json`.
2. Daftarkan loader baru di `lib/dictionary.ts`.
3. Tambahkan kode locale ke array `locales` di `middleware.ts` dan `generateStaticParams` di `layout.tsx`.
4. Tambahkan opsi baru di `components/language-switcher.tsx`.
