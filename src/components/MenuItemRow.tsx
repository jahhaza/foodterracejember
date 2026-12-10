"use client";

import { motion } from "framer-motion";
import { Flame, Plus } from "lucide-react";
import type { MenuItem, Stand } from "@/data/types";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";
import { useProductModal } from "@/store/productModal";
import { useHydrated } from "@/lib/useHydrated";
import { rupiah, cn } from "@/lib/format";
import { QtyStepper } from "./QtyStepper";
import { FoodImage } from "./FoodImage";

export function MenuItemRow({
  item,
  stand,
  variant = "row",
  showStand = true,
}: {
  item: MenuItem;
  stand: Stand;
  variant?: "row" | "card";
  showStand?: boolean;
}) {
  const qty = useCart((s) => s.lines.find((l) => l.id === item.id)?.qty ?? 0);
  const add = useCart((s) => s.add);
  const setQty = useCart((s) => s.setQty);
  const push = useToast((s) => s.push);
  const showProduct = useProductModal((s) => s.show);
  const hydrated = useHydrated();

  const onAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add(item.id);
    push({ title: `${item.name} masuk keranjang`, emoji: item.emoji });
  };

  const control =
    hydrated && qty > 0 ? (
      <div onClick={(e) => e.stopPropagation()}>
        <QtyStepper size="sm" value={qty} onChange={(q) => setQty(item.id, q)} />
      </div>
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

  const open = () => showProduct(item.id);

  if (variant === "card") {
    return (
      <motion.div
        layout
        whileHover={{ y: -6 }}
        onClick={open}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && open()}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-900/5 transition-shadow hover:shadow-2xl hover:shadow-ink-900/10"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <FoodImage
            src={item.image}
            alt={item.name}
            emoji={item.emoji}
            gradient={stand.gradient}
            className="absolute inset-0"
            imgClassName="group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink-900 opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100">
            Lihat detail
          </span>
          <div className="absolute top-3 left-3 flex gap-1.5">
            {item.popular && (
              <span className="rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-brand-600 shadow">⭐ Terlaris</span>
            )}
            {item.spicy && (
              <span className="rounded-full bg-chili-500 px-2 py-0.5 text-[10px] font-extrabold text-white shadow">🌶 Pedas</span>
            )}
          </div>
          {item.soldOut && (
            <div className="absolute inset-0 grid place-items-center bg-ink-900/60">
              <span className="rounded-full bg-white px-4 py-1.5 text-sm font-extrabold">Habis</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          {showStand && <p className="text-xs font-semibold text-ink-500">{stand.name}</p>}
          <h4 className="font-bold leading-snug">{item.name}</h4>
          <p className="mt-1 line-clamp-2 text-xs text-ink-500">{item.desc}</p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <span className="font-display text-lg font-bold text-brand-600">{rupiah(item.price)}</span>
            {control}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div
      onClick={open}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && open()}
      className={cn("group flex cursor-pointer items-center gap-4 rounded-2xl p-3 transition hover:bg-cream-100", item.soldOut && "opacity-60")}
    >
      <FoodImage
        src={item.image}
        alt={item.name}
        emoji={item.emoji}
        gradient={stand.gradient}
        emojiSize="text-3xl"
        className="h-16 w-16 shrink-0 rounded-2xl"
        imgClassName="group-hover:scale-110"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="font-bold">{item.name}</p>
          {item.popular && (
            <span className="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-extrabold text-brand-700">TERLARIS</span>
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
