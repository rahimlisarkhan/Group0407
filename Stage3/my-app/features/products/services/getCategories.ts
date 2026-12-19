import { cacheLife } from "next/cache";
import type { ProductCategory } from "@/features/products/types";

const API_URL = "https://dummyjson.com/products/categories";

export async function getCategories(): Promise<ProductCategory[]> {
  "use cache";
  cacheLife("days");

  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Categories could not be loaded");
  }

  return res.json();
}
