"use client";
import { create } from "zustand";

type ProductModalState = {
  id: string | null;
  show: (id: string) => void;
  close: () => void;
};

export const useProductModal = create<ProductModalState>()((set) => ({
  id: null,
  show: (id) => set({ id }),
  close: () => set({ id: null }),
}));
