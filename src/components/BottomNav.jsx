import { NavLink } from 'react-router-dom';
import { Home, LayoutGrid, Info, ShoppingBag } from 'lucide-react';

const itemClass = ({ isActive }) =>
  `flex flex-1 flex-col items-center gap-1 py-2 text-[11px] ${
    isActive ? 'text-emerald-400' : 'text-stone-400'
  }`;

/** Нижняя навигация только на экранах &lt; 768px */
export function BottomNav() {
  return (
    <nav
      className="bottom-nav fixed bottom-0 left-0 right-0 z-40 flex border-t border-stone-800 bg-stone-950 md:hidden"
      aria-label="Мобильная навигация"
    >
      <NavLink to="/" className={itemClass} end>
        <Home className="h-5 w-5" />
        Главная
      </NavLink>
      <NavLink to="/catalog" className={itemClass}>
        <LayoutGrid className="h-5 w-5" />
        Каталог
      </NavLink>
      <NavLink to="/cart" className={itemClass}>
        <ShoppingBag className="h-5 w-5" />
        Корзина
      </NavLink>
      <NavLink to="/about" className={itemClass}>
        <Info className="h-5 w-5" />
        О нас
      </NavLink>
    </nav>
  );
}
