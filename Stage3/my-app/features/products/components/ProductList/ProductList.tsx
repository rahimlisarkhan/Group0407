import { getProducts } from "@/features/products/services/getProducts";
import ProductCard from "@/features/products/components/ProductCard";
import styles from "./ProductList.module.css";

export default async function ProductList() {
  const { products } = await getProducts();


  // console.log("products", products);


  if (!products.length) {
    return <p className={styles.empty}>No products found.</p>;
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
