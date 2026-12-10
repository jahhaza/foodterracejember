"use client";

import { useState } from "react";
import { Pencil, Plus, Star, Trash2 } from "lucide-react";
import type { Stand } from "@/data/types";
import { allCategories, gradientPresets } from "@/data/stands";
import { slugify, useCatalog } from "@/store/catalog";
import { cn } from "@/lib/format";
import { FoodImage } from "../FoodImage";
import { Btn, Field, ImageField, Modal, inputCls } from "./ui";

const blank = (n: number): Stand => ({
  slug: "",
  code: `C${n}`,
  name: "",
  tagline: "",
  description: "",
  categories: [],
  emoji: "🍽️",
  gradient: gradientPresets[n % gradientPresets.length],
  rating: 4.5,
  reviews: 0,
  prepTime: "10–15 mnt",
  menu: [],
});

export function StandManager({ notify }: { notify: (msg: string) => void }) {
  const stands = useCatalog((s) => s.stands);
  const { upsertStand, deleteStand } = useCatalog();
  const [editing, setEditing] = useState<{ stand: Stand; original?: string } | null>(null);
  const [err, setErr] = useState("");

  const set = <K extends keyof Stand>(k: K, v: Stand[K]) =>
    setEditing((e) => (e ? { ...e, stand: { ...e.stand, [k]: v } } : e));

  const save = () => {
    if (!editing) return;
    const s = editing.stand;
    if (!s.name.trim()) return setErr("Nama stand wajib diisi");
    if (!s.code.trim()) return setErr("Nomor kios wajib diisi");
    let slug = editing.original ?? slugify(s.name);
    if (!editing.original) {
      let n = 2;
      const base = slug;
      while (stands.some((x) => x.slug === slug)) slug = `${base}-${n++}`;
    }
    upsertStand({ ...s, name: s.name.trim(), code: s.code.trim().toUpperCase(), slug }, editing.original);
    notify(editing.original ? `Stand "${s.name}" disimpan` : `Stand "${s.name}" ditambahkan`);
    setEditing(null);
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-ink-500">{stands.length} stand terdaftar. Kios berkode “A…” tampil di deret atas denah, lainnya di deret bawah.</p>
        <Btn onClick={() => { setErr(""); setEditing({ stand: blank(stands.length + 1) }); }}>
          <Plus className="h-4 w-4" /> Tambah stand
        </Btn>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stands.map((s) => (
          <div key={s.slug} className="overflow-hidden rounded-2xl border border-ink-900/5 bg-white">
            <div className="relative h-32">
              <FoodImage src={s.cover} alt={s.name} emoji={s.emoji} gradient={s.gradient} className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-black/40 px-2.5 py-0.5 text-xs font-bold text-white">Kios {s.code}</span>
              <p className="absolute bottom-3 left-3 font-display text-lg font-bold text-white">{s.emoji} {s.name}</p>
            </div>
            <div className="flex items-center justify-between p-3">
              <p className="flex items-center gap-1 text-xs font-semibold text-ink-500">
                <Star className="h-3.5 w-3.5 fill-turmeric-400 text-turmeric-400" /> {s.rating} · {s.menu.length} menu
              </p>
              <div className="flex gap-1">
                <button onClick={() => { setErr(""); setEditing({ stand: s, original: s.slug }); }} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200" aria-label={`Edit ${s.name}`}>
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Hapus stand "${s.name}" beserta ${s.menu.length} menunya?`)) {
                      deleteStand(s.slug);
                      notify(`Stand "${s.name}" dihapus`);
                    }
                  }}
                  className="grid h-9 w-9 place-items-center rounded-full text-chili-500 hover:bg-chili-500/10"
                  aria-label={`Hapus ${s.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing?.original ? "Edit stand" : "Tambah stand baru"}
        wide
        footer={
          <>
            {err && <span className="mr-auto self-center text-sm font-semibold text-chili-500">{err}</span>}
            <Btn variant="ghost" onClick={() => setEditing(null)}>Batal</Btn>
            <Btn onClick={save}>Simpan stand</Btn>
          </>
        }
      >
        {editing && (
          <div className="grid gap-5 md:grid-cols-[280px_1fr]">
            <div className="space-y-4">
              <Field label="Foto sampul stand">
                <ImageField value={editing.stand.cover} onChange={(v) => set("cover", v)} emoji={editing.stand.emoji} gradient={editing.stand.gradient} maxSize={1400} />
              </Field>
              <Field label="Warna aksen">
                <div className="grid grid-cols-5 gap-2">
                  {gradientPresets.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => set("gradient", g)}
                      className={cn("aspect-square rounded-xl bg-gradient-to-br ring-offset-2 transition", g, editing.stand.gradient === g && "ring-2 ring-ink-900")}
                      aria-label="Pilih warna"
                    />
                  ))}
                </div>
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nama stand *" className="sm:col-span-2">
                <input className={inputCls} value={editing.stand.name} onChange={(e) => set("name", e.target.value)} placeholder="mis. Warung Bu Siti" />
              </Field>
              <Field label="Nomor kios *" hint="A1–A5 deret atas, B1… deret bawah">
                <input className={inputCls} value={editing.stand.code} onChange={(e) => set("code", e.target.value)} />
              </Field>
              <Field label="Emoji ikon">
                <input className={inputCls} value={editing.stand.emoji} onChange={(e) => set("emoji", e.target.value)} maxLength={4} />
              </Field>
              <Field label="Tagline" className="sm:col-span-2">
                <input className={inputCls} value={editing.stand.tagline} onChange={(e) => set("tagline", e.target.value)} placeholder="mis. Masakan rumahan khas Madura" />
              </Field>
              <Field label="Deskripsi" className="sm:col-span-2">
                <textarea rows={3} className={inputCls} value={editing.stand.description} onChange={(e) => set("description", e.target.value)} />
              </Field>
              <Field label="Kategori" className="sm:col-span-2">
                <div className="flex flex-wrap gap-2">
                  {allCategories.map((c) => {
                    const on = editing.stand.categories.includes(c);
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => set("categories", on ? editing.stand.categories.filter((x) => x !== c) : [...editing.stand.categories, c])}
                        className={cn("rounded-full border px-3 py-1.5 text-xs font-bold transition", on ? "border-brand-500 bg-brand-500 text-white" : "border-ink-900/10 bg-white")}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </Field>
              <Field label="Estimasi siap saji">
                <input className={inputCls} value={editing.stand.prepTime} onChange={(e) => set("prepTime", e.target.value)} />
              </Field>
              <Field label="Rating (0–5)">
                <input className={inputCls} type="number" step="0.1" min="0" max="5" value={editing.stand.rating} onChange={(e) => set("rating", Math.min(5, Math.max(0, Number(e.target.value))))} />
              </Field>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
