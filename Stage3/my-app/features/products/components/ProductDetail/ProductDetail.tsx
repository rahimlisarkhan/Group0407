import type { ProductDetail as ProductDetailType } from "@/features/products/types";
import ProductGallery from "@/features/products/components/ProductGallery";
import ProductReviews from "@/features/products/components/ProductReviews";
import Button from "@/shared/components/Button";
import AddToBasketButton from "@/shared/components/AddToBasketButton";
import styles from "./ProductDetail.module.css";

type Props = {
  product: ProductDetailType;
};

export default function ProductDetail({ product }: Props) {
  const oldPrice = product.price / (1 - product.discountPercentage / 100);

  return (
    <article className={styles.detail}>
      <div className={styles.top}>
        <ProductGallery images={product.images} title={product.title} />

        <div className={styles.info}>
          <span className={styles.category}>
            {product.category}
            {product.brand && ` · ${product.brand}`}
          </span>
          <h1 className={styles.title}>{product.title}</h1>
          <span className={styles.rating}>★ {product.rating.toFixed(1)}</span>

          <div className={styles.priceRow}>
            <span className={styles.price}>${product.price}</span>
            <span className={styles.oldPrice}>${oldPrice.toFixed(2)}</span>
            <span className={styles.discount}>-{product.discountPercentage}%</span>
          </div>

          <p className={styles.description}>{product.description}</p>

          <ul className={styles.facts}>
            <li>
              <span>Stok</span>
              <strong>
                {product.availabilityStatus} ({product.stock})
              </strong>
            </li>
            <li>
              <span>Çatdırılma</span>
              <strong>{product.shippingInformation}</strong>
            </li>
            <li>
              <span>Zəmanət</span>
              <strong>{product.warrantyInformation}</strong>
            </li>
            <li>
              <span>Qaytarma</span>
              <strong>{product.returnPolicy}</strong>
            </li>
          </ul>

          <div className={styles.tags}>
            {product.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                #{tag}
              </span>
            ))}
          </div>

          <div className={styles.actions}>
            <AddToBasketButton product={product} />
            <Button href="/products" variant="secondary">
              ← Bütün məhsullar
            </Button>
          </div>
        </div>
      </div>

      <section className={styles.reviews}>
        <h2 className={styles.sectionTitle}>Rəylər ({product.reviews.length})</h2>
        <ProductReviews reviews={product.reviews} />
      </section>
    </article>
  );
}
