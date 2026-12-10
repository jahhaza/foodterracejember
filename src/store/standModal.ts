"use client";
import { create } from "zustand";

type StandModalState = {
  slug: string | null;
  show: (slug: string) => void;
  close: () => void;
};

export const useStandModal = create<StandModalState>()((set) => ({
  slug: null,
  show: (slug) => set({ slug }),
  close: () => set({ slug: null }),
}));
