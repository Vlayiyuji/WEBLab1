/**
 * Моковые товары MineShop.
 * Картинки — SVG-кубы (изометрия / фасад / деталь), чтобы карусель работала офлайн.
 */

/** Собирает data-URI с изометрическим «блоком» Minecraft-стиля. */
function cubeSvg(top, left, right) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" fill="#0c0a09"/>
      <polygon points="60,18 108,46 60,74 12,46" fill="${top}"/>
      <polygon points="12,46 60,74 60,110 12,82" fill="${left}"/>
      <polygon points="60,74 108,46 108,82 60,110" fill="${right}"/>
      <polygon points="60,18 108,46 60,74 12,46" fill="#ffffff" opacity="0.08"/>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function faceSvg(fill, accent) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" fill="#0c0a09"/>
      <rect x="22" y="22" width="76" height="76" fill="${fill}"/>
      <rect x="22" y="22" width="76" height="16" fill="${accent}" opacity="0.35"/>
      <rect x="22" y="54" width="76" height="8" fill="#000000" opacity="0.18"/>
      <rect x="54" y="22" width="8" height="76" fill="#000000" opacity="0.12"/>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function detailSvg(fill) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect width="120" height="120" fill="#0c0a09"/>
      <circle cx="60" cy="60" r="34" fill="${fill}"/>
      <circle cx="48" cy="48" r="10" fill="#ffffff" opacity="0.25"/>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function images(top, left, right) {
  return [cubeSvg(top, left, right), faceSvg(top, left), detailSvg(right)];
}

export const CATEGORIES = [
  'Блоки',
  'Руда',
  'Оружие',
  'Броня',
  'Еда',
  'Редкости',
];

const BASE_PRODUCTS = [
  {
    id: 'diamond-block',
    title: 'Алмазный блок',
    category: 'Блоки',
    price: 1299,
    rating: 4.9,
    popularity: 980,
    description:
      'Девять алмазов, сжатых в один сверкающий куб. Идеален для хранилища и статуса базы.',
    images: images('#67e8f9', '#22d3ee', '#0891b2'),
  },
  {
    id: 'emerald-ore',
    title: 'Изумрудная руда',
    category: 'Руда',
    price: 890,
    rating: 4.6,
    popularity: 720,
    description:
      'Редкая жила из горных биомов. После переплавки даёт изумруды для торговли с жителями.',
    images: images('#34d399', '#059669', '#064e3b'),
  },
  {
    id: 'netherite-ingot',
    title: 'Незеритовый слиток',
    category: 'Редкости',
    price: 2490,
    rating: 5,
    popularity: 860,
    description:
      'Сплав древних обломков и золота. Не горит в лаве и усиливает алмазную экипировку.',
    images: images('#44403c', '#1c1917', '#78716c'),
  },
  {
    id: 'obsidian',
    title: 'Обсидиан',
    category: 'Блоки',
    price: 450,
    rating: 4.4,
    popularity: 910,
    description:
      'Взрывоустойчивый блок для порталов в Незер и защиты хранилища от криперов.',
    images: images('#312e81', '#1e1b4b', '#0f172a'),
  },
  {
    id: 'golden-apple',
    title: 'Золотое яблоко',
    category: 'Еда',
    price: 320,
    rating: 4.8,
    popularity: 1200,
    description:
      'Восстанавливает здоровье и даёт регенерацию. Классика PvP и опасных вылазок.',
    images: images('#fbbf24', '#d97706', '#f59e0b'),
  },
  {
    id: 'ender-pearl',
    title: 'Эндер-жемчуг',
    category: 'Редкости',
    price: 210,
    rating: 4.3,
    popularity: 1100,
    description:
      'Бросок телепортирует на место приземления. Берегите ноги — падение никто не отменял.',
    images: images('#6ee7b7', '#115e59', '#134e4a'),
  },
  {
    id: 'diamond-sword',
    title: 'Алмазный меч',
    category: 'Оружие',
    price: 980,
    rating: 4.7,
    popularity: 1340,
    description:
      'Высокий урон и прочность. Зачаруйте остротой и добычей — и мобы не устоят.',
    images: images('#38bdf8', '#0369a1', '#e2e8f0'),
  },
  {
    id: 'netherite-chestplate',
    title: 'Незеритовый нагрудник',
    category: 'Броня',
    price: 3190,
    rating: 4.9,
    popularity: 640,
    description:
      'Максимальная защита без страха лавы. Тяжёлый, надёжный, почти легендарный.',
    images: images('#57534e', '#292524', '#a8a29e'),
  },
  {
    id: 'redstone-block',
    title: 'Блок редстоуна',
    category: 'Блоки',
    price: 540,
    rating: 4.5,
    popularity: 800,
    description:
      'Источник постоянного сигнала. Основа механизмов, дверей и ферм.',
    images: images('#ef4444', '#991b1b', '#7f1d1d'),
  },
  {
    id: 'iron-ore',
    title: 'Железная руда',
    category: 'Руда',
    price: 180,
    rating: 4.1,
    popularity: 1500,
    description:
      'Базовый ресурс крафта: кирки, вёдра, рельсы и вагонетки начинаются здесь.',
    images: images('#d6d3d1', '#78716c', '#44403c'),
  },
  {
    id: 'gold-ore',
    title: 'Золотая руда',
    category: 'Руда',
    price: 340,
    rating: 4.2,
    popularity: 990,
    description:
      'Нужна для часов, золотых яблок и торговли с пиглинами в Незере.',
    images: images('#facc15', '#ca8a04', '#854d0e'),
  },
  {
    id: 'bow',
    title: 'Зачарованный лук',
    category: 'Оружие',
    price: 760,
    rating: 4.6,
    popularity: 870,
    description:
      'Дальний бой с силой и бесконечностью. Скелеты будут завидовать.',
    images: images('#a16222', '#44403c', '#d6d3d1'),
  },
  {
    id: 'iron-helmet',
    title: 'Железный шлем',
    category: 'Броня',
    price: 290,
    rating: 4.0,
    popularity: 700,
    description:
      'Стартовая защита головы. Подойдёт для шахт и первых ночей в мире.',
    images: images('#a8a29e', '#57534e', '#e7e5e4'),
  },
  {
    id: 'steak',
    title: 'Жареная говядина',
    category: 'Еда',
    price: 45,
    rating: 4.4,
    popularity: 1600,
    description:
      'Сытность и насыщение в одном стейке. Берите стопку в долгий поход.',
    images: images('#b45309', '#7c2d12', '#fecaca'),
  },
  {
    id: 'ender-chest',
    title: 'Эндер-сундук',
    category: 'Редкости',
    price: 1450,
    rating: 4.8,
    popularity: 540,
    description:
      'Общее карманное хранилище между измерениями. Обсидиан плюс око Эндера.',
    images: images('#1e1b4b', '#0f172a', '#34d399'),
  },
  {
    id: 'glowstone',
    title: 'Светокамень',
    category: 'Блоки',
    price: 260,
    rating: 4.3,
    popularity: 610,
    description:
      'Яркий блок из Незера. Освещает базу без факелов и выглядит празднично.',
    images: images('#fde68a', '#f59e0b', '#eab308'),
  },
  {
    id: 'trident',
    title: 'Трезубец',
    category: 'Оружие',
    price: 1680,
    rating: 4.7,
    popularity: 420,
    description:
      'Добывается у утопленников. С верностью и каналом — король океана.',
    images: images('#67e8f9', '#164e63', '#94a3b8'),
  },
  {
    id: 'elytra',
    title: 'Элитры',
    category: 'Редкости',
    price: 4990,
    rating: 5,
    popularity: 1500,
    description:
      'Крылья из энд-сити. Фейерверк — и вы парите над миром как дракон.',
    images: images('#64748b', '#1e293b', '#cbd5e1'),
  },
  {
    id: 'diamond-pickaxe',
    title: 'Алмазная кирка',
    category: 'Оружие',
    price: 1120,
    rating: 4.8,
    popularity: 1250,
    description:
      'Копает обсидиан и древние обломки. Эффективность V экономит часы шахты.',
    images: images('#22d3ee', '#0e7490', '#e0f2fe'),
  },
  {
    id: 'turtle-helmet',
    title: 'Черепаший шлем',
    category: 'Броня',
    price: 610,
    rating: 4.2,
    popularity: 310,
    description:
      'Даёт водное дыхание. Незаменим для океанских монументов.',
    images: images('#65a30d', '#3f6212', '#a3e635'),
  },
  {
    id: 'chorus-fruit',
    title: 'Хорус',
    category: 'Еда',
    price: 95,
    rating: 3.9,
    popularity: 400,
    description:
      'Фрукт Энда: сытность плюс случайная телепортация. Не ешьте в пропасти.',
    images: images('#d8b4fe', '#6b21a8', '#581c87'),
  },
  {
    id: 'beacon',
    title: 'Маяк',
    category: 'Редкости',
    price: 3890,
    rating: 4.9,
    popularity: 380,
    description:
      'Пирамида из минералов и луч в небо. Ускорение, сила и спешка на всю базу.',
    images: images('#e0f2fe', '#38bdf8', '#fbbf24'),
  },
  {
    id: 'oak-log',
    title: 'Дубовое бревно',
    category: 'Блоки',
    price: 25,
    rating: 4.0,
    popularity: 1800,
    description:
      'Стартовый стройматериал. Верстак, палки, дома и лодки — всё из дуба.',
    images: images('#92400e', '#78350f', '#44502a'),
  },
  {
    id: 'lapis-block',
    title: 'Лазуритовый блок',
    category: 'Блоки',
    price: 410,
    rating: 4.1,
    popularity: 520,
    description:
      'Декоративный синий куб и запас опыта для стола чар.',
    images: images('#2563eb', '#1d4ed8', '#1e3a8a'),
  },
];

/** Оригиналы + 4 копии каждого (отличаются только id) → каталог в 5 раз больше. */
export const mockProducts = BASE_PRODUCTS.flatMap((product) => [
  product,
  ...[2, 3, 4, 5].map((n) => ({ ...product, id: `${product.id}-v${n}` })),
]);

export function getProductById(id) {
  return mockProducts.find((item) => item.id === id);
}

/** Есть ли хотя бы одна карточка под поисковый запрос. */
export function hasProductMatches(raw) {
  const q = raw.trim().toLowerCase();
  if (q.length < 2) return false;
  return mockProducts.some(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q),
  );
}
