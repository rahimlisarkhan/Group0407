import type { Metadata } from "next";
import Container from "@/shared/components/Container";
import PageHeader from "@/shared/components/PageHeader";
import BasketView from "@/features/basket/components/BasketView";

export const metadata: Metadata = {
  title: "Səbət",
};

// Səbət istifadəçiyə məxsusdur, SSR lazım deyil.
// Data BasketView (Client Component) içində brauzerdən GET sorğusu ilə alınır.
export default function BasketPage() {
  return (
    <Container>
      <PageHeader title="Səbət" description="Seçdiyiniz məhsullar" />
      <BasketView />
    </Container>
  );
}
