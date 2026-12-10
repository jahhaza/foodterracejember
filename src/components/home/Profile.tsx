"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import { Baby, Car, ChevronLeft, ChevronRight, CreditCard, MessageCircle, Moon, Music, Plug, Plus, Store, Users, Wifi, X } from "lucide-react";

const facilityIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Wifi, Car, Music, Baby, Moon, Users, Plug, CreditCard,
};
import { about, facilities, faqs, gallery } from "@/data/site";
import { img } from "@/data/images";
import { menuCount, useSite, useStands } from "@/store/catalog";
import { waLink } from "@/lib/whatsapp";
import { cn } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";

/* ───────────── Tentang Kami ───────────── */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 80]);

  return (
    <section id="tentang" className="scroll-mt-24 overflow-hidden">
      <div ref={ref} className="mx-auto grid max-w-7xl items-center gap-16 px-6 pt-28 lg:grid-cols-2">
        {/* Kolase foto */}
        <div className="relative h-[460px] sm:h-[560px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 h-[70%] w-[62%] overflow-hidden rounded-[2rem] shadow-2xl">
            <img src={img("terraceWicker", 900)} alt="Area makan Food Terrace" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute right-0 bottom-0 h-[62%] w-[55%] overflow-hidden rounded-[2rem] border-8 border-cream-50 shadow-2xl">
            <img src={img("stallCook", 900)} alt="Penjual memasak" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: -8 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.2 }}
            className="absolute top-[52%] left-[38%] z-10 grid h-32 w-32 place-items-center rounded-full bg-brand-500 text-center text-white shadow-2xl shadow-brand-500/40 sm:h-36 sm:w-36"
          >
            <div>
              <p className="text-[10px] font-extrabold tracking-widest uppercase">Sejak</p>
              <p className="font-display text-4xl font-extrabold">{about.since}</p>
              <p className="text-[10px] font-bold">melayani Jember</p>
            </div>
          </motion.div>
          <div className="absolute top-6 right-4 rounded-2xl bg-white p-4 shadow-xl sm:right-10">
            <p className="font-display text-3xl font-extrabold text-brand-600">250+</p>
            <p className="text-xs font-semibold text-ink-500">kursi makan</p>
          </div>
        </div>

        {/* Cerita */}
        <div>
          <SectionHeading
            eyebrow="Tentang Food Terrace"
            title={<>Rumah makan bersama <span className="text-brand-500">warga Jember</span></>}
          />
          <div className="-mt-6 space-y-4 text-lg leading-relaxed text-ink-700">
            {about.story.map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                {p}
              </motion.p>
            ))}
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {about.values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="rounded-2xl border border-ink-900/5 bg-white p-4"
              >
                <p className="font-bold text-brand-600">{v.title}</p>
                <p className="mt-1 text-sm text-ink-500">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Perjalanan */}
      <div className="mx-auto max-w-7xl px-6 pt-20">
        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-5 right-0 left-0 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 lg:block" />
          {about.milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative"
            >
              <span className="relative z-10 mb-4 grid h-10 w-10 place-items-center rounded-full border-4 border-cream-50 bg-brand-500 text-xs font-extrabold text-white shadow-lg">
                {i + 1}
              </span>
              <p className="font-display text-3xl font-extrabold">{m.year}</p>
              <p className="mt-1 text-sm text-ink-500">{m.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Angka (counter) ───────────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("id-ID")}
      {suffix}
    </span>
  );
}

export function Stats() {
  const stands = useStands();
  const items = [
    { to: stands.length, suffix: "", label: "Stand kuliner UMKM" },
    { to: menuCount(stands), suffix: "+", label: "Pilihan menu" },
    { to: 1200, suffix: "+", label: "Pengunjung per hari" },
    { to: new Date().getFullYear() - about.since, suffix: " th", label: "Melayani Jember" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 pt-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-900 px-6 py-12 text-white sm:px-12">
        <img src={img("nightMarket", 1600)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/80 to-ink-900/60" />
        <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border-l-2 border-brand-500 pl-5"
            >
              <p className="font-display text-5xl font-extrabold sm:text-6xl">
                <Counter to={it.to} suffix={it.suffix} />
              </p>
              <p className="mt-1 text-sm text-white/70">{it.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Fasilitas ───────────── */
export function Facilities() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Fasilitas"
        title={<>Nyaman untuk <span className="text-brand-500">semua momen</span></>}
        desc="Dari nugas sendirian sampai acara rombongan, semua bisa di Food Terrace."
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {facilities.map((f, i) => {
          const Icon = facilityIcons[f.icon] ?? Store;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.07 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl border border-ink-900/5 bg-white p-6 transition-shadow hover:shadow-xl hover:shadow-brand-500/10"
            >
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-600 transition group-hover:rotate-12 group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-ink-500">{f.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────── Galeri ───────────── */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const go = (d: number) => setOpen((v) => (v === null ? v : (v + d + gallery.length) % gallery.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <SectionHeading
        eyebrow="Galeri"
        title={<>Intip <span className="text-brand-500">suasananya</span></>}
        desc="Klik foto untuk memperbesar."
      />
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {gallery.map((g, i) => (
          <motion.button
            key={g.src}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.06 }}
            onClick={() => setOpen(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl"
          >
            <img
              src={g.src}
              alt={g.caption}
              loading="lazy"
              className={cn("w-full object-cover transition duration-700 group-hover:scale-110", i % 3 === 0 ? "aspect-[3/4]" : "aspect-square")}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition group-hover:opacity-100" />
            <p className="absolute bottom-3 left-4 translate-y-2 text-left text-sm font-bold text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
              {g.caption}
            </p>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button className="absolute top-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Tutup">
              <X className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Sebelumnya">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Berikutnya">
              <ChevronRight className="h-6 w-6" />
            </button>
            <motion.figure key={open} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={gallery[open].src.replace(/w=\d+/, "w=1600")} alt={gallery[open].caption} className="max-h-[80vh] rounded-2xl object-contain" />
              <figcaption className="mt-3 text-center text-white/80">
                {gallery[open].caption} · {open + 1}/{gallery.length}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ───────────── FAQ ───────────── */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 pt-28 lg:grid-cols-[1fr_1.4fr]">
      <SectionHeading eyebrow="FAQ" title={<>Yang sering <span className="text-brand-500">ditanyakan</span></>} desc="Masih ada pertanyaan? Chat admin kami kapan saja." />
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className={cn("overflow-hidden rounded-3xl border transition", open === i ? "border-brand-200 bg-white shadow-lg shadow-brand-500/5" : "border-ink-900/5 bg-white/60")}>
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">
              {f.q}
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full", open === i ? "bg-brand-500 text-white" : "bg-cream-200")}>
                <Plus className="h-4 w-4" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                  <p className="px-5 pb-5 text-ink-500">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────── CTA gabung tenant ───────────── */
export function JoinCTA() {
  const site = useSite();
  return (
    <section className="mx-auto max-w-7xl px-6 pt-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-500 via-brand-600 to-chili-500 p-8 text-white sm:p-14">
        <img src={img("foodCourt", 1400)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-multiply" />
        <div className="grain absolute inset-0 opacity-60" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full border-[40px] border-white/10"
        />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="mb-3 text-xs font-extrabold tracking-[0.25em] text-white/80 uppercase">Untuk pelaku usaha kuliner</p>
            <h2 className="font-display text-4xl leading-tight font-extrabold sm:text-5xl">
              Punya resep andalan? Buka stand di Food Terrace!
            </h2>
            <p className="mt-4 max-w-xl text-white/85">
              Ribuan pengunjung per minggu, sistem pesan antar online, dan katalog digital yang bisa kamu kelola sendiri. Kios terbatas!
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <a
              href={waLink(site.whatsapp, `Halo admin ${site.name}, saya tertarik membuka stand di Food Terrace. Boleh minta info kios & biaya sewanya?`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-brand-600 shadow-xl transition hover:-translate-y-1"
            >
              <MessageCircle className="h-5 w-5" /> Tanya info sewa kios
            </a>
            <p className="text-sm text-white/70">Respon cepat via WhatsApp</p>
          </div>
        </div>
      </div>
    </section>
  );
}
