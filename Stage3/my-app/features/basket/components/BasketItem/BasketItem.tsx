"use client";

import Image from "next/image";
import { useShallow } from "zustand/react/shallow";
import {
  useBasketStore,
  type BasketItem as BasketItemType,
} from "@/shared/store/useBasketStore";
import styles from "./BasketItem.module.css";

type Props = {
  item: BasketItemType;
};

export default function BasketItem({ item }: Props) {
  const { increase, decrease, removeItem } = useBasketStore(
    useShallow((state) => ({
      increase: state.increase,
      decrease: state.decrease,
      removeItem: state.removeItem,
    }))
  );

  const total = item.price * item.quantity;
  const oldTotal = total / (1 - item.discountPercentage / 100);

  return (
    <li className={styles.item}>
      <div className={styles.imageWrapper}>
        <Image src={item.thumbnail} alt={item.title} fill sizes="88px" className={styles.image} />
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.meta}>${item.price} / ədəd</p>
        {item.discountPercentage > 0 && (
          <span className={styles.discount}>-{item.discountPercentage}%</span>
        )}

        <div className={styles.controls}>
          <button
            className={styles.qtyButton}
            onClick={() => decrease(item.id)}
            aria-label="Azalt"
          >
            −
          </button>
          <span className={styles.qty}>{item.quantity}</span>
          <button
            className={styles.qtyButton}
            onClick={() => increase(item.id)}
            aria-label="Artır"
          >
            +
          </button>
          <button className={styles.remove} onClick={() => removeItem(item.id)}>
            Sil
          </button>
        </div>
      </div>

      <div className={styles.prices}>
        <span className={styles.total}>${total.toFixed(2)}</span>
        {item.discountPercentage > 0 && (
          <span className={styles.oldTotal}>${oldTotal.toFixed(2)}</span>
        )}
      </div>
    </li>
  );
}
