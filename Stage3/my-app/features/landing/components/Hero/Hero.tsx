import Button from "@/shared/components/Button";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.badge}>Yeni kolleksiya 2026</span>
        <h1 className={styles.title}>
          Ehtiyacın olan hər şey <span>bir yerdə</span>
        </h1>
        <p className={styles.subtitle}>
          Smartfonlardan kosmetikaya, mebeldən ərzağa qədər yüzlərlə məhsulu
          kəşf et. Sürətli çatdırılma, sərfəli qiymətlər.
        </p>
        <div className={styles.actions}>
          <Button href="/products">Məhsullara bax</Button>
          <Button href="#features" variant="secondary">
            Ətraflı
          </Button>
        </div>
      </div>
    </section>
  );
}
