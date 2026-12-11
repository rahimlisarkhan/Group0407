"use client";

import { useShallow } from "zustand/react/shallow";
import {
  useBasketStore,
  type BasketProductInput,
} from "@/shared/store/useBasketStore";
import Button from "@/shared/components/Button";

type Props = {
  product: BasketProductInput;
};

export default function AddToBasketButton({ product }: Props) {
  const { addItem, quantity } = useBasketStore(
    useShallow((state) => ({
      addItem: state.addItem,
      quantity:
        state.items.find((item) => item.id === product.id)?.quantity ?? 0,
    }))
  );

  return (
    <Button onClick={() => addItem(product)}>
      {quantity > 0 ? `Səbətdədir (${quantity}) · +1` : "Səbətə əlavə et"}
    </Button>
  );
}
