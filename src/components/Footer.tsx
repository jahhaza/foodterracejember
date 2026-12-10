import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { stands } from "@/data/stands";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-900 text-cream-100">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-cream-200/70">
            {site.alias}: pusat kuliner keluarga di jantung Jember. {stands.length}+ stand, ratusan pilihan rasa, satu meja bersama.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-[0.2em] text-brand-300 uppercase">Jelajahi</h3>
          <ul className="space-y-2 text-sm">
            {[
              ["/", "Beranda"],
              ["/stand", "Semua Stand"],
              ["/delivery", "Pesan Antar"],
              ["/pesanan", "Lacak Pesanan"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-cream-200/80 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-[0.2em] text-brand-300 uppercase">Stand Favorit</h3>
          <ul className="space-y-2 text-sm">
            {stands.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link href={`/stand/${s.slug}`} className="text-cream-200/80 transition hover:text-white">
                  {s.emoji} {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-[0.2em] text-brand-300 uppercase">Kunjungi Kami</h3>
          <ul className="space-y-3 text-sm text-cream-200/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 shrink-0 text-brand-300" />{site.address}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-brand-300" />{site.hoursLabel}</li>
            <li className="flex gap-3">
              <MessageCircle className="h-4 w-4 shrink-0 text-brand-300" />
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-white">
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-brand-300" />{site.email}</li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-cream-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name} Jember. All rights reserved.</p>
          <p>Dibuat dengan ❤️ dan sambal di Jember.</p>
        </div>
      </div>
    </footer>
  );
}
