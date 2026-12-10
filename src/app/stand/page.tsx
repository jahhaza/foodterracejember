import type { Metadata } from "next";
import { Suspense } from "react";
import { StandExplorer } from "@/components/StandExplorer";
import { stands, totalMenuCount } from "@/data/stands";

export const metadata: Metadata = {
  title: "Stand & Menu",
  description:
    "Daftar semua stand di Food Terrace Mastrip Jember lengkap dengan menu makanan, minuman, dan harga.",
};

export default function StandPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-32">
      <header className="mb-8">
        <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-brand-600 uppercase">
          Direktori stand
        </p>
        <h1 className="font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl">
          {stands.length} stand, <span className="text-brand-500">{totalMenuCount} menu</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-500">
          Klik stand untuk melihat pricelist makanan & minuman, lalu tambahkan ke keranjang. Kamu bisa
          memesan dari beberapa stand sekaligus dalam satu kali antar.
        </p>
      </header>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-ink-900/5" />}>
        <StandExplorer />
      </Suspense>
    </div>
  );
}
