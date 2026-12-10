"use client";

import { motion } from "framer-motion";
import { Flame, Plus } from "lucide-react";
import type { MenuItem, Stand } from "@/data/stands";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";
import { useHydrated } from "@/lib/useHydrated";
import { rupiah, cn } from "@/lib/format";
import { QtyStepper } from "./QtyStepper";

export function MenuItemRow({
  item,
  stand,
  variant = "row",
}: {
  item: MenuItem;
  stand: Stand;
  variant?: "row" | "card";
}) {
  const qty = useCart((s) => s.lines.find((l) => l.id === item.id)?.qty ?? 0);
  const add = useCart((s) => s.add);
  const setQty = useCart((s) => s.setQty);
  const push = useToast((s) => s.push);
  const hydrated = useHydrated();

  const onAdd = () => {
    add(item.id);
    push({ title: `${item.name} masuk keranjang`, emoji: item.emoji });
  };

  const control =
    hydrated && qty > 0 ? (
      <QtyStepper size="sm" value={qty} onChange={(q) => setQty(item.id, q)} />
    ) : (
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={onAdd}
        disabled={item.soldOut}
        className="flex items-center gap-1 rounded-full bg-ink-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-500/30"
        aria-label={`Tambah ${item.name}`}
      >
        <Plus className="h-3.5 w-3.5" /> {item.soldOut ? "Habis" : "Tambah"}
      </motion.button>
    );

  if (variant === "card") {
    return (
      <motion.div
        layout
        whileHover={{ y: -4 }}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-ink-900/5 bg-white p-4 shadow-sm transition-shadow hover:shadow-xl"
      >
        <div
          className={cn(
            "relative mb-4 grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br",
            stand.gradient,
          )}
        >
          <div className="grain absolute inset-0 opacity-60" />
          <span className="relative text-6xl drop-shadow-lg transition duration-500 group-hover:scale-125 group-hover:rotate-6">
            {item.emoji}
          </span>
          <div className="absolute top-3 left-3 flex gap-1.5">
            {item.popular && (
              <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-extrabold text-brand-600">
                ⭐ Terlaris
              </span>
            )}
            {item.spicy && (
              <span className="rounded-full bg-chili-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                🌶 Pedas
              </span>
            )}
          </div>
        </div>
        <p className="text-xs font-semibold text-ink-500">{stand.name}</p>
        <h4 className="font-bold leading-snug">{item.name}</h4>
        <p className="mt-1 line-clamp-2 text-xs text-ink-500">{item.desc}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="font-display text-lg font-bold text-brand-600">{rupiah(item.price)}</span>
          {control}
        </div>
      </motion.div>
    );
  }

  return (
    <div className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-cream-100">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-cream-100 text-3xl transition group-hover:scale-110 group-hover:rotate-6 group-hover:bg-white">
        {item.emoji}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="font-bold">{item.name}</p>
          {item.popular && (
            <span className="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-extrabold text-brand-700">
              TERLARIS
            </span>
          )}
          {item.spicy && <Flame className="h-3.5 w-3.5 text-chili-500" aria-label="Pedas" />}
        </div>
        <p className="truncate text-xs text-ink-500">{item.desc}</p>
        <p className="mt-0.5 text-sm font-extrabold text-brand-600">{rupiah(item.price)}</p>
      </div>
      {control}
    </div>
  );
}
