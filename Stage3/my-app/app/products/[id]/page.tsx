import type { Metadata } from "next";
import { baseOpenGraph } from "@/shared/config/seo";
import { notFound } from "next/navigation";
import { getProducts } from "@/features/products/services/getProducts";
import { getProductById } from "@/features/products/services/getProductById";
import ProductDetail from "@/features/products/components/ProductDetail";
import Container from "@/shared/components/Container";

// Build zamanı ilk 12 məhsulun səhifəsi əvvəlcədən hazırlanır.
// Qalan id-lər ilk sorğuda render olunur.
// export async function generateStaticParams() {
//   const { products } = await getProducts(12);
//   return products.map((product) => ({ id: String(product.id) }));
// }

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);

  return {
    title: product ? product.title : "Məhsul tapılmadı",
    description: product?.description,
    alternates: { canonical: `/products/${id}` },
    openGraph: product
      ? {
          ...baseOpenGraph,
          title: product.title,
          description: product.description,
          url: `/products/${id}`,
          images: [product.thumbnail],
        }
      : undefined,
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <Container>
      <ProductDetail product={product} />
    </Container>
  );
}
