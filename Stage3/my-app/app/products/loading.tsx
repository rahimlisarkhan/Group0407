import Container from "@/shared/components/Container";
import PageHeader from "@/shared/components/PageHeader";
import ProductListSkeleton from "@/features/products/components/ProductListSkeleton";

export default function ProductsLoading() {
  return (
    <Container>
      <PageHeader
        title="Products"
        description="Next.js Server Component ilə məhsulların siyahısı"
      />
      <ProductListSkeleton count={12} />
    </Container>
  );
}
