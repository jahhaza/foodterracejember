"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";
import { useSite } from "@/store/catalog";
import { cn } from "@/lib/format";

export function OpenBadge({ className, dark }: { className?: string; dark?: boolean }) {
  const site = useSite();
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);

  useEffect(() => {
    const tick = () => setStatus(openStatus(site.schedule));
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, [site.schedule]);

  if (!status) {
    return <span className={cn("inline-block h-8 w-40 animate-pulse rounded-full bg-ink-900/5", className)} />;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold",
        dark
          ? "bg-white/15 text-white backdrop-blur"
          : status.isOpen
            ? "bg-leaf-500/10 text-leaf-600"
            : "bg-chili-500/10 text-chili-500",
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-500 opacity-75" />
        )}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", status.isOpen ? "bg-leaf-500" : "bg-chili-500")} />
      </span>
      {status.isOpen ? "Buka" : "Tutup"} · {status.label}
    </span>
  );
}
