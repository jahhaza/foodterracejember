"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";

/** Gambar produk/stand dengan fallback gradient + emoji bila gambar kosong atau gagal dimuat. */
export function FoodImage({
  src,
  alt,
  emoji,
  gradient = "from-brand-300 to-brand-500",
  className,
  imgClassName,
  eager,
  emojiSize = "text-6xl",
}: {
  src?: string;
  alt: string;
  emoji?: string;
  gradient?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  emojiSize?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Gambar bisa selesai dimuat sebelum React hydrate (onLoad terlewat) → cek manual.
  useEffect(() => {
    setFailed(false);
    const el = ref.current;
    if (el?.complete) {
      if (el.naturalWidth > 0) setLoaded(true);
      else if (src) setFailed(true);
    } else setLoaded(false);
  }, [src]);
  const showImg = src && !failed;
  const isPositioned = (className ?? "").split(/\s+/).some((c) => c === "absolute" || c === "fixed");
  return (
    <div className={cn("overflow-hidden bg-gradient-to-br", !isPositioned && "relative", gradient, className)}>
      {!showImg && (
        <div className={cn("absolute inset-0 grid place-items-center drop-shadow-lg", emojiSize)}>{emoji ?? "🍽️"}</div>
      )}
      {showImg && (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed(true)}
          onLoad={() => setLoaded(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition duration-700",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
