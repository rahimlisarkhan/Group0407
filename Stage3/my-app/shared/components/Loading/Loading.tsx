import styles from "./Loading.module.css";

type Props = {
  text?: string;
};

export default function Loading({ text = "Loading..." }: Props) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.spinner} />
      <p>{text}</p>
    </div>
  );
}
