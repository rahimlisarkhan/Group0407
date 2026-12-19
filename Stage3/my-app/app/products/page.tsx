import type { Metadata } from "next";
import { baseOpenGraph } from "@/shared/config/seo";
import ProductList from "@/features/products/components/ProductList";
import Container from "@/shared/components/Container";
import PageHeader from "@/shared/components/PageHeader";

export const metadata: Metadata = {
  title: "Məhsullar", // → "Məhsullar | Mağaza"
  description:
    "Bütün məhsullar bir yerdə: smartfonlar, kosmetika, mebel, ərzaq və daha çoxu. Sərfəli qiymətlər və sürətli çatdırılma.",
  keywords: ["məhsullar", "kataloq", "onlayn alış-veriş", "endirim"],
  alternates: { canonical: "/products" },
  openGraph: {
    ...baseOpenGraph,
    url: "/products",
    title: "Məhsul kataloqu | Mağaza",
    description: "Yüzlərlə məhsulu kəşf et – sərfəli qiymətlər və sürətli çatdırılma.",
  },
};

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <Container>
      <PageHeader
        title="Products"
        description="Next.js Server Component ilə məhsulların siyahısı"
      />

      <ProductList searchParams={searchParams} />
    </Container>
  );
}
