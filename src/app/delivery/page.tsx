import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Delivery Order",
  description:
    "Pesan antar makanan & minuman dari banyak stand Food Terrace Mastrip Jember sekaligus. Bayar COD, QRIS, atau transfer.",
};

export default function DeliveryPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32">
      <header className="mb-10">
        <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-brand-600 uppercase">Delivery order</p>
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">
          Pesan antar, <span className="text-brand-500">tinggal duduk manis.</span>
        </h1>
      </header>
      <Checkout />
    </div>
  );
}
