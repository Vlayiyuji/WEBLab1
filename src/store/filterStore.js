import { create } from 'zustand';

/**
 * Фильтры каталога: категории, сортировка, плотность сетки (4 или 5 колонок).
 */
export const useFilterStore = create((set) => ({
  categories: [],
  sort: 'popularity',
  columns: 4,

  setCategories: (categories) => set({ categories }),

  toggleCategory: (name) =>
    set((state) => ({
      categories: state.categories.includes(name)
        ? state.categories.filter((item) => item !== name)
        : [...state.categories, name],
    })),

  setSort: (sort) => set({ sort }),

  toggleColumns: () =>
    set((state) => ({ columns: state.columns === 4 ? 5 : 4 })),
}));
