"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { LayoutGrid, Map, Search, UtensilsCrossed, X } from "lucide-react";
import { allCategories, categoryEmoji, type StandCategory } from "@/data/stands";
import type { Stand } from "@/data/types";
import { priceRange, useStands } from "@/store/catalog";
import { cn } from "@/lib/format";
import { StandCard } from "./StandCard";
import { FloorPlan } from "./FloorPlan";
import { MenuItemRow } from "./MenuItemRow";

type Sort = "rekomendasi" | "rating" | "termurah";

export function StandExplorer() {
  const stands = useStands();
  const params = useSearchParams();
  const router = useRouter();
  const initialCat = params.get("kategori") as StandCategory | null;
  const [cat, setCat] = useState<StandCategory | null>(
    initialCat && allCategories.includes(initialCat) ? initialCat : null,
  );
  const [q, setQ] = useState("");
  const [view, setView] = useState<"grid" | "produk" | "denah">(params.get("lihat") === "produk" ? "produk" : "grid");
  const [sort, setSort] = useState<Sort>("rekomendasi");

  const query = q.trim().toLowerCase();

  const matches = useMemo(() => {
    return (s: Stand) => {
      if (cat && !s.categories.includes(cat)) return false;
      if (!query) return true;
      return (
        s.name.toLowerCase().includes(query) ||
        s.tagline.toLowerCase().includes(query) ||
        s.menu.some((m) => m.name.toLowerCase().includes(query))
      );
    };
  }, [cat, query]);

  const filtered = useMemo(() => {
    const list = stands.filter(matches);
    if (sort === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    if (sort === "termurah") return [...list].sort((a, b) => priceRange(a).min - priceRange(b).min);
    return list;
  }, [matches, sort, stands]);

  const menuHits = useMemo(() => {
    if (!query) return [];
    return stands
      .filter((s) => !cat || s.categories.includes(cat))
      .flatMap((stand) =>
        stand.menu
          .filter((m) => m.name.toLowerCase().includes(query) || m.desc.toLowerCase().includes(query))
          .map((item) => ({ item, stand })),
      )
      .slice(0, 12);
  }, [query, cat, stands]);

  const allProducts = useMemo(() => {
    const list = stands
      .filter((s) => !cat || s.categories.includes(cat))
      .flatMap((stand) =>
        stand.menu
          .filter((m) => !query || m.name.toLowerCase().includes(query) || m.desc.toLowerCase().includes(query))
          .map((item) => ({ item, stand })),
      );
    if (sort === "termurah") return [...list].sort((a, b) => a.item.price - b.item.price);
    if (sort === "rating") return [...list].sort((a, b) => b.stand.rating - a.stand.rating);
    return list;
  }, [stands, cat, query, sort]);

  const pickCat = (c: StandCategory | null) => {
    setCat(c);
    const url = c ? `/stand?kategori=${encodeURIComponent(c)}` : "/stand";
    router.replace(url, { scroll: false });
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-20 z-30 -mx-6 mb-8 border-b border-ink-900/5 bg-cream-50/85 px-6 py-4 backdrop-blur-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-ink-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari stand atau menu… (mis. bakso, kopi, udang)"
              className="w-full rounded-full border border-ink-900/10 bg-white py-3.5 pr-12 pl-12 font-medium shadow-sm transition outline-none placeholder:text-ink-500/70 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                className="absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full hover:bg-cream-200"
                aria-label="Hapus pencarian"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div className="flex gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-full border border-ink-900/10 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-brand-400"
              aria-label="Urutkan"
            >
              <option value="rekomendasi">Rekomendasi</option>
              <option value="rating">Rating tertinggi</option>
              <option value="termurah">Harga termurah</option>
            </select>
            <div className="flex rounded-full bg-ink-900/5 p-1">
              {(
                [
                  ["grid", LayoutGrid, "Stand"],
                  ["produk", UtensilsCrossed, "Produk"],
                  ["denah", Map, "Denah"],
                ] as const
              ).map(([v, Icon, label]) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-colors sm:px-4",
                    view === v ? "text-white" : "text-ink-700",
                  )}
                >
                  {view === v && (
                    <motion.span layoutId="view-toggle" className="absolute inset-0 rounded-full bg-ink-900" />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          <LayoutGroup id="cats">
            {[null, ...allCategories].map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c ?? "all"}
                  onClick={() => pickCat(c)}
                  className={cn(
                    "relative shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                    active ? "border-transparent text-white" : "border-ink-900/10 bg-white text-ink-700 hover:border-brand-300",
                  )}
                >
                  {active && (
                    <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-brand-500" />
                  )}
                  <span className="relative">
                    {c ? `${categoryEmoji[c]} ${c}` : "✨ Semua"}
                  </span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>
      </div>

      {/* Menu hits */}
      <AnimatePresence>
        {menuHits.length > 0 && view !== "produk" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-10 overflow-hidden"
          >
            <h2 className="mb-3 font-display text-2xl font-bold">
              Menu yang cocok dengan “{q}”
            </h2>
            <div className="grid gap-1 rounded-3xl border border-ink-900/5 bg-white p-2 md:grid-cols-2">
              {menuHits.map(({ item, stand }) => (
                <div key={item.id}>
                  <MenuItemRow item={item} stand={stand} />
                  <p className="-mt-2 pb-2 pl-[5.25rem] text-[11px] font-semibold text-ink-500">
                    di {stand.name} · Kios {stand.code}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mb-5 text-sm font-semibold text-ink-500">
        {view === "produk" ? (
          <>Menampilkan <b className="text-ink-900">{allProducts.length}</b> produk</>
        ) : (
          <>Menampilkan <b className="text-ink-900">{filtered.length}</b> dari {stands.length} stand</>
        )}
      </p>

      <AnimatePresence mode="wait">
        {view === "denah" ? (
          <motion.div
            key="denah"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <FloorPlan highlight={matches} />
          </motion.div>
        ) : view === "produk" ? (
          <motion.div
            key="produk"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {allProducts.map(({ item, stand }) => (
                <motion.div key={item.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                  <MenuItemRow item={item} stand={stand} variant="card" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rounded-3xl border-2 border-dashed border-ink-900/10 py-20 text-center"
          >
            <p className="text-6xl">🔍</p>
            <p className="mt-4 font-display text-2xl font-bold">Stand tidak ditemukan</p>
            <p className="text-ink-500">Coba kata kunci lain atau pilih kategori “Semua”.</p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((s, i) => (
                <StandCard key={s.slug} stand={s} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
