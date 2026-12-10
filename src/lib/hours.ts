import type { DaySchedule } from "@/data/types";

/** Hari & jam saat ini di zona WIB (Asia/Jakarta), terlepas dari zona waktu perangkat. */
export function jakartaNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dayIdx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day: dayIdx < 0 ? 0 : dayIdx, h: Number(get("hour")) % 24, m: Number(get("minute")) };
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};
export const fmtHour = (hhmm: string) => hhmm.replace(":", ".");

export function openStatus(schedule: DaySchedule[], date = new Date()) {
  const { day, h, m } = jakartaNow(date);
  const now = h * 60 + m;
  const today = schedule[day];
  if (today && !today.closed) {
    const o = toMin(today.open);
    const c = toMin(today.close);
    if (now >= o && now < c) {
      const left = c - now;
      return {
        isOpen: true,
        today: day,
        label: left <= 60 ? `Tutup ${left} menit lagi` : `Buka sampai ${fmtHour(today.close)} WIB`,
      };
    }
    if (now < o) return { isOpen: false, today: day, label: `Buka hari ini ${fmtHour(today.open)} WIB` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = schedule[(day + i) % 7];
    if (d && !d.closed) {
      return {
        isOpen: false,
        today: day,
        label: i === 1 ? `Buka besok ${fmtHour(d.open)} WIB` : `Buka ${d.day} ${fmtHour(d.open)} WIB`,
      };
    }
  }
  return { isOpen: false, today: day, label: "Sementara tutup" };
}
