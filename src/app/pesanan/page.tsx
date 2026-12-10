import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderTracker } from "@/components/OrderTracker";

export const metadata: Metadata = {
  title: "Pesanan Saya",
  description: "Lihat riwayat dan progres pesanan delivery Food Terrace Mastrip Jember.",
};

export default function PesananPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32">
      <header className="mb-10">
        <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-brand-600 uppercase">Lacak pesanan</p>
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">
          Pesanan <span className="text-brand-500">saya</span>
        </h1>
      </header>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-ink-900/5" />}>
        <OrderTracker />
      </Suspense>
    </div>
  );
}
