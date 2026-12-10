"use client";
import { useEffect } from "react";
import { useCatalog } from "@/store/catalog";

export function CatalogHydrator() {
  useEffect(() => {
    useCatalog.persist.rehydrate();
  }, []);
  return null;
}
