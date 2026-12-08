import type { Basket } from "@/features/basket/types";
import Button from "@/shared/components/Button";
import styles from "./BasketSummary.module.css";

type Props = {
  basket: Basket;
};

export default function BasketSummary({ basket }: Props) {
  const discount = basket.total - basket.discountedTotal;

  return (
    <aside className={styles.summary}>
      <h2 className={styles.heading}>Sifariş xülasəsi</h2>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>Məhsul sayı</dt>
          <dd>{basket.totalQuantity}</dd>
        </div>
        <div className={styles.row}>
          <dt>Cəmi</dt>
          <dd>${basket.total.toFixed(2)}</dd>
        </div>
        <div className={`${styles.row} ${styles.discount}`}>
          <dt>Endirim</dt>
          <dd>-${discount.toFixed(2)}</dd>
        </div>
        <div className={`${styles.row} ${styles.final}`}>
          <dt>Ödəniləcək</dt>
          <dd>${basket.discountedTotal.toFixed(2)}</dd>
        </div>
      </dl>

      <Button fullWidth>Sifarişi tamamla</Button>
    </aside>
  );
}
