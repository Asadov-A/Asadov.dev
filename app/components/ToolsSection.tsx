'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { createPortal } from 'react-dom';
import { VscVscode } from 'react-icons/vsc';
import {
  SiWebstorm,
  SiPerplexity,
  SiOpenai,
  SiObsidian,
  SiGooglegemini,
  SiGithubcopilot,
  SiClaude,
} from 'react-icons/si';
import {
  AntigravityIcon,
  ClineIcon,
  CodexIcon,
  CursorIcon,
  DevinIcon,
  KimiIcon,
  KiroIcon,
  OpenCodeIcon,
  QwenIcon,
  GrokIcon,
  TesseractIcon,
  TraeIcon,
} from '../lib/toolIcons';
import { useTranslationStore } from '../../i18n/store';
import { useReveal } from '../lib/useReveal';
import type { Localized } from '../lib/projects';

type IconComponent = ComponentType<{ size?: number | string; className?: string }>;

interface Tool {
  name: string;
  mark: string;
  icon?: IconComponent;
  logo?: string;
  category: Localized;
  description: Localized;
  useCase: Localized;
}

const ASSISTANT: Localized = { en: 'Assistant', ru: 'Ассистент', uz: 'Yordamçi' };
const AGENT: Localized = { en: 'Agent', ru: 'Агент', uz: 'Agent' };
const IDE: Localized = { en: 'Editor', ru: 'Редактор', uz: 'Muharrir' };
const AI_IDE: Localized = { en: 'AI editor', ru: 'AI-редактор', uz: 'AI muharrir' };
const RESEARCH: Localized = { en: 'Research', ru: 'Исследование', uz: 'Tadqiqot' };
const NOTES: Localized = { en: 'Notes', ru: 'Заметки', uz: 'Eslatmalar' };
const HUB: Localized = { en: 'Personal hub', ru: 'Личный хаб', uz: 'Şaxsiy markaz' };

const USE_CASE_LABEL: Localized = {
  en: 'Where I use it',
  ru: 'Где использую',
  uz: 'Qayerda işlataman',
};

export const TOOLS: Tool[] = [
  {
    name: 'VS Code',
    mark: 'VS',
    icon: VscVscode,
    category: IDE,
    description: {
      en: 'Visual Studio Code is my primary code editor, with an extension setup tuned for TypeScript and React.',
      ru: 'Visual Studio Code — мой основной редактор кода с настройкой расширений под TypeScript и React.',
      uz: 'Visual Studio Code — TypeScript va React uçun moslaştirilgan plaginlar bilan asosiy kod muharririm.',
    },
    useCase: {
      en: 'Main development environment for every project.',
      ru: 'Основная среда разработки для всех проектов.',
      uz: 'Barça loyihalar uçun asosiy işlab çiqiş muhiti.',
    },
  },
  {
    name: 'WebStorm',
    mark: 'WS',
    icon: SiWebstorm,
    category: IDE,
    description: {
      en: 'JetBrains WebStorm gives deep refactoring and navigation across large JavaScript and TypeScript codebases.',
      ru: 'WebStorm от JetBrains даёт глубокий рефакторинг и навигацию по большим JavaScript/TypeScript проектам.',
      uz: 'JetBrains WebStorm katta JavaScript va TypeScript loyihalarida çuqur refaktoring va navigatsiya beradi.',
    },
    useCase: {
      en: 'Advanced refactoring, debugging, and work on larger codebases.',
      ru: 'Продвинутый рефакторинг, отладка и работа с большими кодовыми базами.',
      uz: 'Kengaytirilgan refaktoring, tuzatiş va katta kod bazalari bilan iş.',
    },
  },
  {
    name: 'Cursor',
    mark: 'CU',
    icon: CursorIcon,
    category: AI_IDE,
    description: {
      en: 'An AI-first fork of VS Code: chat with the project, generate edits, and review them in place.',
      ru: 'AI-редактор на базе VS Code: чат с проектом, генерация правок и их проверка на месте.',
      uz: 'VS Code asosidagi AI muharriri: loyiha bilan çat, tuzatişlar generatsiyasi va ularni joyida tekshiriş.',
    },
    useCase: {
      en: 'AI-assisted coding sessions and fast prototyping.',
      ru: 'AI-ускоренное программирование и быстрый прототипинг.',
      uz: 'AI yordamida kod yoziş va tez prototiplaş.',
    },
  },
  {
    name: 'Kiro',
    mark: 'KR',
    icon: KiroIcon,
    category: AI_IDE,
    description: {
      en: 'A spec-driven AI editor that turns a rough product idea into requirements, tasks, and code.',
      ru: 'AI-редактор с подходом spec-driven: превращает идею продукта в требования, задачи и код.',
      uz: 'Spec-driven yondashuvli AI muharriri: mahsulot ğoyasini talablar, vazifalar va kodga aylantiradi.',
    },
    useCase: {
      en: 'Planning features, writing specs, and building with an AI pair.',
      ru: 'Планирование функций, спецификации и разработка с AI-напарником.',
      uz: 'Funksiyalarni rejalaş, spetsifikatsiya yoziş va AI hamkor bilan dastur yaratiş.',
    },
  },
  {
    name: 'TRAE',
    mark: 'TR',
    icon: TraeIcon,
    category: AI_IDE,
    description: {
      en: 'An AI-native IDE that keeps chat, generation, and agent runs inside one window.',
      ru: 'AI-ориентированная IDE: чат, генерация и запуск агента в одном окне.',
      uz: 'Çat, generatsiya va agent işini bir oynada saqlaydigan AI IDE.',
    },
    useCase: {
      en: 'Rapid prototyping and multi-step development tasks.',
      ru: 'Быстрый прототипинг и многошаговые задачи разработки.',
      uz: 'Tez prototiplaş va köp bosqiçli işlab çiqiş.',
    },
  },
  {
    name: 'Claude',
    mark: 'CL',
    icon: SiClaude,
    category: ASSISTANT,
    description: {
      en: 'Anthropic’s assistant is strongest at long-form reasoning, careful reviews, and clean writing.',
      ru: 'Ассистент Anthropic силён в длинных рассуждениях, аккуратном ревью и хорошем тексте.',
      uz: 'Anthropic yordamçisi uzun mulohaza, puxta körib çiqiş va yaxşi matnda kuçli.',
    },
    useCase: {
      en: 'Architecture planning, code review, and complex problem solving.',
      ru: 'Планирование архитектуры, ревью кода и сложные задачи.',
      uz: 'Arxitektura rejalaş, kod körib çiqiş va murakkab masalalar.',
    },
  },
  {
    name: 'ChatGPT',
    mark: 'GPT',
    icon: SiOpenai,
    category: ASSISTANT,
    description: {
      en: 'OpenAI’s assistant, used for quick code, debugging help, and thinking through ideas out loud.',
      ru: 'Ассистент OpenAI: быстрый код, помощь с отладкой и проговаривание идей.',
      uz: 'OpenAI yordamçisi: tez kod, tuzatişda yordam va ğoyalarni ovoz çiqarib mulohaza qiliş.',
    },
    useCase: {
      en: 'Quick snippets, debugging, and general problem solving.',
      ru: 'Быстрые сниппеты, отладка и решение общих задач.',
      uz: 'Tez kod parçalari, tuzatiş va umumiy masalalar.',
    },
  },
  {
    name: 'Gemini',
    mark: 'GM',
    icon: SiGooglegemini,
    category: ASSISTANT,
    description: {
      en: 'Google’s multimodal assistant: text, screenshots, and documents in the same conversation.',
      ru: 'Мультимодальный ассистент Google: текст, скриншоты и документы в одном диалоге.',
      uz: 'Google multimodal yordamçisi: matn, skrinşotlar va hujjatlar bitta suhbatda.',
    },
    useCase: {
      en: 'Multimodal tasks and work around Google services.',
      ru: 'Мультимодальные задачи и работа с сервисами Google.',
      uz: 'Multimodal vazifalar va Google xizmatlari bilan iş.',
    },
  },
  {
    name: 'Grok',
    mark: 'GK',
    icon: GrokIcon,
    category: ASSISTANT,
    description: {
      en: 'xAI’s conversational model with a fast, current read on the ecosystem.',
      ru: 'Разговорная модель xAI с быстрым и актуальным взглядом на экосистему.',
      uz: 'xAI suhbat modeli: ekotizim haqida tez va dolzarb tasavvur.',
    },
    useCase: {
      en: 'Technical discussions, brainstorming, and tracking new tools.',
      ru: 'Технические обсуждения, брейншторм и обзор новых инструментов.',
      uz: 'Texnik muhokamalar, ğoyalar va yangi asboblarni kuzatiş.',
    },
  },
  {
    name: 'Qwen',
    mark: 'QW',
    icon: QwenIcon,
    category: ASSISTANT,
    description: {
      en: 'Alibaba’s multilingual model family, dependable for code and non-English text.',
      ru: 'Многоязычные модели Alibaba: уверенно работают с кодом и текстом не на английском.',
      uz: 'Alibaba köp tilli modellari: kod va ingliz tilidan boşqa matnda ishonçli.',
    },
    useCase: {
      en: 'Multilingual coding tasks and API integration.',
      ru: 'Многоязычные задачи кода и интеграция API.',
      uz: 'Köp tilli kodlaş vazifalari va API integratsiyasi.',
    },
  },
  {
    name: 'Kimi',
    mark: 'KM',
    icon: KimiIcon,
    category: ASSISTANT,
    description: {
      en: 'Moonshot AI’s long-context assistant, useful when a whole document has to fit in view.',
      ru: 'Ассистент Moonshot AI с длинным контекстом: удобно, когда документ должен влезть целиком.',
      uz: 'Moonshot AI uzun kontekstli yordamçisi: hujjat tölіq siğadigan holatlar uçun qulay.',
    },
    useCase: {
      en: 'Long document analysis, research, and code exploration.',
      ru: 'Анализ длинных документов, исследования и изучение кода.',
      uz: 'Uzun hujjatlarni tahlil qiliş, tadqiqot va kodni örganiş.',
    },
  },
  {
    name: 'Copilot',
    mark: 'CP',
    icon: SiGithubcopilot,
    category: AGENT,
    description: {
      en: 'GitHub’s pair programmer: inline suggestions, chat, and small edits without leaving the editor.',
      ru: 'Напарник от GitHub: подсказки в строке, чат и мелкие правки без выхода из редактора.',
      uz: 'GitHub hamkori: satrda takliflar, çat va kiçik tuzatişlar muharrirdan çiqmasdan.',
    },
    useCase: {
      en: 'Inline completion, boilerplate, and small refactors.',
      ru: 'Автодополнение, шаблоны и небольшие рефакторинги.',
      uz: 'Kod töldiriş, şablonlar va kiçik refaktoringlar.',
    },
  },
  {
    name: 'Devin',
    mark: 'DV',
    icon: DevinIcon,
    category: AGENT,
    description: {
      en: 'An autonomous engineering agent that plans a task, edits the repository, and reports back.',
      ru: 'Автономный инженерный агент: планирует задачу, правит репозиторий и отчитывается.',
      uz: 'Avtonom muhandis agent: vazifani rejalaydi, repositoriyani tuzatadi va hisobot beradi.',
    },
    useCase: {
      en: 'Automated fixes and feature work in a separate environment.',
      ru: 'Автоматические правки и фичи в отдельной среде.',
      uz: 'Alohida muhitda avtomatik tuzatiş va funksiyalar.',
    },
  },
  {
    name: 'Cline',
    mark: 'CN',
    icon: ClineIcon,
    category: AGENT,
    description: {
      en: 'An open coding agent inside VS Code that reads the workspace and proposes real edits.',
      ru: 'Открытый агент внутри VS Code: читает проект и предлагает настоящие правки.',
      uz: 'VS Code içidagi oçiq agent: loyihani öqib, haqiqiy tuzatişlarni taklif qiladi.',
    },
    useCase: {
      en: 'Feature work and refactors without leaving the editor.',
      ru: 'Фичи и рефакторинг без выхода из редактора.',
      uz: 'Muharrirdan çiqmasdan funksiya va refaktoring.',
    },
  },
  {
    name: 'OpenCode',
    mark: 'OC',
    icon: OpenCodeIcon,
    category: AGENT,
    description: {
      en: 'An open-source terminal agent for working with a codebase from the command line.',
      ru: 'Открытый терминальный агент для работы с кодовой базой из командной строки.',
      uz: 'Kod bazasi bilan buyruq satridan işlaş uçun oçiq manbali terminal agenti.',
    },
    useCase: {
      en: 'Terminal-first coding and codebase exploration.',
      ru: 'Разработка из терминала и изучение проекта.',
      uz: 'Terminalda kodlaş va loyihani örganiş.',
    },
  },
  {
    name: 'Antigravity',
    mark: 'AG',
    icon: AntigravityIcon,
    category: AGENT,
    description: {
      en: 'An agentic development environment built around long, multi-step workflows.',
      ru: 'Агентная среда разработки, рассчитанная на длинные многошаговые сценарии.',
      uz: 'Uzun va köp bosqiçli iş jarayonlari uçun qurilgan agent muhiti.',
    },
    useCase: {
      en: 'Scaffolding, terminal automation, and CI chores.',
      ru: 'Скаффолдинг, автоматизация терминала и задачи CI.',
      uz: 'Loyiha yaratiş, terminalni avtomatlaştiriş va CI vazifalari.',
    },
  },
  {
    name: 'Codex',
    mark: 'CX',
    icon: CodexIcon,
    category: AGENT,
    description: {
      en: 'OpenAI’s coding model, focused on turning a clear intent into working code.',
      ru: 'Кодовая модель OpenAI: превращает понятный замысел в рабочий код.',
      uz: 'OpenAI kod modeli: aniq niyatni işlaydigan kodga aylantiradi.',
    },
    useCase: {
      en: 'Scripts, API glue, and focused implementation work.',
      ru: 'Скрипты, связка API и точечная реализация.',
      uz: 'Skriptlar, API boğlaş va aniq işlab çiqiş.',
    },
  },
  {
    name: 'Manus',
    mark: 'MN',
    logo: '/logos/manus.svg',
    category: AGENT,
    description: {
      en: 'A general-purpose agent that carries a task through research, files, and a finished result.',
      ru: 'Универсальный агент, который доводит задачу через поиск и файлы до готового результата.',
      uz: 'Tadqiqot va fayllar orqali vazifani tayyor natijaga yetkazuvçi universal agent.',
    },
    useCase: {
      en: 'Research passes, document work, and repetitive multi-step chores.',
      ru: 'Исследования, работа с документами и повторяющиеся многошаговые задачи.',
      uz: 'Tadqiqotlar, hujjatlar bilan iş va takrorlanuvçi köp bosqiçli vazifalar.',
    },
  },
  {
    name: 'freebuff',
    mark: 'FB',
    logo: '/logos/freebuff.svg',
    category: AGENT,
    description: {
      en: 'The coding agent I work with here: changes, checks, and delivery in one place.',
      ru: 'Агент, с которым я работаю здесь: правки, проверки и результат в одном месте.',
      uz: 'Şu yerda birga işlaydigan kod agenti: tuzatişlar, tekshiruvlar va natija bir joyda.',
    },
    useCase: {
      en: 'Day-to-day development of this site.',
      ru: 'Повседневная разработка этого сайта.',
      uz: 'Uşbu saytni kundalik işlab çiqiş.',
    },
  },
  {
    name: 'Perplexity',
    mark: 'PX',
    icon: SiPerplexity,
    category: RESEARCH,
    description: {
      en: 'AI search that answers with sources, which makes it easy to verify a claim later.',
      ru: 'AI-поиск с источниками: ответ можно проверить по ссылкам.',
      uz: 'Manbalar bilan javob beruvçi AI-qidiruv: javobni havolalar orqali tekshiriş mumkin.',
    },
    useCase: {
      en: 'Documentation lookup and technology research.',
      ru: 'Поиск документации и изучение технологий.',
      uz: 'Hujjatlarni qidiriş va texnologiyalarni örganiş.',
    },
  },
  {
    name: 'Obsidian',
    mark: 'OB',
    icon: SiObsidian,
    category: NOTES,
    description: {
      en: 'Local-first notes in Markdown, linked together and visible as a graph.',
      ru: 'Локальные заметки в Markdown со связями и графом.',
      uz: 'Markdown’dagi mahalliy eslatmalar: boğlanişlar va graf körinişi bilan.',
    },
    useCase: {
      en: 'Knowledge base, project notes, and planning.',
      ru: 'База знаний, заметки по проектам и планирование.',
      uz: 'Bilimlar bazasi, loyiha eslatmalari va rejalaş.',
    },
  },
  {
    name: 'Tesseract',
    mark: 'TS',
    icon: TesseractIcon,
    category: HUB,
    description: {
      en: 'My personal hub: one workspace where tools, models, and experiments live together.',
      ru: 'Мой личный хаб: одно пространство для инструментов, моделей и экспериментов.',
      uz: 'Şaxsiy markazim: asboblar, modellar va tajribalar uçun yagona makon.',
    },
    useCase: {
      en: 'Testing AI tools and shaping my own development workflow.',
      ru: 'Тесты AI-инструментов и настройка собственного рабочего процесса.',
      uz: 'AI asboblarini sinaş va şaxsiy iş jarayonimni şakllantiriş.',
    },
  },
];

const ROW_ONE = TOOLS.slice(0, 11);
const ROW_TWO = TOOLS.slice(11);

function ToolMark({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  if (tool.logo) {
    return <Image src={tool.logo} alt="" width={22} height={22} unoptimized />;
  }
  if (Icon) return <Icon />;
  return <>{tool.mark}</>;
}

function ToolTile({
  tool,
  locale,
  onOpen,
  ghost = false,
}: {
  tool: Tool;
  locale: 'en' | 'ru' | 'uz';
  onOpen?: (tool: Tool, node: HTMLButtonElement) => void;
  ghost?: boolean;
}) {
  return (
    <li className="tool-cell">
      <button
        type="button"
        className="tool-tile"
        tabIndex={ghost ? -1 : undefined}
        onClick={(event) => onOpen?.(tool, event.currentTarget)}
        aria-label={`${tool.name} — ${tool.category[locale]}`}
      >
        <span className="tool-mark" aria-hidden="true">
          <ToolMark tool={tool} />
        </span>
        <span className="tool-text">
          <span className="tool-name">{tool.name}</span>
          <span className="tool-category">{tool.category[locale]}</span>
        </span>
      </button>
    </li>
  );
}

function ToolRow({
  tools,
  reverse,
  locale,
  onOpen,
}: {
  tools: Tool[];
  reverse?: boolean;
  locale: 'en' | 'ru' | 'uz';
  onOpen: (tool: Tool, node: HTMLButtonElement) => void;
}) {
  return (
    <div className={reverse ? 'tool-row tool-row-reverse' : 'tool-row'}>
      <div className="tool-track">
        <ul className="tool-set">
          {tools.map((tool) => (
            <ToolTile key={tool.name} tool={tool} locale={locale} onOpen={onOpen} />
          ))}
        </ul>
        <ul className="tool-set" aria-hidden="true">
          {tools.map((tool) => (
            <ToolTile key={`${tool.name}-ghost`} tool={tool} locale={locale} onOpen={onOpen} ghost />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ToolsSection() {
  const { t, locale } = useTranslationStore();
  const revealRef = useReveal<HTMLElement>(0.1);
  const [selected, setSelected] = useState<Tool | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => setSelected(null), []);

  const openTool = useCallback((tool: Tool, node: HTMLButtonElement) => {
    triggerRef.current = node;
    setSelected(tool);
  }, []);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = document.querySelector<HTMLElement>('.tool-dialog');
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href]')).filter(
        (element) => element.offsetParent !== null
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(frame);
      triggerRef.current?.focus();
    };
  }, [selected]);

  return (
    <section id="tools" ref={revealRef} className="section">
      <div className="wrap">
        <header className="section-head reveal-item">
          <div>
            <p className="kicker">04 / Toolkit</p>
            <h2 className="section-title">
              {t.aiTools.title} <span>{t.aiTools.titleAccent}</span>
            </h2>
          </div>
          <p className="section-note">{t.aiTools.subtitle}</p>
        </header>
      </div>

      <div className="tool-marquee">
        <ToolRow tools={ROW_ONE} locale={locale} onOpen={openTool} />
        <ToolRow tools={ROW_TWO} reverse locale={locale} onOpen={openTool} />
      </div>

      {selected &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="dialog-backdrop" onClick={close}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="tool-dialog-title"
              className="dialog tool-dialog"
              onClick={(event) => event.stopPropagation()}
            >
              <button ref={closeRef} type="button" className="dialog-close" aria-label={t.projects.close} onClick={close}>
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M2 2l10 10M12 2L2 12" />
                </svg>
              </button>

              <div className="dialog-head">
                <span className="tool-mark dialog-tool-mark" aria-hidden="true">
                  <ToolMark tool={selected} />
                </span>
                <h3 id="tool-dialog-title" className="dialog-title">
                  {selected.name}
                </h3>
              </div>

              <div className="dialog-meta">
                <span className="project-category">{selected.category[locale]}</span>
              </div>

              <p>{selected.description[locale]}</p>

              <div className="dialog-note">
                <span className="dialog-note-label">{USE_CASE_LABEL[locale]}</span>
                <p>{selected.useCase[locale]}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
