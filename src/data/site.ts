/**
 * Konfigurasi utama website Food Terrace Mastrip Jember.
 * Ubah nilai-nilai di sini (nomor WhatsApp, jam buka, alamat, ongkir)
 * tanpa perlu menyentuh komponen lain.
 */
export const site = {
  name: "Food Terrace Mastrip",
  shortName: "Food Terrace",
  alias: "Pujasera Mastrip",
  city: "Jember",
  tagline: "Satu tempat, puluhan rasa khas Jember.",
  description:
    "Food Terrace Mastrip (Pujasera Mastrip) Jember: pusat kuliner dengan beragam stand makanan dan minuman. Lihat menu dan harga tiap stand, lalu pesan antar langsung lewat website.",
  address: "Jl. Mastrip, Sumbersari, Kabupaten Jember, Jawa Timur",
  mapsQuery: "Food Terrace Mastrip Jember",
  // Format internasional tanpa tanda + (ganti dengan nomor admin asli)
  whatsapp: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  instagram: "foodterrace.jember",
  email: "halo@foodterracejember.id",
  hours: { open: 10, close: 22 }, // jam 10.00 – 22.00 WIB
  hoursLabel: "Setiap hari · 10.00 – 22.00 WIB",
};

/** Zona pengantaran & ongkos kirim (silakan sesuaikan). */
export const deliveryZones = [
  { id: "sumbersari", name: "Sumbersari", eta: "15–25 mnt", fee: 5000 },
  { id: "kaliwates", name: "Kaliwates", eta: "20–30 mnt", fee: 8000 },
  { id: "patrang", name: "Patrang", eta: "20–35 mnt", fee: 9000 },
  { id: "ajung", name: "Ajung", eta: "30–40 mnt", fee: 12000 },
  { id: "arjasa", name: "Arjasa", eta: "30–45 mnt", fee: 13000 },
  { id: "jenggawah", name: "Jenggawah", eta: "35–50 mnt", fee: 15000 },
] as const;

export const paymentMethods = [
  { id: "cod", name: "Bayar di Tempat (COD)", desc: "Bayar tunai ke kurir" },
  { id: "qris", name: "QRIS", desc: "Scan QR dari semua e-wallet & m-banking" },
  { id: "transfer", name: "Transfer Bank", desc: "Rekening dikirim via WhatsApp" },
] as const;

/** Minimal belanja untuk gratis ongkir. */
export const FREE_DELIVERY_MIN = 150000;
export const SERVICE_FEE = 2000;
