export function About() {
  return (
    <section className="about mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-bold">О нас</h1>
      <p className="mt-4 text-stone-300">
        MineShop — учебный SPA-магазин. Мы продаём блоки, руду и экипировку в
        эстетике Minecraft: изумрудный акцент, каменный фон и без криперов на
        кассе.
      </p>
      <p className="mt-3 text-stone-400">
        Проект собран на React 18, Vite, Tailwind, Zustand и React Router.
        Не является официальным товаром Mojang Studios.
      </p>
    </section>
  );
}
