"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bike,
  ChefHat,
  CircleCheck,
  ClipboardList,
  MessageCircle,
  PackageCheck,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useOrders, type Order } from "@/store/orders";
import { useCart } from "@/store/cart";
import { useToast } from "@/store/toast";
import { useHydrated } from "@/lib/useHydrated";
import { rupiah, cn } from "@/lib/format";
import { findItemIn, useSite, useStands } from "@/store/catalog";

const stages = [
  { icon: ClipboardList, title: "Pesanan terkirim", desc: "Pesanan masuk ke WhatsApp admin", at: 0 },
  { icon: CircleCheck, title: "Dikonfirmasi", desc: "Admin mengecek ketersediaan menu", at: 2 },
  { icon: ChefHat, title: "Sedang dimasak", desc: "Stand-stand menyiapkan pesananmu", at: 5 },
  { icon: Bike, title: "Dalam perjalanan", desc: "Kurir menuju alamatmu", at: 20 },
  { icon: PackageCheck, title: "Tiba", desc: "Selamat menikmati!", at: 40 },
];

function useNow(interval = 15_000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), interval);
    return () => clearInterval(t);
  }, [interval]);
  return now;
}

function stageIndex(order: Order, now: number) {
  const mins = (now - order.createdAt) / 60_000;
  let idx = 0;
  stages.forEach((s, i) => {
    if (mins >= s.at) idx = i;
  });
  return idx;
}

const fmtTime = (ts: number) =>
  new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(ts);

export function OrderTracker() {
  const hydrated = useHydrated();
  const params = useSearchParams();
  const router = useRouter();
  const { orders, removeOrder } = useOrders();
  const add = useCart((s) => s.add);
  const setCartOpen = useCart((s) => s.setOpen);
  const push = useToast((s) => s.push);
  const now = useNow();
  const site = useSite();
  const stands = useStands();
  const selectedId = params.get("id") ?? orders[0]?.id;
  const isNew = params.get("baru") === "1";
  const order = orders.find((o) => o.id === selectedId);

  if (!hydrated) return <div className="h-[50vh] animate-pulse rounded-3xl bg-ink-900/5" />;

  if (orders.length === 0) {
    return (
      <div className="rounded-[2.5rem] border-2 border-dashed border-ink-900/10 px-6 py-20 text-center">
        <p className="text-7xl">🧾</p>
        <h2 className="mt-4 font-display text-3xl font-bold">Belum ada pesanan</h2>
        <p className="mt-2 text-ink-500">Pesanan yang kamu buat dari perangkat ini akan muncul di sini.</p>
        <Link
          href="/stand"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-4 font-bold text-white transition hover:bg-brand-600"
        >
          Mulai pesan <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const reorder = (o: Order) => {
    let n = 0;
    for (const it of o.items) {
      if (findItemIn(stands, it.id)) {
        add(it.id, it.qty);
        n++;
      }
    }
    push({ title: `${n} menu ditambahkan lagi ke keranjang`, emoji: "🔁" });
    setCartOpen(true);
  };

  const current = order ? stageIndex(order, now) : 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      {/* Riwayat */}
      <aside className="space-y-3">
        <h2 className="text-xs font-extrabold tracking-[0.25em] text-ink-500 uppercase">Riwayat ({orders.length})</h2>
        {orders.map((o) => {
          const active = o.id === order?.id;
          return (
            <button
              key={o.id}
              onClick={() => router.replace(`/pesanan?id=${o.id}`, { scroll: false })}
              className={cn(
                "relative w-full rounded-2xl border-2 p-4 text-left transition",
                active ? "border-brand-500 bg-white shadow-lg" : "border-transparent bg-white/60 hover:bg-white",
              )}
            >
              <p className="font-mono text-sm font-bold">{o.id}</p>
              <p className="text-xs text-ink-500">
                {fmtTime(o.createdAt)} · {o.items.reduce((n, i) => n + i.qty, 0)} item
              </p>
              <p className="mt-1 font-extrabold text-brand-600">{rupiah(o.total)}</p>
            </button>
          );
        })}
      </aside>

      {/* Detail */}
      <AnimatePresence mode="wait">
        {order && (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {isNew && order.id === params.get("id") && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center gap-4 rounded-3xl bg-leaf-500 p-5 text-white"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="text-4xl"
                >
                  🎉
                </motion.span>
                <div>
                  <p className="font-display text-xl font-bold">Pesanan berhasil dibuat!</p>
                  <p className="text-sm text-white/90">
                    Pastikan pesan WhatsApp-nya sudah terkirim ke admin. Jika jendela WhatsApp tidak terbuka, tekan tombol “Kirim ulang ke WhatsApp”.
                  </p>
                </div>
              </motion.div>
            )}

            <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-ink-900/5 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-ink-500">No. pesanan</p>
                  <p className="font-mono text-2xl font-extrabold">{order.id}</p>
                  <p className="text-sm text-ink-500">{fmtTime(order.createdAt)} WIB · estimasi tiba {order.eta}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Halo admin, saya mau menanyakan pesanan *${order.id}* atas nama ${order.customer.name}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-leaf-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-leaf-600"
                  >
                    <MessageCircle className="h-4 w-4" /> Tanya admin
                  </a>
                  <button
                    onClick={() => reorder(order)}
                    className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
                  >
                    <RotateCcw className="h-4 w-4" /> Pesan lagi
                  </button>
                </div>
              </div>

              {/* Timeline */}
              <ol className="mt-8 grid gap-4 sm:grid-cols-5">
                {stages.map((s, i) => {
                  const done = i <= current;
                  return (
                    <li key={s.title} className="relative flex gap-3 sm:flex-col sm:items-center sm:text-center">
                      {i < stages.length - 1 && (
                        <span className="absolute top-12 left-6 h-[calc(100%-1.5rem)] w-0.5 bg-ink-900/10 sm:top-6 sm:left-[calc(50%+1.75rem)] sm:h-0.5 sm:w-[calc(100%-3.5rem)]">
                          <motion.span
                            className="block h-full w-full origin-top bg-brand-500 sm:origin-left"
                            initial={{ scale: 0 }}
                            animate={{ scale: i < current ? 1 : 0 }}
                            transition={{ delay: i * 0.25, duration: 0.5 }}
                          />
                        </span>
                      )}
                      <motion.span
                        initial={{ scale: 0.6 }}
                        animate={{ scale: i === current ? [1, 1.12, 1] : 1 }}
                        transition={i === current ? { repeat: Infinity, duration: 1.8 } : {}}
                        className={cn(
                          "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-colors",
                          done ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30" : "bg-cream-100 text-ink-500",
                        )}
                      >
                        <s.icon className="h-5 w-5" />
                      </motion.span>
                      <div>
                        <p className={cn("text-sm font-bold", !done && "text-ink-500")}>{s.title}</p>
                        <p className="text-xs text-ink-500">{s.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-6 rounded-xl bg-cream-100 p-3 text-xs text-ink-500">
                ℹ️ Progres di atas adalah perkiraan otomatis berdasarkan waktu pemesanan. Status resmi
                dikonfirmasi oleh admin melalui WhatsApp.
              </p>
            </div>

            {/* Struk */}
            <div className="relative rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-ink-900/5 sm:p-8">
              <h3 className="mb-4 font-display text-xl font-bold">Rincian pesanan</h3>
              <ul className="divide-y divide-dashed divide-ink-900/10">
                {order.items.map((it) => (
                  <li key={it.id} className="flex justify-between gap-4 py-3 text-sm">
                    <div>
                      <p className="font-bold">
                        {it.qty}× {it.name}
                      </p>
                      <p className="text-xs text-ink-500">
                        {it.stand} · Kios {it.standCode}
                        {it.note && <> · “{it.note}”</>}
                      </p>
                    </div>
                    <p className="font-bold">{rupiah(it.price * it.qty)}</p>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 border-t border-ink-900/10 pt-4 text-sm">
                <div className="flex justify-between"><dt className="text-ink-500">Subtotal</dt><dd>{rupiah(order.subtotal)}</dd></div>
                <div className="flex justify-between"><dt className="text-ink-500">Ongkir ({order.customer.zone})</dt><dd>{order.deliveryFee ? rupiah(order.deliveryFee) : "GRATIS"}</dd></div>
                <div className="flex justify-between"><dt className="text-ink-500">Biaya layanan</dt><dd>{rupiah(order.serviceFee)}</dd></div>
                <div className="flex justify-between pt-2 text-lg font-extrabold"><dt>Total</dt><dd className="text-brand-600">{rupiah(order.total)}</dd></div>
              </dl>
              <div className="mt-6 grid gap-4 rounded-2xl bg-cream-100 p-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold text-ink-500">Dikirim ke</p>
                  <p className="font-bold">{order.customer.name} · {order.customer.phone}</p>
                  <p>{order.customer.address}</p>
                  {order.customer.landmark && <p className="text-ink-500">Patokan: {order.customer.landmark}</p>}
                </div>
                <div>
                  <p className="text-xs font-bold text-ink-500">Pembayaran</p>
                  <p className="font-bold">{order.payment}</p>
                  {order.notes && <p className="text-ink-500">Catatan: {order.notes}</p>}
                </div>
              </div>
              <button
                onClick={() => {
                  removeOrder(order.id);
                  router.replace("/pesanan", { scroll: false });
                }}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-ink-500 hover:text-chili-500"
              >
                <Trash2 className="h-3.5 w-3.5" /> Hapus dari riwayat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
