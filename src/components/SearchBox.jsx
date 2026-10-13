import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { useSearchStore } from '../store/searchStore';
import { mockProducts } from '../data/mockProducts';

/**
 * Поиск в шапке: debounce 300 мс, подсказки от 2 символов, история запросов.
 */
export function SearchBox() {
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const [open, setOpen] = useState(false);
  const query = useSearchStore((s) => s.query);
  const setQuery = useSearchStore((s) => s.setQuery);
  const history = useSearchStore((s) => s.history);
  const addToHistory = useSearchStore((s) => s.addToHistory);
  const removeFromHistory = useSearchStore((s) => s.removeFromHistory);
  const clearHistory = useSearchStore((s) => s.clearHistory);
  const debounced = useDebounce(query, 300);

  const suggestions = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (q.length < 2) return [];
    const seen = new Set();
    return mockProducts
      .filter((item) => {
        const match =
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        if (!match || seen.has(item.title)) return false;
        seen.add(item.title);
        return true;
      })
      .slice(0, 6);
  }, [debounced]);

  useEffect(() => {
    const onDoc = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const runSearch = (value) => {
    const next = value.trim();
    setQuery(next);
    addToHistory(next);
    setOpen(false);
    navigate(`/catalog?q=${encodeURIComponent(next)}`);
  };

  const showHistory = open && query.trim().length < 2 && history.length > 0;
  const showSuggest = open && suggestions.length > 0;

  return (
    <div ref={wrapRef} className="search-box relative w-full max-w-md">
      <label className="search-box__field flex items-center gap-2 rounded-xl border border-stone-700 bg-stone-900 px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-stone-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') runSearch(query);
          }}
          placeholder="Поиск блоков и предметов…"
          className="search-box__input w-full bg-transparent text-sm outline-none placeholder:text-stone-500"
          aria-label="Поиск по каталогу"
        />
      </label>

      {(showHistory || showSuggest) && (
        <div className="search-box__dropdown absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-stone-700 bg-stone-900 shadow-2xl animate-slideIn">
          {showSuggest && (
            <ul className="search-box__suggest py-1">
              {suggestions.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="flex w-full px-3 py-2 text-left text-sm hover:bg-stone-800"
                    onClick={() => {
                      addToHistory(item.title);
                      setQuery(item.title);
                      setOpen(false);
                      window.open(
                        `/product/${item.id}`,
                        '_blank',
                        'noopener,noreferrer',
                      );
                    }}
                  >
                    {item.title}
                    <span className="ml-auto text-xs text-stone-500">
                      {item.category}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {showHistory && (
            <div className="search-box__history">
              <p className="px-3 pt-2 text-xs uppercase tracking-wide text-stone-500">
                История
              </p>
              <ul>
                {history.map((item) => (
                  <li
                    key={item}
                    className="flex items-center hover:bg-stone-800"
                  >
                    <button
                      type="button"
                      className="flex-1 px-3 py-2 text-left text-sm"
                      onClick={() => runSearch(item)}
                    >
                      {item}
                    </button>
                    <button
                      type="button"
                      className="px-3 py-2 text-stone-400 hover:text-red-400"
                      aria-label={`Удалить запрос ${item}`}
                      onClick={() => removeFromHistory(item)}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="w-full border-t border-stone-800 px-3 py-2 text-sm text-stone-400 hover:bg-stone-800 hover:text-red-300"
                onClick={clearHistory}
              >
                Очистить всю историю
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
