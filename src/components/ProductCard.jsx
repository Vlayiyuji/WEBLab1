import { useRef } from 'react';
import { ShoppingCart, Star, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { ProductCarousel } from './ProductCarousel';

function productHref(id) {
  return `/product/${id}`;
}

/** Открывает карточку товара в новом окне. */
function openProductPage(id) {
  window.open(productHref(id), '_blank', 'noopener,noreferrer');
}

/**
 * Карточка товара: карусель фото, hover-описание, fade-in.
 * Клик открывает новое окно; свайп, «В корзину» и «Удалить» — нет.
 */
export function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const inCart = useCartStore((state) =>
    state.items.some((item) => item.id === product.id),
  );
  const pointer = useRef({ x: 0, y: 0 });

  const handleCardClick = (event) => {
    if (event.target.closest('.product-card__actions, .swiper-pagination')) return;
    const dx = Math.abs(event.clientX - pointer.current.x);
    const dy = Math.abs(event.clientY - pointer.current.y);
    if (dx > 10 || dy > 10) return;
    openProductPage(product.id);
  };

  return (
    <article
      className="product-card group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-stone-800 bg-stone-900 shadow-lg animate-fadeIn"
      style={{ animationDelay: `${(index % 10) * 40}ms` }}
      onPointerDown={(event) => {
        pointer.current = { x: event.clientX, y: event.clientY };
      }}
      onClick={handleCardClick}
    >
      <div className="product-card__media relative">
        <ProductCarousel compact images={product.images} title={product.title} />
        <p className="product-card__preview pointer-events-none absolute inset-x-0 bottom-1 z-10 hidden bg-stone-950/90 p-3 text-sm text-stone-200 opacity-0 transition group-hover:opacity-100 md:block">
          {product.description}
        </p>
      </div>

      <div className="product-card__body flex flex-1 flex-col gap-2 p-4">
        <p className="product-card__category text-xs uppercase tracking-wide text-emerald-400">
          {product.category}
        </p>
        <h3 className="product-card__title text-base font-semibold">
          <a
            href={productHref(product.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300"
            onClick={(event) => event.stopPropagation()}
          >
            {product.title}
          </a>
        </h3>
        <div className="product-card__meta mt-auto flex items-center justify-between">
          <span className="product-card__price text-lg font-bold text-amber-300">
            {product.price} ₽
          </span>
          <span className="product-card__rating inline-flex items-center gap-1 text-sm text-stone-400">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>
        <div className="product-card__actions flex flex-col gap-2">
          <button
            type="button"
            className="product-card__cart inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
            onClick={(event) => {
              event.stopPropagation();
              addItem(product);
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            В корзину
          </button>
          {inCart && (
            <button
              type="button"
              className="product-card__remove inline-flex items-center justify-center gap-2 rounded-xl border border-red-800 px-3 py-2 text-sm font-semibold text-red-300 transition hover:scale-105 hover:bg-red-950 active:scale-95"
              onClick={(event) => {
                event.stopPropagation();
                removeItem(product.id);
              }}
            >
              <Trash2 className="h-4 w-4" />
              Удалить из корзины
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
