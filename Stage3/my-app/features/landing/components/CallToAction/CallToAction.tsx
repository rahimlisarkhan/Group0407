import Section from "@/shared/components/Section";
import Button from "@/shared/components/Button";
import styles from "./CallToAction.module.css";

export default function CallToAction() {
  return (
    <Section variant="dark">
      <div className={styles.content}>
        <h2 className={styles.title}>Alış-verişə hazırsan?</h2>
        <p className={styles.text}>
          Yüzlərlə məhsul səni gözləyir. İndi kəşf etməyə başla.
        </p>
        <div className={styles.action}>
          <Button href="/products" variant="light">Məhsullara keç</Button>
        </div>
      </div>
    </Section>
  );
}
