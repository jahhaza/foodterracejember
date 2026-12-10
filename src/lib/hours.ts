import { site } from "@/data/site";

/** Jam saat ini di zona WIB (Asia/Jakarta), terlepas dari zona waktu perangkat. */
export function jakartaNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { h, m };
}

export function openStatus(date = new Date()) {
  const { h, m } = jakartaNow(date);
  const { open, close } = site.hours;
  const minutes = h * 60 + m;
  const isOpen = minutes >= open * 60 && minutes < close * 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (isOpen) {
    const left = close * 60 - minutes;
    return {
      isOpen,
      label: left <= 60 ? `Tutup ${left} menit lagi` : `Buka sampai ${pad(close)}.00 WIB`,
    };
  }
  return { isOpen, label: `Buka lagi pukul ${pad(open)}.00 WIB` };
}
