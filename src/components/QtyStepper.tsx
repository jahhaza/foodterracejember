"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

export function QtyStepper({
  value,
  onChange,
  size = "md",
  className,
}: {
  value: number;
  onChange: (v: number) => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const btn = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-full bg-ink-900/5 p-1",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        className={cn(btn, "grid place-items-center rounded-full bg-white shadow-sm transition hover:bg-chili-500 hover:text-white")}
        aria-label="Kurangi"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="relative w-7 overflow-hidden text-center text-sm font-bold tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            className="block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className={cn(btn, "grid place-items-center rounded-full bg-ink-900 text-white shadow-sm transition hover:bg-brand-500")}
        aria-label="Tambah"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
