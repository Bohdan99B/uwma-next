import type {
  Committee,
  ContentItem,
  DocumentItem,
  EventItem,
  LandingPage,
  Member,
  NewsItem,
  Person,
} from '@/types/content';

export const association = {
  founded: '2026',
  name: 'Українська асоціація управління відходами',
  englishName: 'Ukrainian Waste Management Association',
  heroEyebrow: 'Асоціація операторів управління відходами',
  heroTitle: 'Від хаосу до системи в управлінні відходами.',
  heroDescription:
    'UWMA об’єднує відповідальний бізнес галузі управління відходами, формує єдину позицію ринку перед державою та веде Україну до європейської моделі управління відходами — прозорої, регульованої й вимірюваної.',
  missionTitle: 'Представляти інтереси відповідального бізнесу.',
  mission:
    'UWMA формує професійну позицію галузі управління відходами, підтримує прямий діалог із державою та допомагає учасникам ринку працювати за зрозумілими, прозорими й наближеними до європейських стандартів правилами. Асоціація об’єднує операторів з управління відходами, виробників, переробників та експертів навколо спільної мети — переходу України до сучасної системи управління відходами.',
  footerDescription:
    'Українська асоціація управління відходами. Об’єднуємо галузь, формуємо позиції та ведемо діалог із державою.',
  email: 'info@uwma.com.ua',
} as const;

export const focusAreas: ContentItem[] = [
  {
    title: 'Галузеве представництво',
    description: 'Єдиний голос бізнесу в діалозі з державою щодо реформи управління відходами.',
    href: '/about',
  },
  {
    title: 'EPR та ESG',
    description:
      'Практичні напрацювання з розширеної відповідальності виробника та сталого розвитку галузі.',
    href: '/epr',
  },
  {
    title: 'Робочі групи',
    description: 'Галузева експертиза учасників асоціації.',
    href: '/governance#working-groups',
  },
  {
    title: 'Аналітичний центр',
    description: 'Позиції асоціації та огляди ринку.',
    href: '/analytical-center',
  },
  {
    title: 'Документи',
    description: 'Професійні стандарти, рекомендації та шаблони.',
    href: '/documents',
  },
];

export const associationStats: ContentItem[] = [
  { title: '2026', description: 'Рік заснування асоціації' },
  { title: '6', description: 'Стратегічних напрямів роботи' },
  { title: '3', description: 'Постійні робочі групи: EPR, ESG і законодавство' },
  { title: '1', description: 'Щорічний галузевий форум — ECOINVESTFORUM' },
];

export const governance: ContentItem[] = [
  {
    title: 'Загальні збори учасників',
    description:
      'Вищий орган асоціації — визначає стратегію, затверджує позиції та обирає керівні органи.',
  },
  {
    title: 'Правління',
    description:
      'Представники компаній-учасниць, які ухвалюють поточні рішення між загальними зборами.',
  },
  {
    title: 'Секретаріат',
    description:
      'Операційна команда: комунікації, аналітика, організація подій і взаємодія з органами влади.',
  },
  {
    title: 'Робочі групи',
    description:
      'Тематичні групи з EPR, ESG і законодавства, відкриті для експертів компаній-учасниць.',
  },
];

export const strategicDirections: ContentItem[] = [
  {
    title: 'Законодавство та регуляторна політика',
    description:
      'Відстежуємо зміни в законодавстві про відходи, готуємо позиції асоціації для профільних комітетів і пояснюємо учасникам ринку практичні наслідки нових норм.',
    href: '/legislation',
    linkLabel: 'Огляди й позиції',
  },
  {
    title: 'Розширена відповідальність виробника (EPR)',
    description:
      'Формуємо галузеву позицію щодо механізмів EPR, супроводжуємо впровадження та об’єднуємо виробників, імпортерів і переробників за одним столом.',
    href: '/epr',
    linkLabel: 'Робоча група EPR',
  },
  {
    title: 'ESG і відповідальність бізнесу',
    description:
      'Допомагаємо компаніям галузі впроваджувати екологічні та соціальні стандарти, які відповідають очікуванням інвесторів і партнерів з ЄС.',
    href: '/esg',
    linkLabel: 'Стандарти ESG',
  },
  {
    title: 'Європейська інтеграція',
    description:
      'Порівнюємо українське регулювання з практиками ЄС і готуємо галузь до гармонізації з європейськими директивами щодо відходів.',
    href: '/directions#european-integration',
    linkLabel: 'Гармонізація з ЄС',
  },
  {
    title: 'Професійні стандарти галузі',
    description:
      'Розробляємо галузеві рекомендації, шаблони документів і робочі процедури, спільні для учасників асоціації.',
    href: '/documents',
    linkLabel: 'Документи та шаблони',
  },
  {
    title: 'Розвиток ринку відходів',
    description:
      'Аналізуємо стан і динаміку ринку управління відходами в Україні, щоб рішення бізнесу спиралися на дані, а не на припущення.',
    href: '/analytical-center',
    linkLabel: 'Аналітика ринку',
  },
];

export const membershipBenefits: ContentItem[] = [
  {
    title: 'Галузеві позиції',
    description: 'Участь у формуванні галузевих позицій, що подаються до органів влади.',
  },
  {
    title: 'Робочі групи',
    description: 'Робочі групи з питань EPR, ESG і законодавчих змін.',
  },
  {
    title: 'Аналітика й документи',
    description: 'Аналітика, роз’яснення регуляторних змін і готові документи.',
  },
  {
    title: 'Професійна видимість',
    description: 'Видимість компанії у професійній спільноті галузі.',
  },
];

export const joinSteps: ContentItem[] = [
  {
    title: 'Заявка',
    description:
      'Компанія подає заявку на вступ і коротку інформацію про свою діяльність у сфері управління відходами.',
  },
  {
    title: 'Розгляд',
    description: 'Правління асоціації розглядає заявку на відповідність напрямам роботи UWMA.',
  },
  {
    title: 'Вступний внесок',
    description: 'Після ухвалення рішення компанія сплачує вступний і щорічний членський внесок.',
  },
  {
    title: 'Участь',
    description: 'Компанія отримує доступ до робочих груп, аналітики та подій асоціації.',
  },
];

export const faqItems: ContentItem[] = [
  {
    title: 'Хто може стати учасником UWMA?',
    description:
      'Компанії, що працюють у сфері управління відходами: оператори, переробники, виробники, а також суміжні консультаційні та експертні організації.',
  },
  {
    title: 'Чим членство відрізняється від разової консультації?',
    description:
      'Членство дає постійний доступ до робочих груп, аналітики й позицій асоціації, а не разову консультацію з окремого питання.',
  },
  {
    title: 'Чи можна долучитися лише до однієї робочої групи?',
    description:
      'Так, учасники самостійно обирають, до яких робочих груп — EPR, ESG чи законодавство — долучатися залежно від профілю компанії.',
  },
  {
    title: "Як компанія може стати партнером ECOINVESTFORUM'26?",
    description:
      'Достатньо звернутися до секретаріату UWMA через контактну сторінку — команда надішле пакет партнерства форуму.',
  },
];

export const analyticsCategories: ContentItem[] = [
  { title: 'Позиції асоціації', description: 'Офіційні позиції UWMA з питань розвитку галузі.' },
  {
    title: 'Огляди законопроєктів',
    description: 'Огляди регуляторних змін і практичних наслідків нових норм.',
  },
  { title: 'Коментарі експертів', description: 'Фахові пояснення експертів галузі.' },
  {
    title: 'Дослідження ринку',
    description: 'Власні дослідження ринку управління відходами в Україні.',
  },
];

export const forum = {
  title: "ECOINVESTFORUM'26",
  tagline: 'Від хаосу до системи',
  description:
    'Бізнес-студія для галузі управління відходами: інвестиції, регулювання та практичні кейси переходу до системного управління відходами в Україні.',
  date: '5 вересня 2026',
  place: 'Київ',
  format: 'Бізнес-студія',
  capacity: 'До 150 гостей',
  programme: 'Пленарна сесія · панельні дискусії · практичні кейси · нетворкінг',
} as const;

export const landingPages: LandingPage[] = [
  {
    slug: 'about',
    title: 'Про асоціацію',
    eyebrow: association.name,
    description: association.heroDescription,
    actions: [
      { label: 'Структура управління', href: '/governance' },
      { label: 'Вступити до асоціації', href: '/join' },
    ],
    sections: [
      {
        eyebrow: 'Місія',
        title: association.missionTitle,
        paragraphs: [association.mission],
      },
      {
        title: 'UWMA у цифрах',
        items: associationStats,
        layout: 'stats',
      },
      {
        title: 'Як влаштована асоціація',
        description:
          'Управління UWMA поєднує стратегічні рішення учасників, роботу правління, операційну підтримку секретаріату та галузеву експертизу робочих груп.',
        items: governance,
        layout: 'cards',
        actions: [{ label: 'Докладніше про структуру', href: '/governance' }],
      },
    ],
  },
  {
    slug: 'governance',
    title: 'Структура управління асоціацією',
    description:
      'Стратегічні рішення, поточне управління, операційна робота та професійна експертиза UWMA розподілені між чотирма взаємопов’язаними рівнями.',
    sections: [
      {
        title: 'Як влаштована асоціація',
        items: governance.map((item, index) => ({
          ...item,
          ...(index === 3 ? { meta: 'EPR · ESG · Законодавство' } : {}),
        })),
        layout: 'cards',
      },
      {
        id: 'working-groups',
        eyebrow: 'Галузева експертиза',
        title: 'Робочі групи',
        description:
          'Тематичні групи з EPR, ESG і законодавства відкриті для експертів компаній-учасниць.',
        actions: [
          { label: 'Переглянути робочі групи', href: '/committees' },
          { label: 'Вступити до UWMA', href: '/join' },
        ],
      },
    ],
  },
  {
    slug: 'directions',
    title: 'Напрями діяльності UWMA',
    description:
      'Шість стратегічних напрямів, через які асоціація формує професійний ринок управління відходами.',
    sections: [
      {
        title: 'Напрями, що формують професійний ринок',
        items: strategicDirections.map((item, index) => ({
          ...item,
          ...(index === 3 ? { id: 'european-integration' } : {}),
        })),
        layout: 'cards',
      },
    ],
  },
  {
    slug: 'legislation',
    title: 'Законодавство та регуляторна політика',
    description: strategicDirections[0].description,
    sections: [
      {
        title: 'Робота UWMA у сфері законодавства',
        paragraphs: [
          'Асоціація відстежує зміни в законодавстві про відходи, готує позиції для профільних комітетів і пояснює учасникам ринку практичні наслідки нових норм.',
        ],
        actions: [
          { label: 'Позиції UWMA', href: '/analytical-center' },
          { label: 'Робоча група з законодавства', href: '/committees/legislation-working-group' },
        ],
      },
    ],
  },
  {
    slug: 'epr',
    title: 'Розширена відповідальність виробника (EPR)',
    description: strategicDirections[1].description,
    sections: [
      {
        title: 'Галузевий діалог щодо EPR',
        paragraphs: [
          'UWMA супроводжує впровадження механізмів розширеної відповідальності виробника та створює спільний професійний простір для виробників, імпортерів і переробників.',
        ],
        actions: [
          { label: 'Робоча група EPR', href: '/committees/epr-working-group' },
          { label: 'Події', href: '/events' },
        ],
      },
    ],
  },
  {
    slug: 'esg',
    title: 'ESG і відповідальність бізнесу',
    description: strategicDirections[2].description,
    sections: [
      {
        title: 'Стала галузь',
        paragraphs: [
          'Асоціація допомагає компаніям галузі впроваджувати екологічні та соціальні стандарти, що відповідають очікуванням інвесторів і партнерів з Європейського Союзу.',
        ],
        actions: [{ label: 'Робоча група ESG', href: '/committees/esg-working-group' }],
      },
    ],
  },
  {
    slug: 'analytical-center',
    title: 'Аналітичний центр UWMA',
    description:
      'Майданчик, де асоціація фіксує офіційну позицію галузі: реакції на законопроєкти, роз’яснення нових вимог EPR та ESG, а також власні дослідження ринку управління відходами в Україні.',
    sections: [
      {
        title: 'Категорії аналітичних матеріалів',
        items: analyticsCategories,
        layout: 'cards',
      },
      {
        eyebrow: 'Редакційне наповнення',
        title: 'Публікації готуються',
        description:
          'Розділ наповнюється редакційною командою UWMA. Перші позиції та огляди з’являться найближчим часом.',
        actions: [{ label: 'Переглянути документи', href: '/documents' }],
      },
    ],
  },
  {
    slug: 'join',
    title: 'Вступити до асоціації',
    description: 'Компанії отримують представництво, експертизу й доступ до професійного діалогу.',
    actions: [
      { label: 'Написати секретаріату', href: `mailto:${association.email}?subject=Вступ до UWMA` },
    ],
    sections: [
      {
        eyebrow: 'Переваги членства',
        title: 'Що отримують учасники UWMA',
        items: membershipBenefits,
        layout: 'cards',
      },
      {
        id: 'how-to-join',
        title: 'Як стати учасником',
        items: joinSteps,
        layout: 'steps',
        actions: [
          {
            label: 'Подати заявку',
            href: `mailto:${association.email}?subject=Заявка на вступ до UWMA`,
          },
        ],
      },
      {
        id: 'faq',
        title: 'Питання, які часто ставлять',
        items: faqItems,
        layout: 'faq',
      },
    ],
  },
  {
    slug: 'forum',
    title: forum.title,
    eyebrow: 'Подія UWMA',
    description: forum.description,
    actions: [
      {
        label: 'Зареєструватися',
        href: `mailto:${association.email}?subject=Реєстрація на ${forum.title}`,
      },
      {
        label: 'Стати партнером',
        href: `mailto:${association.email}?subject=Партнерство ${forum.title}`,
      },
    ],
    sections: [
      {
        eyebrow: forum.tagline,
        title: 'Ключова інформація',
        items: [
          { title: 'Дата', description: forum.date },
          { title: 'Місце', description: forum.place },
          { title: 'Формат', description: forum.format },
          { title: 'Учасники', description: forum.capacity },
        ],
        layout: 'stats',
      },
      {
        title: 'Програма дня',
        description: forum.programme,
      },
      {
        title: 'Партнерство форуму',
        description:
          "Компанії можуть звернутися до секретаріату UWMA, щоб отримати пакет партнерства ECOINVESTFORUM'26.",
        actions: [
          {
            label: 'Стати партнером',
            href: `mailto:${association.email}?subject=Партнерство ${forum.title}`,
          },
        ],
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Контакти',
    description:
      'Зв’яжіться з командою UWMA щодо членства, партнерства, коментарів для медіа або участі в подіях.',
    actions: [{ label: association.email, href: `mailto:${association.email}` }],
    sections: [
      {
        title: 'Секретаріат UWMA',
        paragraphs: [
          'Для питань щодо вступу, робочих груп, аналітичних матеріалів, подій і співпраці напишіть команді асоціації.',
        ],
        actions: [
          {
            label: 'Вступити до асоціації',
            href: `mailto:${association.email}?subject=Вступ до UWMA`,
          },
          {
            label: `Партнерство ${forum.title}`,
            href: `mailto:${association.email}?subject=Партнерство ${forum.title}`,
          },
        ],
      },
      {
        id: 'newsletter',
        eyebrow: 'Розсилка UWMA',
        title: 'Новини щодо законодавства, позицій і подій галузі — на пошту.',
        description: 'Щоб підписатися на інформаційну розсилку, надішліть запит секретаріату UWMA.',
        actions: [
          {
            label: 'Підписатися',
            href: `mailto:${association.email}?subject=Підписка на розсилку UWMA`,
          },
        ],
      },
    ],
  },
  {
    slug: 'faq',
    title: 'Питання і відповіді',
    description: 'Відповіді на поширені питання про членство та участь у роботі UWMA.',
    sections: [{ title: 'Питання, які часто ставлять', items: faqItems, layout: 'faq' }],
  },
];

export const events: EventItem[] = [
  {
    slug: 'working-group-on-epr-implementation',
    title: 'Робоча група щодо впровадження EPR',
    excerpt:
      'Обговорення практичних аспектів впровадження розширеної відповідальності виробника для учасників галузі.',
    body: 'Зустріч учасників асоціації для обговорення практичних аспектів впровадження розширеної відповідальності виробника.',
    day: '10',
    monthYear: 'липня 2026',
    starts: '10 липня 2026, 10:00',
    ends: '10 липня 2026, 12:00',
    location: 'Онлайн',
    format: 'Онлайн',
    status: 'Робоча група',
  },
  {
    slug: 'ecoinvestforum-26',
    title: `${forum.title} — «${forum.tagline}»`,
    excerpt:
      'Бізнес-студія UWMA для інвесторів, операторів і регуляторів галузі управління відходами.',
    body: forum.description,
    day: '05',
    monthYear: 'вересня 2026',
    starts: forum.date,
    ends: forum.date,
    location: forum.place,
    format: forum.format,
    status: 'Подія UWMA',
    capacity: forum.capacity,
    programme: forum.programme,
    actions: [
      {
        label: 'Зареєструватися',
        href: `mailto:${association.email}?subject=Реєстрація на ${forum.title}`,
      },
      {
        label: 'Стати партнером',
        href: `mailto:${association.email}?subject=Партнерство ${forum.title}`,
      },
    ],
  },
];

export const committees: Committee[] = [
  {
    slug: 'epr-working-group',
    title: 'Робоча група EPR',
    excerpt: 'Практичні питання впровадження розширеної відповідальності виробника.',
    body: 'Тематична група відкрита для експертів компаній-учасниць і формує галузеву позицію щодо механізмів EPR.',
    topic: 'Розширена відповідальність виробника (EPR)',
    date: 'Постійна робоча група',
  },
  {
    slug: 'esg-working-group',
    title: 'Робоча група ESG',
    excerpt: 'Екологічні та соціальні стандарти відповідального бізнесу.',
    body: 'Тематична група допомагає учасникам галузі опрацьовувати стандарти сталого розвитку, що відповідають очікуванням інвесторів і партнерів з ЄС.',
    topic: 'ESG і відповідальність бізнесу',
    date: 'Постійна робоча група',
  },
  {
    slug: 'legislation-working-group',
    title: 'Робоча група з законодавства',
    excerpt: 'Регуляторна політика та практичні наслідки змін у законодавстві про відходи.',
    body: 'Тематична група бере участь у підготовці позицій UWMA для профільних комітетів і професійному аналізі нових норм.',
    topic: 'Законодавство та регуляторна політика',
    date: 'Постійна робоча група',
  },
];

// HTML-джерело не містить підтверджених новин, документів, персоналій або компаній-учасниць.
// Архіви залишаються готовими до наповнення без демонстраційних записів.
export const newsItems: NewsItem[] = [];
export const members: Member[] = [];
export const documents: DocumentItem[] = [];
export const people: Person[] = [];

export const implementedPaths = [
  '/',
  ...landingPages.map(({ slug }) => `/${slug}`),
  '/members',
  ...members.map(({ slug }) => `/members/${slug}`),
  '/events',
  ...events.map(({ slug }) => `/events/${slug}`),
  '/news',
  ...newsItems.map(({ slug }) => `/news/${slug}`),
  '/documents',
  ...documents.map(({ slug }) => `/documents/${slug}`),
  '/committees',
  ...committees.map(({ slug }) => `/committees/${slug}`),
  '/people',
  ...people.map(({ slug }) => `/people/${slug}`),
];
