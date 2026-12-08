"use client";

import { useGetData } from "@/shared/hooks/useGetData";
import { getBasket } from "@/features/basket/services/basket.api";
import BasketItem from "@/features/basket/components/BasketItem";
import BasketSummary from "@/features/basket/components/BasketSummary";
import BasketSkeleton from "@/features/basket/components/BasketSkeleton";
import StatusMessage from "@/shared/components/StatusMessage";
import Button from "@/shared/components/Button";
import styles from "./BasketView.module.css";

export default function BasketView() {
  const { data: basket, loading, error, refetch } = useGetData(() => getBasket());

  // 1. Loading state
  if (loading) {
    return <BasketSkeleton rows={4} />;
  }

  // 2. Error state
  if (error) {
    return (
      <StatusMessage
        code="Oops!"
        title="Səbət yüklənmədi"
        description={error}
      >
        <Button onClick={refetch}>Yenidən cəhd et</Button>
      </StatusMessage>
    );
  }

  // 3. Empty state
  if (!basket || basket.products.length === 0) {
    return (
      <StatusMessage
        title="Səbətiniz boşdur"
        description="Hələ heç bir məhsul əlavə etməmisiniz."
      >
        <Button href="/products">Məhsullara bax</Button>
      </StatusMessage>
    );
  }

  // 4. Data state
  return (
    <div className={styles.layout}>
      <ul className={styles.list}>
        {basket.products.map((item) => (
          <BasketItem key={item.id} item={item} />
        ))}
      </ul>
      <BasketSummary basket={basket} />
    </div>
  );
}
