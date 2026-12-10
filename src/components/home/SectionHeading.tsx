"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/format";

export function SectionHeading({
  eyebrow,
  title,
  desc,
  action,
  light,
  center,
}: {
  eyebrow: string;
  title: React.ReactNode;
  desc?: string;
  action?: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={cn("mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end", center && "items-center text-center md:flex-col md:items-center")}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ type: "spring", stiffness: 90, damping: 18 }}
        className={cn("max-w-2xl", center && "mx-auto")}
      >
        <p className={cn("mb-3 inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.25em] uppercase", light ? "text-brand-300" : "text-brand-600")}>
          <span className={cn("h-px w-8", light ? "bg-brand-300" : "bg-brand-500")} />
          {eyebrow}
        </p>
        <h2 className={cn("font-display text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl", light && "text-white")}>
          {title}
        </h2>
        {desc && <p className={cn("mt-4 text-lg", light ? "text-white/70" : "text-ink-500")}>{desc}</p>}
      </motion.div>
      {action}
    </div>
  );
}
