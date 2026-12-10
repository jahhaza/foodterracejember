"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Stand } from "@/data/types";
import { priceRange, useStands } from "@/store/catalog";
import { useStandModal } from "@/store/standModal";
import { cn, shortRupiah } from "@/lib/format";
import { FoodImage } from "./FoodImage";

/**
 * Denah interaktif Food Terrace: deretan kios A (atas) dan B (bawah)
 * mengapit area makan bersama. Hover untuk intip, klik untuk buka menu.
 */
export function FloorPlan({ highlight }: { highlight?: (s: Stand) => boolean }) {
  const show = useStandModal((s) => s.show);
  const stands = useStands();
  const [hover, setHover] = useState<Stand | null>(null);
  const rowA = stands.filter((s) => s.code.startsWith("A"));
  const rowB = stands.filter((s) => !s.code.startsWith("A"));

  const kiosk = (stand: Stand, i: number) => {
    const dim = highlight ? !highlight(stand) : false;
    return (
      <motion.button
        key={stand.slug}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.05, type: "spring" }}
        whileHover={{ y: -6, scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setHover(stand)}
        onMouseLeave={() => setHover(null)}
        onFocus={() => setHover(stand)}
        onBlur={() => setHover(null)}
        onClick={() => show(stand.slug)}
        className={cn(
          "group relative flex aspect-[4/5] flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl bg-gradient-to-br p-2 text-white shadow-md transition-[opacity,filter] duration-300 sm:rounded-3xl",
          stand.gradient,
          dim && "opacity-25 grayscale",
        )}
        aria-label={`Kios ${stand.code}: ${stand.name}`}
      >
        <FoodImage src={stand.cover?.replace(/w=\d+/, "w=400")} alt="" emoji="" gradient={stand.gradient} className="absolute inset-0 opacity-70 transition group-hover:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <span className="relative text-3xl drop-shadow-md transition group-hover:scale-125 sm:text-4xl">
          {stand.emoji}
        </span>
        <span className="relative rounded-full bg-black/25 px-2 text-[10px] font-extrabold backdrop-blur sm:text-xs">
          {stand.code}
        </span>
        <span className="relative hidden text-center text-[11px] leading-tight font-bold sm:block">
          {stand.name}
        </span>
      </motion.button>
    );
  };

  return (
    <div className="relative rounded-[2.5rem] bg-ink-900 p-4 shadow-2xl sm:p-8">
      <div className="grain pointer-events-none absolute inset-0 rounded-[2.5rem]" />
      <div className="relative">
        <div className="mb-3 flex items-center justify-between text-[10px] font-bold tracking-[0.25em] text-cream-200/50 uppercase">
          <span>Deret A</span>
          <span>Denah Food Terrace</span>
        </div>
        <div className="grid grid-cols-5 gap-2 sm:gap-4">
          {rowA.map((s, i) => kiosk(s, i))}
        </div>

        {/* Area makan bersama */}
        <div className="relative my-4 overflow-hidden rounded-3xl border-2 border-dashed border-cream-200/15 bg-white/[0.03] px-4 py-6 sm:my-6 sm:py-10">
          <div className="grid grid-cols-6 gap-3 opacity-60 sm:grid-cols-8 sm:gap-5">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.35, 0.8, 0.35] }}
                transition={{ repeat: Infinity, duration: 3, delay: (i % 8) * 0.25 }}
                className={cn("mx-auto flex items-center gap-1", i >= 12 && "hidden sm:flex")}
              >
                <span className="h-2 w-2 rounded-full bg-cream-200/50" />
                <span className="h-5 w-5 rounded-md bg-brand-300/60 sm:h-6 sm:w-6" />
                <span className="h-2 w-2 rounded-full bg-cream-200/50" />
              </motion.div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <AnimatePresence mode="wait">
              {hover ? (
                <motion.div
                  key={hover.slug}
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  className="rounded-2xl bg-cream-50 px-5 py-3 text-center shadow-2xl"
                >
                  <p className="font-display text-lg font-bold text-ink-900">
                    {hover.emoji} {hover.name}
                  </p>
                  <p className="text-xs font-semibold text-ink-500">
                    {hover.menu.length} menu · Rp{shortRupiah(priceRange(hover).min)}–
                    {shortRupiah(priceRange(hover).max)} · klik untuk lihat
                  </p>
                </motion.div>
              ) : (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-full bg-ink-900/80 px-4 py-2 text-xs font-bold tracking-wider text-cream-100 uppercase backdrop-blur"
                >
                  🪑 Area Makan Bersama
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2 sm:gap-4">
          {rowB.map((s, i) => kiosk(s, i + 5))}
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] font-bold tracking-[0.25em] text-cream-200/50 uppercase">
          <span>Deret B</span>
          <span className="rounded-full bg-brand-500 px-3 py-1 text-white">🚪 Pintu Masuk · Jl. Mastrip</span>
        </div>
      </div>
    </div>
  );
}
