"use client";

import { useEffect } from "react";
import { useBasketStore } from "@/shared/store/useBasketStore";

// Səbəti localStorage-dan YALNIZ brauzerdə oxuyur.
// Server və brauzerin ilk render-i eyni olsun deyə (hydration xətası olmasın)
// bunu useEffect-də edirik. Root layout-da bir dəfə qoyulur.
export default function BasketHydration() {
  useEffect(() => {
    useBasketStore.persist.rehydrate();
  }, []);

  return null;
}
