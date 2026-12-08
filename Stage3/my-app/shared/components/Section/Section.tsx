import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Props = {
  children: ReactNode;
  title?: string;
  description?: string;
  variant?: "default" | "muted" | "dark";
};

export default function Section({
  children,
  title,
  description,
  variant = "default",
}: Props) {
  return (
    <section className={`${styles.section} ${styles[variant]}`}>
      <div className={styles.inner}>
        {title && (
          <div className={styles.heading}>
            <h2 className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
