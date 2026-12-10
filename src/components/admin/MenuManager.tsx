"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import type { MenuItem } from "@/data/types";
import { useCatalog } from "@/store/catalog";
import { rupiah, cn } from "@/lib/format";
import { FoodImage } from "../FoodImage";
import { Btn, Field, ImageField, Modal, Toggle, inputCls } from "./ui";

const blank = (): MenuItem => ({
  id: "",
  name: "",
  desc: "",
  longDesc: "",
  price: 0,
  type: "makanan",
  emoji: "🍽️",
});

export function MenuManager({ notify }: { notify: (msg: string) => void }) {
  const stands = useCatalog((s) => s.stands);
  const { upsertItem, deleteItem, toggleItem } = useCatalog();
  const [standSlug, setStandSlug] = useState(stands[0]?.slug ?? "");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const stand = stands.find((s) => s.slug === standSlug) ?? stands[0];

  const items = useMemo(
    () => (stand?.menu ?? []).filter((i) => !q || i.name.toLowerCase().includes(q.toLowerCase())),
    [stand, q],
  );

  if (!stand) return <p className="text-ink-500">Belum ada stand. Tambahkan stand terlebih dahulu di tab Stand.</p>;

  const save = () => {
    if (!editing) return;
    const e: Record<string, string> = {};
    if (!editing.name.trim()) e.name = "Nama wajib diisi";
    if (!editing.price || editing.price < 0) e.price = "Harga harus lebih dari 0";
    setErrors(e);
    if (Object.keys(e).length) return;
    const isNew = !editing.id;
    const item = { ...editing, name: editing.name.trim(), id: editing.id || `${stand.slug}-${Date.now().toString(36)}` };
    upsertItem(stand.slug, item);
    notify(isNew ? `Menu "${item.name}" ditambahkan` : `Menu "${item.name}" disimpan`);
    setEditing(null);
  };

  const set = <K extends keyof MenuItem>(k: K, v: MenuItem[K]) => setEditing((e) => (e ? { ...e, [k]: v } : e));

  return (
    <div>
      {/* Pilih stand */}
      <div className="no-scrollbar -mx-1 mb-5 flex gap-2 overflow-x-auto px-1 pb-1">
        {stands.map((s) => (
          <button
            key={s.slug}
            onClick={() => setStandSlug(s.slug)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition",
              s.slug === stand.slug ? "border-ink-900 bg-ink-900 text-white" : "border-ink-900/10 bg-white hover:border-brand-300",
            )}
          >
            <span>{s.emoji}</span> {s.name}
            <span className={cn("rounded-full px-1.5 text-[10px]", s.slug === stand.slug ? "bg-white/20" : "bg-cream-200")}>{s.menu.length}</span>
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Cari menu di ${stand.name}…`} className={cn(inputCls, "pl-9")} />
        </label>
        <Btn onClick={() => { setErrors({}); setEditing(blank()); }}>
          <Plus className="h-4 w-4" /> Tambah menu baru
        </Btn>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ink-900/5 bg-white">
        <div className="hidden grid-cols-[1fr_120px_220px_90px] gap-4 border-b border-ink-900/5 bg-cream-100 px-4 py-2.5 text-xs font-bold text-ink-500 md:grid">
          <span>Produk</span>
          <span>Harga</span>
          <span>Status</span>
          <span className="text-right">Aksi</span>
        </div>
        <AnimatePresence initial={false}>
          {items.map((it) => (
            <motion.div
              key={it.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-ink-900/5 px-4 py-3 last:border-0 md:grid-cols-[1fr_120px_220px_90px] md:gap-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FoodImage src={it.image} alt={it.name} emoji={it.emoji} gradient={stand.gradient} emojiSize="text-2xl" className="h-14 w-14 shrink-0 rounded-xl" />
                <div className="min-w-0">
                  <p className="truncate font-bold">{it.name}</p>
                  <p className="truncate text-xs text-ink-500">{it.desc || "—"}</p>
                  <p className="text-sm font-extrabold text-brand-600 md:hidden">{rupiah(it.price)}</p>
                </div>
              </div>
              <p className="hidden font-bold md:block">{rupiah(it.price)}</p>
              <div className="col-span-2 flex flex-wrap gap-3 md:col-span-1">
                <Toggle checked={!!it.popular} onChange={() => toggleItem(stand.slug, it.id, "popular")} label="Terlaris" />
                <Toggle checked={!!it.soldOut} onChange={() => toggleItem(stand.slug, it.id, "soldOut")} label="Habis" color="bg-chili-500" />
              </div>
              <div className="col-start-2 row-start-1 flex justify-end gap-1 md:col-start-auto md:row-start-auto">
                <button onClick={() => { setErrors({}); setEditing(it); }} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200" aria-label={`Edit ${it.name}`}>
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Hapus menu "${it.name}"?`)) {
                      deleteItem(stand.slug, it.id);
                      notify(`Menu "${it.name}" dihapus`);
                    }
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full text-chili-500 hover:bg-chili-500/10"
                  aria-label={`Hapus ${it.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {items.length === 0 && <p className="p-8 text-center text-sm text-ink-500">Belum ada menu. Klik “Tambah menu baru”.</p>}
      </div>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.id ? "Edit menu" : `Tambah menu · ${stand.name}`}
        wide
        footer={
          <>
            <Btn variant="ghost" onClick={() => setEditing(null)}>Batal</Btn>
            <Btn onClick={save}>Simpan menu</Btn>
          </>
        }
      >
        {editing && (
          <div className="grid gap-5 md:grid-cols-[260px_1fr]">
            <div>
              <ImageField value={editing.image} onChange={(v) => set("image", v)} emoji={editing.emoji} gradient={stand.gradient} />
              <div className="mt-4 space-y-3">
                <Toggle checked={!!editing.popular} onChange={(v) => set("popular", v)} label="Tandai Terlaris ⭐" />
                <Toggle checked={!!editing.spicy} onChange={(v) => set("spicy", v)} label="Menu pedas 🌶" color="bg-chili-500" />
                <Toggle checked={!!editing.soldOut} onChange={(v) => set("soldOut", v)} label="Sedang habis" color="bg-ink-900" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nama menu *" className="sm:col-span-2">
                <input className={cn(inputCls, errors.name && "border-chili-500")} value={editing.name} onChange={(e) => set("name", e.target.value)} placeholder="mis. Nasi Goreng Spesial" />
                {errors.name && <span className="text-xs font-semibold text-chili-500">{errors.name}</span>}
              </Field>
              <Field label="Harga (Rp) *">
                <input
                  className={cn(inputCls, errors.price && "border-chili-500")}
                  inputMode="numeric"
                  value={editing.price ? editing.price.toLocaleString("id-ID") : ""}
                  onChange={(e) => set("price", Number(e.target.value.replace(/\D/g, "")) || 0)}
                  placeholder="15.000"
                />
                {errors.price && <span className="text-xs font-semibold text-chili-500">{errors.price}</span>}
              </Field>
              <Field label="Jenis">
                <select className={inputCls} value={editing.type} onChange={(e) => set("type", e.target.value as MenuItem["type"])}>
                  <option value="makanan">🍽️ Makanan</option>
                  <option value="minuman">🥤 Minuman</option>
                </select>
              </Field>
              <Field label="Emoji (cadangan jika tanpa foto)">
                <input className={inputCls} value={editing.emoji} onChange={(e) => set("emoji", e.target.value)} maxLength={4} />
              </Field>
              <Field label="Deskripsi singkat" hint="Tampil di kartu produk">
                <input className={inputCls} value={editing.desc} onChange={(e) => set("desc", e.target.value)} placeholder="mis. Telur, ayam suwir, kerupuk" />
              </Field>
              <Field label="Deskripsi lengkap" hint="Tampil saat produk diklik" className="sm:col-span-2">
                <textarea rows={4} className={inputCls} value={editing.longDesc ?? ""} onChange={(e) => set("longDesc", e.target.value)} placeholder="Ceritakan bahan, cara masak, porsi, rasa…" />
              </Field>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
