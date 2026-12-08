import styles from "./ProductDetailSkeleton.module.css";

type Props = {
  lines?: number;
};

export default function ProductDetailSkeleton({ lines = 4 }: Props) {
  return (
    <div className={styles.top} aria-busy="true" aria-label="Product loading">
      <div className={`${styles.block} ${styles.image}`} />
      <div className={styles.info}>
        <div className={`${styles.block} ${styles.category}`} />
        <div className={`${styles.block} ${styles.title}`} />
        <div className={`${styles.block} ${styles.price}`} />
        {Array.from({ length: lines }, (_, index) => (
          <div key={index} className={`${styles.block} ${styles.line}`} />
        ))}
        <div className={`${styles.block} ${styles.button}`} />
      </div>
    </div>
  );
}
