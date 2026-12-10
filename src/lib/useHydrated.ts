"use client";
import { useEffect, useState } from "react";

/** true setelah komponen ter-mount di browser (menghindari hydration mismatch untuk data localStorage). */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
