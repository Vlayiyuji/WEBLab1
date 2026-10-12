import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export function Cart() {
  const items = useCartStore((s) => s.items);
  const changeQty = useCartStore((s) => s.changeQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <section className="cart cart--empty mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Корзина пуста</h1>
        <p className="mt-3 text-stone-400">
          Самое время добыть алмазы. Загляните в каталог — там руда, броня и
          элитры.
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-flex rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
        >
          Перейти в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="cart mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Корзина</h1>
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.id}
            className="cart__item flex flex-col gap-3 rounded-2xl border border-stone-800 bg-stone-900 p-4 sm:flex-row sm:items-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <Link to={`/product/${item.id}`} className="font-semibold hover:text-emerald-300">
                {item.title}
              </Link>
              <p className="text-sm text-amber-300">{item.price} ₽</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-lg border border-stone-700 hover:border-emerald-400 active:scale-95"
                aria-label="Уменьшить количество"
                onClick={() => changeQty(item.id, -1)}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                type="button"
                className="grid h-8 w-8 place-items-center rounded-lg border border-stone-700 hover:border-emerald-400 active:scale-95"
                aria-label="Увеличить количество"
                onClick={() => changeQty(item.id, 1)}
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="ml-2 grid h-8 w-8 place-items-center rounded-lg text-red-400 hover:bg-red-950 active:scale-95"
                aria-label="Удалить товар"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="cart__summary mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xl font-bold">
          Итого: <span className="text-amber-300">{total} ₽</span>
        </p>
        <Link
          to="/checkout"
          className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
        >
          Оформить заказ
        </Link>
      </div>
    </section>
  );
}
