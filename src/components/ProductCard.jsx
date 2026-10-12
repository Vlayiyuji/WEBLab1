import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { saveCatalogScroll } from '../hooks/useScrollPosition';

/**
 * Карточка товара: hover показывает описание, fade-in при появлении.
 */
export function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article
      className="product-card group relative flex flex-col overflow-hidden rounded-2xl border border-stone-800 bg-stone-900 shadow-lg animate-fadeIn"
      style={{ animationDelay: `${(index % 10) * 40}ms` }}
    >
      <Link
        to={`/product/${product.id}`}
        className="product-card__media relative block overflow-hidden bg-stone-950"
        onClick={saveCatalogScroll}
      >
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className="product-card__image h-44 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-48"
        />
        {/* Предпросмотр описания при наведении */}
        <p className="product-card__preview pointer-events-none absolute inset-x-0 bottom-0 hidden bg-stone-950/90 p-3 text-sm text-stone-200 opacity-0 transition group-hover:opacity-100 md:block">
          {product.description}
        </p>
      </Link>

      <div className="product-card__body flex flex-1 flex-col gap-2 p-4">
        <p className="product-card__category text-xs uppercase tracking-wide text-emerald-400">
          {product.category}
        </p>
        <h3 className="product-card__title text-base font-semibold">
          <Link
            to={`/product/${product.id}`}
            onClick={saveCatalogScroll}
            className="hover:text-emerald-300"
          >
            {product.title}
          </Link>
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
        <button
          type="button"
          className="product-card__cart mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
          onClick={() => addItem(product)}
        >
          <ShoppingCart className="h-4 w-4" />
          В корзину
        </button>
      </div>
    </article>
  );
}
