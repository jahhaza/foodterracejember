"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useToast } from "@/store/toast";
import { useCart } from "@/store/cart";

export function Toaster() {
  const toasts = useToast((s) => s.toasts);
  const setOpen = useCart((s) => s.setOpen);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            key={t.id}
            layout
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink-900 py-2 pr-5 pl-2 text-sm font-semibold text-white shadow-2xl"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-lg">
              {t.emoji ?? "✅"}
            </span>
            {t.title}
            <span className="ml-2 text-brand-300">Lihat →</span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
