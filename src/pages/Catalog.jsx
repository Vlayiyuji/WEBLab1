import { useEffect, useMemo, useState } from 'react';
import { useNavigationType, useSearchParams } from 'react-router-dom';
import { LayoutGrid } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, mockProducts } from '../data/mockProducts';
import { useFilterStore } from '../store/filterStore';
import { useSearchStore } from '../store/searchStore';
import { restoreCatalogScroll } from '../hooks/useScrollPosition';

/** Базовый шаг пагинации x. Кнопка «Показать ещё» подгружает x*2 товаров. */
const PAGE_X = 8;

function sortProducts(list, sort) {
  const copy = [...list];
  if (sort === 'price-asc') copy.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') copy.sort((a, b) => b.price - a.price);
  if (sort === 'rating') copy.sort((a, b) => b.rating - a.rating);
  if (sort === 'popularity') copy.sort((a, b) => b.popularity - a.popularity);
  return copy;
}

export function Catalog() {
  const navType = useNavigationType();
  const [params] = useSearchParams();
  const qParam = params.get('q') || '';
  const storeQuery = useSearchStore((s) => s.query);
  const query = qParam || storeQuery;

  const categoryParam = params.get('category') || '';
  const categories = useFilterStore((s) => s.categories);
  const toggleCategory = useFilterStore((s) => s.toggleCategory);
  const setCategories = useFilterStore((s) => s.setCategories);
  const sort = useFilterStore((s) => s.sort);
  const setSort = useFilterStore((s) => s.setSort);
  const columns = useFilterStore((s) => s.columns);
  const toggleColumns = useFilterStore((s) => s.toggleColumns);

  const [visible, setVisible] = useState(PAGE_X);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortProducts(
      mockProducts.filter((item) => {
        const byCat =
          categories.length === 0 || categories.includes(item.category);
        const byQuery =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q);
        return byCat && byQuery;
      }),
      sort,
    );
  }, [categories, query, sort]);

  // Хлебные крошки: /catalog?category=Блоки — только эта категория
  useEffect(() => {
    if (categoryParam) setCategories([categoryParam]);
  }, [categoryParam, setCategories]);

  useEffect(() => {
    setVisible(PAGE_X);
  }, [categories, query, sort]);

  // Возврат «Назад»: восстанавливаем скролл каталога, новый заход — сверху
  useEffect(() => {
    if (navType === 'POP') restoreCatalogScroll();
  }, [navType]);

  const shown = filtered.slice(0, visible);
  const canMore = visible < filtered.length;
  const gridClass =
    columns === 5
      ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5'
      : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="catalog mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Каталог MineShop</h1>

      {/* Сортировка и фильтры в потоке страницы (не sticky) — уезжают при скролле */}
      <div className="catalog-filters mb-6 flex flex-col gap-3 rounded-2xl border border-stone-800 bg-stone-900 p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm text-stone-400">
            Сортировка
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="ml-2 rounded-lg border border-stone-700 bg-stone-900 px-2 py-1 text-stone-100"
            >
              <option value="popularity">По популярности</option>
              <option value="rating">По рейтингу</option>
              <option value="price-asc">Цена: возрастание</option>
              <option value="price-desc">Цена: убывание</option>
            </select>
          </label>
          <button
            type="button"
            className="hidden items-center gap-2 rounded-lg border border-stone-700 px-3 py-1 text-sm hover:border-emerald-400 hover:text-emerald-300 active:scale-95 lg:inline-flex"
            onClick={toggleColumns}
          >
            <LayoutGrid className="h-4 w-4" />
            Сетка: {columns} колонок
          </button>
        </div>
        <fieldset className="flex flex-wrap gap-3">
          <legend className="sr-only">Категории</legend>
          {CATEGORIES.map((name) => (
            <label
              key={name}
              className="inline-flex items-center gap-2 text-sm text-stone-300"
            >
              <input
                type="checkbox"
                checked={categories.includes(name)}
                onChange={() => toggleCategory(name)}
                className="accent-emerald-500"
              />
              {name}
            </label>
          ))}
        </fieldset>
      </div>

      {shown.length === 0 ? (
        <p className="text-stone-400">Ничего не найдено. Смените фильтры или запрос.</p>
      ) : (
        <div className={gridClass}>
          {shown.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      )}

      {canMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
            onClick={() => setVisible((v) => v + PAGE_X * 2)}
          >
            Показать ещё
          </button>
        </div>
      )}
    </div>
  );
}
