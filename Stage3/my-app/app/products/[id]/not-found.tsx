import StatusMessage from "@/shared/components/StatusMessage";
import Button from "@/shared/components/Button";

export default function ProductNotFound() {
  return (
    <StatusMessage
      code="404"
      title="Məhsul tapılmadı"
      description="Bu id ilə məhsul mövcud deyil və ya silinib."
    >
      <Button href="/products">Bütün məhsullar</Button>
    </StatusMessage>
  );
}
