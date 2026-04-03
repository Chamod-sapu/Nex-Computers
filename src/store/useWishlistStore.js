import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (product) => {
        const exists = get().items.find((i) => i.id === product.id);
        if (exists) {
          set({ items: get().items.filter((i) => i.id !== product.id) });
        } else {
          set({ items: [...get().items, product] });
        }
      },

      isWishlisted: (id) => !!get().items.find((i) => i.id === id),

      clearWishlist: () => set({ items: [] }),
    }),
    { name: "nex-wishlist" }
  )
);

export default useWishlistStore;
