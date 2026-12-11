import { create } from "zustand";
import { persist } from "zustand/middleware";

// Səbətə əlavə etmək üçün lazım olan minimum məhsul məlumatı.
// (shared store features-dən asılı olmasın deyə öz tipini saxlayır)
export type BasketProductInput = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  discountPercentage?: number;
};

// Səbətdəki bir məhsul
export type BasketItem = {
  id: number;
  title: string;
  price: number; // endirimli (son) qiymət
  discountPercentage: number;
  thumbnail: string;
  quantity: number;
};

type BasketState = {
  items: BasketItem[];
  hydrated: boolean; // localStorage-dan data oxunubmu

  addItem: (product: BasketProductInput) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  removeItem: (id: number) => void;
  clear: () => void;
  setHydrated: () => void;
};

export const useBasketStore = create<BasketState>()(
  // persist – səbəti localStorage-da saxlayır (səhifə yenilənəndə itmir)
  persist(
    (set) => ({
      items: [],
      hydrated: false,

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((item) => item.id === product.id);

          // Artıq səbətdədirsə – sayını artırırıq
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          // Yoxdursa – yeni məhsul kimi əlavə edirik
          const newItem: BasketItem = {
            id: product.id,
            title: product.title,
            price: product.price,
            discountPercentage: product.discountPercentage ?? 0,
            thumbnail: product.thumbnail,
            quantity: 1,
          };
          return { items: [...state.items, newItem] };
        }),

      increase: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      // Say 1-dirsə və azaldırıqsa – məhsul səbətdən silinir
      decrease: (id) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      clear: () => set({ items: [] }),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "basket", // localStorage açarı
      partialize: (state) => ({ items: state.items }), // yalnız items saxlanılır
      // Next.js-də server localStorage-ı görmür. Ona görə avtomatik oxumuruq,
      // brauzerdə BasketHydration komponenti ilə əl ilə oxuyuruq.
      skipHydration: true,
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    }
  )
);

// ───────── Selector-lar: store-dan hesablanmış dəyərlər ─────────

// Ümumi məhsul sayı (Header-dəki badge üçün)
export const selectTotalQuantity = (state: BasketState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

// Ödəniləcək məbləğ (endirimli)
export const selectTotalPrice = (state: BasketState) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

// Endirimsiz (köhnə) məbləğ
export const selectOldTotalPrice = (state: BasketState) =>
  state.items.reduce(
    (sum, item) =>
      sum + (item.price / (1 - item.discountPercentage / 100)) * item.quantity,
    0
  );
