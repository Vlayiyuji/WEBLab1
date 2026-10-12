import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export function Checkout() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  if (!done && items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  if (done) {
    return (
      <section className="checkout-success mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-emerald-400">Заказ принят!</h1>
        <p className="mt-3 text-stone-300">
          Мы уже грузим сундуки. Номер заказа придёт на {form.email}.
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-flex rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
        >
          Назад в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Оформление заказа</h1>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          clearCart();
          setDone(true);
        }}
      >
        <label className="block text-sm">
          Имя
          <input
            required
            name="name"
            value={form.name}
            onChange={onChange}
            className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-900 px-3 py-2 outline-none focus:border-emerald-400"
          />
        </label>
        <label className="block text-sm">
          Email
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-900 px-3 py-2 outline-none focus:border-emerald-400"
          />
        </label>
        <label className="block text-sm">
          Телефон
          <input
            required
            type="tel"
            name="phone"
            value={form.phone}
            onChange={onChange}
            className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-900 px-3 py-2 outline-none focus:border-emerald-400"
          />
        </label>
        <label className="block text-sm">
          Адрес
          <textarea
            required
            name="address"
            value={form.address}
            onChange={onChange}
            rows={3}
            className="mt-1 w-full rounded-xl border border-stone-700 bg-stone-900 px-3 py-2 outline-none focus:border-emerald-400"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-stone-950 transition hover:scale-105 hover:bg-emerald-400 active:scale-95"
        >
          Подтвердить заказ
        </button>
      </form>
    </section>
  );
}
