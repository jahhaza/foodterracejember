# Food Terrace Mastrip Jember 🍜

Website resmi **Food Terrace Mastrip (Pujasera Mastrip) Jember**: company profile + katalog kuliner + pesan antar via WhatsApp + panel admin.

## ✨ Fitur
**Company profile (beranda)**
- Hero slideshow foto full-screen dengan teks promosi berganti & ticker promo
- Tentang Kami: cerita, nilai, perjalanan (timeline), angka animasi
- Promo & Event (carousel, kode promo bisa disalin)
- Showcase produk per kategori → klik untuk **detail lengkap** (foto besar, deskripsi, catatan, jumlah)
- Daftar stand, denah interaktif, fasilitas, galeri (lightbox)
- Alur pesan WhatsApp dengan mockup HP beranimasi
- **Jam operasional per hari** (hari ini disorot, status buka/tutup real-time WIB) + **Google Maps** & petunjuk arah
- FAQ, ajakan buka stand untuk UMKM

**Katalog & pemesanan**
- `/stand`: cari stand/menu, filter kategori, urutkan, tampilan Stand / Produk / Denah
- `/stand/[slug]`: halaman per stand dengan pricelist
- Keranjang multi-stand, catatan per item, gratis ongkir otomatis
- `/delivery`: checkout → **pesan otomatis tersusun jadi template WhatsApp** ke admin (tidak perlu ketik manual)
- Tombol “Pesan langsung via WA” di setiap produk
- `/pesanan`: riwayat, struk, estimasi progres, pesan lagi

**Panel admin (`/admin`, PIN bawaan `1234`)**
- Tambah / edit / hapus **menu, harga, foto** (upload dari HP/laptop, dikompres otomatis), deskripsi lengkap, label Terlaris/Pedas/Habis
- Kelola stand (foto sampul, kategori, nomor kios, warna)
- Kelola promo & event
- Pengaturan: nomor WhatsApp, alamat, Google Maps, jam buka per hari, zona & ongkir, PIN admin
- Export / import backup JSON, reset data

## ⚠️ Penting tentang panel admin
Data panel admin disimpan di **browser (localStorage) perangkat admin**. Perubahan langsung terlihat di perangkat itu,
tetapi **belum otomatis tampil untuk semua pengunjung** karena belum ada database/server.
Agar perubahan tampil untuk semua orang, ada dua pilihan:
1. **Cepat:** Admin → Data & Backup → *Unduh backup*, lalu salin isinya ke `src/data/stands.ts` / `src/data/site.ts` dan deploy ulang.
2. **Permanen (disarankan untuk produksi):** sambungkan store `src/store/catalog.ts` ke database (mis. Supabase / Firebase) dan ganti PIN dengan login yang aman.

## 🖼️ Foto
Semua foto saat ini adalah **foto dummy dari [Pexels](https://www.pexels.com/license/)** (bebas dipakai). Ganti dengan foto asli lewat panel admin atau di `src/data/images.ts`.
Nama stand, menu, harga, rating, promo, dan cerita “Tentang Kami” juga masih **contoh**.

## 🧱 Teknologi
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand · Lucide Icons

## 🚀 Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## 🌐 Deploy
Import repo ini di [Vercel](https://vercel.com/new) lalu klik Deploy.
