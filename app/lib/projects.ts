import type { ProjectLogoKind } from '../components/ProjectLogos';

export type Localized = { en: string; ru: string; uz: string };

export type ProjectStatus =
  | 'Active'
  | 'In Development'
  | 'Planning'
  | 'Idea'
  | 'Cancelled'
  | 'Released';

export interface Project {
  id: ProjectLogoKind;
  name: string;
  category: Localized;
  status: ProjectStatus;
  description: Localized;
  note?: Localized;
  link?: string;
}

export const STATUS_LABELS: Record<ProjectStatus, Localized> = {
  Active: { en: 'Active', ru: 'Активен', uz: 'Faol' },
  'In Development': { en: 'In development', ru: 'В разработке', uz: 'Işlab çiqilmoqda' },
  Planning: { en: 'Planning', ru: 'Планирование', uz: 'Rejalaştirish' },
  Idea: { en: 'Concept', ru: 'Концепт', uz: 'Kontsept' },
  Cancelled: { en: 'Cancelled', ru: 'Отменён', uz: 'Bekor qilingan' },
  Released: { en: 'Released', ru: 'Выпущен', uz: 'Çiqarilgan' },
};

export const STATUS_TONE: Record<ProjectStatus, string> = {
  Active: 'pine',
  'In Development': 'ice',
  Planning: 'gold',
  Idea: 'dim',
  Cancelled: 'berry',
  Released: 'pine',
};

const EDUCATION: Localized = { en: 'Education', ru: 'Образование', uz: "Ta'lim" };

export const PROJECTS: Project[] = [
  {
    id: 'evazifa',
    name: 'eVazifa',
    category: EDUCATION,
    status: 'Active',
    description: {
      en: 'A school homework and grading platform that streamlines assignments, submissions, and feedback for teachers and students.',
      ru: 'Школьная платформа для домашних заданий и оценок: упрощает выдачу заданий, сдачу работ и обратную связь.',
      uz: 'Maktab vazifalari va baholash platformasi: topshiriqlar, topshirish va fikr-mulohazani soddalashtiradi.',
    },
    link: 'https://evazifa.vercel.app',
  },
  {
    id: 'veyra',
    name: 'Veyra',
    category: { en: 'Messaging', ru: 'Мессенджер', uz: 'Xabarlaşuv' },
    status: 'Active',
    description: {
      en: 'A private space for close groups with messaging, calls, shared viewing, and focused tools built around trusted circles.',
      ru: 'Закрытое пространство для своих: сообщения, звонки, совместный просмотр и инструменты для доверенных кругов.',
      uz: 'Yaqin guruhlar uçun yopiq makon: xabarlar, qöngiroqlar, birga tomosha va ishonçli doiralar uçun vositalar.',
    },
    link: 'https://veyra-me.vercel.app',
  },
  {
    id: 'lastlesson',
    name: 'Last Lesson',
    category: EDUCATION,
    status: 'In Development',
    description: {
      en: 'An educational product focused on structured lessons and a calm learning flow, currently in active development.',
      ru: 'Образовательный продукт с акцентом на структурированные уроки и спокойный учебный процесс, в активной разработке.',
      uz: 'Tuzilgan darslar va xotirjam öquv jarayoniga yönaltirilgan ta’lim mahsuloti, hozirda işlab çiqilmoqda.',
    },
    link: 'https://lats-lesson-backend.vercel.app',
  },
  {
    id: 'formo',
    name: 'Formo',
    category: { en: 'Commerce', ru: 'Коммерция', uz: 'Savdo' },
    status: 'Planning',
    description: {
      en: 'A custom tailoring MVP connecting customers with workshops through orders, measurements, and a mobile companion.',
      ru: 'MVP индивидуального пошива: связывает клиентов с мастерскими через заказы, замеры и мобильное приложение.',
      uz: 'Individual tikuv MVPsi: mijozlarni ustaxonalar bilan buyurtmalar, ölçamlar va mobil ilova orqali boğlaydi.',
    },
    note: {
      en: 'Planning stage, public repository available.',
      ru: 'Стадия планирования, публичный репозиторий доступен.',
      uz: 'Rejalaştirish bosqiçi, oçiq repositoriya mavjud.',
    },
    link: 'https://github.com/akmaljonmordayev/Formo',
  },
  {
    id: 'ishchi24',
    name: 'ishchi24',
    category: { en: 'Jobs', ru: 'Занятость', uz: 'Bandlik' },
    status: 'In Development',
    description: {
      en: 'A job platform concept connecting employers and workers through profiles, requests, and communication tools.',
      ru: 'Концепт платформы для работодателей и исполнителей: профили, заявки и инструменты связи.',
      uz: 'Iş beruvçilar va işçilarni profillar, sörovlar va aloqa vositalari orqali boğlaydigan platforma kontsepti.',
    },
    note: {
      en: 'In development, no public release yet.',
      ru: 'В разработке, публичного релиза пока нет.',
      uz: 'Işlab çiqilmoqda, hali ommaviy reliz yöq.',
    },
  },
  {
    id: 'dachago',
    name: 'DachaGO',
    category: { en: 'Rental', ru: 'Аренда', uz: 'Ijara' },
    status: 'Cancelled',
    description: {
      en: 'A country house rental concept with search, filtering, maps, and a booking flow.',
      ru: 'Концепт аренды загородных домов: поиск, фильтры, карта и сценарий бронирования.',
      uz: 'Qishloq uylarini ijaraga beriş kontsepti: qidiruv, filtrlar, xarita va bron qiliş jarayoni.',
    },
    note: {
      en: 'Cancelled project, repository kept for reference.',
      ru: 'Проект отменён, репозиторий сохранён для справки.',
      uz: 'Loyiha bekor qilingan, repositoriya ma’lumot uçun saqlangan.',
    },
    link: 'https://github.com/akmaljonmordayev/dachago.uz',
  },
  {
    id: 'cortex',
    name: 'Cortex',
    category: { en: 'Game', ru: 'Игра', uz: 'Öyin' },
    status: 'Idea',
    description: {
      en: 'A psychological horror game concept with nonlinear storytelling and characters driven by adaptive systems.',
      ru: 'Концепт психологического хоррора с нелинейным сюжетом и персонажами на основе адаптивных систем.',
      uz: 'Nolinear syujet va moslaşuvçi tizimlarga asoslangan personajlar bilan psixologik horror öyin kontsepti.',
    },
    note: {
      en: 'Concept stage only.',
      ru: 'Только стадия концепта.',
      uz: 'Faqat kontsept bosqiçi.',
    },
  },
];
