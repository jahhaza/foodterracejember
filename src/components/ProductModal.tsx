"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Flame, MessageCircle, ShoppingBag, Star, Store, X } from "lucide-react";
import { useProductModal } from "@/store/productModal";
import { useStandModal } from "@/store/standModal";
import { findItemIn, useSite, useStands } from "@/store/catalog";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";
import { productMessage, waLink } from "@/lib/whatsapp";
import { rupiah, cn } from "@/lib/format";
import { FoodImage } from "./FoodImage";
import { QtyStepper } from "./QtyStepper";

/** Pop-up detail produk: foto besar, deskripsi lengkap, jumlah, catatan, tambah ke keranjang / pesan via WA. */
export function ProductModal() {
  const { id, close, show } = useProductModal();
  const showStand = useStandModal((s) => s.show);
  const stands = useStands();
  const site = useSite();
  const found = id ? findItemIn(stands, id) : undefined;
  const add = useCart((s) => s.add);
  const setNote = useCart((s) => s.setNote);
  const setCartOpen = useCart((s) => s.setOpen);
  const push = useToast((s) => s.push);
  const [qty, setQty] = useState(1);
  const [note, setNoteText] = useState("");

  useEffect(() => {
    setQty(1);
    setNoteText("");
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [id, close]);

  const addToCart = () => {
    if (!found) return;
    add(found.item.id, qty);
    if (note.trim()) setNote(found.item.id, note.trim());
    push({ title: `${qty}x ${found.item.name} masuk keranjang`, emoji: found.item.emoji });
    close();
  };

  const others = found ? found.stand.menu.filter((i) => i.id !== found.item.id).slice(0, 4) : [];

  return (
    <AnimatePresence>
      {found && (
        <motion.div
          className="fixed inset-0 z-[55] flex items-end justify-center bg-ink-900/70 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={found.item.name}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="grid max-h-[94vh] w-full max-w-4xl overflow-hidden rounded-t-[2rem] bg-cream-50 shadow-2xl sm:rounded-[2rem] md:grid-cols-2"
          >
            <div className="relative h-64 sm:h-80 md:h-auto">
              <FoodImage
                key={found.item.id}
                src={found.item.image?.startsWith("http") ? found.item.image.replace(/w=\d+/, "w=1200") : found.item.image}
                alt={found.item.name}
                emoji={found.item.emoji}
                gradient={found.stand.gradient}
                emojiSize="text-9xl"
                className="absolute inset-0"
                eager
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r" />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {found.item.popular && <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-brand-600 shadow">⭐ Terlaris</span>}
                {found.item.spicy && <span className="rounded-full bg-chili-500 px-3 py-1 text-xs font-extrabold text-white shadow">🌶 Pedas</span>}
                {found.item.soldOut && <span className="rounded-full bg-ink-900 px-3 py-1 text-xs font-extrabold text-white shadow">Habis</span>}
              </div>
              <button
                onClick={close}
                className="absolute top-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition hover:rotate-90 hover:bg-black/50 md:hidden"
                aria-label="Tutup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex max-h-[94vh] flex-col overflow-y-auto">
              <div className="flex-1 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <button
                    onClick={() => {
                      close();
                      showStand(found.stand.slug);
                    }}
                    className="flex items-center gap-1.5 rounded-full bg-cream-200 px-3 py-1 text-xs font-bold text-ink-700 transition hover:bg-brand-100"
                  >
                    <Store className="h-3.5 w-3.5" /> {found.stand.name} · Kios {found.stand.code}
                  </button>
                  <button
                    onClick={close}
                    className="hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-ink-900/5 transition hover:rotate-90 hover:bg-ink-900/10 md:grid"
                    aria-label="Tutup"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold sm:text-4xl">{found.item.name}</h2>
                <p className="mt-2 font-display text-3xl font-bold text-brand-600">{rupiah(found.item.price)}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-ink-500">
                  <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-turmeric-400 text-turmeric-400" /> {found.stand.rating} rating stand</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Siap {found.stand.prepTime}</span>
                  <span className="capitalize">{found.item.type === "makanan" ? "🍽️" : "🥤"} {found.item.type}</span>
                  {found.item.spicy && <span className="flex items-center gap-1 text-chili-500"><Flame className="h-3.5 w-3.5" /> Bisa request level</span>}
                </div>
                <p className="mt-5 leading-relaxed text-ink-700">{found.item.longDesc || found.item.desc}</p>

                <label className="mt-6 block">
                  <span className="mb-1.5 block text-sm font-bold">Catatan untuk penjual</span>
                  <input
                    value={note}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="mis. level 3, tanpa bawang, sambal dipisah"
                    className="w-full rounded-2xl border border-ink-900/10 bg-white px-4 py-3 text-sm outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15"
                  />
                </label>

                {others.length > 0 && (
                  <div className="mt-8">
                    <p className="mb-3 text-sm font-bold">Lainnya dari {found.stand.name}</p>
                    <div className="no-scrollbar flex gap-3 overflow-x-auto">
                      {others.map((o) => (
                        <button key={o.id} onClick={() => show(o.id)} className="group w-28 shrink-0 text-left">
                          <FoodImage src={o.image} alt={o.name} emoji={o.emoji} gradient={found.stand.gradient} emojiSize="text-3xl" className="aspect-square w-28 rounded-2xl" imgClassName="group-hover:scale-110" />
                          <p className="mt-1.5 line-clamp-1 text-xs font-bold">{o.name}</p>
                          <p className="text-xs font-bold text-brand-600">{rupiah(o.price)}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 space-y-3 border-t border-ink-900/5 bg-white p-5">
                <div className="flex items-center gap-3">
                  <QtyStepper value={qty} onChange={(q) => setQty(Math.max(1, q))} />
                  <button
                    onClick={addToCart}
                    disabled={found.item.soldOut}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-ink-500/40 disabled:shadow-none"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    {found.item.soldOut ? "Sedang habis" : `Tambah · ${rupiah(found.item.price * qty)}`}
                  </button>
                </div>
                <div className="flex gap-2">
                  <a
                    href={waLink(site.whatsapp, productMessage(found.item, found.stand, qty, note, site))}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-leaf-500 py-2.5 text-sm font-bold text-leaf-600 transition hover:bg-leaf-500 hover:text-white",
                    )}
                  >
                    <MessageCircle className="h-4 w-4" /> Pesan langsung via WA
                  </a>
                  <button
                    onClick={() => {
                      addToCart();
                      setCartOpen(true);
                    }}
                    disabled={found.item.soldOut}
                    className="rounded-full border-2 border-ink-900 px-4 py-2.5 text-sm font-bold transition hover:bg-ink-900 hover:text-white disabled:opacity-40"
                  >
                    Beli & checkout
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
