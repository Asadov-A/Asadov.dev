'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useTranslationStore } from '../../i18n/store';
import { VscVscode } from 'react-icons/vsc';
import { 
  SiWebstorm, 
  SiPerplexity, 
  SiOpenai, 
  SiObsidian, 
  SiGooglegemini, 
  SiGithubcopilot, 
  SiClaude 
} from 'react-icons/si';
import { IconType } from 'react-icons';

function CursorIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 466.73 532.09" fill="currentColor" aria-hidden="true">
      <path d="M457.43 125.94 244.42 2.96c-6.84-3.95-15.28-3.95-22.12 0L9.3 125.94C3.55 129.26 0 135.4 0 142.05v247.99c0 6.65 3.55 12.79 9.3 16.11l213.01 122.98c6.84 3.95 15.28 3.95 22.12 0l213.01-122.98c5.75-3.32 9.3-9.46 9.3-16.11V142.05c0-6.65-3.55-12.79-9.3-16.11h-.01ZM444.05 151.99 238.42 508.15c-1.39 2.4-5.06 1.42-5.06-1.36V273.58c0-4.66-2.49-8.97-6.53-11.31L24.87 145.67c-2.4-1.39-1.42-5.06 1.36-5.06h411.26c5.84 0 9.49 6.33 6.57 11.39h-.01Z" />
    </svg>
  );
}

function GrokIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 841.89 595.28" fill="currentColor" aria-hidden="true">
      <path d="m557.09 211.99 8.31 326.37h66.56l8.32-445.18zM640.28 56.91H538.72L379.35 284.53l50.78 72.52zM201.61 538.36h101.56l50.79-72.52-50.79-72.53zM201.61 211.99l228.52 326.37h101.56L303.17 211.99z" />
    </svg>
  );
}

function QwenIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 0 0 .157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 0 0-.081.05 575.097 575.097 0 0 1-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 0 1-.465-.271l-1.335-2.323a.09.09 0 0 0-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 0 1-.002-.54l1.207-2.12a.198.198 0 0 0 0-.197 550.951 550.951 0 0 1-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 0 1 2.589-.001.124.124 0 0 0 .107-.063l2.806-4.895A.488.488 0 0 1 9.104 1c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34Zm-3.432.403a.06.06 0 0 0-.052.03L6.254 6.788a.157.157 0 0 1-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 0 0-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 0 1 .096 0l1.424 2.53a.122.122 0 0 0 .107.062l2.763-.02a.04.04 0 0 0 .035-.02.041.041 0 0 0 0-.04l-2.9-5.086a.108.108 0 0 1 0-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 0 0 0-.114L9.225 1.774a.06.06 0 0 0-.053-.031Zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 0 1-.05.029.058.058 0 0 1-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012Z" />
    </svg>
  );
}

function ClineIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 600 600" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M425.9 99.8c68.7 0 124.5 56 124.5 125v41.7l36.2 72.4a25 25 0 0 1 0 22.8l-36.2 71.6v41.6c0 69.1-55.8 125.1-124.5 125.1h-249C108 600 52.3 544 52.3 475v-41.7l-37-71.4a25 25 0 0 1 0-23.2l37-72.2v-41.7c0-69 55.8-125 124.5-125zM206.6 240a57 57 0 0 0-56.8 56.9v101a56.8 56.8 0 0 0 113.6 0v-101a57 57 0 0 0-56.8-56.9m183.2 0a57 57 0 0 0-56.9 56.9v101a56.8 56.8 0 1 0 113.7 0v-101a57 57 0 0 0-56.8-56.9" clipRule="evenodd" />
      <path fillRule="evenodd" d="M301.4 139a69.5 69.5 0 1 0 0-139 69.5 69.5 0 0 0 0 139" clipRule="evenodd" />
    </svg>
  );
}

function KimiIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fillRule="evenodd" clipRule="evenodd" strokeLinejoin="round" strokeMiterlimit="2" aria-hidden="true">
      <path d="M503 114.333v280c0 60.711-49.29 110-110 110H113c-60.711 0-110-49.289-110-110v-280c0-60.71 49.289-110 110-110h280c60.71 0 110 49.29 110 110z" fill="#000" />
      <path d="M342.065 189.759c1.886-2.42 3.541-4.63 5.289-6.77.81-1.007.74-1.771-.046-2.824-7.58-9.965-8.298-21.028-3.935-32.254 3.275-8.448 10.52-12.406 19.373-13.25 5.52-.521 10.936.046 15.959 2.73 6.596 3.53 10.438 8.912 11.688 16.341.995 5.926.81 11.712-.868 17.452-2.974 10.161-10.277 15.427-20.287 16.758-8.31 1.11-16.734 1.25-25.113 1.817-.648.046-1.308 0-2.06 0z" fill="#027aff" />
      <path d="M321.512 144.254h-50.064l-39.637 90.384h-56.036v-89.99H131v232.868h44.787v-98.103h78.973c13.598 0 26.015-7.927 31.744-20.252v118.355h44.787v-98.103c0-23.342-18.239-42.97-41.523-44.671v-.116h-24.593a45.577 45.577 0 0 0 26.884-24.534l29.453-65.838z" fill="#fff" />
    </svg>
  );
}

function DevinIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#010204" />
      <path d="M6.25 6.5h6.15c3.45 0 5.35 2.1 5.35 5.5s-1.9 5.5-5.35 5.5H6.25v-11Zm3.25 2.9v5.2h2.65c1.5 0 2.3-.95 2.3-2.6s-.8-2.6-2.3-2.6H9.5Z" fill="#fff" />
    </svg>
  );
}

function AntigravityIcon({ size }: { size: number }) {
  const maskId = useId();

  return (
    <svg width={size} height={size} viewBox="0 0 16 15" fill="none" aria-hidden="true">
      <mask id={maskId} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="16" height="15">
        <path d="M14.0777 13.984C14.945 14.6345 16.2458 14.2008 15.0533 13.0084C11.476 9.53949 12.2349 0 7.79033 0C3.34579 0 4.10461 9.53949.527295 13.0084C-.773543 14.3092.635692 14.6345 1.50293 13.984C4.86344 11.7076 4.64663 7.69664 7.79033 7.69664C10.934 7.69664 10.7172 11.7076 14.0777 13.984Z" fill="#000" />
      </mask>
      <g mask={`url(#${maskId})`}>
        <path d="M1.66508-5.94539C.254213-2.80254 1.7978.951609 5.11277 2.43973C8.42774 3.92785 12.2588 2.58642 13.6696-.556431C15.0805-3.69928 13.5369-7.45343 10.222-8.94155C6.90699-10.4297 3.07594-9.08824 1.66508-5.94539Z" fill="#FBBC04" />
        <path d="M9.88233 4.36642C10.5673 7.31568 13.566 9.13902 16.5801 8.43896C19.5942 7.73891 21.4823 4.78056 20.7973 1.83131C20.1123-1.11795 17.1136-2.94128 14.0995-2.24123C11.0854-1.54118 9.19733 1.41717 9.88233 4.36642Z" fill="#FC413D" />
        <path d="M-4.92402 8.86746C-2.75421 11.0837.982691 10.9438 3.42257 8.55507C5.86246 6.1663 6.08139 2.43321 3.91158.216963C1.74177-1.99928-1.99513-1.85942-4.43501.529349C-6.87489 2.91812-7.09383 6.65122-4.92402 8.86746Z" fill="#00B95C" />
        <path d="M-2.11428 24.3903C-5.52984 23.0496.307266 12.0177 1.75874 8.32038C3.21024 4.62304 7.15576 2.71272 10.5713 4.05357C13.9869 5.39442 18.0354 12.7796 16.5838 16.477C15.1323 20.1743 1.30129 25.7311-2.11428 24.3903Z" fill="#3186FF" />
        <path d="M-.658907-3.2306C-.922679-.906781 1.07986 1.22861 3.81388 1.53894C6.54791 1.84927 8.97811.217009 9.24188-2.10681C9.50565-4.43063 7.50312-6.56602 4.76909-6.87635C2.03506-7.18667-.395135-5.55442-.658907-3.2306Z" fill="#FFE432" />
        <path d="M18.5814 10.6598C17.6669 11.727 15.2806 11.1828 13.2514 9.44417C11.2222 7.70556 10.3185 5.43097 11.2329 4.3637C12.1473 3.29646 14.5336 3.84069 16.5628 5.57928C18.592 7.31789 19.4958 9.59249 18.5814 10.6598Z" fill="#749BFF" />
      </g>
    </svg>
  );
}

function CodexIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path clipRule="evenodd" d="M8.086.457a6.105 6.105 0 0 1 3.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 0 0 .107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 0 1-.18 1.631.167.167 0 0 0 .04.155 5.982 5.982 0 0 1 1.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 0 1-2.934 1.851.162.162 0 0 0-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 0 0-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 0 1-2.595-.622 6.058 6.058 0 0 1-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 0 1-.495-1.283 6.11 6.11 0 0 1-.017-3.064.166.166 0 0 0 .008-.074.115.115 0 0 0-.037-.064 5.958 5.958 0 0 1-1.38-2.202 5.196 5.196 0 0 1-.333-1.589 6.915 6.915 0 0 1 .188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 0 0 .087-.087A6.016 6.016 0 0 1 5.635 2.31C6.315 1.464 7.132.846 8.086.457Zm-.804 7.85a.848.848 0 0 0-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 0 0 1.46.864l1.94-3.272a.849.849 0 0 0 .007-.854l-1.94-3.393Zm5.446 6.24a.849.849 0 0 0 0 1.695h4.848a.849.849 0 0 0 0-1.696h-4.848Z" />
    </svg>
  );
}

type CustomIconComponent = React.ComponentType<{ size: number }>;

interface ToolInfo {
  id: string;
  name: string;
  icon?: IconType;
  customIcon?: CustomIconComponent;
  color: string;
  category: { en: string; ru: string; uz: string };
  description: { en: string; ru: string; uz: string };
  useCase: { en: string; ru: string; uz: string };
}

const TOOLS: ToolInfo[] = [
  { 
    id: 'vscode', 
    name: 'VS Code', 
    icon: VscVscode, 
    color: '#007ACC', 
    category: { en: 'IDE', ru: 'IDE', uz: 'IDE' }, 
    description: { en: 'Visual Studio Code — my primary code editor with extensive extensions ecosystem.', ru: 'Visual Studio Code — мой основной редактор кода с обширной экосистемой расширений.', uz: 'Visual Studio Code — kengaytirilgan plaginlar ekotizimiga ega asosiy kod muharririm.' }, 
    useCase: { en: 'Main development environment for all projects.', ru: 'Основная среда разработки для всех проектов.', uz: 'Barcha loyihalar uchun asosiy ishlab chiqish muhiti.' } 
  },
  { 
    id: 'cursor', 
    name: 'Cursor', 
    customIcon: CursorIcon, 
    color: '#EDECEC', 
    category: { en: 'AI IDE', ru: 'AI IDE', uz: 'AI IDE' }, 
    description: { en: 'AI-first code editor with built-in chat and code generation features.', ru: 'AI-редактор кода со встроенным чатом и генерацией кода.', uz: "O'rnatilgan chat va kod generatsiyasi bilan AI-kod muharriri." }, 
    useCase: { en: 'AI-powered coding sessions and rapid prototyping.', ru: 'AI-ускоренное программирование и быстрый прототипинг.', uz: 'AI yordamida kod yozish va tez prototiplash.' } 
  },
  { 
    id: 'claude', 
    name: 'Claude', 
    icon: SiClaude, 
    color: '#D97757', 
    category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, 
    description: { en: "Anthropic's Claude — powerful AI assistant for complex reasoning and coding.", ru: 'Claude от Anthropic — мощный AI-ассистент для сложных задач и кодинга.', uz: "Anthropic'ning Claude — murakkab masalalarni yechish va kod yozish uchun kuchli AI yordamchi." }, 
    useCase: { en: 'Architecture planning, code review, and complex problem solving.', ru: 'Планирование архитектуры, ревью кода, решение сложных задач.', uz: "Arxitektura rejalash, kod ko'rib chiqish, murakkab muammolarni hal qilish." } 
  },
  { 
    id: 'chatgpt', 
    name: 'ChatGPT', 
    icon: SiOpenai, 
    color: '#10A37F', 
    category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, 
    description: { en: "OpenAI's ChatGPT — versatile AI for coding, debugging, and brainstorming.", ru: 'ChatGPT от OpenAI — универсальный AI для кодинга, отладки и идей.', uz: "OpenAI'ning ChatGPT — kod yozish, tuzatish va g'oyalar uchun universal AI." }, 
    useCase: { en: 'Quick code snippets, debugging, and general problem solving.', ru: 'Быстрые сниппеты, отладка, решение общих задач.', uz: 'Tez kod parchalari, xatolarni tuzatish, umumiy masalalarni yechish.' } 
  },
  { 
    id: 'gemini', 
    name: 'Gemini', 
    icon: SiGooglegemini, 
    color: '#4285F4', 
    category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, 
    description: { en: "Google's Gemini AI — multimodal assistant for code, vision, and more.", ru: 'Google Gemini — мультимодальный ассистент для кода, изображений и не только.', uz: "Google'ning Gemini — kod, tasvir va boshqalar uchun multimodal yordamchi." }, 
    useCase: { en: 'Multimodal tasks, code generation, and integration with Google services.', ru: 'Мультимодальные задачи, генерация кода, интеграция с Google.', uz: 'Multimodal vazifalar, kod generatsiyasi, Google xizmatlari bilan integratsiya.' } 
  },
  { 
    id: 'copilot', 
    name: 'Copilot', 
    icon: SiGithubcopilot, 
    color: '#58A6FF', 
    category: { en: 'AI Coding', ru: 'AI-кодинг', uz: 'AI kodlash' }, 
    description: { en: 'AI pair programmer that suggests code and functions in real-time.', ru: 'AI-напарник, предлагающий код и функции в реальном времени.', uz: "Real vaqtda kod va funksiyalarni taklif qiluvchi AI-juft dasturchi." }, 
    useCase: { en: 'Real-time code completion, function generation, and boilerplate automation.', ru: 'Автодополнение кода, генерация функций, автоматизация шаблонов.', uz: "Real vaqtda kod to'ldirish, funksiya generatsiyasi, shablonlarni avtomatlashtirish." } 
  },
  { 
    id: 'webstorm', 
    name: 'WebStorm', 
    icon: SiWebstorm, 
    color: '#07C3F2', 
    category: { en: 'IDE', ru: 'IDE', uz: 'IDE' }, 
    description: { en: 'JetBrains WebStorm — powerful IDE for JavaScript/TypeScript development.', ru: 'WebStorm от JetBrains — мощная IDE для JavaScript/TypeScript разработки.', uz: 'JetBrains WebStorm — JavaScript/TypeScript dasturlash uchun kuchli IDE.' }, 
    useCase: { en: 'Advanced refactoring, debugging, and large-scale project management.', ru: 'Продвинутый рефакторинг, отладка, управление большими проектами.', uz: 'Kengaytirilgan refaktoring, tuzatish, katta loyihalarni boshqarish.' } 
  },
  { 
    id: 'perplexity', 
    name: 'Perplexity', 
    icon: SiPerplexity, 
    color: '#1E90FF', 
    category: { en: 'AI Search', ru: 'AI-поиск', uz: 'AI qidiruv' }, 
    description: { en: 'AI-powered search engine with real-time answers and source citations.', ru: 'AI-поисковик с ответами в реальном времени и источниками.', uz: "Real vaqtda javoblar va manba ko'rsatmalari bilan AI-qidiruv tizimi." }, 
    useCase: { en: 'Technical research, documentation lookup, and learning new technologies.', ru: 'Технические исследования, поиск документации, изучение новых технологий.', uz: "Texnik tadqiqotlar, hujjatlarni qidirish, yangi texnologiyalarni o'rganish." } 
  },
  { 
    id: 'obsidian', 
    name: 'Obsidian', 
    icon: SiObsidian, 
    color: '#7C3AED', 
    category: { en: 'Knowledge Base', ru: 'База знаний', uz: 'Bilimlar bazasi' }, 
    description: { en: 'Knowledge base and note-taking app with graph view and markdown support.', ru: 'База знаний и приложение для заметок с граф-связями и Markdown.', uz: "Graf ko'rinishi va Markdown bilan bilimlar bazasi va eslatma ilovasi." }, 
    useCase: { en: 'Personal knowledge management, documentation, and project planning.', ru: 'Управление знаниями, документация, планирование проектов.', uz: 'Shaxsiy bilimlarni boshqarish, hujjatlashtirish, loyiha rejalash.' } 
  },
  { 
    id: 'devin', 
    name: 'Devin', 
    customIcon: DevinIcon, 
    color: '#FF6B35', 
    category: { en: 'AI Engineer', ru: 'AI-инженер', uz: 'AI muhandis' }, 
    description: { en: 'Autonomous AI software engineer that can plan, code, and deploy projects.', ru: 'Автономный AI-инженер, который может планировать, писать код и деплоить.', uz: "Loyihalarni rejalashtirish, kod yozish va joylashtirishga qodir avtonom AI muhandis." }, 
    useCase: { en: 'Automated development tasks, bug fixes, and feature implementation.', ru: 'Автоматизированные задачи разработки, исправление багов, внедрение фич.', uz: "Avtomatlashtirilgan ishlab chiqish vazifalari, xatolarni tuzatish, funksiyalar qo'shish." } 
  },
  { 
    id: 'antigravity', 
    name: 'Antigravity', 
    customIcon: AntigravityIcon, 
    color: '#4285F4', 
    category: { en: 'AI Agent/CLI', ru: 'AI-агент/CLI', uz: 'AI agent/CLI' }, 
    description: { en: 'AI-powered development agent and CLI tool that automates complex workflows.', ru: 'AI-агент и CLI-инструмент для автоматизации сложных рабочих процессов.', uz: "Murakkab ish jarayonlarini avtomatlashtiradigan AI-agent va CLI vositasi." }, 
    useCase: { en: 'Automated terminal commands, project scaffolding, and CI/CD tasks.', ru: 'Автоматизация команд терминала, создание проектов, задачи CI/CD.', uz: 'Terminal buyruqlarini avtomatlashtirish, loyiha yaratish, CI/CD vazifalari.' } 
  },
  { 
    id: 'cline', 
    name: 'Cline', 
    customIcon: ClineIcon, 
    color: '#FF6B6B', 
    category: { en: 'AI Coding Agent', ru: 'AI-агент кода', uz: 'AI kod agenti' }, 
    description: { en: 'AI coding agent for VS Code that can autonomously plan and implement features.', ru: 'AI-агент для VS Code, который автономно планирует и реализует фичи.', uz: "VS Code uchun AI kod agenti — mustaqil rejalashtiradi va funksiyalarni amalga oshiradi." }, 
    useCase: { en: 'Autonomous feature development, refactoring, and code generation in VS Code.', ru: 'Автономная разработка, рефакторинг, генерация кода в VS Code.', uz: "VS Code'da mustaqil funksiya ishlab chiqish, refaktoring, kod generatsiyasi." } 
  },
  { 
    id: 'grok', 
    name: 'Grok', 
    customIcon: GrokIcon, 
    color: '#1DA1F2', 
    category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, 
    description: { en: "xAI's Grok — conversational AI with real-time knowledge and wit.", ru: 'Grok от xAI — разговорный AI с актуальными знаниями и остроумием.', uz: "xAI'ning Grok — real vaqtli bilim va zukkolik bilan suhbatlashuvchi AI." }, 
    useCase: { en: 'Technical discussions, brainstorming, and staying updated with tech trends.', ru: 'Технические обсуждения, брейншторминг, отслеживание трендов.', uz: "Texnik muhokamalar, g'oyalar, texnologik tendensiyalarni kuzatish." } 
  },
  { 
    id: 'qwen', 
    name: 'Qwen', 
    customIcon: QwenIcon, 
    color: '#6C5CE7', 
    category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, 
    description: { en: "Alibaba's Qwen — strong multilingual AI with coding capabilities.", ru: 'Qwen от Alibaba — мощный многоязычный AI с возможностями кодинга.', uz: "Alibaba'ning Qwen — kodlash qobiliyatiga ega kuchli ko'p tilli AI." }, 
    useCase: { en: 'Multilingual coding tasks, documentation, and API integration.', ru: 'Многоязычные задачи кодинга, документация, интеграция API.', uz: "Ko'p tilli kodlash vazifalari, hujjatlashtirish, API integratsiyasi." } 
  },
  { 
    id: 'kimi', 
    name: 'Kimi', 
    customIcon: KimiIcon, 
    color: '#FF6B9D', 
    category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, 
    description: { en: "Moonshot AI's Kimi — long-context AI assistant for deep research.", ru: 'Kimi от Moonshot AI — AI-ассистент с длинным контекстом для глубоких исследований.', uz: "Moonshot AI'ning Kimi — chuqur tadqiqotlar uchun uzun kontekstli AI yordamchi." }, 
    useCase: { en: 'Long-form document analysis, research, and code exploration.', ru: 'Анализ длинных документов, исследования, изучение кода.', uz: "Uzun hujjatlarni tahlil qilish, tadqiqotlar, kodni o'rganish." } 
  },
  { 
    id: 'codex', 
    name: 'Codex', 
    customIcon: CodexIcon, 
    color: '#EDECEC', 
    category: { en: 'AI Coding', ru: 'AI-кодинг', uz: 'AI kodlash' }, 
    description: { en: 'OpenAI Codex — AI system that translates natural language into code.', ru: 'OpenAI Codex — AI, переводящий естественный язык в код.', uz: 'OpenAI Codex — tabiiy tilni kodga tarjima qiluvchi AI tizimi.' }, 
    useCase: { en: 'Natural language to code translation, API integration, and scripting.', ru: 'Перевод естественного языка в код, интеграция API, скриптинг.', uz: 'Tabiiy tildan kodga tarjima, API integratsiyasi, skriptlar.' } 
  },
];

const TOOLS_ROW1 = TOOLS.slice(0, 9);
const TOOLS_ROW2 = TOOLS.slice(9);

function ToolMark({ tool, size }: { tool: ToolInfo; size: number }) {
  if (tool.customIcon) {
    const CustomIcon = tool.customIcon;
    return (
      <div style={{ color: tool.color }} className="flex items-center justify-center">
        <CustomIcon size={size} />
      </div>
    );
  }
  const Icon = tool.icon!;
  return <Icon style={{ color: tool.color, fontSize: `${size}px` }} />;
}

export default function AIToolsMarquee() {
  const { t, locale } = useTranslationStore();
  const [selectedTool, setSelectedTool] = useState<ToolInfo | null>(null);
  const [hoveredTool, setHoveredTool] = useState<ToolInfo | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0, placement: 'top' });
  const containerRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el1 = row1Ref.current;
    const el2 = row2Ref.current;
    if (!el1 || !el2) return;

    const totalWidth1 = el1.scrollWidth / 3;
    const totalWidth2 = el2.scrollWidth / 3;

    let pos1 = 0, pos2 = 0;
    let paused1 = false, paused2 = false;
    let frame1 = 0, frame2 = 0;

    const animate1 = () => {
      if (!paused1) {
        pos1 -= 0.5;
        if (pos1 <= -totalWidth1) pos1 = 0;
        el1.style.transform = `translateX(${pos1}px)`;
      }
      frame1 = requestAnimationFrame(animate1);
    };

    const animate2 = () => {
      if (!paused2) {
        pos2 += 0.5;
        if (pos2 >= 0) pos2 = -totalWidth2;
        el2.style.transform = `translateX(${pos2}px)`;
      }
      frame2 = requestAnimationFrame(animate2);
    };

    frame1 = requestAnimationFrame(animate1);
    frame2 = requestAnimationFrame(animate2);

    const handlePause1 = () => { paused1 = true; };
    const handleResume1 = () => { paused1 = false; };
    const handlePause2 = () => { paused2 = true; };
    const handleResume2 = () => { paused2 = false; };

    el1.addEventListener('mouseenter', handlePause1);
    el1.addEventListener('mouseleave', handleResume1);
    el2.addEventListener('mouseenter', handlePause2);
    el2.addEventListener('mouseleave', handleResume2);

    return () => {
      cancelAnimationFrame(frame1);
      cancelAnimationFrame(frame2);
      el1.removeEventListener('mouseenter', handlePause1);
      el1.removeEventListener('mouseleave', handleResume1);
      el2.removeEventListener('mouseenter', handlePause2);
      el2.removeEventListener('mouseleave', handleResume2);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setSelectedTool(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTool(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const getLocaleText = (obj: { en: string; ru: string; uz: string }) => obj[locale as keyof typeof obj] || obj.en;

  const updateTooltipPosition = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const tooltipWidth = 280;
    const padding = 16;
    const halfWidth = tooltipWidth / 2;

    const rawX = rect.left + rect.width / 2;
    const minX = halfWidth + padding;
    const maxX = window.innerWidth - halfWidth - padding;
    const clampedX = Math.max(minX, Math.min(rawX, maxX));

    const placement = rect.top < 140 ? 'bottom' : 'top';
    const clampedY = placement === 'bottom' ? rect.bottom + 10 : rect.top - 10;

    setTooltipPos({ x: clampedX, y: clampedY, placement });
  };

  const renderTool = (tool: ToolInfo, key: string) => (
    <button
      key={key}
      className="marquee-item group"
      onClick={() => setSelectedTool(selectedTool?.id === tool.id ? null : tool)}
      onMouseEnter={(e) => {
        setHoveredTool(tool);
        updateTooltipPosition(e);
      }}
      onMouseLeave={() => setHoveredTool(null)}
      onMouseMove={updateTooltipPosition}
    >
      <div className="marquee-icon-wrapper" style={{ borderColor: `${tool.color}40` }}>
        <ToolMark tool={tool} size={24} />
      </div>
      <span className="marquee-item-name">{tool.name}</span>
    </button>
  );

  return (
    <section id="ai-tools" className="section relative overflow-x-hidden w-full">
      <div className="section-container">
        <h2 className="section-title text-center mb-4">
          {t.aiTools.title} <span className="gradient-text">{t.aiTools.titleAccent}</span>
        </h2>
        <p className="text-center text-muted max-w-xl mx-auto mb-12">
          {t.aiTools.subtitle}
        </p>
      </div>

      <div ref={containerRef} className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden py-6">
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent pointer-events-none" />

        <div ref={row1Ref} className="marquee-row mb-8 flex w-max" style={{ transform: 'translateX(0)' }}>
          {[...TOOLS_ROW1, ...TOOLS_ROW1, ...TOOLS_ROW1].map((tool, i) => renderTool(tool, `r1-${i}`))}
        </div>

        <div ref={row2Ref} className="marquee-row flex w-max" style={{ transform: 'translateX(0)' }}>
          {[...TOOLS_ROW2, ...TOOLS_ROW2, ...TOOLS_ROW2].map((tool, i) => renderTool(tool, `r2-${i}`))}
        </div>

        {hoveredTool && !selectedTool && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: tooltipPos.x,
              top: tooltipPos.y,
              transform: tooltipPos.placement === 'bottom' ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
            }}
          >
            <div className="glass-strong rounded-2xl px-4 py-3 shadow-lg text-sm w-[280px] shrink-0">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${hoveredTool.color}20` }}>
                  <ToolMark tool={hoveredTool} size={14} />
                </div>
                <span className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>{hoveredTool.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${hoveredTool.color}20`, color: hoveredTool.color }}>
                  {getLocaleText(hoveredTool.category)}
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{getLocaleText(hoveredTool.description)}</p>
              <p className="text-[11px] mt-1.5 pt-1.5 border-t border-subtle" style={{ color: 'var(--text-muted)' }}>
                <span className="font-medium" style={{ color: hoveredTool.color }}>→ </span>
                {getLocaleText(hoveredTool.useCase)}
              </p>
            </div>
          </div>
        )}
      </div>

      {selectedTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedTool(null)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            role="dialog"
            aria-modal="true"
            className="relative glass-strong rounded-3xl p-6 max-w-md w-full shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${selectedTool.color}20` }}
              >
                <ToolMark tool={selectedTool} size={28} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{selectedTool.name}</h3>
                <span
                  className="text-xs px-2 py-0.5 rounded-full inline-block mt-1"
                  style={{ backgroundColor: `${selectedTool.color}20`, color: selectedTool.color }}
                >
                  {getLocaleText(selectedTool.category)}
                </span>
              </div>
              <button
                onClick={() => setSelectedTool(null)}
                aria-label="Close"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                ✕
              </button>
            </div>
            <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>{getLocaleText(selectedTool.description)}</p>
            <div className="p-3 rounded-2xl" style={{ backgroundColor: `${selectedTool.color}10`, border: `1px solid ${selectedTool.color}20` }}>
              <p className="text-xs font-semibold mb-1" style={{ color: selectedTool.color }}>
                {locale === 'ru' ? 'Где использую:' : locale === 'uz' ? 'Qayerda ishlataman:' : 'Where I use it:'}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{getLocaleText(selectedTool.useCase)}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}