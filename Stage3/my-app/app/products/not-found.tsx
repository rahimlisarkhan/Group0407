import StatusMessage from "@/shared/components/StatusMessage";
import Button from "@/shared/components/Button";

export default function ProductNotFound() {
  return (
    <StatusMessage
      code="404"
      title="Məhsullar tapılmadı"
      description="Serverde xeta bas verdi mehsullar tapilmadi"
    >
      <Button href="/products">Bütün məhsullar</Button>
    </StatusMessage>
  );
}
