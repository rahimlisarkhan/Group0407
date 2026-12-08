import type { ReactNode } from "react";
import styles from "./Container.module.css";

type Props = {
  children: ReactNode;
};

export default function Container({ children }: Props) {
  return <main className={styles.container}>{children}</main>;
}
