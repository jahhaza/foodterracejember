"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock, Star, X } from "lucide-react";
import type { MenuType } from "@/data/types";
import { useStands } from "@/store/catalog";
import { FoodImage } from "./FoodImage";
import { useStandModal } from "@/store/standModal";
import { useCart, resolveCart } from "@/store/cart";
import { rupiah, cn } from "@/lib/format";
import { MenuItemRow } from "./MenuItemRow";

const tabs: { id: "semua" | MenuType; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "makanan", label: "🍽️ Makanan" },
  { id: "minuman", label: "🥤 Minuman" },
];

/** Pop-up yang muncul ketika stand diklik: nama stand, daftar makanan/minuman & harga. */
export function StandModal() {
  const { slug, close } = useStandModal();
  const stands = useStands();
  const stand = slug ? stands.find((s) => s.slug === slug) : undefined;
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("semua");
  const lines = useCart((s) => s.lines);
  const setOpen = useCart((s) => s.setOpen);
  const standLines = lines.filter((l) => stand?.menu.some((i) => i.id === l.id));
  const { subtotal, count } = resolveCart(standLines, stands);

  useEffect(() => setTab("semua"), [slug]);

  useEffect(() => {
    if (!slug) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [slug, close]);

  const items = stand?.menu.filter((i) => tab === "semua" || i.type === tab) ?? [];

  return (
    <AnimatePresence>
      {stand && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/60 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Menu ${stand.name}`}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] bg-cream-50 shadow-2xl sm:rounded-[2rem]"
          >
            {/* Header stand */}
            <div className="relative shrink-0 overflow-hidden px-6 pt-16 pb-7 text-white">
              <FoodImage src={stand.cover} alt={stand.name} emoji="" gradient={stand.gradient} className="absolute inset-0" eager />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />
              <button
                onClick={close}
                className="absolute top-4 right-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/20 backdrop-blur transition hover:rotate-90 hover:bg-black/40"
                aria-label="Tutup"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative flex items-center gap-4">
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.1 }}
                  className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/20 text-5xl shadow-inner backdrop-blur"
                >
                  {stand.emoji}
                </motion.span>
                <div>
                  <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold backdrop-blur">
                    Kios {stand.code}
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-bold leading-tight drop-shadow">{stand.name}</h2>
                  <p className="text-sm text-white/90">{stand.tagline}</p>
                </div>
              </div>
              <div className="relative mt-4 flex flex-wrap gap-2 text-xs font-bold">
                <span className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-white" /> {stand.rating} ({stand.reviews} ulasan)
                </span>
                <span className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur">
                  <Clock className="h-3.5 w-3.5" /> {stand.prepTime}
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex shrink-0 gap-2 border-b border-ink-900/5 px-6 py-3">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-bold transition-colors",
                    tab === t.id ? "text-white" : "text-ink-700 hover:bg-cream-200",
                  )}
                >
                  {tab === t.id && (
                    <motion.span layoutId="modal-tab" className="absolute inset-0 rounded-full bg-ink-900" />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>

            {/* Pricelist */}
            <div className="flex-1 overflow-y-auto px-3 py-3">
              <AnimatePresence mode="popLayout">
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <MenuItemRow item={item} stand={stand} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex shrink-0 items-center gap-3 border-t border-ink-900/5 bg-white px-6 py-4">
              <Link
                href={`/stand/${stand.slug}`}
                onClick={close}
                className="text-sm font-bold text-ink-700 underline-offset-4 hover:text-brand-600 hover:underline"
              >
                Halaman stand
              </Link>
              <AnimatePresence>
                {count > 0 && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onClick={() => {
                      close();
                      setOpen(true);
                    }}
                    className="ml-auto flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
                  >
                    {count} item · {rupiah(subtotal)} <ArrowRight className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
