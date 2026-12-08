import Image from "next/image";
import type { BasketProduct } from "@/features/basket/types";
import styles from "./BasketItem.module.css";

type Props = {
  item: BasketProduct;
};

export default function BasketItem({ item }: Props) {
  return (
    <li className={styles.item}>
      <div className={styles.imageWrapper}>
        <Image src={item.thumbnail} alt={item.title} fill sizes="88px" className={styles.image} />
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.meta}>
          ${item.price} × {item.quantity}
        </p>
        <span className={styles.discount}>-{item.discountPercentage}%</span>
      </div>

      <div className={styles.prices}>
        <span className={styles.total}>${item.discountedTotal.toFixed(2)}</span>
        <span className={styles.oldTotal}>${item.total.toFixed(2)}</span>
      </div>
    </li>
  );
}
