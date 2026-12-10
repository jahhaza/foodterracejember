"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Bike, MapPin, Star } from "lucide-react";
import { stands, totalMenuCount } from "@/data/stands";
import { site } from "@/data/site";
import { OpenBadge } from "../OpenBadge";

const floaters = [
  { e: "🍜", x: "8%", y: "18%", s: "text-5xl", d: 0 },
  { e: "🍢", x: "86%", y: "14%", s: "text-5xl", d: 1.2 },
  { e: "🧋", x: "78%", y: "72%", s: "text-4xl", d: 0.6 },
  { e: "🌶️", x: "4%", y: "70%", s: "text-4xl", d: 1.8 },
  { e: "🦐", x: "48%", y: "6%", s: "text-3xl", d: 2.4 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const plateY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const plateRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const words = ["Satu", "meja,", "sepuluh", "dapur."];

  return (
    <section ref={ref} className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--color-brand-100),transparent_55%),radial-gradient(ellipse_at_bottom_left,var(--color-cream-200),transparent_60%)]" />
      <div className="grain pointer-events-none absolute inset-0 -z-10" />
      {floaters.map((f) => (
        <span
          key={f.e}
          className={`pointer-events-none absolute hidden animate-float opacity-70 select-none lg:block ${f.s}`}
          style={{ left: f.x, top: f.y, animationDelay: `${f.d}s` }}
        >
          {f.e}
        </span>
      ))}

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
        <motion.div style={{ y: textY }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <OpenBadge />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-ink-700 shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-brand-500" /> {site.alias}, Jember
            </span>
          </motion.div>

          <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            {words.map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 40, rotate: 4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.1 + i * 0.1, type: "spring", stiffness: 120, damping: 14 }}
                className={`mr-4 inline-block ${i >= 2 ? "bg-gradient-to-r from-brand-500 to-chili-500 bg-clip-text text-transparent" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-700"
          >
            Bakso urat, seafood bakar, sate arang, kopi lokal, sampai prol tape khas Jember, semuanya
            ada di <b>Food Terrace Mastrip</b>. Makan bareng di tempat, atau pesan dari banyak stand
            sekaligus dan kami antar ke rumahmu.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/delivery"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-bold text-white shadow-xl shadow-brand-500/30 transition hover:-translate-y-1 hover:bg-brand-600"
            >
              <Bike className="h-5 w-5" /> Pesan Antar
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/stand"
              className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-ink-700"
            >
              Jelajahi {stands.length} Stand
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-8"
          >
            {[
              [`${stands.length}+`, "Stand kuliner"],
              [`${totalMenuCount}+`, "Pilihan menu"],
              ["4.7", "Rating pengunjung"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-extrabold">{v}</dt>
                <dd className="text-sm text-ink-500">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Piring berputar */}
        <motion.div
          style={{ y: plateY }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 80 }}
          className="relative mx-auto aspect-square w-full max-w-[520px]"
        >
          <motion.div
            style={{ rotate: plateRotate }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400 via-brand-500 to-chili-500 shadow-[0_40px_120px_-20px_rgba(242,92,20,.6)]"
          />
          <div className="absolute inset-[7%] rounded-full bg-cream-50 shadow-inner" />
          <div className="absolute inset-[12%] rounded-full border-2 border-dashed border-brand-200" />
          <motion.div
            className="absolute inset-[12%]"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          >
            {stands.slice(0, 8).map((s, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <span
                  key={s.slug}
                  className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-3xl shadow-lg sm:h-16 sm:w-16"
                  style={{ left: `${50 + Math.cos(a) * 42}%`, top: `${50 + Math.sin(a) * 42}%` }}
                >
                  {s.emoji}
                </span>
              );
            })}
          </motion.div>
          <div className="absolute inset-[32%] grid place-items-center rounded-full bg-gradient-to-br from-cream-100 to-cream-200 shadow-xl">
            <div className="relative text-center">
              <div className="absolute -top-10 left-1/2 flex -translate-x-1/2 gap-2">
                {[0, 0.6, 1.2].map((d) => (
                  <span
                    key={d}
                    className="block h-8 w-2 animate-steam rounded-full bg-ink-500/20 blur-[3px]"
                    style={{ animationDelay: `${d}s` }}
                  />
                ))}
              </div>
              <span className="text-6xl sm:text-7xl">🍛</span>
            </div>
          </div>

          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute top-[6%] -right-2 rounded-2xl bg-white p-3 shadow-xl sm:right-0"
          >
            <p className="flex items-center gap-1 text-sm font-extrabold">
              <Star className="h-4 w-4 fill-turmeric-400 text-turmeric-400" /> 4.9 Bakso Mas Tripp
            </p>
            <p className="text-xs text-ink-500">640+ ulasan</p>
          </motion.div>
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.15 }}
            className="absolute bottom-[8%] -left-2 flex items-center gap-3 rounded-2xl bg-ink-900 p-3 pr-4 text-white shadow-xl sm:left-0"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500">
              <Bike className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold">Antar 15–25 menit</p>
              <p className="text-xs text-cream-200/70">area Sumbersari</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
