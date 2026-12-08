import Section from "@/shared/components/Section";
import styles from "./Features.module.css";

const FEATURES = [
  {
    icon: "🚚",
    title: "Sürətli çatdırılma",
    text: "Sifarişin 24 saat ərzində qapında.",
  },
  {
    icon: "💳",
    title: "Təhlükəsiz ödəniş",
    text: "Bütün ödənişlər şifrələnmiş kanalla həyata keçirilir.",
  },
  {
    icon: "↩️",
    title: "Asan qaytarma",
    text: "14 gün ərzində heç bir sual vermədən geri qaytar.",
  },
  {
    icon: "⭐",
    title: "Keyfiyyət zəmanəti",
    text: "Yalnız yoxlanılmış və yüksək reytinqli məhsullar.",
  },
];

export default function Features() {
  return (
    <div id="features">
      <Section
        title="Niyə biz?"
        description="Alış-verişi rahat və təhlükəsiz edən üstünlüklər"
        variant="muted"
      >
        <div className={styles.grid}>
          {FEATURES.map((feature) => (
            <div key={feature.title} className={styles.card}>
              <span className={styles.icon}>{feature.icon}</span>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.text}>{feature.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
