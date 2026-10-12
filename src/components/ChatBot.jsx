import { useState } from 'react';
import { HelpCircle, Send, X } from 'lucide-react';

const REPLIES = [
  {
    keys: ['доставка'],
    text: 'Доставка эндер-сундуком по всем биомам: 1–3 игровых дня. Самовывоз — у спавна.',
  },
  {
    keys: ['оплата'],
    text: 'Принимаем изумруды, алмазы и обычные карты. Оплата при оформлении заказа.',
  },
  {
    keys: ['возврат'],
    text: 'Вернуть предмет можно за 14 дней, если он не зачарован и в исходном стаке.',
  },
  {
    keys: ['контакт'],
    text: 'Пишите на shop@mineshop.local или звоните +7 (900) 555-13-37.',
  },
];

function replyTo(text) {
  const lower = text.toLowerCase();
  const found = REPLIES.find((item) =>
    item.keys.some((key) => lower.includes(key)),
  );
  return (
    found?.text ??
    'Я понимаю слова: доставка, оплата, возврат, контакты. Спросите одно из них!'
  );
}

/** Вариант A: чат-бот на ключевых словах */
export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Привет! Я бот MineShop. Спросите про доставку, оплату, возврат или контакты.',
    },
  ]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text },
      { from: 'bot', text: replyTo(text) },
    ]);
    setInput('');
  };

  return (
    <>
      <button
        type="button"
        className="chat-bot__toggle fixed bottom-24 right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-amber-400 text-stone-950 shadow-lg transition hover:scale-110 hover:bg-amber-300 active:scale-95 md:bottom-8 md:right-20"
        aria-label="Открыть чат помощи"
        onClick={() => setOpen(true)}
      >
        <HelpCircle className="h-6 w-6" />
      </button>

      {open && (
        <div
          className="chat-bot__overlay fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center"
          onClick={() => setOpen(false)}
        >
          <section
            className="chat-bot flex h-[min(520px,80vh)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-stone-700 bg-stone-900 shadow-2xl animate-slideIn"
            onClick={(e) => e.stopPropagation()}
            aria-label="Чат поддержки"
          >
            <header className="flex items-center justify-between border-b border-stone-800 px-4 py-3">
              <h2 className="text-sm font-semibold">Помощник MineShop</h2>
              <button
                type="button"
                className="rounded-lg p-1 hover:bg-stone-800"
                aria-label="Закрыть чат"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </header>
            <div className="chat-bot__messages flex-1 space-y-2 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <p
                  key={`${i}-${msg.text}`}
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                    msg.from === 'bot'
                      ? 'bg-stone-800 text-stone-100'
                      : 'ml-auto bg-emerald-500 text-stone-950'
                  }`}
                >
                  {msg.text}
                </p>
              ))}
            </div>
            <form
              className="flex gap-2 border-t border-stone-800 p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
                placeholder="Напишите вопрос…"
                aria-label="Сообщение боту"
              />
              <button
                type="submit"
                className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-stone-950 hover:bg-emerald-400 active:scale-95"
                aria-label="Отправить"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
