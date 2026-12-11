"use client";

import { useShallow } from "zustand/react/shallow";
import { useBasketStore } from "@/shared/store/useBasketStore";
import BasketItem from "@/features/basket/components/BasketItem";
import BasketSummary from "@/features/basket/components/BasketSummary";
import BasketSkeleton from "@/features/basket/components/BasketSkeleton";
import StatusMessage from "@/shared/components/StatusMessage";
import Button from "@/shared/components/Button";
import styles from "./BasketView.module.css";

export default function BasketView() {
  // Data artıq API-dən yox, Zustand store-dan gəlir
  // 2+ dəyər götürəndə useShallow: yalnız bu dəyərlər dəyişəndə re-render olur
  const { items, hydrated } = useBasketStore(
    useShallow((state) => ({ items: state.items, hydrated: state.hydrated }))
  );

  // 1. Loading state – localStorage hələ oxunmayıb
  if (!hydrated) {
    return <BasketSkeleton rows={3} />;
  }

  // 2. Empty state
  if (items.length === 0) {
    return (
      <StatusMessage
        title="Səbətiniz boşdur"
        description="Hələ heç bir məhsul əlavə etməmisiniz."
      >
        <Button href="/products">Məhsullara bax</Button>
      </StatusMessage>
    );
  }

  // 3. Data state
  return (
    <div className={styles.layout}>
      <ul className={styles.list}>
        {items.map((item) => (
          <BasketItem key={item.id} item={item} />
        ))}
      </ul>
      <BasketSummary />
    </div>
  );
}
