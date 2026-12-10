"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bike,
  Check,
  Info,
  MapPin,
  MessageCircle,
  Receipt,
  StickyNote,
  Trash2,
  Wallet,
} from "lucide-react";
import { useCart, resolveCart } from "@/store/cart";
import { useOrders, makeOrderId, type Order } from "@/store/orders";
import { useHydrated } from "@/lib/useHydrated";
import { openStatus } from "@/lib/hours";
import { rupiah, cn } from "@/lib/format";
import { paymentMethods } from "@/data/site";
import { popularIn, useCatalog, useSite, useStands } from "@/store/catalog";
import { orderMessage, waLink } from "@/lib/whatsapp";
import { QtyStepper } from "./QtyStepper";
import { MenuItemRow } from "./MenuItemRow";
import { FoodImage } from "./FoodImage";

type Form = {
  name: string;
  phone: string;
  address: string;
  landmark: string;
  zone: string;
  payment: string;
  notes: string;
  promo: string;
};

const empty: Form = {
  name: "",
  phone: "",
  address: "",
  landmark: "",
  zone: "",
  payment: "cod",
  notes: "",
  promo: "",
};

export function Checkout() {
  const hydrated = useHydrated();
  const router = useRouter();
  const { lines, setQty, setNote, remove, clear } = useCart();
  const addOrder = useOrders((s) => s.addOrder);
  const stands = useStands();
  const site = useSite();
  const promos = useCatalog((s) => s.promos);
  const { zones: deliveryZones, freeDeliveryMin: FREE_DELIVERY_MIN, serviceFee: SERVICE_FEE } = site;
  const { groups, subtotal, count, resolved } = resolveCart(lines, stands);
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [noteOpen, setNoteOpen] = useState<string | null>(null);
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);

  useEffect(() => {
    setStatus(openStatus(useCatalog.getState().site.schedule));
    const saved = localStorage.getItem("ftm-customer");
    if (saved) {
      try {
        setForm((f) => ({ ...f, ...JSON.parse(saved) }));
      } catch {}
    }
  }, []);

  const zone = deliveryZones.find((z) => z.id === form.zone);
  const free = subtotal >= FREE_DELIVERY_MIN;
  const deliveryFee = zone ? (free ? 0 : zone.fee) : 0;
  const total = subtotal + deliveryFee + (count > 0 ? SERVICE_FEE : 0);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (form.name.trim().length < 2) e.name = "Nama wajib diisi";
    if (!/^(\+62|62|0)8\d{7,12}$/.test(form.phone.replace(/[\s-]/g, "")))
      e.phone = "Nomor WhatsApp tidak valid (contoh: 081234567890)";
    if (form.address.trim().length < 10) e.address = "Tulis alamat lengkap (min. 10 karakter)";
    if (!form.zone) e.zone = "Pilih zona pengantaran";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) {
      document.getElementById("form-pengiriman")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const pay = paymentMethods.find((p) => p.id === form.payment)!;
    const order: Order = {
      id: makeOrderId(),
      createdAt: Date.now(),
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        zone: zone!.name,
        landmark: form.landmark.trim() || undefined,
      },
      payment: pay.name,
      notes: form.notes.trim() || undefined,
      promo: form.promo.trim().toUpperCase() || undefined,
      items: resolved.map((r) => ({
        id: r.id,
        name: r.item.name,
        price: r.item.price,
        qty: r.qty,
        note: r.note,
        stand: r.stand.name,
        standCode: r.stand.code,
      })),
      subtotal,
      deliveryFee,
      serviceFee: SERVICE_FEE,
      total,
      eta: zone!.eta,
    };
    localStorage.setItem(
      "ftm-customer",
      JSON.stringify({ name: form.name, phone: form.phone, address: form.address, landmark: form.landmark, zone: form.zone }),
    );
    addOrder(order);
    window.open(waLink(site.whatsapp, orderMessage(order, site)), "_blank");
    clear();
    router.push(`/pesanan?id=${order.id}&baru=1`);
  };

  if (!hydrated) {
    return <div className="h-[60vh] animate-pulse rounded-3xl bg-ink-900/5" />;
  }

  if (count === 0) {
    return (
      <div>
        <div className="rounded-[2.5rem] border-2 border-dashed border-ink-900/10 px-6 py-16 text-center">
          <motion.p
            className="text-7xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            🛵
          </motion.p>
          <h2 className="mt-4 font-display text-3xl font-bold">Belum ada yang mau diantar</h2>
          <p className="mx-auto mt-2 max-w-md text-ink-500">
            Tambahkan menu dari stand mana pun. Coba pilihan terlaris di bawah, atau jelajahi semua stand.
          </p>
          <Link
            href="/stand"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-4 font-bold text-white transition hover:bg-brand-600"
          >
            Jelajahi Stand <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <h3 className="mt-14 mb-6 font-display text-2xl font-bold">Langsung tambah yang terlaris 🔥</h3>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularIn(stands, 8).map(({ item, stand }) => (
            <MenuItemRow key={item.id} item={item} stand={stand} variant="card" />
          ))}
        </div>
      </div>
    );
  }

  const inputCls = (err?: string) =>
    cn(
      "w-full rounded-2xl border bg-white px-4 py-3.5 font-medium outline-none transition placeholder:text-ink-500/60 focus:ring-4",
      err ? "border-chili-500 focus:ring-chili-500/15" : "border-ink-900/10 focus:border-brand-400 focus:ring-brand-500/15",
    );

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-8">
        {status && !status.isOpen && (
          <div className="flex gap-3 rounded-2xl bg-turmeric-400/15 p-4 text-sm font-semibold text-ink-800">
            <Info className="h-5 w-5 shrink-0 text-turmeric-400" />
            Food Terrace sedang tutup. Pesananmu tetap bisa dikirim dan akan diproses saat buka ({status.label.toLowerCase()}).
          </div>
        )}

        {/* 1. Pesanan */}
        <Step n={1} title="Cek pesananmu" icon={Receipt}>
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {groups.map((group) => (
                <motion.div
                  key={group[0].stand.slug}
                  layout
                  exit={{ opacity: 0, x: -30 }}
                  className="overflow-hidden rounded-3xl border border-ink-900/5 bg-white"
                >
                  <div className={cn("flex items-center gap-3 bg-gradient-to-r px-5 py-3 text-white", group[0].stand.gradient)}>
                    <span className="text-xl">{group[0].stand.emoji}</span>
                    <p className="font-bold">{group[0].stand.name}</p>
                    <span className="ml-auto rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold">
                      Kios {group[0].stand.code}
                    </span>
                  </div>
                  <ul className="divide-y divide-ink-900/5 px-5">
                    <AnimatePresence initial={false}>
                      {group.map((line) => (
                        <motion.li key={line.id} layout exit={{ opacity: 0, height: 0 }} className="py-4">
                          <div className="flex flex-wrap items-center gap-3">
                            <FoodImage src={line.item.image} alt={line.item.name} emoji={line.item.emoji} gradient={line.stand.gradient} emojiSize="text-2xl" className="h-14 w-14 shrink-0 rounded-2xl" />
                            <div className="min-w-0 flex-1">
                              <p className="font-bold">{line.item.name}</p>
                              <p className="text-sm text-ink-500">{rupiah(line.item.price)} / porsi</p>
                            </div>
                            <QtyStepper value={line.qty} onChange={(q) => setQty(line.id, q)} />
                            <p className="w-24 text-right font-extrabold">{rupiah(line.item.price * line.qty)}</p>
                            <button
                              onClick={() => remove(line.id)}
                              className="grid h-9 w-9 place-items-center rounded-full text-ink-500 transition hover:bg-chili-500/10 hover:text-chili-500"
                              aria-label={`Hapus ${line.item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          {noteOpen === line.id || line.note ? (
                            <input
                              autoFocus={noteOpen === line.id}
                              value={line.note ?? ""}
                              onChange={(e) => setNote(line.id, e.target.value)}
                              onBlur={() => setNoteOpen(null)}
                              placeholder="mis. level 5, tanpa bawang, sambal dipisah"
                              className="mt-3 w-full rounded-xl border border-ink-900/10 bg-cream-50 px-3 py-2 text-sm outline-none focus:border-brand-400"
                            />
                          ) : (
                            <button
                              onClick={() => setNoteOpen(line.id)}
                              className="mt-2 flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline"
                            >
                              <StickyNote className="h-3.5 w-3.5" /> Tambah catatan
                            </button>
                          )}
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </motion.div>
              ))}
            </AnimatePresence>
            <Link href="/stand" className="inline-flex items-center gap-1 text-sm font-bold text-brand-600 hover:underline">
              + Tambah menu dari stand lain
            </Link>
          </div>
        </Step>

        {/* 2. Pengiriman */}
        <Step n={2} title="Antar ke mana?" icon={MapPin} id="form-pengiriman">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama penerima" error={errors.name}>
              <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Nama lengkap" className={inputCls(errors.name)} autoComplete="name" />
            </Field>
            <Field label="No. WhatsApp" error={errors.phone}>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="08xxxxxxxxxx" inputMode="tel" className={inputCls(errors.phone)} autoComplete="tel" />
            </Field>
            <Field label="Alamat lengkap" error={errors.address} className="sm:col-span-2">
              <textarea value={form.address} onChange={(e) => set("address", e.target.value)} rows={3} placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan" className={inputCls(errors.address)} autoComplete="street-address" />
            </Field>
            <Field label="Patokan (opsional)" className="sm:col-span-2">
              <input value={form.landmark} onChange={(e) => set("landmark", e.target.value)} placeholder="mis. depan masjid, pagar hijau, kos putri…" className={inputCls()} />
            </Field>
          </div>
          <p className="mt-6 mb-3 text-sm font-bold">
            Zona pengantaran {errors.zone && <span className="font-semibold text-chili-500">· {errors.zone}</span>}
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {deliveryZones.map((z) => {
              const active = form.zone === z.id;
              return (
                <motion.button
                  key={z.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => set("zone", z.id)}
                  className={cn(
                    "relative rounded-2xl border-2 p-4 text-left transition",
                    active ? "border-brand-500 bg-brand-50" : "border-ink-900/5 bg-white hover:border-brand-200",
                  )}
                >
                  {active && (
                    <motion.span layoutId="zone-check" className="absolute top-3 right-3 grid h-6 w-6 place-items-center rounded-full bg-brand-500 text-white">
                      <Check className="h-3.5 w-3.5" />
                    </motion.span>
                  )}
                  <p className="font-bold">{z.name}</p>
                  <p className="text-xs text-ink-500">{z.eta}</p>
                  <p className={cn("mt-2 text-sm font-extrabold", free ? "text-leaf-600" : "text-brand-600")}>
                    {free ? <><s className="font-semibold text-ink-500">{rupiah(z.fee)}</s> Gratis</> : rupiah(z.fee)}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </Step>

        {/* 3. Pembayaran */}
        <Step n={3} title="Pembayaran" icon={Wallet}>
          <div className="grid gap-3 sm:grid-cols-3">
            {paymentMethods.map((p) => {
              const active = form.payment === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => set("payment", p.id)}
                  className={cn(
                    "rounded-2xl border-2 p-4 text-left transition",
                    active ? "border-ink-900 bg-ink-900 text-white" : "border-ink-900/5 bg-white hover:border-ink-900/20",
                  )}
                >
                  <p className="font-bold">{p.name}</p>
                  <p className={cn("text-xs", active ? "text-cream-200/70" : "text-ink-500")}>{p.desc}</p>
                </button>
              );
            })}
          </div>
          <Field label="Kode promo (opsional)" className="mt-5">
            <input
              value={form.promo}
              onChange={(e) => set("promo", e.target.value.toUpperCase())}
              placeholder="mis. TERASKENYANG"
              className={cn(inputCls(), "font-mono tracking-widest uppercase")}
            />
            {form.promo && (
              <span className={cn("mt-1 block text-xs font-semibold", promos.some((p) => p.active && p.code === form.promo.trim()) ? "text-leaf-600" : "text-ink-500")}>
                {promos.some((p) => p.active && p.code === form.promo.trim())
                  ? "✓ Kode valid. Potongan dihitung admin saat konfirmasi."
                  : "Kode akan dicek oleh admin."}
              </span>
            )}
          </Field>
          <Field label="Catatan untuk kurir / admin (opsional)" className="mt-5">
            <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={2} placeholder="mis. tolong telepon kalau sudah sampai" className={inputCls()} />
          </Field>
        </Step>
      </div>

      {/* Ringkasan */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-[2rem] bg-ink-900 text-cream-100 shadow-2xl">
          <div className="relative p-6">
            <div className="grain pointer-events-none absolute inset-0" />
            <h3 className="font-display text-2xl font-bold">Ringkasan</h3>
            <p className="text-sm text-cream-200/60">{count} item · {groups.length} stand</p>
            <dl className="mt-6 space-y-3 text-sm">
              <Row label="Subtotal" value={rupiah(subtotal)} />
              <Row
                label={`Ongkir${zone ? ` (${zone.name})` : ""}`}
                value={!zone ? "Pilih zona" : free ? "GRATIS 🎉" : rupiah(deliveryFee)}
                highlight={free && !!zone}
              />
              <Row label="Biaya layanan" value={rupiah(SERVICE_FEE)} />
            </dl>
            {!free && (
              <p className="mt-4 rounded-xl bg-white/5 p-3 text-xs text-cream-200/80">
                Belanja {rupiah(FREE_DELIVERY_MIN - subtotal)} lagi untuk <b className="text-brand-300">gratis ongkir</b>.
              </p>
            )}
            <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
              <span className="text-sm text-cream-200/60">Total bayar</span>
              <motion.span key={total} initial={{ scale: 1.15, color: "#ffa271" }} animate={{ scale: 1, color: "#fdf6e9" }} className="font-display text-3xl font-extrabold">
                {rupiah(total)}
              </motion.span>
            </div>
            {zone && (
              <p className="mt-2 flex items-center gap-1.5 text-xs text-cream-200/60">
                <Bike className="h-3.5 w-3.5" /> Estimasi tiba {zone.eta} setelah dikonfirmasi
              </p>
            )}
          </div>
          <button
            onClick={submit}
            className="group flex w-full items-center justify-center gap-2 bg-brand-500 py-5 text-lg font-bold text-white transition hover:bg-brand-600"
          >
            <MessageCircle className="h-5 w-5" /> Pesan via WhatsApp
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </button>
        </div>
        <p className="mt-3 px-2 text-center text-xs text-ink-500">
          Pesanan dikirim ke WhatsApp admin Food Terrace untuk dikonfirmasi. Pembayaran dilakukan setelah konfirmasi.
        </p>
      </aside>
    </div>
  );
}

function Step({
  n,
  title,
  icon: Icon,
  id,
  children,
}: {
  n: number;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: n * 0.08 }}
      className="scroll-mt-32"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-500 font-display text-lg font-extrabold text-white">
          {n}
        </span>
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        <Icon className="h-5 w-5 text-ink-500" />
      </div>
      {children}
    </motion.section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-sm font-bold">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 block text-xs font-semibold text-chili-500"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className="text-cream-200/70">{label}</dt>
      <dd className={cn("font-bold", highlight && "text-leaf-500")}>{value}</dd>
    </div>
  );
}
