import { stands } from "@/data/stands";

export function Marquee() {
  const items = stands.flatMap((s) => s.menu.slice(0, 2).map((m) => `${m.emoji} ${m.name}`));
  const loop = [...items, ...items];
  return (
    <div className="relative -rotate-1 overflow-hidden bg-ink-900 py-4 text-cream-100">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl font-bold">
            {t}
            <span className="text-brand-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
