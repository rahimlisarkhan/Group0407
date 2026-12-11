"use client";

import Link from "next/link";
import {
  useBasketStore,
  selectTotalQuantity,
} from "@/shared/store/useBasketStore";
import styles from "./BasketBadge.module.css";

type Props = {
  className?: string;
};

// Header-dəki "Səbət" linki + məhsul sayı
export default function BasketBadge({ className }: Props) {
  // Yalnız lazım olan dəyəri götürürük – say dəyişəndə yenidən render olur
  const count = useBasketStore(selectTotalQuantity);

  return (
    <Link href="/basket" className={`${styles.link} ${className ?? ""}`}>
      Səbət
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </Link>
  );
}
