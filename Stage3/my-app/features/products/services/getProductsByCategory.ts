import { cacheLife } from "next/cache";
import type { ProductsResponse } from "@/features/products/types";

const API_URL = "https://dummyjson.com/products/category";

// Kateqoriya üzrə məhsullar (slug: "beauty", "smartphones" və s.)
export async function getProductsByCategory(
  category: string,
  limit = 12,
): Promise<ProductsResponse> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(
    `${API_URL}/${encodeURIComponent(category)}?limit=${limit}`,
  );

  if (!res.ok) {
    throw new Error("Products could not be loaded");
  }

  return res.json();
}
