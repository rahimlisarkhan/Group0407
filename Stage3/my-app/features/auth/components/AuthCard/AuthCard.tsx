import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./AuthCard.module.css";

type Props = {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerLinkText: string;
  footerHref: string;
};

export default function AuthCard({
  title,
  description,
  children,
  footerText,
  footerLinkText,
  footerHref,
}: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>

        {children}

        <p className={styles.footer}>
          {footerText} <Link href={footerHref}>{footerLinkText}</Link>
        </p>
      </div>
    </div>
  );
}
