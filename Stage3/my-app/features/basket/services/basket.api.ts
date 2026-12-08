import { getRequest } from "@/shared/services/handler";
import type { Basket } from "@/features/basket/types";

const API_URL = "https://dummyjson.com/carts";

// Hələlik login olmadığı üçün 1 nömrəli səbəti götürürük
export const getBasket = (basketId = 1) => getRequest<Basket>(`${API_URL}/${basketId}`);
