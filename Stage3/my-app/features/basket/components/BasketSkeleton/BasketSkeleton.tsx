import styles from "./BasketSkeleton.module.css";

type Props = {
  rows?: number;
};

export default function BasketSkeleton({ rows = 3 }: Props) {
  return (
    <div className={styles.layout} aria-busy="true" aria-label="Basket loading">
      <div className={styles.list}>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className={styles.item}>
            <div className={`${styles.block} ${styles.image}`} />
            <div className={styles.info}>
              <div className={`${styles.block} ${styles.title}`} />
              <div className={`${styles.block} ${styles.meta}`} />
            </div>
            <div className={`${styles.block} ${styles.price}`} />
          </div>
        ))}
      </div>
      <div className={`${styles.block} ${styles.summary}`} />
    </div>
  );
}
