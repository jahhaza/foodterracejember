# Food Terrace Mastrip Jember 🍜

Website resmi **Food Terrace Mastrip (Pujasera Mastrip) Jember**: pusat kuliner dengan beragam stand makanan & minuman.

## ✨ Fitur
- **Beranda / dashboard**: hero interaktif, status buka/tutup real-time (WIB), kategori, stand pilihan, menu terlaris, denah, info lokasi + Google Maps.
- **Stand & Menu**: pencarian stand *dan* menu, filter kategori, urutkan (rating/harga), tampilan **Grid** atau **Denah interaktif**.
- **Pop-up stand**: klik stand mana pun untuk melihat nama stand, daftar makanan/minuman, dan pricelist, lalu langsung tambah ke keranjang.
- **Halaman detail stand** (`/stand/[slug]`) dengan SEO per stand.
- **Keranjang multi-stand**: tersimpan otomatis di browser, dikelompokkan per stand, progress bar gratis ongkir.
- **Delivery order**: checkout 3 langkah (cek pesanan + catatan per item, alamat & zona ongkir, metode bayar). Pesanan dikirim otomatis ke **WhatsApp admin** dalam format rapi.
- **Pesanan Saya**: riwayat pesanan, struk, estimasi progres, tombol "pesan lagi".

## 🧱 Teknologi
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand · Lucide Icons

## 🚀 Menjalankan
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## ✏️ Mengubah data
| Yang diubah | File |
|---|---|
| Nomor WhatsApp, alamat, jam buka, zona & ongkir, metode bayar | `src/data/site.ts` |
| Daftar stand, menu, harga, emoji, warna | `src/data/stands.ts` |

> ⚠️ Data stand, menu, harga, dan rating saat ini masih **contoh**. Ganti dengan data tenant asli sebelum dipublikasikan, termasuk nomor WhatsApp admin.

## 🌐 Deploy
Cara termudah: import repo ini di [Vercel](https://vercel.com/new), lalu klik Deploy (tanpa konfigurasi tambahan).
