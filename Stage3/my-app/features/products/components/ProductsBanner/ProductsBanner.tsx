import styles from "./ProductsBanner.module.css";

const perks = ["🚚 Pulsuz çatdırılma", "↩️ 14 gün qaytarma", "🔒 Təhlükəsiz ödəniş"];

export default function ProductsBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>Məhsul kataloqu</h2>
          <p className={styles.subtitle}>Ən yaxşı qiymətlərlə yüzlərlə məhsul</p>
        </div>
        <ul className={styles.perks}>
          {perks.map((perk) => (
            <li key={perk} className={styles.perk}>
              {perk}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
