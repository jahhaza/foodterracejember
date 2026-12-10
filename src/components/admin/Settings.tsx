"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { SiteSettings } from "@/data/types";
import { useCatalog } from "@/store/catalog";
import { cn } from "@/lib/format";
import { Btn, Field, Toggle, inputCls } from "./ui";

export function Settings({ notify }: { notify: (msg: string) => void }) {
  const site = useCatalog((s) => s.site);
  const updateSite = useCatalog((s) => s.updateSite);
  const [form, setForm] = useState<SiteSettings>(site);
  const [err, setErr] = useState("");
  useEffect(() => setForm(site), [site]);

  const set = <K extends keyof SiteSettings>(k: K, v: SiteSettings[K]) => setForm((f) => ({ ...f, [k]: v }));
  const dirty = JSON.stringify(form) !== JSON.stringify(site);

  const save = () => {
    const wa = form.whatsapp.replace(/\D/g, "");
    if (!/^62\d{8,13}$/.test(wa)) return setErr("Nomor WhatsApp harus diawali 62, mis. 6281234567890");
    if (!/^\d{4,8}$/.test(form.adminPin)) return setErr("PIN admin harus 4–8 digit angka");
    setErr("");
    updateSite({ ...form, whatsapp: wa });
    notify("Pengaturan disimpan");
  };

  const order = [1, 2, 3, 4, 5, 6, 0];

  return (
    <div className="space-y-6 pb-24">
      <section className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <h3 className="mb-4 font-display text-xl font-bold">Profil usaha</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama usaha"><input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} /></Field>
          <Field label="Nama lain / alias"><input className={inputCls} value={form.alias} onChange={(e) => set("alias", e.target.value)} /></Field>
          <Field label="Alamat lengkap" className="sm:col-span-2"><input className={inputCls} value={form.address} onChange={(e) => set("address", e.target.value)} /></Field>
          <Field label="Kata kunci Google Maps" hint="Nama tempat persis seperti di Google Maps, atau koordinat “-8.16,113.71”">
            <input className={inputCls} value={form.mapsQuery} onChange={(e) => set("mapsQuery", e.target.value)} />
          </Field>
          <Field label="Instagram (tanpa @)"><input className={inputCls} value={form.instagram} onChange={(e) => set("instagram", e.target.value)} /></Field>
          <Field label="Nomor WhatsApp admin (format 62…)" hint="Semua pesanan pelanggan dikirim ke nomor ini">
            <input className={inputCls} value={form.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} inputMode="numeric" />
          </Field>
          <Field label="Nomor WA untuk ditampilkan"><input className={inputCls} value={form.whatsappDisplay} onChange={(e) => set("whatsappDisplay", e.target.value)} /></Field>
          <Field label="Email"><input className={inputCls} value={form.email} onChange={(e) => set("email", e.target.value)} /></Field>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <h3 className="mb-4 font-display text-xl font-bold">Jam operasional</h3>
        <div className="space-y-2">
          {order.map((d) => {
            const s = form.schedule[d];
            const upd = (patch: Partial<typeof s>) => set("schedule", form.schedule.map((x, i) => (i === d ? { ...x, ...patch } : x)));
            return (
              <div key={d} className="grid grid-cols-[90px_1fr] items-center gap-3 rounded-xl bg-cream-100 px-4 py-2.5 sm:grid-cols-[110px_140px_1fr_1fr]">
                <span className="font-bold">{s.day}</span>
                <Toggle checked={!s.closed} onChange={(v) => upd({ closed: !v })} label={s.closed ? "Tutup" : "Buka"} color="bg-leaf-500" />
                <input type="time" disabled={s.closed} className={cn(inputCls, "py-1.5")} value={s.open} onChange={(e) => upd({ open: e.target.value })} aria-label={`Jam buka ${s.day}`} />
                <input type="time" disabled={s.closed} className={cn(inputCls, "py-1.5")} value={s.close} onChange={(e) => upd({ close: e.target.value })} aria-label={`Jam tutup ${s.day}`} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <h3 className="mb-4 font-display text-xl font-bold">Delivery & ongkir</h3>
        <div className="mb-4 grid gap-4 sm:grid-cols-2">
          <Field label="Minimal belanja gratis ongkir (Rp)">
            <input className={inputCls} inputMode="numeric" value={form.freeDeliveryMin} onChange={(e) => set("freeDeliveryMin", Number(e.target.value.replace(/\D/g, "")) || 0)} />
          </Field>
          <Field label="Biaya layanan per pesanan (Rp)">
            <input className={inputCls} inputMode="numeric" value={form.serviceFee} onChange={(e) => set("serviceFee", Number(e.target.value.replace(/\D/g, "")) || 0)} />
          </Field>
        </div>
        <p className="mb-2 text-xs font-bold text-ink-700">Zona pengantaran</p>
        <div className="space-y-2">
          {form.zones.map((z, i) => {
            const upd = (patch: Partial<typeof z>) => set("zones", form.zones.map((x, k) => (k === i ? { ...x, ...patch } : x)));
            return (
              <div key={z.id} className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2">
                <input className={inputCls} value={z.name} onChange={(e) => upd({ name: e.target.value })} placeholder="Nama zona" aria-label="Nama zona" />
                <input className={inputCls} value={z.eta} onChange={(e) => upd({ eta: e.target.value })} placeholder="Estimasi" aria-label="Estimasi" />
                <input className={inputCls} inputMode="numeric" value={z.fee} onChange={(e) => upd({ fee: Number(e.target.value.replace(/\D/g, "")) || 0 })} aria-label="Ongkir" />
                <button onClick={() => set("zones", form.zones.filter((_, k) => k !== i))} className="grid h-10 w-10 place-items-center rounded-full text-chili-500 hover:bg-chili-500/10" aria-label="Hapus zona">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
        <Btn variant="ghost" className="mt-3" onClick={() => set("zones", [...form.zones, { id: `zona-${Date.now().toString(36)}`, name: "", eta: "20–30 mnt", fee: 10000 }])}>
          <Plus className="h-4 w-4" /> Tambah zona
        </Btn>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-ink-900/5">
        <h3 className="mb-4 font-display text-xl font-bold">Keamanan</h3>
        <Field label="PIN masuk panel admin" hint="4–8 digit. Ganti dari PIN bawaan (1234) sebelum website dipublikasikan.">
          <input className={cn(inputCls, "max-w-xs font-mono tracking-[0.4em]")} value={form.adminPin} onChange={(e) => set("adminPin", e.target.value.replace(/\D/g, "").slice(0, 8))} inputMode="numeric" />
        </Field>
      </section>

      <div className={cn("fixed inset-x-0 bottom-0 z-30 border-t border-ink-900/5 bg-white/90 backdrop-blur transition lg:left-64", dirty ? "translate-y-0" : "translate-y-full")}>
        <div className="flex items-center justify-end gap-3 px-6 py-3">
          {err && <span className="mr-auto text-sm font-semibold text-chili-500">{err}</span>}
          <span className="text-sm text-ink-500">Ada perubahan yang belum disimpan</span>
          <Btn variant="ghost" onClick={() => setForm(site)}>Batalkan</Btn>
          <Btn onClick={save}>Simpan pengaturan</Btn>
        </div>
      </div>
    </div>
  );
}
