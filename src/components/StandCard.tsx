"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Clock, Star } from "lucide-react";
import type { Stand } from "@/data/stands";
import { priceRange } from "@/data/stands";
import { useStandModal } from "@/store/standModal";
import { shortRupiah, cn } from "@/lib/format";

export function StandCard({ stand, index = 0 }: { stand: Stand; index?: number }) {
  const show = useStandModal((s) => s.show);
  const { min, max } = priceRange(stand);

  // Efek tilt 3D mengikuti kursor
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 });

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: (index % 4) * 0.06, type: "spring", stiffness: 200, damping: 24 }}
      onClick={() => show(stand.slug)}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative block w-full overflow-hidden rounded-[2rem] bg-white text-left shadow-sm ring-1 ring-ink-900/5 transition-shadow hover:shadow-2xl"
      aria-label={`Lihat menu ${stand.name}`}
    >
      <div className={cn("relative h-44 overflow-hidden bg-gradient-to-br", stand.gradient)}>
        <div className="grain absolute inset-0 opacity-70" />
        <div className="absolute -right-6 -bottom-10 text-[9rem] opacity-25 blur-[1px] transition duration-700 group-hover:scale-110 group-hover:rotate-12">
          {stand.emoji}
        </div>
        <motion.div className="absolute top-1/2 left-6 -translate-y-1/2 text-7xl drop-shadow-xl transition duration-500 group-hover:scale-110 group-hover:-rotate-6">
          {stand.emoji}
        </motion.div>
        <span className="absolute top-4 left-4 rounded-full bg-black/25 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          Kios {stand.code}
        </span>
        <span className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-ink-900">
          <Star className="h-3 w-3 fill-turmeric-400 text-turmeric-400" /> {stand.rating}
        </span>
        <span className="absolute right-4 bottom-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-white text-ink-900 opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="p-5">
        <div className="mb-2 flex flex-wrap gap-1.5">
          {stand.categories.map((c) => (
            <span key={c} className="rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-bold text-ink-700">
              {c}
            </span>
          ))}
        </div>
        <h3 className="font-display text-xl font-bold leading-tight">{stand.name}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-ink-500">{stand.tagline}</p>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink-900/10 pt-4 text-xs font-semibold text-ink-500">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {stand.prepTime}
          </span>
          <span>{stand.menu.length} menu</span>
          <span className="font-extrabold text-brand-600">
            Rp{shortRupiah(min)}–{shortRupiah(max)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
