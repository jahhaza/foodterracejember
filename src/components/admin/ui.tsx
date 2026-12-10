"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ImagePlus, Link2, Loader2, Trash2, X } from "lucide-react";
import { compressImage } from "@/lib/image";
import { cn } from "@/lib/format";
import { FoodImage } from "../FoodImage";

export const inputCls =
  "w-full rounded-xl border border-ink-900/10 bg-white px-3.5 py-2.5 text-sm font-medium outline-none transition placeholder:text-ink-500/60 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15";

export function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1 block text-xs font-bold text-ink-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-ink-500">{hint}</span>}
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  color = "bg-brand-500",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2 text-sm font-semibold"
      aria-pressed={checked}
    >
      <span className={cn("relative h-6 w-11 rounded-full transition-colors", checked ? color : "bg-ink-900/15")}>
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow", checked ? "right-0.5" : "left-0.5")}
        />
      </span>
      {label}
    </button>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink-900/60 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className={cn("flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl bg-cream-50 shadow-2xl sm:rounded-3xl", wide ? "max-w-3xl" : "max-w-xl")}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div className="flex items-center justify-between border-b border-ink-900/5 px-6 py-4">
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full hover:bg-ink-900/5" aria-label="Tutup">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
            {footer && <div className="flex justify-end gap-2 border-t border-ink-900/5 bg-white px-6 py-4">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Input gambar: upload dari perangkat (dikompres otomatis) atau tempel URL. */
export function ImageField({
  value,
  onChange,
  emoji,
  gradient,
  aspect = "aspect-[4/3]",
  maxSize = 1000,
}: {
  value?: string;
  onChange: (v: string | undefined) => void;
  emoji?: string;
  gradient?: string;
  aspect?: string;
  maxSize?: number;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [urlMode, setUrlMode] = useState(false);
  const [drag, setDrag] = useState(false);

  const handle = async (file?: File) => {
    if (!file) return;
    setErr("");
    setBusy(true);
    try {
      onChange(await compressImage(file, maxSize));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Gagal memproses gambar");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          handle(e.dataTransfer.files?.[0]);
        }}
        className={cn("group relative overflow-hidden rounded-2xl ring-2 transition", aspect, drag ? "ring-brand-500" : "ring-transparent")}
      >
        <FoodImage src={value} alt="Pratinjau" emoji={emoji ?? "🖼️"} gradient={gradient} className="absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink-900/0 opacity-0 transition group-hover:bg-ink-900/50 group-hover:opacity-100">
          <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold">
            <ImagePlus className="h-4 w-4" /> Ganti foto
          </button>
          {value && (
            <button type="button" onClick={() => onChange(undefined)} className="grid h-8 w-8 place-items-center rounded-full bg-chili-500 text-white" aria-label="Hapus gambar">
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
        {busy && (
          <div className="absolute inset-0 grid place-items-center bg-white/70">
            <Loader2 className="h-6 w-6 animate-spin text-brand-500" />
          </div>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handle(e.target.files?.[0])} />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 rounded-full bg-ink-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-600">
          <ImagePlus className="h-3.5 w-3.5" /> Upload foto
        </button>
        <button type="button" onClick={() => setUrlMode((v) => !v)} className="flex items-center gap-1.5 rounded-full border border-ink-900/10 px-3 py-1.5 text-xs font-bold hover:bg-cream-200">
          <Link2 className="h-3.5 w-3.5" /> Pakai URL
        </button>
        <span className="text-[11px] text-ink-500">atau seret foto ke kotak di atas</span>
      </div>
      {urlMode && (
        <input
          className={cn(inputCls, "mt-2")}
          placeholder="https://..."
          defaultValue={value?.startsWith("http") ? value : ""}
          onBlur={(e) => e.target.value.trim() && onChange(e.target.value.trim())}
        />
      )}
      {err && <p className="mt-1 text-xs font-semibold text-chili-500">{err}</p>}
    </div>
  );
}

export function Btn({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" | "dark" }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold transition disabled:opacity-50",
        variant === "primary" && "bg-brand-500 text-white shadow-md shadow-brand-500/20 hover:bg-brand-600",
        variant === "dark" && "bg-ink-900 text-white hover:bg-ink-700",
        variant === "ghost" && "border border-ink-900/10 bg-white hover:bg-cream-200",
        variant === "danger" && "bg-chili-500/10 text-chili-500 hover:bg-chili-500 hover:text-white",
        className,
      )}
    />
  );
}
