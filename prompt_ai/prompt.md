Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Microsite / Link-in-Bio
- **Bentuk:** Halaman ringkas berisi kumpulan tautan penting, promo aktif, dan lokasi Maps.
- **Alasan:** Menyatukan WhatsApp, marketplace, menu, dan media sosial dalam 1 tautan ringan di bio Instagram/TikTok.
- **Cocok Untuk:** UMKM pemula, kafe kecil, kreator, usaha rumahan.

## ⚠️ Constraints & Rules

- Desain **mobile-first ultra-ringan** (centered max-width ~440px-480px di desktop seperti tampilan in-app browser Instagram/TikTok).
- Waktu muat super cepat, zero bloat, semua tautan penting dapat diakses dalam 1-2 scroll singkat.
- Wajib menyatukan: profil singkat + badge status buka/tutup, banner promo aktif, tombol tautan utama (WhatsApp, Shopee/Tokopedia/GoFood, Menu/Katalog ringkas, Media Sosial), serta kartu lokasi Google Maps.
- Sediakan tombol "Bagikan Tautan / Salin Link" dan dukungan preview cepat (misal modal menu/promo ringkas) tanpa memaksa pindah banyak halaman.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk profil brand/UMKM, jam operasional, promo aktif, daftar tautan terstruktur (WhatsApp, marketplace, menu, sosmed), menu/produk highlight singkat, dan titik lokasi Maps.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens)
  2. Buat shared components (`profile-header`, `promo-banner`, `link-button`, `location-card`, `share-button`, dll)
  3. Bangun halaman utama `/` (dan opsional modal/halaman ringkas `/menu` untuk daftar menu cepat)
  4. Polish: animasi tap feedback, dark/light toggle, cek tampilan di viewport mobile kecil (360px)
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
