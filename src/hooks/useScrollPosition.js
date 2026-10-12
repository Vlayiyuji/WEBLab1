import { useEffect, useState } from 'react';

/**
 * Следит за window.scrollY.
 * Нужен кнопке «Наверх», параллаксу баннера и восстановлению скролла каталога.
 */
export function useScrollPosition() {
  const [y, setY] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY || window.pageYOffset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return y;
}

/** Ключ sessionStorage для позиции каталога при уходе на карточку товара. */
export const CATALOG_SCROLL_KEY = 'mineshop-catalog-scroll';

export function saveCatalogScroll() {
  sessionStorage.setItem(CATALOG_SCROLL_KEY, String(window.scrollY || 0));
}

export function restoreCatalogScroll() {
  const raw = sessionStorage.getItem(CATALOG_SCROLL_KEY);
  if (raw == null) return;
  const top = Number(raw);
  requestAnimationFrame(() => window.scrollTo(0, top));
}
