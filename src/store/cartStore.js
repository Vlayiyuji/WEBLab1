import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Корзина: товары, количество, сумма.
 * Persist в LocalStorage по ключу из ТЗ: techshop-cart
 */
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) => {
        const items = get().items;
        const existing = items.find((item) => item.id === product.id);
        if (existing) {
          set({
            items: items.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
          return;
        }
        set({
          items: [
            ...items,
            {
              id: product.id,
              title: product.title,
              price: product.price,
              image: product.images[0],
              quantity: 1,
            },
          ],
        });
      },

      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      changeQty: (id, delta) => {
        set({
          items: get()
            .items.map((item) =>
              item.id === id
                ? { ...item, quantity: item.quantity + delta }
                : item,
            )
            .filter((item) => item.quantity > 0),
        });
      },

      clearCart: () => set({ items: [] }),

      totalCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    {
      name: 'techshop-cart',
    },
  ),
);
