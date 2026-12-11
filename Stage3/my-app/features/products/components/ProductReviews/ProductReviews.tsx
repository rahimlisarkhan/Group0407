import type { ProductReview } from "@/features/products/types";
import { DateHelper } from "@/shared/helpers/date";
import styles from "./ProductReviews.module.css";

type Props = {
  reviews: ProductReview[];
};

export default function ProductReviews({ reviews }: Props) {
  if (!reviews.length) {
    return <p className={styles.empty}>Hələ rəy yoxdur.</p>;
  }

  return (
    <ul className={styles.list}>
      {reviews.map((review) => (
        <li key={`${review.reviewerName}-${review.date}`} className={styles.review}>
          <div className={styles.header}>
            <strong>{review.reviewerName}</strong>
            <span className={styles.rating}>
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </span>
          </div>
          <p className={styles.comment}>{review.comment}</p>
          <time className={styles.date} dateTime={review.date}>
            {DateHelper.format(review.date)}
          </time>
        </li>
      ))}
    </ul>
  );
}
