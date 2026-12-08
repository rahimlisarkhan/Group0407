"use client";

import { useEffect, useState } from "react";
import type { ApiResponse } from "@/shared/services/handler";

type Options<T> = {
  onSuccess?: (data: T) => void;
};

export function useGetData<T>(
  getCallback: () => Promise<ApiResponse<T>>,
  options?: Options<T>,
) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  // Hər dəfə dəyişəndə useEffect sorğunu yenidən göndərir
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    // Komponent bağlanıbsa (unmount), gec gələn cavabla state yeniləmirik
    let ignore = false;

    getCallback().then((response) => {
      if (ignore) return;

      if (response.result) {
        // success logic
        options?.onSuccess?.(response.data);
        setData(response.data);
        setError("");
      } else {
        // error logic
        setError("Xəta baş verdi");
      }

      setLoading(false);
    });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestId]);

  const refetch = () => {
    setLoading(true);
    setError("");
    setRequestId((id) => id + 1);
  };

  return {
    data,
    error,
    loading,
    refetch,
  };
}
