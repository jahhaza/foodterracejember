import { cn } from "@/lib/format";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-md shadow-brand-500/30">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
          <path
            d="M5 14h22l-2 3H7z"
            fill="white"
            opacity=".95"
          />
          <path d="M8 17v9M24 17v9M16 17v9" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M9 10c0-2.5 3-2.5 3-5M15 10c0-2.5 3-2.5 3-5M21 10c0-2.5 3-2.5 3-5"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            opacity=".85"
          />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-lg font-bold tracking-tight",
            light ? "text-white" : "text-ink-900",
          )}
        >
          Food Terrace
        </span>
        <span
          className={cn(
            "block text-[10px] font-bold tracking-[0.25em] uppercase",
            light ? "text-brand-300" : "text-brand-600",
          )}
        >
          Mastrip · Jember
        </span>
      </span>
    </span>
  );
}
