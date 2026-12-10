/**
 * Konfigurasi AWAL website (bisa diubah dari panel admin → Pengaturan).
 * Isi konten company profile (tentang, fasilitas, galeri, FAQ) ada di sini juga.
 */
import type { Promo, SiteSettings } from "./types";
import { img } from "./images";

const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export const seedSite: SiteSettings = {
  name: "Food Terrace Mastrip",
  alias: "Pujasera Mastrip",
  tagline: "Satu tempat, puluhan rasa khas Jember.",
  description:
    "Food Terrace Mastrip (Pujasera Mastrip) Jember: pusat kuliner dengan beragam stand makanan dan minuman. Lihat menu dan harga tiap stand, lalu pesan antar langsung lewat website.",
  address: "Jl. Mastrip, Sumbersari, Kabupaten Jember, Jawa Timur",
  mapsQuery: "Food Terrace Mastrip Jember",
  whatsapp: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  instagram: "foodterrace.jember",
  email: "halo@foodterracejember.id",
  schedule: days.map((day, i) => ({
    day,
    open: "10:00",
    close: i === 5 || i === 6 ? "23:00" : "22:00",
  })),
  zones: [
    { id: "sumbersari", name: "Sumbersari", eta: "15–25 mnt", fee: 5000 },
    { id: "kaliwates", name: "Kaliwates", eta: "20–30 mnt", fee: 8000 },
    { id: "patrang", name: "Patrang", eta: "20–35 mnt", fee: 9000 },
    { id: "ajung", name: "Ajung", eta: "30–40 mnt", fee: 12000 },
    { id: "arjasa", name: "Arjasa", eta: "30–45 mnt", fee: 13000 },
    { id: "jenggawah", name: "Jenggawah", eta: "35–50 mnt", fee: 15000 },
  ],
  freeDeliveryMin: 150000,
  serviceFee: 2000,
  adminPin: "1234",
};

export const paymentMethods = [
  { id: "cod", name: "Bayar di Tempat (COD)", desc: "Bayar tunai ke kurir" },
  { id: "qris", name: "QRIS", desc: "Scan QR dari semua e-wallet & m-banking" },
  { id: "transfer", name: "Transfer Bank", desc: "Rekening dikirim via WhatsApp" },
] as const;

export const seedPromos: Promo[] = [
  {
    id: "promo-ongkir",
    badge: "GRATIS ONGKIR",
    title: "Belanja Rp150rb, ongkir kami yang bayar",
    desc: "Berlaku untuk semua zona pengantaran di Jember. Campur menu dari stand mana saja!",
    image: img("indoSpread", 1200),
    code: "TERASKENYANG",
    period: "Setiap hari",
    active: true,
  },
  {
    id: "promo-jumat",
    badge: "JUMAT BERKAH",
    title: "Diskon 20% semua menu ayam & sate",
    desc: "Khusus hari Jumat pukul 11.00–14.00 untuk makan di tempat maupun delivery.",
    image: img("sateIcedTea", 1200),
    code: "JUMATBERKAH",
    period: "Setiap Jumat",
    active: true,
  },
  {
    id: "promo-live",
    badge: "LIVE MUSIC",
    title: "Akustik malam minggu di Food Terrace",
    desc: "Musisi lokal Jember tampil tiap Sabtu pukul 19.00–22.00. Gratis, cukup jajan!",
    image: img("terraceLights", 1200),
    period: "Setiap Sabtu malam",
    active: true,
  },
  {
    id: "promo-rombongan",
    badge: "PAKET ROMBONGAN",
    title: "Reservasi 20+ orang dapat free es teh",
    desc: "Cocok untuk arisan, buka bersama, rapat kantor, atau acara kampus. Hubungi admin untuk reservasi meja.",
    image: img("dinnerParty", 1200),
    period: "Reservasi H-1",
    active: true,
  },
];

export const about = {
  since: 2016,
  headline: "Rumah makan bersama warga Jember sejak 2016",
  story: [
    "Food Terrace Mastrip berawal dari ide sederhana: menghadirkan banyak dapur favorit warga Jember dalam satu tempat yang nyaman, bersih, dan terjangkau. Berlokasi di Jl. Mastrip, kawasan kampus Sumbersari, kami menjadi titik kumpul mahasiswa, keluarga, dan pekerja kantoran.",
    "Setiap stand dikelola oleh pelaku UMKM kuliner lokal dengan resep andalan masing-masing. Ada seafood pesisir, masakan rumahan Jawa Timuran, sampai kopi dari lereng Argopuro. Kami percaya makanan enak paling nikmat dinikmati bersama.",
  ],
  values: [
    { title: "Rasa Lokal", desc: "Resep asli pelaku UMKM Jember, bukan waralaba." },
    { title: "Harga Bersahabat", desc: "Mulai Rp5 ribu, ramah kantong mahasiswa." },
    { title: "Bersih & Higienis", desc: "Standar kebersihan dapur diperiksa rutin." },
  ],
  milestones: [
    { year: "2016", text: "Food Terrace dibuka dengan 6 stand pertama" },
    { year: "2019", text: "Renovasi area makan, kapasitas 250 kursi" },
    { year: "2022", text: "Live music akhir pekan & area kerja WiFi" },
    { year: "2026", text: "Layanan delivery online lewat website" },
  ],
};

export const facilities = [
  { icon: "Wifi", title: "WiFi Gratis", desc: "Internet kencang untuk nugas & kerja" },
  { icon: "Car", title: "Parkir Luas", desc: "Muat mobil & motor, dijaga petugas" },
  { icon: "Music", title: "Live Music", desc: "Akustik setiap Sabtu malam" },
  { icon: "Baby", title: "Ramah Anak", desc: "Kursi bayi & area keluarga" },
  { icon: "Moon", title: "Mushola", desc: "Bersih, lengkap dengan mukena" },
  { icon: "Users", title: "Kapasitas 250+", desc: "Bisa reservasi untuk rombongan" },
  { icon: "Plug", title: "Colokan di Meja", desc: "Charge HP & laptop sepuasnya" },
  { icon: "CreditCard", title: "QRIS & Cashless", desc: "Bayar mudah di semua stand" },
];

export const gallery = [
  { src: img("terraceLights", 1200), caption: "Suasana malam di area teras" },
  { src: img("outdoorTables", 900), caption: "Area makan terbuka" },
  { src: img("stallCook", 900), caption: "Dimasak langsung saat dipesan" },
  { src: img("nightStreet", 900), caption: "Ramai di akhir pekan" },
  { src: img("terraceWicker", 900), caption: "Sudut santai untuk nongkrong" },
  { src: img("foodCourt", 900), caption: "Deretan stand pilihan" },
  { src: img("cafeNight", 900), caption: "Teras malam yang hangat" },
  { src: img("dinnerParty", 900), caption: "Cocok untuk acara bersama" },
];

export const faqs = [
  {
    q: "Apakah bisa pesan dari beberapa stand sekaligus?",
    a: "Bisa! Tambahkan menu dari stand mana saja ke keranjang. Semua pesanan dikumpulkan admin dan diantar dalam satu kali pengiriman.",
  },
  {
    q: "Bagaimana cara pesan antar?",
    a: "Pilih menu, buka keranjang, isi alamat & zona, lalu tekan “Pesan via WhatsApp”. Pesananmu otomatis tersusun rapi di chat WhatsApp admin, tinggal kirim.",
  },
  {
    q: "Metode pembayaran apa saja yang tersedia?",
    a: "Bayar di tempat (COD), QRIS dari semua e-wallet/m-banking, atau transfer bank. Detail pembayaran dikirim admin setelah pesanan dikonfirmasi.",
  },
  {
    q: "Apakah bisa reservasi tempat untuk acara?",
    a: "Bisa, untuk rombongan 20 orang ke atas silakan hubungi admin via WhatsApp minimal H-1.",
  },
  {
    q: "Saya pemilik usaha kuliner, bagaimana cara buka stand di Food Terrace?",
    a: "Kami terbuka untuk tenant baru! Hubungi admin melalui WhatsApp untuk info ketersediaan kios dan biaya sewa.",
  },
];
