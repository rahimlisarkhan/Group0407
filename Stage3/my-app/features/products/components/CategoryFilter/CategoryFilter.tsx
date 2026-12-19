"use client";

import { useRouter } from "next/navigation";
import Select from "@/shared/components/Select";
import type { ProductCategory } from "@/features/products/types";
import styles from "./CategoryFilter.module.css";

type Props = {
  categories: ProductCategory[];
  selected: string;
};

// Seçim dəyişəndə URL-i yeniləyir: /products?category=beauty
export default function CategoryFilter({ categories, selected }: Props) {
  const router = useRouter();

  function handleChange(value: string) {
    router.push(value ? `/products?category=${encodeURIComponent(value)}` : "/products");
  }

  return (
    <div className={styles.wrapper}>
      <Select
        label="Kateqoriya"
        name="category"
        placeholder="Hamısı"
        value={selected}
        options={categories.map(({ slug, name }) => ({ value: slug, label: name }))}
        onChange={handleChange}
      />
    </div>
  );
}
