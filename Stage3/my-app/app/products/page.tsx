import type { Metadata } from "next";
import ProductList from "@/features/products/components/ProductList";
import Container from "@/shared/components/Container";
import PageHeader from "@/shared/components/PageHeader";

export const metadata: Metadata = {
  title: "Products",
  description: "Product list example",
};

export default function ProductsPage() {
  return (
    <Container>
      <PageHeader
        title="Products"
        description="Next.js Server Component ilə məhsulların siyahısı"
      />

      <ProductList />
    </Container>
  );
}
