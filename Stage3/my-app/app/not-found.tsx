import type { Metadata } from "next";
import StatusMessage from "@/shared/components/StatusMessage";
import Button from "@/shared/components/Button";

export const metadata: Metadata = {
  title: "Səhifə tapılmadı",
  description: "Axtardığınız səhifə mövcud deyil və ya silinib.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <StatusMessage
      code="404"
      title="Səhifə tapılmadı"
      description="Axtardığınız səhifə mövcud deyil və ya başqa ünvana köçürülüb."
    >
      <Button href="/">Ana səhifəyə qayıt</Button>
      <Button href="/products" variant="secondary">
        Məhsullara bax
      </Button>
    </StatusMessage>
  );
}
