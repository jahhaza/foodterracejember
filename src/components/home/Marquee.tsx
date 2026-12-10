"use client";

import { useStands } from "@/store/catalog";

export function Marquee() {
  const stands = useStands();
  const items = stands.flatMap((s) => s.menu.slice(0, 2).map((m) => `${m.emoji} ${m.name}`));
  const loop = [...items, ...items];
  return (
    <div className="relative z-10 -mt-1 -rotate-1 overflow-hidden bg-brand-500 py-4 text-white shadow-xl">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl font-bold">
            {t}
            <span className="text-ink-900">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
