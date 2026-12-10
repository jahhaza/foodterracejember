import type { Order } from "@/store/orders";
import type { MenuItem, SiteSettings, Stand } from "@/data/types";
import { rupiah } from "./format";

export const waLink = (number: string, text?: string) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Template pesan WhatsApp otomatis untuk pesanan delivery. */
export function orderMessage(o: Order, site: SiteSettings) {
  const byStand = new Map<string, typeof o.items>();
  for (const it of o.items) {
    const key = `${it.stand} (Kios ${it.standCode})`;
    byStand.set(key, [...(byStand.get(key) ?? []), it]);
  }
  const lines: string[] = [
    `Halo admin *${site.name}* 👋`,
    `Saya mau pesan antar ya. Berikut pesanan saya:`,
    "",
    `🧾 No. Pesanan: *${o.id}*`,
    "━━━━━━━━━━━━━━━",
  ];
  for (const [stand, items] of byStand) {
    lines.push(`🏪 *${stand}*`);
    for (const it of items) {
      lines.push(`• ${it.qty}x ${it.name} = ${rupiah(it.price * it.qty)}`);
      if (it.note) lines.push(`   ↳ _${it.note}_`);
    }
    lines.push("");
  }
  lines.push(
    "━━━━━━━━━━━━━━━",
    `Subtotal: ${rupiah(o.subtotal)}`,
    `Ongkir (${o.customer.zone}): ${o.deliveryFee === 0 ? "GRATIS 🎉" : rupiah(o.deliveryFee)}`,
    `Biaya layanan: ${rupiah(o.serviceFee)}`,
    `*TOTAL: ${rupiah(o.total)}*`,
    "━━━━━━━━━━━━━━━",
    `👤 Nama: ${o.customer.name}`,
    `📞 HP: ${o.customer.phone}`,
    `📍 Alamat: ${o.customer.address}`,
  );
  if (o.customer.landmark) lines.push(`🧭 Patokan: ${o.customer.landmark}`);
  lines.push(`💳 Pembayaran: ${o.payment}`);
  if (o.promo) lines.push(`🎟️ Kode promo: *${o.promo}*`);
  if (o.notes) lines.push(`📝 Catatan: ${o.notes}`);
  lines.push("", "Mohon dikonfirmasi ya, terima kasih! 🙏");
  return lines.join("\n");
}

/** Template pesan untuk tanya / pesan cepat satu produk. */
export function productMessage(item: MenuItem, stand: Stand, qty: number, note: string, site: SiteSettings) {
  return [
    `Halo admin *${site.name}* 👋`,
    `Saya mau pesan:`,
    "",
    `🏪 *${stand.name}* (Kios ${stand.code})`,
    `• ${qty}x ${item.name} = ${rupiah(item.price * qty)}`,
    note ? `   ↳ _${note}_` : "",
    "",
    "Apakah tersedia? Terima kasih 🙏",
  ]
    .filter((l, i, a) => !(l === "" && a[i - 1] === ""))
    .join("\n");
}
