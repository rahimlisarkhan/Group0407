"use client"; // Error boundary mütləq Client Component olmalıdır

import { useEffect } from "react";
import StatusMessage from "@/shared/components/StatusMessage";
import Button from "@/shared/components/Button";

type Props = {
  error: unknown;
  retry: () => void;
};

export default function ProductsError({ error, retry }: Props) {
  useEffect(() => {
    // Real layihədə burada xəta monitorinq servisinə (Sentry və s.) göndərilir
    console.error(error);
  }, [error]);

  return (
    <StatusMessage
      code="Oops!"
      title="Məhsullar yüklənmədi"
      description="Serverlə əlaqə zamanı xəta baş verdi. Bir az sonra yenidən cəhd edin."
    >
      <Button onClick={() => retry()}>Yenidən cəhd et</Button>
      <Button href="/" variant="secondary">
        Ana səhifə
      </Button>
    </StatusMessage>
  );
}
