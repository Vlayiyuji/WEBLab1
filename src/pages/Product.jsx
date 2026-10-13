import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Trash2 } from 'lucide-react';
import { getProductById } from '../data/mockProducts';
import { useCartStore } from '../store/cartStore';
import { ProductCarousel } from '../components/ProductCarousel';

export function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const inCart = useCartStore((s) =>
    s.items.some((item) => item.id === product?.id),
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p>Товар не найден.</p>
        <Link to="/catalog" className="mt-4 inline-block text-emerald-400">
          В каталог
        </Link>
      </div>
    );
  }

  return (
    <article className="product-page mx-auto max-w-6xl px-4 py-8">
      <nav className="product-page__crumbs mb-4 text-sm text-stone-400" aria-label="Хлебные крошки">
        <Link className="hover:text-emerald-300" to="/">
          Главная
        </Link>
        <span> &gt; </span>
        <Link
          className="hover:text-emerald-300"
          to={`/catalog?category=${encodeURIComponent(product.category)}`}
        >
          {product.category}
        </Link>
        <span> &gt; </span>
        <span className="text-stone-200">{product.title}</span>
      </nav>

      <button
        type="button"
        className="product-page__back mb-6 inline-flex items-center gap-2 rounded-lg border border-stone-700 px-3 py-2 text-sm hover:border-emerald-400 hover:text-emerald-300 active:scale-95"
        onClick={() => {
          // Если есть история — идём назад, иначе — в каталог
          if (window.history.length > 1) {
            navigate(-1);
          } else {
            navigate('/catalog');
          }
        }}
      >
        <ArrowLeft className="h-4 w-4" />
        Назад
      </button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
          <ProductCarousel images={product.images} title={product.title} />
        </div>

        <div>
          <p className="text-sm uppercase tracking-wide text-emerald-400">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold">{product.title}</h1>
          <p className="mt-3 inline-flex items-center gap-1 text-stone-300">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.rating} · популярность {product.popularity}
          </p>
          <p className="mt-4 text-stone-300">{product.description}</p>
          <p className="mt-6 text-3xl font-bold text-amber-300">{product.price} ₽</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
              onClick={() => addItem(product)}
            >
              <ShoppingCart className="h-5 w-5" />
              Добавить в корзину
            </button>
            {inCart && (
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-red-800 px-5 py-3 font-semibold text-red-300 transition hover:scale-105 hover:bg-red-950 active:scale-95"
                onClick={() => removeItem(product.id)}
              >
                <Trash2 className="h-5 w-5" />
                Удалить из корзины
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
