import { Link, useNavigate, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { getProductById } from '../data/mockProducts';
import { useCartStore } from '../store/cartStore';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const addItem = useCartStore((s) => s.addItem);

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
        <Link className="hover:text-emerald-300" to="/catalog">
          {product.category}
        </Link>
        <span> &gt; </span>
        <span className="text-stone-200">{product.title}</span>
      </nav>

      <button
        type="button"
        className="product-page__back mb-6 inline-flex items-center gap-2 rounded-lg border border-stone-700 px-3 py-2 text-sm hover:border-emerald-400 hover:text-emerald-300 active:scale-95"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4" />
        Назад
      </button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="product-gallery overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className="h-[360px]"
          >
            {product.images.map((src, i) => (
              <SwiperSlide key={src}>
                <img
                  src={src}
                  alt={`${product.title}, вид ${i + 1}`}
                  className="h-full w-full object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>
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
          <button
            type="button"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
            onClick={() => addItem(product)}
          >
            <ShoppingCart className="h-5 w-5" />
            Добавить в корзину
          </button>
        </div>
      </div>
    </article>
  );
}
