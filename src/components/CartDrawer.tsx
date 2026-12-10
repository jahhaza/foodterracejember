"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart, resolveCart } from "@/store/cart";
import { rupiah } from "@/lib/format";
import { useSite, useStands } from "@/store/catalog";
import { FoodImage } from "./FoodImage";
import { QtyStepper } from "./QtyStepper";

export function CartDrawer() {
  const { lines, open, setOpen, setQty, clear } = useCart();
  const stands = useStands();
  const { freeDeliveryMin: FREE_DELIVERY_MIN } = useSite();
  const { groups, subtotal, count } = resolveCart(lines, stands);
  const progress = Math.min(subtotal / FREE_DELIVERY_MIN, 1);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink-900/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-label="Keranjang belanja"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream-50 shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-ink-900/5 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-bold">Keranjang</h2>
                <p className="text-sm text-ink-500">
                  {count} item dari {groups.length} stand
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-ink-900/5 transition hover:rotate-90 hover:bg-ink-900/10"
                aria-label="Tutup keranjang"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {count === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <motion.div
                  className="text-7xl"
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 2.4 }}
                >
                  🍽️
                </motion.div>
                <p className="font-display text-xl font-bold">Keranjangmu masih kosong</p>
                <p className="text-sm text-ink-500">
                  Jelajahi stand di Food Terrace dan pilih menu favoritmu. Bisa campur dari banyak stand sekaligus!
                </p>
                <Link
                  href="/stand"
                  onClick={() => setOpen(false)}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-bold text-white transition hover:bg-brand-600"
                >
                  Lihat Stand <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-ink-900/5 px-6 py-4">
                  <p className="text-sm font-semibold text-ink-700">
                    {progress >= 1 ? (
                      <>🎉 Yeay! Kamu dapat <b className="text-leaf-600">gratis ongkir</b></>
                    ) : (
                      <>
                        Tambah <b className="text-brand-600">{rupiah(FREE_DELIVERY_MIN - subtotal)}</b> lagi untuk gratis ongkir
                      </>
                    )}
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink-900/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-brand-400 to-leaf-500"
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                  <AnimatePresence initial={false}>
                    {groups.map((group) => (
                      <motion.div
                        key={group[0].stand.slug}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="rounded-3xl border border-ink-900/5 bg-white p-4 shadow-sm"
                      >
                        <div className="mb-3 flex items-center gap-2">
                          <span
                            className={`grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br text-base ${group[0].stand.gradient}`}
                          >
                            {group[0].stand.emoji}
                          </span>
                          <p className="font-bold">{group[0].stand.name}</p>
                          <span className="ml-auto rounded-full bg-cream-200 px-2 py-0.5 text-[10px] font-bold text-ink-700">
                            Kios {group[0].stand.code}
                          </span>
                        </div>
                        <ul className="divide-y divide-ink-900/5">
                          <AnimatePresence initial={false}>
                            {group.map((line) => (
                              <motion.li
                                key={line.id}
                                layout
                                exit={{ opacity: 0, height: 0 }}
                                className="flex items-center gap-3 py-3"
                              >
                                <FoodImage src={line.item.image} alt={line.item.name} emoji={line.item.emoji} gradient={line.stand.gradient} className="h-12 w-12 shrink-0 rounded-xl" emojiSize="text-2xl" />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-semibold">{line.item.name}</p>
                                  <p className="text-sm font-bold text-brand-600">
                                    {rupiah(line.item.price * line.qty)}
                                  </p>
                                </div>
                                <QtyStepper
                                  size="sm"
                                  value={line.qty}
                                  onChange={(q) => setQty(line.id, q)}
                                />
                              </motion.li>
                            ))}
                          </AnimatePresence>
                        </ul>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <button
                    onClick={clear}
                    className="flex items-center gap-2 text-sm font-semibold text-ink-500 transition hover:text-chili-500"
                  >
                    <Trash2 className="h-4 w-4" /> Kosongkan keranjang
                  </button>
                </div>

                <div className="border-t border-ink-900/5 bg-white px-6 py-5">
                  <div className="mb-4 flex items-end justify-between">
                    <span className="text-sm text-ink-500">Subtotal</span>
                    <motion.span
                      key={subtotal}
                      initial={{ y: -6, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="font-display text-2xl font-bold"
                    >
                      {rupiah(subtotal)}
                    </motion.span>
                  </div>
                  <Link
                    href="/delivery"
                    onClick={() => setOpen(false)}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-4 font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    Lanjut Pesan Antar
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
