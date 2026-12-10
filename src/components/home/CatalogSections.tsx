"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  ShoppingBag,
  Store,
} from "lucide-react";
import { allCategories, categoryEmoji } from "@/data/stands";
import { menuCount, useCatalog, useSite, useStands } from "@/store/catalog";
import { fmtHour, jakartaNow, openStatus } from "@/lib/hours";
import { waLink } from "@/lib/whatsapp";
import { rupiah, cn } from "@/lib/format";
import { StandCard } from "../StandCard";
import { MenuItemRow } from "../MenuItemRow";
import { FloorPlan } from "../FloorPlan";
import { SectionHeading } from "./SectionHeading";

/* ───────────── Promo & Event ───────────── */
export function Promos() {
  const promos = useCatalog((s) => s.promos).filter((p) => p.active);
  const scroller = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const scroll = (d: number) => scroller.current?.scrollBy({ left: d * 420, behavior: "smooth" });

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {}
    setCopied(code);
    setTimeout(() => setCopied(null), 1800);
  };

  if (promos.length === 0) return null;

  return (
    <section id="promo" className="scroll-mt-24 pt-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Promo & Event"
          title={<>Lagi ada yang <span className="text-brand-500">spesial</span> nih! 🎉</>}
          desc="Pakai kode promo saat checkout atau sebutkan ke admin via WhatsApp."
          action={
            <div className="flex gap-2">
              {[-1, 1].map((d) => (
                <button
                  key={d}
                  onClick={() => scroll(d)}
                  className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink-900 transition hover:bg-ink-900 hover:text-white"
                  aria-label={d < 0 ? "Sebelumnya" : "Berikutnya"}
                >
                  {d < 0 ? <ArrowLeft className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
                </button>
              ))}
            </div>
          }
        />
      </div>
      <div ref={scroller} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        {promos.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group relative h-[420px] w-[85vw] max-w-[400px] shrink-0 snap-start overflow-hidden rounded-[2rem] text-white shadow-xl"
          >
            <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <span className="absolute top-5 left-5 rotate-[-3deg] rounded-xl bg-brand-500 px-3 py-1.5 text-xs font-extrabold tracking-widest shadow-lg">
              {p.badge}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-brand-200">
                <Calendar className="h-3.5 w-3.5" /> {p.period}
              </p>
              <h3 className="font-display text-2xl leading-tight font-extrabold">{p.title}</h3>
              <p className="mt-2 text-sm text-white/80">{p.desc}</p>
              {p.code && (
                <button
                  onClick={() => copy(p.code!)}
                  className="mt-4 flex w-full items-center justify-between rounded-2xl border-2 border-dashed border-white/40 bg-white/10 px-4 py-3 backdrop-blur transition hover:bg-white/20"
                >
                  <span className="font-mono text-sm font-bold tracking-widest">{p.code}</span>
                  <span className="flex items-center gap-1 text-xs font-bold">
                    {copied === p.code ? <><Check className="h-4 w-4" /> Tersalin</> : <><Copy className="h-4 w-4" /> Salin kode</>}
                  </span>
                </button>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Showcase produk + kategori ───────────── */
export function Showcase() {
  const stands = useStands();
  const [cat, setCat] = useState<string>("Terlaris");
  const tabs = ["Terlaris", ...allCategories.filter((c) => stands.some((s) => s.categories.includes(c)))];

  const items = useMemo(() => {
    const all = stands.flatMap((stand) => stand.menu.map((item) => ({ item, stand })));
    if (cat === "Terlaris") return all.filter((x) => x.item.popular).slice(0, 8);
    if (cat === "Minuman" || cat === "Kopi")
      return all.filter((x) => x.stand.categories.includes(cat) || (cat === "Minuman" && x.item.type === "minuman")).slice(0, 8);
    return all.filter((x) => x.stand.categories.includes(cat)).slice(0, 8);
  }, [stands, cat]);

  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Produk unggulan"
        title={<>Mau makan <span className="text-brand-500">apa hari ini?</span></>}
        desc="Pilih kategori, lalu klik produk untuk melihat deskripsi lengkap dan memesannya."
        action={
          <Link href="/stand" className="group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink-900 px-6 py-3 font-bold transition hover:bg-ink-900 hover:text-white">
            Semua {menuCount(stands)} menu <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        }
      />
      <div className="no-scrollbar -mx-6 mb-8 flex gap-2 overflow-x-auto px-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setCat(t)}
            className={cn(
              "relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold transition-colors",
              cat === t ? "border-transparent text-white" : "border-ink-900/10 bg-white text-ink-700 hover:border-brand-300",
            )}
          >
            {cat === t && <motion.span layoutId="showcase-tab" className="absolute inset-0 rounded-full bg-ink-900" />}
            <span className="relative">{t === "Terlaris" ? "🔥 Terlaris" : `${categoryEmoji[t] ?? "🍽️"} ${t}`}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {items.map(({ item, stand }, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.03 }}
            >
              <MenuItemRow item={item} stand={stand} variant="card" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ───────────── Stand ───────────── */
export function FeaturedStands() {
  const stands = useStands();
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Tenant kami"
        title={<>Kenalan dengan <span className="text-brand-500">dapur-dapur</span> kami</>}
        desc="Klik stand untuk melihat daftar makanan, minuman, dan harganya."
        action={
          <Link href="/stand" className="group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink-900 px-6 py-3 font-bold transition hover:bg-ink-900 hover:text-white">
            Semua stand <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        }
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stands.slice(0, 6).map((s, i) => (
          <StandCard key={s.slug} stand={s} index={i} />
        ))}
      </div>
    </section>
  );
}

export function FloorPlanSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Denah interaktif"
        title={<>Temukan stand <span className="text-brand-500">sebelum datang</span></>}
        desc="Arahkan kursor ke kios untuk mengintip, klik untuk membuka pricelist lengkap."
      />
      <FloorPlan />
    </section>
  );
}

/* ───────────── Alur pesan → WhatsApp ───────────── */
export function WhatsAppFlow() {
  const stands = useStands();
  const site = useSite();
  const sample = stands.flatMap((s) => s.menu.filter((i) => i.popular).slice(0, 1).map((item) => ({ item, stand: s }))).slice(0, 3);
  const total = sample.reduce((n, x) => n + x.item.price, 0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((v) => (v + 1) % 4), 2600);
    return () => clearInterval(t);
  }, []);

  const steps = [
    { icon: Store, title: "Pilih menu dari stand mana saja", desc: "Lihat foto, deskripsi & harga, lalu tambahkan ke keranjang." },
    { icon: ShoppingBag, title: "Isi alamat & pilih pembayaran", desc: "Ongkir dihitung otomatis sesuai zona pengantaran." },
    { icon: MessageCircle, title: "Template WhatsApp otomatis", desc: "Semua pesanan langsung tersusun rapi. Tidak perlu ngetik satu-satu!" },
    { icon: CheckCheck, title: "Admin konfirmasi & antar", desc: "Pesanan diproses dan diantar hangat ke pintumu." },
  ];

  return (
    <section className="pt-28">
      <div className="relative overflow-hidden bg-ink-900 py-24 text-white">
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-leaf-500/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              light
              eyebrow="Pesan antar lewat WhatsApp"
              title={<>Pesan sekali klik, <span className="text-brand-400">langsung jadi chat.</span></>}
            />
            <ol className="-mt-4 space-y-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <button
                    onClick={() => setStep(i)}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-3xl p-4 text-left transition",
                      step === i ? "bg-white/10 ring-1 ring-white/15" : "opacity-60 hover:opacity-100",
                    )}
                  >
                    <span className={cn("grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition", step === i ? "bg-brand-500" : "bg-white/10")}>
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-bold">{s.title}</span>
                      <span className="text-sm text-white/70">{s.desc}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <Link href="/stand" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-bold shadow-xl shadow-brand-500/30 transition hover:-translate-y-1 hover:bg-brand-600">
              Coba pesan sekarang <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mockup HP */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 60 }}
            className="mx-auto w-full max-w-[340px]"
          >
            <div className="rounded-[3rem] border-[10px] border-ink-700 bg-ink-700 shadow-2xl shadow-black/50">
              <div className="overflow-hidden rounded-[2.3rem] bg-[#efeae2]">
                <div className="flex items-center gap-3 bg-[#075e54] px-4 pt-8 pb-3 text-white">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-sm font-extrabold">FT</span>
                  <div>
                    <p className="text-sm font-bold">Admin {site.name}</p>
                    <p className="text-[11px] text-white/70">online</p>
                  </div>
                </div>
                <div className="h-[440px] space-y-2 overflow-hidden p-3 text-[12px] leading-snug text-ink-900">
                  <AnimatePresence>
                    {step >= 2 && (
                      <motion.div
                        key="msg"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-2.5 shadow-sm"
                      >
                        <p>Halo admin <b>{site.name}</b> 👋</p>
                        <p>Saya mau pesan antar ya:</p>
                        <p className="mt-1">🧾 No: <b>FT-261210-A7XK</b></p>
                        <p className="text-ink-500">━━━━━━━━━━━━</p>
                        {sample.map(({ item, stand }) => (
                          <div key={item.id} className="mt-1">
                            <p>🏪 <b>{stand.name}</b></p>
                            <p>• 1x {item.name} = {rupiah(item.price)}</p>
                          </div>
                        ))}
                        <p className="text-ink-500">━━━━━━━━━━━━</p>
                        <p><b>TOTAL: {rupiah(total + 7000)}</b></p>
                        <p>📍 Jl. Kalimantan No. 10, Sumbersari</p>
                        <p>💳 QRIS</p>
                        <p className="mt-1 text-right text-[10px] text-ink-500">19.42 ✓✓</p>
                      </motion.div>
                    )}
                    {step >= 3 && (
                      <motion.div
                        key="reply"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="max-w-[80%] rounded-xl rounded-tl-sm bg-white p-2.5 shadow-sm"
                      >
                        <p>Siap kak! Pesanan sudah kami terima & sedang disiapkan 🔥 Estimasi tiba 20 menit ya 🛵</p>
                        <p className="mt-1 text-right text-[10px] text-ink-500">19.43</p>
                      </motion.div>
                    )}
                    {step < 2 && (
                      <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-full place-items-center text-center text-ink-500">
                        <div>
                          <p className="text-4xl">{step === 0 ? "🛒" : "📝"}</p>
                          <p className="mt-2 font-semibold">{step === 0 ? "Memilih menu…" : "Mengisi alamat…"}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Jam operasional & lokasi ───────────── */
export function HoursLocation() {
  const site = useSite();
  const [today, setToday] = useState<number | null>(null);
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);
  useEffect(() => {
    setToday(jakartaNow().day);
    setStatus(openStatus(site.schedule));
  }, [site.schedule]);

  // tampilkan Senin → Minggu
  const order = [1, 2, 3, 4, 5, 6, 0];

  return (
    <section id="lokasi" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-28">
      <SectionHeading eyebrow="Jam buka & lokasi" title={<>Yuk, <span className="text-brand-500">mampir!</span></>} />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-ink-900/5 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-2xl font-bold">
              <Clock className="h-6 w-6 text-brand-500" /> Jam Operasional
            </h3>
            {status && (
              <span className={cn("rounded-full px-3 py-1 text-xs font-extrabold", status.isOpen ? "bg-leaf-500 text-white" : "bg-chili-500 text-white")}>
                {status.isOpen ? "BUKA SEKARANG" : "TUTUP"}
              </span>
            )}
          </div>
          <ul className="space-y-1">
            {order.map((d) => {
              const s = site.schedule[d];
              const isToday = today === d;
              return (
                <li
                  key={d}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm",
                    isToday ? "bg-brand-500 font-bold text-white shadow-lg shadow-brand-500/20" : "odd:bg-cream-100",
                  )}
                >
                  <span>
                    {s.day}
                    {isToday && <span className="ml-2 rounded-full bg-white/25 px-2 py-0.5 text-[10px]">HARI INI</span>}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {s.closed ? "Tutup" : `${fmtHour(s.open)} – ${fmtHour(s.close)} WIB`}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 space-y-3 border-t border-ink-900/5 pt-6 text-sm">
            <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-brand-500" /> {site.address}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 font-bold text-white transition hover:bg-brand-600"
              >
                <Navigation className="h-4 w-4" /> Petunjuk arah
              </a>
              <a
                href={waLink(site.whatsapp)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-leaf-500 px-5 py-3 font-bold text-leaf-600 transition hover:bg-leaf-500 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> Chat admin
              </a>
            </div>
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-ink-900/5">
          <iframe
            title="Peta lokasi Food Terrace Mastrip Jember"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-xl backdrop-blur">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold">{site.name}</p>
              <p className="text-xs text-ink-500">{site.alias}, Jember</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
