"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Stand } from "@/data/types";
import { findItemIn } from "./catalog";

export type CartLine = { id: string; qty: number; note?: string };

type CartState = {
  lines: CartLine[];
  open: boolean;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  setNote: (id: string, note: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      add: (id, qty = 1) =>
        set((s) => {
          const existing = s.lines.find((l) => l.id === id);
          if (existing)
            return {
              lines: s.lines.map((l) =>
                l.id === id ? { ...l, qty: Math.min(l.qty + qty, 99) } : l,
              ),
            };
          return { lines: [...s.lines, { id, qty }] };
        }),
      setQty: (id, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => l.id !== id)
              : s.lines.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 99) } : l)),
        })),
      setNote: (id, note) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.id === id ? { ...l, note } : l)),
        })),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
    }),
    {
      name: "ftm-cart",
      partialize: (s) => ({ lines: s.lines }),
    },
  ),
);

/** Baris keranjang lengkap dengan data menu & stand, dikelompokkan per stand. */
export function resolveCart(lines: CartLine[], stands: Stand[]) {
  const resolved = lines
    .map((l) => {
      const found = findItemIn(stands, l.id);
      return found ? { ...l, ...found } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const groups = new Map<string, typeof resolved>();
  for (const r of resolved) {
    const g = groups.get(r.stand.slug) ?? [];
    g.push(r);
    groups.set(r.stand.slug, g);
  }

  const subtotal = resolved.reduce((n, r) => n + r.item.price * r.qty, 0);
  const count = resolved.reduce((n, r) => n + r.qty, 0);
  return { resolved, groups: [...groups.values()], subtotal, count };
}
