import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';

export function ScrollToTop() {
  const y = useScrollPosition();
  if (y <= 300) return null;

  return (
    <button
      type="button"
      className="scroll-top fixed bottom-24 right-20 z-30 grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-stone-950 shadow-lg transition hover:scale-110 hover:bg-emerald-400 active:scale-95 md:bottom-8"
      aria-label="Наверх"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
