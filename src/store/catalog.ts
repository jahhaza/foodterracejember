"use client";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { seedStands } from "@/data/stands";
import { seedPromos, seedSite } from "@/data/site";
import type { MenuItem, Promo, SiteSettings, Stand } from "@/data/types";

/**
 * Katalog (stand, menu, promo, pengaturan) yang bisa diedit dari panel admin.
 * Disimpan di localStorage browser. Server selalu merender data seed,
 * lalu browser memuat versi yang tersimpan setelah halaman tampil (lihat CatalogHydrator).
 */
type CatalogState = {
  stands: Stand[];
  promos: Promo[];
  site: SiteSettings;
  hydrated: boolean;
  // Stand
  upsertStand: (stand: Stand, originalSlug?: string) => void;
  deleteStand: (slug: string) => void;
  // Menu
  upsertItem: (standSlug: string, item: MenuItem) => void;
  deleteItem: (standSlug: string, itemId: string) => void;
  toggleItem: (standSlug: string, itemId: string, key: "soldOut" | "popular" | "spicy") => void;
  // Promo
  upsertPromo: (p: Promo) => void;
  deletePromo: (id: string) => void;
  // Pengaturan
  updateSite: (patch: Partial<SiteSettings>) => void;
  // Data
  replaceAll: (data: { stands: Stand[]; promos: Promo[]; site: SiteSettings }) => void;
  resetAll: () => void;
};

const mapStand = (stands: Stand[], slug: string, fn: (s: Stand) => Stand) =>
  stands.map((s) => (s.slug === slug ? fn(s) : s));

export const useCatalog = create<CatalogState>()(
  persist(
    (set) => ({
      stands: seedStands,
      promos: seedPromos,
      site: seedSite,
      hydrated: false,
      upsertStand: (stand, originalSlug) =>
        set((st) => {
          const key = originalSlug ?? stand.slug;
          const exists = st.stands.some((s) => s.slug === key);
          return {
            stands: exists
              ? st.stands.map((s) => (s.slug === key ? stand : s))
              : [...st.stands, stand],
          };
        }),
      deleteStand: (slug) => set((st) => ({ stands: st.stands.filter((s) => s.slug !== slug) })),
      upsertItem: (standSlug, item) =>
        set((st) => ({
          stands: mapStand(st.stands, standSlug, (s) => ({
            ...s,
            menu: s.menu.some((i) => i.id === item.id)
              ? s.menu.map((i) => (i.id === item.id ? item : i))
              : [...s.menu, item],
          })),
        })),
      deleteItem: (standSlug, itemId) =>
        set((st) => ({
          stands: mapStand(st.stands, standSlug, (s) => ({
            ...s,
            menu: s.menu.filter((i) => i.id !== itemId),
          })),
        })),
      toggleItem: (standSlug, itemId, key) =>
        set((st) => ({
          stands: mapStand(st.stands, standSlug, (s) => ({
            ...s,
            menu: s.menu.map((i) => (i.id === itemId ? { ...i, [key]: !i[key] } : i)),
          })),
        })),
      upsertPromo: (p) =>
        set((st) => ({
          promos: st.promos.some((x) => x.id === p.id)
            ? st.promos.map((x) => (x.id === p.id ? p : x))
            : [...st.promos, p],
        })),
      deletePromo: (id) => set((st) => ({ promos: st.promos.filter((p) => p.id !== id) })),
      updateSite: (patch) => set((st) => ({ site: { ...st.site, ...patch } })),
      replaceAll: (data) => set({ stands: data.stands, promos: data.promos, site: data.site }),
      resetAll: () => set({ stands: seedStands, promos: seedPromos, site: seedSite }),
    }),
    {
      name: "ftm-catalog",
      version: 1,
      skipHydration: true,
      storage: createJSONStorage(() => ({
        getItem: (k) => localStorage.getItem(k),
        setItem: (k, v) => {
          try {
            localStorage.setItem(k, v);
          } catch {
            // Kuota localStorage penuh (biasanya karena terlalu banyak gambar upload)
            window.dispatchEvent(new CustomEvent("ftm-storage-full"));
          }
        },
        removeItem: (k) => localStorage.removeItem(k),
      })),
      partialize: (s) => ({ stands: s.stands, promos: s.promos, site: s.site }),
      onRehydrateStorage: () => () => useCatalog.setState({ hydrated: true }),
    },
  ),
);

export const useStands = () => useCatalog((s) => s.stands);
export const useSite = () => useCatalog((s) => s.site);

export function findItemIn(stands: Stand[], id: string) {
  for (const stand of stands) {
    const item = stand.menu.find((i) => i.id === id);
    if (item) return { item, stand };
  }
  return undefined;
}

export function priceRange(stand: Stand) {
  if (stand.menu.length === 0) return { min: 0, max: 0 };
  const prices = stand.menu.map((i) => i.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function popularIn(stands: Stand[], limit = 8) {
  return stands
    .flatMap((stand) => stand.menu.filter((i) => i.popular && !i.soldOut).map((item) => ({ item, stand })))
    .slice(0, limit);
}

export const menuCount = (stands: Stand[]) => stands.reduce((n, s) => n + s.menu.length, 0);

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "stand";
