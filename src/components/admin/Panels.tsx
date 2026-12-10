"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Download, ExternalLink, Megaphone, Pencil, Plus, RefreshCw, Store, Trash2, Upload, UtensilsCrossed, PackageX, Receipt } from "lucide-react";
import type { Promo } from "@/data/types";
import { img } from "@/data/images";
import { menuCount, useCatalog } from "@/store/catalog";
import { useOrders } from "@/store/orders";
import { storageUsageKB } from "@/lib/image";
import { rupiah, cn } from "@/lib/format";
import { FoodImage } from "../FoodImage";
import { Btn, Field, ImageField, Modal, Toggle, inputCls } from "./ui";

/* ───────────── Ringkasan ───────────── */
export function Dashboard({ go }: { go: (tab: string) => void }) {
  const { stands, promos } = useCatalog();
  const orders = useOrders((s) => s.orders);
  const [kb, setKb] = useState(0);
  useEffect(() => setKb(storageUsageKB()), [stands, promos]);
  const soldOut = stands.flatMap((s) => s.menu.filter((i) => i.soldOut).map((i) => ({ i, s })));
  const limit = 5000;

  const cards = [
    { icon: Store, label: "Stand", value: stands.length, tab: "stand", color: "bg-brand-500" },
    { icon: UtensilsCrossed, label: "Menu", value: menuCount(stands), tab: "menu", color: "bg-leaf-500" },
    { icon: PackageX, label: "Menu habis", value: soldOut.length, tab: "menu", color: "bg-chili-500" },
    { icon: Megaphone, label: "Promo aktif", value: promos.filter((p) => p.active).length, tab: "promo", color: "bg-turmeric-400" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <button key={c.label} onClick={() => go(c.tab)} className="rounded-2xl bg-white p-5 text-left ring-1 ring-ink-900/5 transition hover:-translate-y-1 hover:shadow-lg">
            <span className={cn("mb-3 grid h-10 w-10 place-items-center rounded-xl text-white", c.color)}>
              <c.icon className="h-5 w-5" />
            </span>
            <p className="font-display text-3xl font-extrabold">{c.value}</p>
            <p className="text-sm text-ink-500">{c.label}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-900/5">
          <h3 className="mb-3 flex items-center gap-2 font-bold"><Receipt className="h-4 w-4" /> Pesanan dari perangkat ini</h3>
          {orders.length === 0 ? (
            <p className="text-sm text-ink-500">Belum ada pesanan. Pesanan pelanggan masuk langsung ke WhatsApp admin.</p>
          ) : (
            <ul className="divide-y divide-ink-900/5 text-sm">
              {orders.slice(0, 6).map((o) => (
                <li key={o.id} className="flex justify-between py-2">
                  <span><b className="font-mono">{o.id}</b> · {o.customer.name}</span>
                  <span className="font-bold text-brand-600">{rupiah(o.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-900/5">
          <h3 className="mb-3 font-bold">Penyimpanan data</h3>
          <div className="h-3 overflow-hidden rounded-full bg-ink-900/5">
            <div className={cn("h-full rounded-full", kb / limit > 0.8 ? "bg-chili-500" : "bg-leaf-500")} style={{ width: `${Math.min(100, (kb / limit) * 100)}%` }} />
          </div>
          <p className="mt-2 text-sm text-ink-500">
            {kb.toLocaleString("id-ID")} KB dari ±{limit.toLocaleString("id-ID")} KB terpakai. Foto upload dikompres otomatis (±80–150 KB/foto).
          </p>
          {soldOut.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-bold text-chili-500">Menu sedang habis:</p>
              <div className="flex flex-wrap gap-1.5">
                {soldOut.map(({ i, s }) => (
                  <span key={i.id} className="rounded-full bg-chili-500/10 px-2.5 py-1 text-xs font-semibold text-chili-500">{i.name} · {s.name}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 rounded-2xl bg-turmeric-400/15 p-4 text-sm text-ink-800">
        <AlertTriangle className="h-5 w-5 shrink-0 text-turmeric-400" />
        <p>
          <b>Penting:</b> perubahan di panel ini tersimpan di <b>browser perangkat ini</b> dan langsung tampil di website pada perangkat yang sama.
          Agar perubahan tampil untuk semua pengunjung, gunakan <b>Data & Backup → Export</b> lalu kirim file ke developer, atau sambungkan ke database (lihat README).
        </p>
      </div>
    </div>
  );
}

/* ───────────── Promo ───────────── */
const blankPromo = (): Promo => ({
  id: "",
  badge: "PROMO",
  title: "",
  desc: "",
  image: img("indoSpread", 1200),
  code: "",
  period: "",
  active: true,
});

export function PromoManager({ notify }: { notify: (msg: string) => void }) {
  const { promos, upsertPromo, deletePromo } = useCatalog();
  const [editing, setEditing] = useState<Promo | null>(null);
  const set = <K extends keyof Promo>(k: K, v: Promo[K]) => setEditing((e) => (e ? { ...e, [k]: v } : e));

  const save = () => {
    if (!editing || !editing.title.trim()) return;
    upsertPromo({ ...editing, id: editing.id || `promo-${Date.now().toString(36)}`, code: editing.code?.trim().toUpperCase() || undefined });
    notify("Promo disimpan");
    setEditing(null);
  };

  return (
    <div>
      <div className="mb-5 flex justify-end">
        <Btn onClick={() => setEditing(blankPromo())}><Plus className="h-4 w-4" /> Tambah promo / event</Btn>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {promos.map((p) => (
          <div key={p.id} className={cn("overflow-hidden rounded-2xl bg-white ring-1 ring-ink-900/5", !p.active && "opacity-60")}>
            <div className="relative h-36">
              <FoodImage src={p.image} alt={p.title} emoji="🎁" className="absolute inset-0" />
              <span className="absolute top-3 left-3 rounded-lg bg-brand-500 px-2 py-1 text-[10px] font-extrabold text-white">{p.badge}</span>
            </div>
            <div className="p-4">
              <p className="font-bold leading-snug">{p.title}</p>
              <p className="mt-1 text-xs text-ink-500">{p.period}{p.code && <> · <span className="font-mono font-bold">{p.code}</span></>}</p>
              <div className="mt-3 flex items-center justify-between">
                <Toggle checked={p.active} onChange={(v) => upsertPromo({ ...p, active: v })} label={p.active ? "Aktif" : "Nonaktif"} color="bg-leaf-500" />
                <div className="flex gap-1">
                  <button onClick={() => setEditing(p)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200" aria-label="Edit promo"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => confirm(`Hapus promo "${p.title}"?`) && (deletePromo(p.id), notify("Promo dihapus"))} className="grid h-9 w-9 place-items-center rounded-full text-chili-500 hover:bg-chili-500/10" aria-label="Hapus promo"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Edit promo" : "Promo baru"}
        wide
        footer={<><Btn variant="ghost" onClick={() => setEditing(null)}>Batal</Btn><Btn onClick={save} disabled={!editing?.title.trim()}>Simpan promo</Btn></>}
      >
        {editing && (
          <div className="grid gap-5 md:grid-cols-[260px_1fr]">
            <ImageField value={editing.image} onChange={(v) => set("image", v ?? "")} emoji="🎁" aspect="aspect-[4/5]" maxSize={1200} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Label"><input className={inputCls} value={editing.badge} onChange={(e) => set("badge", e.target.value.toUpperCase())} /></Field>
              <Field label="Periode"><input className={inputCls} value={editing.period} onChange={(e) => set("period", e.target.value)} placeholder="mis. Setiap Jumat" /></Field>
              <Field label="Judul promo *" className="sm:col-span-2"><input className={inputCls} value={editing.title} onChange={(e) => set("title", e.target.value)} /></Field>
              <Field label="Keterangan" className="sm:col-span-2"><textarea rows={3} className={inputCls} value={editing.desc} onChange={(e) => set("desc", e.target.value)} /></Field>
              <Field label="Kode promo (opsional)"><input className={cn(inputCls, "font-mono uppercase")} value={editing.code ?? ""} onChange={(e) => set("code", e.target.value.toUpperCase())} /></Field>
              <Field label="Status"><Toggle checked={editing.active} onChange={(v) => set("active", v)} label={editing.active ? "Tampil di website" : "Disembunyikan"} color="bg-leaf-500" /></Field>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ───────────── Data & Backup ───────────── */
export function DataPanel({ notify }: { notify: (msg: string) => void }) {
  const { stands, promos, site, replaceAll, resetAll } = useCatalog();
  const fileRef = useRef<HTMLInputElement>(null);

  const exportData = () => {
    const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), stands, promos, site }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `foodterrace-katalog-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    notify("File backup diunduh");
  };

  const importData = async (file?: File) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.stands) || !Array.isArray(data.promos) || typeof data.site !== "object") throw new Error();
      if (!confirm(`Ganti seluruh katalog dengan isi file ini (${data.stands.length} stand)?`)) return;
      replaceAll({ stands: data.stands, promos: data.promos, site: { ...site, ...data.site } });
      notify("Data berhasil diimpor");
    } catch {
      alert("File tidak valid. Gunakan file hasil Export dari panel ini.");
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <Download className="mb-3 h-8 w-8 text-brand-500" />
        <h3 className="font-bold">Export / Backup</h3>
        <p className="mt-1 mb-4 text-sm text-ink-500">Unduh seluruh stand, menu, foto, promo & pengaturan sebagai file JSON.</p>
        <Btn onClick={exportData}>Unduh backup</Btn>
      </div>
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <Upload className="mb-3 h-8 w-8 text-leaf-500" />
        <h3 className="font-bold">Import</h3>
        <p className="mt-1 mb-4 text-sm text-ink-500">Pulihkan data dari file backup, atau pindahkan katalog ke perangkat lain.</p>
        <Btn variant="dark" onClick={() => fileRef.current?.click()}>Pilih file…</Btn>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={(e) => importData(e.target.files?.[0])} />
      </div>
      <div className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <RefreshCw className="mb-3 h-8 w-8 text-chili-500" />
        <h3 className="font-bold">Reset ke data awal</h3>
        <p className="mt-1 mb-4 text-sm text-ink-500">Hapus semua perubahan dan kembalikan ke data contoh bawaan.</p>
        <Btn variant="danger" onClick={() => confirm("Yakin reset semua data? Perubahan yang belum di-backup akan hilang.") && (resetAll(), notify("Data direset"))}>
          Reset data
        </Btn>
      </div>
      <Link href="/" target="_blank" className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink-900/10 p-4 text-sm font-bold text-ink-500 hover:border-brand-300 hover:text-brand-600 md:col-span-3">
        <ExternalLink className="h-4 w-4" /> Buka website untuk melihat hasil perubahan
      </Link>
    </div>
  );
}
