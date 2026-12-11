import type {
  ImageAsset,
  ResumeData,
  SocialLink,
} from './resume.types';

// region -------- Constants --------
const SOCIAL_LINKS: SocialLink[] = [
  {
    id:     'github',
    label:  'GitHub',
    url:    'https://github.com/',
    iconId: 'github-icon',
  },
  {
    id:     'linkedin',
    label:  'LinkedIn',
    url:    'https://www.linkedin.com/',
    iconId: 'linkedin-icon',
  },
  {
    id:     'telegram',
    label:  'Telegram',
    url:    'https://t.me/',
    iconId: 'telegram-icon',
  },
  {
    id:     'discord',
    label:  'Discord',
    url:    'https://discord.com/',
    iconId: 'discord-icon',
  },
];

export const RESUME_IMAGES = {
  avatar: {
    src: '/images/avatar.webp',
    alt: 'Ралюк Роман Вікторович — Full-Stack Developer',
  },
  projects: {
    cardorizm: {
      src: '/images/projects/cardorizm-preview.webp',
      alt: 'Інтерфейс платформи Cardorizm',
    },
    booking: {
      src: '/images/projects/booking-preview.webp',
      alt: 'Вебсервіс бронювання готелів Booking',
    },
    memoryTrainer: {
      src: '/images/projects/memory-trainer-preview.webp',
      alt: 'Мобільний застосунок Memory Trainer',
    },
    spaceHospital: {
      src: '/images/projects/space-hospital-preview.webp',
      alt: '3D-моделі та прототип гри Space Hospital',
    },
  },
} as const satisfies {
  avatar: ImageAsset;
  projects: Record<string, ImageAsset>;
};

export const RESUME_DATA: ResumeData = {
  hero: {
    fullName: 'Ралюк Роман Вікторович',
    role:     'Full-Stack Developer',
    avatar:   RESUME_IMAGES.avatar,
    socials:  SOCIAL_LINKS,
  },

  about: {
    title: 'Про себе',
    paragraphs: [
      'Full-Stack розробник із фокусом на системну архітектуру, сувору типізацію та продуктивність на стороні клієнта й сервера.',
      'Працюю з сучасним TypeScript-стеком у монорепозиторіях (ElysiaJS, React, PostgreSQL, Colyseus), а також маю досвід у Python/Django, мобільній розробці на React Native та створенні ігрових прототипів.',
    ],
  },

  contacts: {
    location:     'Україна',
    availability: 'Відкритий до пропозицій',
    email:        'roman.raliuk@example.com',
    socials:      SOCIAL_LINKS,
  },

  experience: [
    {
      id: 'booking-backend',
      role: 'Backend Developer (Team Project)',
      company: 'Booking Web Service',
      period: '2026',
      summary:
        'Розробка серверної частини онлайн-сервісу бронювання готелів у складі команди з 4 розробників.',
      highlights: [
        'Спроєктував реляційну схему бази даних та реалізував моделі на Django ORM.',
        'Налаштував Class-Based Views, кастомні ModelForms та розширену панель адміністратора.',
        'Забезпечив валідацію даних бронювання та інтеграцію з фронтендом на Bootstrap.',
      ],
      technologies: ['Python', 'Django', 'SQLite', 'Bootstrap', 'Git'],
      image: RESUME_IMAGES.projects.booking,
    },
  ],

  projects: [
    {
      id: 'cardorizm',
      title: 'Cardorizm',
      subtitle: 'Платформа для створення цифрових карткових та настільних ігор',
      description:
        'Повноцінна full-stack платформа з візуальним редактором макетів карт, нодовим графом ігрової логіки та мультиплеєрними кімнатами в реальному часі.',
      period: '2026 — дотепер',
      status: 'In Progress',
      highlights: [
        'Побудував монорепозиторій на pnpm + Turborepo з розділенням API, клієнта та спільних пакетів.',
        'Реалізував серверну логіку на ElysiaJS + Drizzle ORM (PostgreSQL) та WebSocket-кімнати на Colyseus зі знімками стану в Redis.',
        'Розробив мультибазовий візуальний редактор карток, Game Hub та систему лобі на React + Tailwind CSS.',
      ],
      technologies: [
        'TypeScript',
        'React',
        'ElysiaJS',
        'PostgreSQL',
        'Drizzle ORM',
        'Colyseus',
        'Redis',
        'Tailwind CSS',
      ],
      coverImage: RESUME_IMAGES.projects.cardorizm,
      links: {
        github: 'https://github.com/',
      },
    },
    {
      id: 'memory-trainer',
      title: 'Memory Trainer',
      subtitle: 'Кросплатформний мобільний застосунок для тренування пам’яті',
      description:
        'Мобільна гра з налаштовуваними рівнями складності, локальним збереженням рекордів та детальною історією ігрових сесій.',
      period: '2026',
      status: 'Completed',
      highlights: [
        'Реалізував навігацію на Expo Router та адаптивний інтерфейс для iOS і Android.',
        'Організував збереження рекордів через AsyncStorage та історію партій у локальній базі Expo SQLite.',
      ],
      technologies: ['React Native', 'Expo', 'TypeScript', 'Expo SQLite', 'AsyncStorage'],
      coverImage: RESUME_IMAGES.projects.memoryTrainer,
    },
    {
      id: 'space-hospital',
      title: 'Sci-Fi Space Hospital & Robot Survival',
      subtitle: 'Інді-прототипи ігор та процедурна 3D-графіка',
      description:
        'Серія ігрових проєктів: 2D top-down виживання роботів на Unity та науково-фантастичний симулятор космічного госпіталю з процедурними асетами.',
      period: '2026',
      status: 'Prototype',
      highlights: [
        'Написав Python-скрипти (`bpy`, `bmesh`) для процедурної генерації 3D-обладнання та модульних роботів у Blender.',
        'Реалізував фізику взаємодії об’єктів (Rigidbody2D) та 4-направлену систему спрайтів у Unity.',
      ],
      technologies: ['Unity', 'C#', 'Blender', 'Python (bpy)', 'SVG'],
      coverImage: RESUME_IMAGES.projects.spaceHospital,
    },
  ],

  skills: [
    {
      id: 'frontend',
      category: 'Frontend & Mobile',
      items: ['TypeScript', 'React', 'React Native', 'Expo', 'Tailwind CSS', 'Vite', 'HTML/CSS'],
    },
    {
      id: 'backend',
      category: 'Backend & Realtime',
      items: ['Node.js', 'ElysiaJS', 'Python', 'Django', 'PHP', 'Colyseus', 'REST API'],
    },
    {
      id: 'databases',
      category: 'Databases & ORM',
      items: ['PostgreSQL', 'Drizzle ORM', 'SQLite', 'Redis', 'MySQL'],
    },
    {
      id: 'tools',
      category: 'Tools & Architecture',
      items: ['Git', 'pnpm', 'Turborepo', 'Docker', 'Blender (Python)', 'Unity'],
    },
  ],

  education: [
    {
      id: 'polytech',
      institution: 'Національний університет «Політехніка»',
      degree: 'Бакалавр, Інженерія програмного забезпечення (4 курс)',
      period: '2023 — 2027',
    },
    {
      id: 'it-step',
      institution: 'IT Step Academy (ШАГ)',
      degree: 'Розробка програмного забезпечення',
      period: 'Дипломний проєкт: Cardorizm',
    },
  ],
};
// endregion