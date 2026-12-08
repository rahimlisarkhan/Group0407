import styles from "./ProductListSkeleton.module.css";

type Props = {
  count?: number;
};

export default function ProductListSkeleton({ count = 8 }: Props) {
  return (
    <div className={styles.grid} aria-busy="true" aria-label="Products loading">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={styles.card}>
          <div className={`${styles.block} ${styles.image}`} />
          <div className={styles.body}>
            <div className={`${styles.block} ${styles.category}`} />
            <div className={`${styles.block} ${styles.title}`} />
            <div className={`${styles.block} ${styles.line}`} />
            <div className={`${styles.block} ${styles.lineShort}`} />
            <div className={styles.footer}>
              <div className={`${styles.block} ${styles.price}`} />
              <div className={`${styles.block} ${styles.rating}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
