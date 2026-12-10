"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Mail, MapPin, MessageCircle, AtSign, Lock } from "lucide-react";
import { useSite, useStands } from "@/store/catalog";
import { waLink } from "@/lib/whatsapp";
import { fmtHour } from "@/lib/hours";
import { Logo } from "./Logo";

export function Footer() {
  const site = useSite();
  const stands = useStands();
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const weekday = site.schedule[1];
  const weekend = site.schedule[6];

  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-900 text-cream-100">
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-cream-200/70">
            {site.alias}: pusat kuliner keluarga di jantung Jember. {stands.length}+ stand, ratusan pilihan rasa, satu meja bersama.
          </p>
          <div className="flex gap-2">
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-500" aria-label="Instagram">
              <AtSign className="h-4 w-4" />
            </a>
            <a href={waLink(site.whatsapp)} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-leaf-500" aria-label="WhatsApp">
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold tracking-[0.2em] text-brand-300 uppercase">Jelajahi</h3>
          <ul className="space-y-2 text-sm">
            {[
              ["/#tentang", "Tentang Kami"],
              ["/stand", "Stand & Menu"],
              ["/#promo", "Promo & Event"],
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
            <li className="flex gap-3">
              <Clock className="h-4 w-4 shrink-0 text-brand-300" />
              <span>
                Sen–Jum {fmtHour(weekday.open)}–{fmtHour(weekday.close)}
                <br />
                Sab–Min {fmtHour(weekend.open)}–{fmtHour(weekend.close)} WIB
              </span>
            </li>
            <li className="flex gap-3">
              <MessageCircle className="h-4 w-4 shrink-0 text-brand-300" />
              <a href={waLink(site.whatsapp)} target="_blank" rel="noreferrer" className="hover:text-white">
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
          <Link href="/admin" className="flex items-center gap-1 hover:text-white">
            <Lock className="h-3 w-3" /> Panel Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
