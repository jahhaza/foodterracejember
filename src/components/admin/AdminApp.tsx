"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Database, ExternalLink, LayoutDashboard, Lock, LogOut, Megaphone, Menu, Settings as SettingsIcon, Store, UtensilsCrossed, X } from "lucide-react";
import { useCatalog } from "@/store/catalog";
import { cn } from "@/lib/format";
import { Logo } from "../Logo";
import { MenuManager } from "./MenuManager";
import { StandManager } from "./StandManager";
import { Dashboard, DataPanel, PromoManager } from "./Panels";
import { Settings } from "./Settings";

const tabs = [
  { id: "ringkasan", label: "Ringkasan", icon: LayoutDashboard, desc: "Gambaran umum katalog & pesanan" },
  { id: "menu", label: "Menu & Harga", icon: UtensilsCrossed, desc: "Tambah menu baru, ubah harga, foto, dan status habis" },
  { id: "stand", label: "Stand", icon: Store, desc: "Kelola tenant / stand beserta foto sampulnya" },
  { id: "promo", label: "Promo & Event", icon: Megaphone, desc: "Banner promo yang tampil di beranda" },
  { id: "pengaturan", label: "Pengaturan", icon: SettingsIcon, desc: "Nomor WhatsApp, alamat, jam buka, ongkir, PIN" },
  { id: "data", label: "Data & Backup", icon: Database, desc: "Export, import, dan reset data" },
] as const;
type TabId = (typeof tabs)[number]["id"];

export function AdminApp() {
  const hydrated = useCatalog((s) => s.hydrated);
  const pin = useCatalog((s) => s.site.adminPin);
  const [authed, setAuthed] = useState(false);
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(0);
  const [tab, setTab] = useState<TabId>("ringkasan");
  const [nav, setNav] = useState(false);
  const [toast, setToast] = useState<{ id: number; msg: string; warn?: boolean } | null>(null);

  useEffect(() => {
    setAuthed(sessionStorage.getItem("ftm-admin") === "1");
    const full = () => setToast({ id: Date.now(), msg: "Penyimpanan browser penuh! Hapus/perkecil beberapa foto agar perubahan tersimpan.", warn: true });
    window.addEventListener("ftm-storage-full", full);
    return () => window.removeEventListener("ftm-storage-full", full);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.warn ? 6000 : 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = (msg: string) => setToast({ id: Date.now(), msg });

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (input === pin) {
      sessionStorage.setItem("ftm-admin", "1");
      setAuthed(true);
    } else {
      setShake((v) => v + 1);
      setInput("");
    }
  };

  if (!hydrated) return <div className="min-h-screen bg-cream-100" />;

  if (!authed) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-900 p-6">
        <div className="grain pointer-events-none fixed inset-0" />
        <motion.form
          key={shake}
          onSubmit={login}
          initial={{ opacity: 0, y: 20 }}
          animate={shake ? { x: [0, -12, 12, -8, 8, 0], opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          className="relative w-full max-w-sm rounded-3xl bg-cream-50 p-8 shadow-2xl"
        >
          <Logo />
          <h1 className="mt-6 font-display text-2xl font-bold">Panel Admin</h1>
          <p className="mt-1 text-sm text-ink-500">Masukkan PIN untuk mengelola menu, harga, foto, dan promo.</p>
          <label className="relative mt-6 block">
            <Lock className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              autoFocus
              type="password"
              inputMode="numeric"
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/\D/g, "").slice(0, 8))}
              placeholder="PIN"
              className="w-full rounded-2xl border border-ink-900/10 bg-white py-3.5 pr-4 pl-11 font-mono text-lg tracking-[0.5em] outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15"
            />
          </label>
          {shake > 0 && <p className="mt-2 text-sm font-semibold text-chili-500">PIN salah, coba lagi.</p>}
          <button className="mt-4 w-full rounded-full bg-brand-500 py-3.5 font-bold text-white transition hover:bg-brand-600">Masuk</button>
          <p className="mt-4 text-center text-xs text-ink-500">PIN bawaan: <b>1234</b> (ganti di Pengaturan)</p>
          <Link href="/" className="mt-2 block text-center text-xs font-bold text-brand-600 hover:underline">← Kembali ke website</Link>
        </motion.form>
      </div>
    );
  }

  const current = tabs.find((t) => t.id === tab)!;

  return (
    <div className="min-h-screen bg-cream-100">
      {/* Sidebar */}
      <aside className={cn("fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-ink-900 text-cream-100 transition-transform lg:translate-x-0", nav ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center justify-between p-5">
          <Logo light />
          <button onClick={() => setNav(false)} className="lg:hidden" aria-label="Tutup menu"><X className="h-5 w-5" /></button>
        </div>
        <p className="px-5 pb-2 text-[10px] font-bold tracking-[0.25em] text-cream-200/40 uppercase">Panel Admin</p>
        <nav className="flex-1 space-y-1 px-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setNav(false); }}
              className={cn("relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition", tab === t.id ? "text-white" : "text-cream-200/70 hover:bg-white/5 hover:text-white")}
            >
              {tab === t.id && <motion.span layoutId="admin-tab" className="absolute inset-0 rounded-xl bg-brand-500" />}
              <t.icon className="relative h-4 w-4" />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-3">
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-cream-200/70 hover:bg-white/5 hover:text-white">
            <ExternalLink className="h-4 w-4" /> Lihat website
          </Link>
          <button
            onClick={() => { sessionStorage.removeItem("ftm-admin"); setAuthed(false); setInput(""); }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-cream-200/70 hover:bg-white/5 hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Keluar
          </button>
        </div>
      </aside>
      {nav && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setNav(false)} />}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-ink-900/5 bg-cream-100/90 px-6 py-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <button onClick={() => setNav(true)} className="grid h-10 w-10 place-items-center rounded-full bg-ink-900 text-white lg:hidden" aria-label="Buka menu">
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-2xl font-bold">{current.label}</h1>
              <p className="text-sm text-ink-500">{current.desc}</p>
            </div>
          </div>
        </header>
        <main className="p-6">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
              {tab === "ringkasan" && <Dashboard go={(t) => setTab(t as TabId)} />}
              {tab === "menu" && <MenuManager notify={notify} />}
              {tab === "stand" && <StandManager notify={notify} />}
              {tab === "promo" && <PromoManager notify={notify} />}
              {tab === "pengaturan" && <Settings notify={notify} />}
              {tab === "data" && <DataPanel notify={notify} />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={cn("fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-2xl", toast.warn ? "bg-chili-500" : "bg-ink-900")}
          >
            {toast.warn ? "⚠️ " : "✅ "}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
