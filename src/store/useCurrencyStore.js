import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCurrencyStore = create(
  persist(
    (set) => ({
      currency: "LKR",
      rate: 325, // 1 USD = 325 LKR

      toggle: () =>
        set((state) => ({
          currency: state.currency === "LKR" ? "USD" : "LKR",
        })),

      setRate: (rate) => set({ rate }),
    }),
    { name: "nex-currency" }
  )
);

export default useCurrencyStore;
