# Atomic Phase Plan — Kedai Kopi Senja (Microsite / Link-in-Bio)

Dokumen ini membagi pengerjaan microsite **Kedai Kopi Senja** (Yogyakarta) ke dalam fase-fase atomik yang terukur, mobile-first (`max-w-[460px]`), dan sesuai `GUIDELINE.md` serta `AGENTS.md`.

## Phase 1 — Cleanup Template & Konfigurasi Brand
- Hapus rute demo `src/app/demo-encryption/`.
- Perbarui `.env` tunggal (`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION`).
- Perbarui `next.config.ts` dengan konfigurasi `images` aman untuk aset SVG lokal (`unoptimized: true`, `dangerouslyAllowSVG: true`, CSP SVG).
- Perbarui `src/app/manifest.ts`, `src/app/sitemap.ts` (tambah `/menu`), dan `src/lib/seo.ts` (tambah JSON-LD `CafeOrCoffeeShop`).
- Pertahankan `src/app/_components/theme-switcher.tsx` & `language-switcher.tsx` tanpa menampilkannya di UI utama.

## Phase 2 — Design System & Kamus i18n
- Terapkan palet **Warm Roasted Caramel & Cream / Soft Oat Canvas** (light & dark mode) pada `src/app/globals.css`.
- Tambahkan utilitas scrollbar tersembunyi untuk carousel serta aturan CSS containment pada `<dialog>` & `dialog::backdrop`.
- Perbarui `src/app/layout.tsx`, `src/app/loading.tsx`, `src/app/not-found.tsx`, `src/app/error.tsx`, dan `src/app/global-error.tsx`.
- Perbarui `src/dictionaries/id.json` & `src/dictionaries/en.json` dengan menjaga seluruh key top-level lama tetap identik di kedua bahasa.

## Phase 3 — Aset Visual SVG & Data Dummy JSON
- Buat ilustrasi SVG khusus di `public/images/` (avatar brand, ilustrasi menu favorit, peta bergaya Kotagede, visual QR meja kasir). Seluruhnya dirender via `next/image`.
- Buat data dummy JSON terstruktur di `src/data/` (`profile.json`, `links.json`, `menu.json`) serta barrel TypeScript bertipe ketat (`src/data/cafe-data.ts`).
- Buat helper logika `src/lib/operating-hours.ts` (perhitungan status Buka/Tutup real-time zona WIB `Asia/Jakarta`) dan `src/lib/whatsapp.ts` (builder tautan WhatsApp order ter-encode).
- Buat unit test `src/lib/__tests__/operating-hours.test.ts`.

## Phase 4 — Komponen UI Inti (Mobile-First, Zero Bloat)
- `src/app/_components/icons.tsx` — ikon inline SVG kustom tanpa package tambahan.
- `src/app/_components/profile-header.tsx` — avatar, bio, badge status Buka/Tutup real-time, tombol bagikan & QR modal.
- `src/app/_components/share-qr-modal.tsx` — native `<dialog>` dengan `closedby="any"`, fallback light-dismiss, salin tautan, Web Share API, dan tombol cetak QR kasir.
- `src/app/_components/promo-banner.tsx` — kartu promo aktif dengan salin kode sekali klik dan tombol klaim via WA.
- `src/app/_components/link-button.tsx` — tombol tautan utama taktil (WhatsApp, GoFood, ShopeeFood, Menu, Lokasi).
- `src/app/_components/bestseller-carousel.tsx` — carousel horizontal scroll-snap menu favorit.
- `src/app/_components/location-card.tsx` — preview peta Kotagede, alamat + salin alamat, tabel jam operasional mingguan, dan CTA Google Maps.
- `src/app/_components/social-bar.tsx` — bar ikon media sosial (Instagram, TikTok, YouTube, Threads).
- `src/app/_components/microsite-footer.tsx` — footer ringkas tanpa watermark pihak ketiga.

## Phase 5 — Halaman Utama (`/`) & Daftar Menu (`/menu`)
- Bangun `src/app/page.tsx` dengan kolom terpusat `max-w-[460px]` bergaya kartu ringkas mobile-first (optimal 1–2 scroll singkat & viewport 360px).
- Bangun `src/app/menu/page.tsx` & `src/app/_components/menu-client.tsx` dengan tab kategori ringkas, dukungan `?item=` / `?kategori=`, harga Rupiah, dan tombol pesan cepat via WhatsApp per item.

## Phase 6 — Penyelarasan Pengujian & Verifikasi Akhir
- Perbarui `e2e/app.test.ts` (hapus import & test `demo-encryption`, sesuaikan `manifestData.name` menjadi `"Kedai Kopi Senja"`, validasi route `/menu` di sitemap).
- Perbarui `playwright/app.browser.ts` agar sesuai route `/menu` & konten Kedai Kopi Senja.
- Jalankan `bun run format`, `bun run typecheck`, `bun run lint`, `bun test`, dan `bun run build`.
- Commit & push ke `origin master`.
