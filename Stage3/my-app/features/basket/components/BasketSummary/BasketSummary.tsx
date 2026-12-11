"use client";

import { useShallow } from "zustand/react/shallow";
import {
  useBasketStore,
  selectTotalQuantity,
  selectTotalPrice,
  selectOldTotalPrice,
} from "@/shared/store/useBasketStore";
import Button from "@/shared/components/Button";
import styles from "./BasketSummary.module.css";

export default function BasketSummary() {
  const { totalQuantity, totalPrice, oldTotalPrice, clear } = useBasketStore(
    useShallow((state) => ({
      totalQuantity: selectTotalQuantity(state),
      totalPrice: selectTotalPrice(state),
      oldTotalPrice: selectOldTotalPrice(state),
      clear: state.clear,
    }))
  );

  const discount = oldTotalPrice - totalPrice;

  return (
    <aside className={styles.summary}>
      <h2 className={styles.heading}>Sifariş xülasəsi</h2>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Məhsul sayı</dt>
          <dd>{totalQuantity}</dd>
        </div>
        <div className={styles.row}>
          <dt>Cəmi</dt>
          <dd>${oldTotalPrice.toFixed(2)}</dd>
        </div>
        <div className={`${styles.row} ${styles.discount}`}>
          <dt>Endirim</dt>
          <dd>-${discount.toFixed(2)}</dd>
        </div>
        <div className={`${styles.row} ${styles.final}`}>
          <dt>Ödəniləcək</dt>
          <dd>${totalPrice.toFixed(2)}</dd>
        </div>
      </dl>

      <Button fullWidth>Sifarişi tamamla</Button>
      <Button fullWidth variant="secondary" onClick={clear}>
        Səbəti təmizlə
      </Button>
    </aside>
  );
}
