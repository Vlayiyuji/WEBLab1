import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer mt-auto border-t border-stone-800 bg-stone-950 pb-20 md:pb-0">
      <div className="site-footer__inner mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
        <section>
          <h2 className="font-pixel text-[10px] text-emerald-400">MineShop</h2>
          <p className="mt-3 text-sm text-stone-400">
            Учебный магазин блоков и предметов Minecraft. Не связан с Mojang /
            Microsoft.
          </p>
        </section>
        <nav className="site-footer__nav flex flex-col gap-2 text-sm" aria-label="Подвал">
          <Link className="hover:text-emerald-300" to="/catalog">
            Каталог
          </Link>
          <Link className="hover:text-emerald-300" to="/cart">
            Корзина
          </Link>
          <Link className="hover:text-emerald-300" to="/about">
            О нас
          </Link>
        </nav>
        <address className="site-footer__contacts not-italic text-sm text-stone-300">
          <p className="mb-2 flex items-center gap-2">
            <Phone className="h-4 w-4 text-emerald-400" />
            +7 (900) 555-13-37
          </p>
          <p className="mb-2 flex items-center gap-2">
            <Mail className="h-4 w-4 text-emerald-400" />
            shop@mineshop.local
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-emerald-400" />
            Спавн, дом 1, сундук №4
          </p>
        </address>
      </div>
    </footer>
  );
}
