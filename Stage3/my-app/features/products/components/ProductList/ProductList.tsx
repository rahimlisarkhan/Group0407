import { getProducts } from "@/features/products/services/getProducts";
import { getProductsByCategory } from "@/features/products/services/getProductsByCategory";
import { getCategories } from "@/features/products/services/getCategories";
import ProductCard from "@/features/products/components/ProductCard";
import CategoryFilter from "@/features/products/components/CategoryFilter";
import Empty from "@/shared/components/Empty";
import styles from "./ProductList.module.css";

type Props = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function ProductList({ searchParams }: Props) {
  const { category: rawCategory } = await searchParams;
  const category = Array.isArray(rawCategory) ? rawCategory[0] : (rawCategory ?? "");

  const [categories, { products }] = await Promise.all([
    getCategories(),
    category ? getProductsByCategory(category) : getProducts(),
  ]);

  return (
    <>
      <CategoryFilter categories={categories} selected={category} />

      {!products.length ? (
        <Empty title="Məhsul tapılmadı" description="Bu kateqoriyada məhsul yoxdur." />
      ) : (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
