"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Bike, ChevronDown, MapPin, Sparkles, Star } from "lucide-react";
import { menuCount, useCatalog, useStands } from "@/store/catalog";
import { img } from "@/data/images";
import { OpenBadge } from "../OpenBadge";

const slides = [
  { src: img("terraceLights", 1920), kicker: "Pusat kuliner favorit Jember", title: ["Satu meja,", "sepuluh dapur."] },
  { src: img("indoSpread", 1920), kicker: "Rasa lokal, harga bersahabat", title: ["Makan enak", "mulai 5 ribu."] },
  { src: img("nightStreet", 1920), kicker: "Ramai setiap malam", title: ["Tempat kumpul", "paling seru."] },
  { src: img("sateSkewer", 1920), kicker: "Delivery ke seluruh Jember", title: ["Banyak stand,", "sekali antar."] },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const stands = useStands();
  const promos = useCatalog((s) => s.promos).filter((p) => p.active);
  const [i, setI] = useState(0);
  const [promoIdx, setPromoIdx] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (promos.length < 2) return;
    const t = setInterval(() => setPromoIdx((v) => (v + 1) % promos.length), 3500);
    return () => clearInterval(t);
  }, [promos.length]);

  const slide = slides[i];
  const promo = promos[promoIdx % Math.max(promos.length, 1)];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-900 text-white">
      {/* Slideshow latar */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        <AnimatePresence mode="sync">
          <motion.img
            key={slide.src}
            src={slide.src}
            alt=""
            initial={{ opacity: 0, scale: 1.15 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 7, ease: "linear" } }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/60 to-ink-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-ink-900/40" />
        <div className="grain absolute inset-0" />
      </motion.div>

      <motion.div style={{ opacity: fade }} className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-40">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex flex-wrap items-center gap-3">
          <OpenBadge dark />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-brand-300" /> Jl. Mastrip, Jember
          </span>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div key={i} className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="mb-4 flex items-center gap-2 text-sm font-extrabold tracking-[0.25em] text-brand-300 uppercase"
            >
              <Sparkles className="h-4 w-4" /> {slide.kicker}
            </motion.p>
            <h1 className="font-display text-6xl leading-[0.92] font-extrabold tracking-tight sm:text-8xl lg:text-[8.5rem]">
              {slide.title.map((line, li) => (
                <span key={line} className="block overflow-hidden pb-2">
                  <motion.span
                    className={`block ${li === 1 ? "bg-gradient-to-r from-brand-300 via-brand-400 to-turmeric-400 bg-clip-text text-transparent" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-110%" }}
                    transition={{ delay: li * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </motion.div>
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/80"
        >
          <b className="text-white">Food Terrace Mastrip</b> mengumpulkan {stands.length} stand kuliner pilihan UMKM Jember dalam
          satu tempat. Makan bareng di teras kami, atau pesan dari banyak stand sekaligus dan kami antar ke rumahmu.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/stand"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-bold text-white shadow-xl shadow-brand-500/40 transition hover:-translate-y-1 hover:bg-brand-600"
          >
            Lihat Menu & Harga
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/delivery"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 font-bold backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-ink-900"
          >
            <Bike className="h-5 w-5" /> Pesan Antar
          </Link>
        </motion.div>

        {/* Indikator slide */}
        <div className="mt-10 flex gap-2">
          {slides.map((_, k) => (
            <button key={k} onClick={() => setI(k)} className="h-1.5 w-12 overflow-hidden rounded-full bg-white/20" aria-label={`Slide ${k + 1}`}>
              {k === i && (
                <motion.span
                  key={`bar-${i}`}
                  className="block h-full bg-brand-400"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 6, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Bar info bawah */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-7xl px-6 pb-6">
          <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/10 p-3 backdrop-blur-xl md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <Link href="/#promo" className="group flex items-center gap-3 overflow-hidden rounded-2xl bg-brand-500 p-3 pr-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/20 text-xl">🎁</span>
              <AnimatePresence mode="wait">
                {promo && (
                  <motion.div key={promo.id} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="min-w-0">
                    <p className="text-[10px] font-extrabold tracking-widest text-white/80">{promo.badge}</p>
                    <p className="truncate text-sm font-bold">{promo.title}</p>
                  </motion.div>
                )}
              </AnimatePresence>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 transition group-hover:translate-x-1" />
            </Link>
            {[
              [`${stands.length}+`, "Stand kuliner"],
              [`${menuCount(stands)}+`, "Pilihan menu"],
              ["4.7", "Rating pengunjung", true],
            ].map(([v, l, star]) => (
              <div key={String(l)} className="hidden items-center gap-3 px-3 md:flex">
                <p className="flex items-center gap-1 font-display text-3xl font-extrabold">
                  {v}
                  {star && <Star className="h-5 w-5 fill-turmeric-400 text-turmeric-400" />}
                </p>
                <p className="text-sm leading-tight text-white/70">{l}</p>
              </div>
            ))}
          </div>
          <motion.a
            href="#tentang"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="mx-auto mt-3 hidden w-fit items-center gap-1 text-xs font-semibold text-white/60 md:flex"
          >
            Scroll untuk kenalan <ChevronDown className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
