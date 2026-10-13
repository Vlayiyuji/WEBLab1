import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { hasProductMatches } from '../data/mockProducts';

const STOP_WORDS = new Set(['и', 'в', 'на', 'the', 'a']);
const MAX_HISTORY = 10;

function canSaveQuery(raw) {
  const query = raw.trim().toLowerCase();
  if (query.length < 2) return false;
  if (STOP_WORDS.has(query)) return false;
  return true;
}

/**
 * История поиска (последние 10 запросов) + текущая строка поиска.
 */
export const useSearchStore = create(
  persist(
    (set, get) => ({
      query: '',
      history: [],

      setQuery: (query) => set({ query }),

      addToHistory: (raw) => {
        // Не пишем в историю короткие/стоп-слова и запросы без найденных карточек
        if (!canSaveQuery(raw) || !hasProductMatches(raw)) return;
        const normalized = raw.trim();
        const next = [
          normalized,
          ...get().history.filter(
            (item) => item.toLowerCase() !== normalized.toLowerCase(),
          ),
        ].slice(0, MAX_HISTORY);
        set({ history: next });
      },

      removeFromHistory: (value) => {
        set({
          history: get().history.filter((item) => item !== value),
        });
      },

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'mineshop-search-history',
      partialize: (state) => ({ history: state.history }),
    },
  ),
);
