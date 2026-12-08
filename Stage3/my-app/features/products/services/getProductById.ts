import { cacheLife } from "next/cache";
import type { ProductDetail } from "@/features/products/types";

const API_URL = "https://dummyjson.com/products";

// Məhsul tapılmasa null qaytarır, səhifə özü notFound() çağırır
export async function getProductById(id: string): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${API_URL}/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Product could not be loaded");
  }

  return res.json();
}
