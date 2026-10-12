import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { SearchBox } from './SearchBox';
import { useCartStore } from '../store/cartStore';

const navClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-stone-800 hover:text-emerald-300 ${
    isActive ? 'text-emerald-400' : 'text-stone-200'
  }`;

export function Header() {
  const count = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <header className="site-header sticky top-0 z-40 border-b border-stone-800 bg-stone-950/95 backdrop-blur">
      <div className="site-header__inner mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        {/* Логотип и название — один кликабельный Link */}
        <Link
          to="/"
          className="site-header__logo flex items-center gap-2 shrink-0 hover:opacity-90 active:scale-95"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-500 font-pixel text-[10px] text-stone-950">
            M
          </span>
          <span className="font-pixel text-[11px] leading-tight text-emerald-400">
            MineShop
          </span>
        </Link>

        <nav
          className="site-header__nav hidden items-center gap-1 md:flex"
          aria-label="Основное меню"
        >
          <NavLink to="/catalog" className={navClass}>
            Каталог
          </NavLink>
          <NavLink to="/cart" className={navClass}>
            Корзина
          </NavLink>
          <NavLink to="/about" className={navClass}>
            О нас
          </NavLink>
        </nav>

        <div className="site-header__search min-w-0 flex-1">
          <SearchBox />
        </div>

        <Link
          to="/cart"
          className="site-header__cart relative grid h-10 w-10 place-items-center rounded-xl border border-stone-700 hover:border-emerald-400 hover:text-emerald-300 active:scale-95"
          aria-label="Корзина"
        >
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && (
            <span className="site-header__badge absolute -right-1 -top-1 min-w-5 rounded-full bg-emerald-500 px-1 text-center text-xs font-bold text-stone-950">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
