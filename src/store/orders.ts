"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  note?: string;
  stand: string;
  standCode: string;
};

export type Order = {
  id: string;
  createdAt: number;
  customer: {
    name: string;
    phone: string;
    address: string;
    zone: string;
    landmark?: string;
  };
  payment: string;
  notes?: string;
  promo?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  total: number;
  eta: string;
};

type OrdersState = {
  orders: Order[];
  addOrder: (o: Order) => void;
  removeOrder: (id: string) => void;
};

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (o) => set((s) => ({ orders: [o, ...s.orders].slice(0, 20) })),
      removeOrder: (id) => set((s) => ({ orders: s.orders.filter((o) => o.id !== id) })),
    }),
    { name: "ftm-orders" },
  ),
);

export function makeOrderId() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `FT-${ymd}-${rand}`;
}
