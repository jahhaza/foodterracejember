"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  ChefHat,
  Clock,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import { allCategories, categoryEmoji, popularItems, stands } from "@/data/stands";
import { site } from "@/data/site";
import { StandCard } from "../StandCard";
import { MenuItemRow } from "../MenuItemRow";
import { FloorPlan } from "../FloorPlan";

export function SectionHeading({
  eyebrow,
  title,
  desc,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl"
      >
        <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-brand-600 uppercase">{eyebrow}</p>
        <h2 className="font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">{title}</h2>
        {desc && <p className="mt-4 text-lg text-ink-500">{desc}</p>}
      </motion.div>
      {action}
    </div>
  );
}

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-24">
      <SectionHeading
        eyebrow="Mau makan apa hari ini?"
        title={<>Pilih berdasarkan <span className="text-brand-500">selera</span></>}
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {allCategories.map((c, i) => {
          const n = stands.filter((s) => s.categories.includes(c)).length;
          return (
            <motion.div
              key={c}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                href={`/stand?kategori=${encodeURIComponent(c)}`}
                className="group flex items-center gap-4 rounded-3xl border border-ink-900/5 bg-white p-4 transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-cream-100 text-3xl transition duration-300 group-hover:scale-110 group-hover:-rotate-12 group-hover:bg-brand-100">
                  {categoryEmoji[c]}
                </span>
                <span>
                  <span className="block font-bold">{c}</span>
                  <span className="text-xs text-ink-500">{n} stand</span>
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function FeaturedStands() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Stand pilihan"
        title={<>Kenalan dengan <span className="text-brand-500">dapur-dapur</span> kami</>}
        desc="Klik stand mana pun untuk melihat daftar makanan, minuman, dan harganya."
        action={
          <Link
            href="/stand"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-ink-900 px-6 py-3 font-bold transition hover:bg-ink-900 hover:text-white"
          >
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

export function PopularMenu() {
  const scroller = useRef<HTMLDivElement>(null);
  const items = popularItems(12);
  const scroll = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section className="pt-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Paling sering dipesan"
          title={<>Menu <span className="text-brand-500">terlaris</span> minggu ini 🔥</>}
          action={
            <div className="flex gap-2">
              {([-1, 1] as const).map((d) => (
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
      <div
        ref={scroller}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
      >
        {items.map(({ item, stand }) => (
          <div key={item.id} className="w-64 shrink-0 snap-start">
            <MenuItemRow item={item} stand={stand} variant="card" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    { icon: Store, title: "Pilih stand", desc: "Jelajahi semua stand dan pricelist-nya. Campur menu dari stand mana saja." },
    { icon: ShoppingBag, title: "Isi keranjang", desc: "Atur jumlah, tambah catatan (level pedas, tanpa bawang, dll)." },
    { icon: Wallet, title: "Checkout", desc: "Isi alamat, pilih zona antar & metode bayar: COD, QRIS, atau transfer." },
    { icon: Bike, title: "Diantar!", desc: "Pesanan dikonfirmasi admin via WhatsApp lalu diantar hangat ke pintumu." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-500 to-chili-500 p-8 text-white sm:p-14">
        <div className="grain absolute inset-0 opacity-60" />
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-white/80 uppercase">Delivery order</p>
          <h2 className="max-w-2xl font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Banyak stand, satu kali pesan, satu kali antar.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative rounded-3xl bg-white/10 p-6 backdrop-blur"
              >
                <span className="absolute top-5 right-6 font-display text-5xl font-extrabold text-white/15">
                  0{i + 1}
                </span>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-600">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-white/80">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <Link
            href="/delivery"
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-brand-600 shadow-xl transition hover:-translate-y-1"
          >
            Mulai pesan <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const points = [
    { icon: ChefHat, title: "Dimasak saat dipesan", desc: "Tiap stand memasak pesananmu fresh, bukan stok lama." },
    { icon: Users, title: "Ramah keluarga & rombongan", desc: "Area makan luas, cocok untuk nongkrong, arisan, atau acara kampus." },
    { icon: Sparkles, title: "Bersih & nyaman", desc: "Area makan dibersihkan rutin, wastafel & mushola tersedia." },
    { icon: Clock, title: "Buka setiap hari", desc: site.hoursLabel },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Kenapa Food Terrace?"
        title={<>Lebih dari sekadar <span className="text-brand-500">tempat makan</span></>}
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="rounded-3xl border border-ink-900/5 bg-white p-6 shadow-sm"
          >
            <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-600">
              <p.icon className="h-6 w-6" />
            </span>
            <h3 className="font-bold">{p.title}</h3>
            <p className="mt-1 text-sm text-ink-500">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Location() {
  return (
    <section id="lokasi" className="mx-auto max-w-7xl px-6 pt-28">
      <div className="grid overflow-hidden rounded-[2.5rem] bg-ink-900 text-cream-100 lg:grid-cols-2">
        <div className="relative p-8 sm:p-14">
          <div className="grain pointer-events-none absolute inset-0" />
          <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-brand-300 uppercase">Lokasi</p>
          <h2 className="font-display text-4xl leading-tight font-extrabold sm:text-5xl">
            Mampir ke <span className="text-brand-400">Jl. Mastrip</span>
          </h2>
          <ul className="mt-8 space-y-5">
            <li className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <span>{site.address}</span>
            </li>
            <li className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <span>{site.hoursLabel}</span>
            </li>
            <li className="flex gap-4">
              <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-brand-400" />
              <span>WhatsApp {site.whatsappDisplay}</span>
            </li>
          </ul>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-bold text-white transition hover:bg-brand-600"
            >
              <MapPin className="h-4 w-4" /> Buka di Google Maps
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-bold transition hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" /> Chat Admin
            </a>
          </div>
        </div>
        <div className="relative min-h-[320px]">
          <iframe
            title="Peta lokasi Food Terrace Mastrip Jember"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
            className="absolute inset-0 h-full w-full grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
