import type { ReactNode } from "react";
import styles from "./StatusMessage.module.css";

type Props = {
  code?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function StatusMessage({
  code,
  title,
  description,
  children,
}: Props) {
  return (
    <div className={styles.wrapper}>
      {code && <span className={styles.code}>{code}</span>}
      <h1 className={styles.title}>{title}</h1>
      {description && <p className={styles.description}>{description}</p>}
      {children && <div className={styles.actions}>{children}</div>}
    </div>
  );
}
