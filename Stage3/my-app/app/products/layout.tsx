import ProductsBanner from "@/features/products/components/ProductsBanner";

// Bu layout yalnız /products və /products/[id] səhifələrinə aiddir.
// Root layout-un (app/layout.tsx) İÇİNDƏ render olunur.
export default function ProductsLayout({
  children,
}: LayoutProps<"/products">) {
  return (
    <>
      <ProductsBanner />
      {children}
    </>
  );
}
