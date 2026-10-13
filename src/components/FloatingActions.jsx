import { useState } from 'react';
import { ArrowUp, HelpCircle } from 'lucide-react';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { ChatBot } from './ChatBot';

/**
 * Фиксированный стек справа внизу.
 * Кнопка «Наверх» показывается после 300px скролла и стоит НАД чат-ботом.
 */
export function FloatingActions() {
  const y = useScrollPosition();
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <div className="floating-actions fixed bottom-24 right-4 z-30 flex flex-col-reverse items-center gap-3 md:bottom-8">
        <button
          type="button"
          className="chat-bot__toggle grid h-12 w-12 place-items-center rounded-full bg-amber-400 text-stone-950 shadow-lg transition hover:scale-110 hover:bg-amber-300 active:scale-95"
          aria-label="Открыть чат помощи"
          onClick={() => setChatOpen(true)}
        >
          <HelpCircle className="h-6 w-6" />
        </button>

        {y > 300 && (
          <button
            type="button"
            className="scroll-top grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-stone-950 shadow-lg transition hover:scale-110 hover:bg-emerald-400 active:scale-95"
            aria-label="Наверх"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
      </div>
      <ChatBot open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
}
