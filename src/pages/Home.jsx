import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { mockProducts } from '../data/mockProducts';
import { useScrollPosition } from '../hooks/useScrollPosition';

export function Home() {
  const y = useScrollPosition();
  // Берём оригиналы без копий (id без суффикса -vN)
  const featured = mockProducts.filter((item) => !item.id.includes('-v')).slice(0, 8);

  return (
    <div className="home">
      <section className="home-banner relative min-h-[52vh] overflow-hidden">
        {/* Параллакс: фон смещается медленнее скролла */}
        <div
          className="home-banner__bg absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#065f46,transparent_40%),radial-gradient(circle_at_80%_0%,#1e3a8a,transparent_35%),#0c0a09]"
          style={{ transform: `translateY(${y * 0.35}px)` }}
        />
        <div className="home-banner__content relative z-10 mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-center px-4 py-16">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-emerald-400">
            Спавн открыт 24/7
          </p>
          <h1 className="max-w-2xl font-pixel text-xl leading-relaxed text-white sm:text-3xl">
            MineShop
          </h1>
          <p className="mt-4 max-w-xl text-stone-300">
            Блоки, руда, броня и редкости Minecraft — без грифа и с доставкой
            эндер-сундуком.
          </p>
          <Link
            to="/catalog"
            className="mt-8 inline-flex w-fit rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
          >
            В каталог
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="mb-6 text-2xl font-bold">Популярное</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
