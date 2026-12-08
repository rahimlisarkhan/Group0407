import { getProducts } from "@/features/products/services/getProducts";
import ProductCard from "@/features/products/components/ProductCard";
import Button from "@/shared/components/Button";
import styles from "./FeaturedProducts.module.css";

export default async function FeaturedProducts() {
  const { products } = await getProducts(4);

  return (
    <>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className={styles.more}>
        <Button href="/products" variant="secondary">
          Bütün məhsullar →
        </Button>
      </div>
    </>
  );
}
