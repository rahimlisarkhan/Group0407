import Container from "@/shared/components/Container";
import ProductDetailSkeleton from "@/features/products/components/ProductDetailSkeleton";

export default function ProductLoading() {
  return (
    <Container>
      <ProductDetailSkeleton />
    </Container>
  );
}
