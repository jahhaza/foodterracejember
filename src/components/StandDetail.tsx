"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Clock, Star, UtensilsCrossed } from "lucide-react";
import type { MenuType } from "@/data/types";
import { priceRange, useCatalog, useStands } from "@/store/catalog";
import { FoodImage } from "./FoodImage";
import { rupiah, cn } from "@/lib/format";
import { MenuItemRow } from "./MenuItemRow";
import { StandCard } from "./StandCard";

export function StandDetail({ slug }: { slug: string }) {
  const stands = useStands();
  const hydrated = useCatalog((s) => s.hydrated);
  const stand = stands.find((s) => s.slug === slug);
  const [tab, setTab] = useState<"semua" | MenuType>("semua");
  if (!stand) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 pt-32 text-center">
        {hydrated ? (
          <>
            <p className="text-7xl">🏪</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold">Stand tidak ditemukan</h1>
            <Link href="/stand" className="mt-6 rounded-full bg-brand-500 px-6 py-3 font-bold text-white">Lihat semua stand</Link>
          </>
        ) : (
          <div className="h-64 w-full animate-pulse rounded-3xl bg-ink-900/5" />
        )}
      </div>
    );
  }
  return <StandDetailView stand={stand} stands={stands} tab={tab} setTab={setTab} />;
}

function StandDetailView({
  stand,
  stands,
  tab,
  setTab,
}: {
  stand: import("@/data/types").Stand;
  stands: import("@/data/types").Stand[];
  tab: "semua" | MenuType;
  setTab: (t: "semua" | MenuType) => void;
}) {
  const slug = stand.slug;
  const { min, max } = priceRange(stand);
  const items = stand.menu.filter((i) => tab === "semua" || i.type === tab);
  const others = stands.filter((s) => s.slug !== slug).slice(0, 3);
  const counts = {
    semua: stand.menu.length,
    makanan: stand.menu.filter((i) => i.type === "makanan").length,
    minuman: stand.menu.filter((i) => i.type === "minuman").length,
  };

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] p-8 text-white sm:p-12">
          <motion.div initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.4 }} className="absolute inset-0">
            <FoodImage src={stand.cover?.replace(/w=\d+/, "w=1800")} alt={stand.name} emoji="" gradient={stand.gradient} className="absolute inset-0" eager />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
          <div className="relative">
            <Link
              href="/stand"
              className="inline-flex items-center gap-2 rounded-full bg-black/20 px-4 py-2 text-sm font-bold backdrop-blur transition hover:bg-black/35"
            >
              <ArrowLeft className="h-4 w-4" /> Semua stand
            </Link>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end">
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="grid h-28 w-28 shrink-0 place-items-center rounded-[2rem] bg-white/20 text-7xl shadow-2xl backdrop-blur"
              >
                {stand.emoji}
              </motion.span>
              <div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-bold tracking-widest uppercase opacity-80">
                  Kios {stand.code} · {stand.categories.join(" · ")}
                </motion.p>
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="font-display text-5xl leading-none font-extrabold drop-shadow sm:text-7xl"
                >
                  {stand.name}
                </motion.h1>
                <p className="mt-3 max-w-2xl text-lg text-white/90">{stand.description}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
              <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 backdrop-blur">
                <Star className="h-4 w-4 fill-white" /> {stand.rating} · {stand.reviews} ulasan
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 backdrop-blur">
                <Clock className="h-4 w-4" /> Siap {stand.prepTime}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 backdrop-blur">
                <UtensilsCrossed className="h-4 w-4" /> {rupiah(min)} – {rupiah(max)}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-3xl font-extrabold">Pricelist</h2>
          <div className="flex rounded-full bg-ink-900/5 p-1">
            {(["semua", "makanan", "minuman"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                disabled={counts[t] === 0}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm font-bold capitalize transition-colors disabled:opacity-40",
                  tab === t ? "text-white" : "text-ink-700",
                )}
              >
                {tab === t && <motion.span layoutId="detail-tab" className="absolute inset-0 rounded-full bg-ink-900" />}
                <span className="relative">
                  {t} ({counts[t]})
                </span>
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
              >
                <MenuItemRow item={item} stand={stand} variant="card" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-24">
        <h2 className="mb-8 font-display text-3xl font-extrabold">Stand lain di Food Terrace</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s, i) => (
            <StandCard key={s.slug} stand={s} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
