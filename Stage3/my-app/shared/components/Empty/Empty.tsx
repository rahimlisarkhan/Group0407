import styles from "./Empty.module.css";

type Props = {
  title: string;
  description?: string;
};

export default function Empty({ title, description }: Props) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
