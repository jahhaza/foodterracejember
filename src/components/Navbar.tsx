"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart, resolveCart } from "@/store/cart";
import { useStands } from "@/store/catalog";
import { useHydrated } from "@/lib/useHydrated";
import { cn } from "@/lib/format";
import { OpenBadge } from "./OpenBadge";
import { Logo } from "./Logo";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/#tentang", label: "Tentang" },
  { href: "/stand", label: "Stand & Menu" },
  { href: "/#promo", label: "Promo" },
  { href: "/delivery", label: "Delivery" },
  { href: "/pesanan", label: "Pesanan" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const setOpen = useCart((s) => s.setOpen);
  const stands = useStands();
  const hydrated = useHydrated();
  const { count } = resolveCart(lines, stands);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  if (pathname.startsWith("/admin")) return null;

  // Di beranda, hero berwarna gelap → navbar putih transparan sampai discroll
  const onDark = pathname === "/" && !scrolled && !mobileOpen;

  const isActive = (href: string) =>
    href.includes("#") ? false : href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-all duration-300", scrolled ? "py-2" : "py-4")}>
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all duration-300 sm:px-6",
          scrolled || mobileOpen
            ? "mx-3 border border-ink-900/5 bg-cream-50/85 shadow-lg shadow-ink-900/5 backdrop-blur-xl xl:mx-auto"
            : "bg-transparent",
        )}
      >
        <Link href="/" className="shrink-0" aria-label="Beranda Food Terrace Mastrip">
          <Logo light={onDark} />
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.href} className="relative">
              <Link
                href={l.href}
                className={cn(
                  "relative z-10 block rounded-full px-3.5 py-2 text-sm font-semibold transition-colors",
                  isActive(l.href)
                    ? onDark
                      ? "text-ink-900"
                      : "text-white"
                    : onDark
                      ? "text-white/85 hover:text-white"
                      : "text-ink-700 hover:text-brand-600",
                )}
              >
                {l.label}
              </Link>
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-pill"
                  className={cn("absolute inset-0 rounded-full", onDark ? "bg-white" : "bg-ink-900")}
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden xl:block">
            <OpenBadge dark={onDark} />
          </div>
          <button
            onClick={() => setOpen(true)}
            className="group relative flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:bg-brand-600"
            aria-label="Buka keranjang"
          >
            <ShoppingBag className="h-4 w-4 transition group-hover:rotate-[-8deg]" />
            <span className="hidden sm:inline">Keranjang</span>
            <AnimatePresence>
              {hydrated && count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                  className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs font-extrabold text-brand-600"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full lg:hidden",
              onDark ? "bg-white text-ink-900" : "bg-ink-900 text-white",
            )}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            className="mx-3 mt-2 rounded-3xl border border-ink-900/5 bg-cream-50/95 p-3 shadow-xl backdrop-blur-xl lg:hidden"
          >
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <Link
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-2xl px-4 py-3 font-semibold",
                    isActive(l.href) ? "bg-ink-900 text-white" : "text-ink-800 hover:bg-cream-200",
                  )}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div className="px-4 pt-3 pb-1">
              <OpenBadge />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
