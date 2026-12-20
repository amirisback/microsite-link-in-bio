## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh UMKM pemula / kafe kecil / kreator / usaha rumahan)
- **Jenis Website:** Microsite / Link-in-Bio
- **Bentuk:** Halaman ringkas berisi kumpulan tautan penting, promo aktif, dan lokasi Maps.
- **Alasan:** Menyatukan WhatsApp, marketplace, menu, dan media sosial dalam 1 tautan ringan di bio Instagram/TikTok.
- **Cocok Untuk:** UMKM pemula, kafe kecil, kreator, usaha rumahan.
- **Objective:** Membangun Microsite / Link-in-Bio yang super ringan, estetis, dan mobile-first untuk menyatukan WhatsApp, marketplace, menu/katalog ringkas, promo aktif, media sosial, dan lokasi Maps dalam 1 tautan di bio Instagram/TikTok.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Followers dan pengunjung profil Instagram/TikTok yang membuka link bio lewat smartphone.
- **Tujuan Bisnis:** Mempermudah audiens menemukan seluruh kanal order (WhatsApp, marketplace, delivery, lokasi toko) dan promo aktif dalam 1 klik ringan.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Microsite Utama** (`/`) — 1 halaman ringkas bergaya mobile card stack, berisi:
   - Header profil (avatar/logo, nama usaha, bio singkat, status buka/tutup real-time berdasarkan jam operasional, tombol share)
   - Kartu Promo Aktif (highlight diskon/menu baru dengan tombol salin kode atau langsung klaim via WA)
   - Daftar Tautan Utama (WhatsApp Order, Marketplace, GoFood/GrabFood, Lihat Menu/Produk)
   - Carousel/Preview singkat produk atau menu favorit
   - Kartu Lokasi & Jam Operasional (alamat, preview peta/embed Maps, tombol "Buka di Google Maps")
   - Bar ikon Media Sosial (Instagram, TikTok, YouTube, dll)
2. **Menu / Info Ringkas** (`/menu` — opsional atau modal sheet di `/`) — Tampilan ringkas daftar menu/produk terlaris dengan harga untuk dilihat cepat dari bio.

### Fitur Utama
- [ ] Layout mobile-first ultra-ringan (optimal di in-app browser Instagram & TikTok)
- [ ] Indikator status Buka/Tutup otomatis berdasarkan jam operasional
- [ ] Banner promo aktif dengan fitur salin kode promo sekali klik
- [ ] Tombol tautan berikon jelas (WhatsApp, Marketplace, Menu, Media Sosial) dengan animasi interaksi
- [ ] Kartu lokasi terhubung ke Google Maps
- [ ] Tombol bagikan/salin link microsite + QR Code modal untuk dipajang di meja kasir

### Desain & UI

- **Style:** Compact Mobile-First & Playful Clean — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Hangat, berkarakter brand, kontras tinggi untuk tombol utama — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau font lain dari Google Fonts
- **Layout:** Mobile-first (kolom terpusat ramping), responsive di desktop
- **Dark Mode:** Wajib support

### Referensi Web
- Microsite link-in-bio modern (seperti Linktree/Bento versi custom brand) yang ringan, rapi, dan tanpa watermark pihak ketiga.
