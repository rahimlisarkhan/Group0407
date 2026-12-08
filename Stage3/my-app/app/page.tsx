import { Suspense } from "react";
import Hero from "@/features/landing/components/Hero";
import Features from "@/features/landing/components/Features";
import FeaturedProducts from "@/features/landing/components/FeaturedProducts";
import CallToAction from "@/features/landing/components/CallToAction";
import Section from "@/shared/components/Section";
import Loading from "@/shared/components/Loading";

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Section
        title="Seçilmiş məhsullar"
        description="Ən çox bəyənilən məhsullarımızdan bəziləri"
      >
        <Suspense fallback={<Loading text="Products loading..." />}>
          <FeaturedProducts />
        </Suspense>
      </Section>
      <CallToAction />
    </main>
  );
}
