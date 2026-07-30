'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslationStore } from '../../i18n/store';
import { VscVscode } from 'react-icons/vsc';
import { SiWebstorm, SiPerplexity, SiOpenai, SiObsidian, SiGooglegemini, SiGithubcopilot, SiClaude } from 'react-icons/si';
import { AiFillOpenAI } from 'react-icons/ai';
import { FaICursor } from 'react-icons/fa6';
import { IconType } from 'react-icons';

interface ToolInfo {
  id: string;
  name: string;
  icon: IconType;
  color: string;
  category: { en: string; ru: string; uz: string };
  description: { en: string; ru: string; uz: string };
  useCase: { en: string; ru: string; uz: string };
}

const TOOLS: ToolInfo[] = [
  { id: 'vscode', name: 'VS Code', icon: VscVscode, color: '#007ACC', category: { en: 'IDE', ru: 'IDE', uz: 'IDE' }, description: { en: 'Visual Studio Code — my primary code editor with extensive extensions ecosystem.', ru: 'Visual Studio Code — мой основной редактор кода с обширной экосистемой расширений.', uz: 'Visual Studio Code — kengaytirilgan plaginlar ekotizimiga ega asosiy kod muharririm.' }, useCase: { en: 'Main development environment for all projects.', ru: 'Основная среда разработки для всех проектов.', uz: 'Barcha loyihalar uchun asosiy ishlab chiqish muhiti.' } },
  { id: 'cursor', name: 'Cursor', icon: FaICursor, color: '#9146FF', category: { en: 'AI IDE', ru: 'AI IDE', uz: 'AI IDE' }, description: { en: 'AI-first code editor with built-in chat and code generation features.', ru: 'AI-редактор кода со встроенным чатом и генерацией кода.', uz: "O'rnatilgan chat va kod generatsiyasi bilan AI-kod muharriri." }, useCase: { en: 'AI-powered coding sessions and rapid prototyping.', ru: 'AI-ускоренное программирование и быстрый прототипинг.', uz: 'AI yordamida kod yozish va tez prototiplash.' } },
  { id: 'claude', name: 'Claude', icon: SiClaude, color: '#D97757', category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, description: { en: "Anthropic's Claude — powerful AI assistant for complex reasoning and coding.", ru: 'Claude от Anthropic — мощный AI-ассистент для сложных задач и кодинга.', uz: "Anthropic'ning Claude — murakkab masalalarni yechish va kod yozish uchun kuchli AI yordamchi." }, useCase: { en: 'Architecture planning, code review, and complex problem solving.', ru: 'Планирование архитектуры, ревью кода, решение сложных задач.', uz: 'Arxitektura rejalash, kod ko\'rib chiqish, murakkab muammolarni hal qilish.' } },
  { id: 'chatgpt', name: 'ChatGPT', icon: SiOpenai, color: '#10A37F', category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, description: { en: "OpenAI's ChatGPT — versatile AI for coding, debugging, and brainstorming.", ru: 'ChatGPT от OpenAI — универсальный AI для кодинга, отладки и идей.', uz: "OpenAI'ning ChatGPT — kod yozish, tuzatish va g'oyalar uchun universal AI." }, useCase: { en: 'Quick code snippets, debugging, and general problem solving.', ru: 'Быстрые сниппеты, отладка, решение общих задач.', uz: 'Tez kod parchalari, xatolarni tuzatish, umumiy masalalarni yechish.' } },
  { id: 'gemini', name: 'Gemini', icon: SiGooglegemini, color: '#4285F4', category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, description: { en: "Google's Gemini AI — multimodal assistant for code, vision, and more.", ru: 'Google Gemini — мультимодальный ассистент для кода, изображений и не только.', uz: "Google'ning Gemini — kod, tasvir va boshqalar uchun multimodal yordamchi." }, useCase: { en: 'Multimodal tasks, code generation, and integration with Google services.', ru: 'Мультимодальные задачи, генерация кода, интеграция с Google.', uz: 'Multimodal vazifalar, kod generatsiyasi, Google xizmatlari bilan integratsiya.' } },
  { id: 'copilot', name: 'Copilot', icon: SiGithubcopilot, color: '#58A6FF', category: { en: 'AI Coding', ru: 'AI-кодинг', uz: 'AI kodlash' }, description: { en: 'AI pair programmer that suggests code and functions in real-time.', ru: 'AI-напарник, предлагающий код и функции в реальном времени.', uz: 'Real vaqtda kod va funksiyalarni taklif qiluvchi AI-juft dasturchi.' }, useCase: { en: 'Real-time code completion, function generation, and boilerplate automation.', ru: 'Автодополнение кода, генерация функций, автоматизация шаблонов.', uz: 'Real vaqtda kod to\'ldirish, funksiya generatsiyasi, shablonlarni avtomatlashtirish.' } },
  { id: 'webstorm', name: 'WebStorm', icon: SiWebstorm, color: '#07C3F2', category: { en: 'IDE', ru: 'IDE', uz: 'IDE' }, description: { en: 'JetBrains WebStorm — powerful IDE for JavaScript/TypeScript development.', ru: 'WebStorm от JetBrains — мощная IDE для JavaScript/TypeScript разработки.', uz: 'JetBrains WebStorm — JavaScript/TypeScript dasturlash uchun kuchli IDE.' }, useCase: { en: 'Advanced refactoring, debugging, and large-scale project management.', ru: 'Продвинутый рефакторинг, отладка, управление большими проектами.', uz: 'Kengaytirilgan refaktoring, tuzatish, katta loyihalarni boshqarish.' } },
  { id: 'perplexity', name: 'Perplexity', icon: SiPerplexity, color: '#1E90FF', category: { en: 'AI Search', ru: 'AI-поиск', uz: 'AI qidiruv' }, description: { en: 'AI-powered search engine with real-time answers and source citations.', ru: 'AI-поисковик с ответами в реальном времени и источниками.', uz: 'Real vaqtda javoblar va manba ko\'rsatmalari bilan AI-qidiruv tizimi.' }, useCase: { en: 'Technical research, documentation lookup, and learning new technologies.', ru: 'Технические исследования, поиск документации, изучение новых технологий.', uz: 'Texnik tadqiqotlar, hujjatlarni qidirish, yangi texnologiyalarni o\'rganish.' } },
  { id: 'obsidian', name: 'Obsidian', icon: SiObsidian, color: '#7C3AED', category: { en: 'Knowledge Base', ru: 'База знаний', uz: 'Bilimlar bazasi' }, description: { en: 'Knowledge base and note-taking app with graph view and markdown support.', ru: 'База знаний и приложение для заметок с граф-связями и Markdown.', uz: 'Graf ko\'rinishi va Markdown bilan bilimlar bazasi va eslatma ilovasi.' }, useCase: { en: 'Personal knowledge management, documentation, and project planning.', ru: 'Управление знаниями, документация, планирование проектов.', uz: 'Shaxsiy bilimlarni boshqarish, hujjatlashtirish, loyiha rejalash.' } },
  { id: 'devin', name: 'Devin', icon: VscVscode, color: '#FF6B35', category: { en: 'AI Engineer', ru: 'AI-инженер', uz: 'AI muhandis' }, description: { en: 'Autonomous AI software engineer that can plan, code, and deploy projects.', ru: 'Автономный AI-инженер, который может планировать, писать код и деплоить.', uz: 'Loyihalarni rejalashtirish, kod yozish va joylashtirishga qodir avtonom AI muhandis.' }, useCase: { en: 'Automated development tasks, bug fixes, and feature implementation.', ru: 'Автоматизированные задачи разработки, исправление багов, внедрение фич.', uz: 'Avtomatlashtirilgan ishlab chiqish vazifalari, xatolarni tuzatish, funksiyalar qo\'shish.' } },
  { id: 'antigravity', name: 'Antigravity', icon: VscVscode, color: '#00D4AA', category: { en: 'AI Agent/CLI', ru: 'AI-агент/CLI', uz: 'AI agent/CLI' }, description: { en: 'AI-powered development agent and CLI tool that automates complex workflows.', ru: 'AI-агент и CLI-инструмент для автоматизации сложных рабочих процессов.', uz: 'Murakkab ish jarayonlarini avtomatlashtiradigan AI-agent va CLI vositasi.' }, useCase: { en: 'Automated terminal commands, project scaffolding, and CI/CD tasks.', ru: 'Автоматизация команд терминала, создание проектов, задачи CI/CD.', uz: 'Terminal buyruqlarini avtomatlashtirish, loyiha yaratish, CI/CD vazifalari.' } },
  { id: 'cline', name: 'Cline', icon: VscVscode, color: '#FF6B6B', category: { en: 'AI Coding Agent', ru: 'AI-агент кода', uz: 'AI kod agenti' }, description: { en: 'AI coding agent for VS Code that can autonomously plan and implement features.', ru: 'AI-агент для VS Code, который автономно планирует и реализует фичи.', uz: 'VS Code uchun AI kod agenti — mustaqil rejalashtiradi va funksiyalarni amalga oshiradi.' }, useCase: { en: 'Autonomous feature development, refactoring, and code generation in VS Code.', ru: 'Автономная разработка, рефакторинг, генерация кода в VS Code.', uz: "VS Code'da mustaqil funksiya ishlab chiqish, refaktoring, kod generatsiyasi." } },
  { id: 'blackbox', name: 'BlackboxAI', icon: AiFillOpenAI, color: '#1A1A2E', category: { en: 'AI Coding', ru: 'AI-кодинг', uz: 'AI kodlash' }, description: { en: 'AI-powered code generation and chat tool with multi-language support.', ru: 'AI-инструмент для генерации кода и чата с поддержкой многих языков.', uz: "Ko'p tilli qo'llab-quvvatlash bilan AI kod generatsiyasi va chat vositasi." }, useCase: { en: 'Code search, snippet generation, and debugging assistance.', ru: 'Поиск кода, генерация сниппетов, помощь в отладке.', uz: 'Kod qidirish, parcha generatsiyasi, tuzatishda yordam.' } },
  { id: 'grok', name: 'Grok', icon: SiOpenai, color: '#000000', category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, description: { en: "xAI's Grok — conversational AI with real-time knowledge and wit.", ru: 'Grok от xAI — разговорный AI с актуальными знаниями и остроумием.', uz: "xAI'ning Grok — real vaqtli bilim va zukkolik bilan suhbatlashuvchi AI." }, useCase: { en: 'Technical discussions, brainstorming, and staying updated with tech trends.', ru: 'Технические обсуждения, брейншторминг, отслеживание трендов.', uz: 'Texnik muhokamalar, g\'oyalar, texnologik tendensiyalarni kuzatish.' } },
  { id: 'qwen', name: 'Qwen', icon: SiOpenai, color: '#6C5CE7', category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, description: { en: "Alibaba's Qwen — strong multilingual AI with coding capabilities.", ru: 'Qwen от Alibaba — мощный многоязычный AI с возможностями кодинга.', uz: "Alibaba'ning Qwen — kodlash qobiliyatiga ega kuchli ko'p tilli AI." }, useCase: { en: 'Multilingual coding tasks, documentation, and API integration.', ru: 'Многоязычные задачи кодинга, документация, интеграция API.', uz: "Ko'p tilli kodlash vazifalari, hujjatlashtirish, API integratsiyasi." } },
  { id: 'kimi', name: 'Kimi', icon: AiFillOpenAI, color: '#FF6B9D', category: { en: 'AI Assistant', ru: 'AI-ассистент', uz: 'AI yordamchi' }, description: { en: "Moonshot AI's Kimi — long-context AI assistant for deep research.", ru: 'Kimi от Moonshot AI — AI-ассистент с длинным контекстом для глубоких исследований.', uz: "Moonshot AI'ning Kimi — chuqur tadqiqotlar uchun uzun kontekstli AI yordamchi." }, useCase: { en: 'Long-form document analysis, research, and code exploration.', ru: 'Анализ длинных документов, исследования, изучение кода.', uz: 'Uzun hujjatlarni tahlil qilish, tadqiqotlar, kodni o\'rganish.' } },
  { id: 'kilo', name: 'Kilo', icon: VscVscode, color: '#FFD700', category: { en: 'AI Coding Agent', ru: 'AI-агент кода', uz: 'AI kod agenti' }, description: { en: 'AI coding agent specialized in fast, efficient code generation.', ru: 'AI-агент кода, специализирующийся на быстрой генерации кода.', uz: 'Tez va samarali kod generatsiyasiga ixtisoslashgan AI kod agenti.' }, useCase: { en: 'Rapid code generation, boilerplate creation, and automation scripts.', ru: 'Быстрая генерация кода, создание шаблонов, скрипты автоматизации.', uz: 'Tez kod generatsiyasi, shablon yaratish, avtomatlashtirish skriptlari.' } },
  { id: 'codex', name: 'Codex', icon: SiOpenai, color: '#4A90D9', category: { en: 'AI Coding', ru: 'AI-кодинг', uz: 'AI kodlash' }, description: { en: 'OpenAI Codex — AI system that translates natural language into code.', ru: 'OpenAI Codex — AI, переводящий естественный язык в код.', uz: 'OpenAI Codex — tabiiy tilni kodga tarjima qiluvchi AI tizimi.' }, useCase: { en: 'Natural language to code translation, API integration, and scripting.', ru: 'Перевод естественного языка в код, интеграция API, скриптинг.', uz: 'Tabiiy tildan kodga tarjima, API integratsiyasi, skriptlar.' } },
];

const TOOLS_ROW1 = TOOLS.slice(0, 9);
const TOOLS_ROW2 = TOOLS.slice(9);

export default function AIToolsMarquee() {
  const { t, locale } = useTranslationStore();
  const [selectedTool, setSelectedTool] = useState<ToolInfo | null>(null);
  const [hoveredTool, setHoveredTool] = useState<ToolInfo | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  // Seamless marquee animation using requestAnimationFrame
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
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getLocaleText = (obj: { en: string; ru: string; uz: string }) => obj[locale as keyof typeof obj] || obj.en;

  const renderTool = (tool: ToolInfo, key: string) => (
    <button
      key={key}
      className="marquee-item group"
      onClick={() => setSelectedTool(selectedTool?.id === tool.id ? null : tool)}
      onMouseEnter={(e) => {
        setHoveredTool(tool);
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltipPos({ x: rect.left + rect.width / 2, y: rect.top - 10 });
      }}
      onMouseLeave={() => setHoveredTool(null)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTooltipPos({ x: rect.left + rect.width / 2, y: rect.top - 10 });
      }}
    >
      <div className="marquee-icon-wrapper" style={{ borderColor: `${tool.color}40` }}>
        <tool.icon style={{ color: tool.color, fontSize: '1.5rem' }} />
      </div>
      <span className="marquee-item-name">{tool.name}</span>
    </button>
  );

  return (
    <section className="section relative overflow-hidden">
      <div className="section-container">
        <h2 className="section-title text-center mb-4">
          {t.aiTools.title} <span className="gradient-text">{t.aiTools.titleAccent}</span>
        </h2>
        <p className="text-center text-muted max-w-xl mx-auto mb-12">
          {t.aiTools.subtitle}
        </p>
      </div>

      <div ref={containerRef} className="relative w-full overflow-hidden py-6">
        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-r from-[var(--bg-primary)] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 bg-gradient-to-l from-[var(--bg-primary)] to-transparent pointer-events-none" />

        {/* Row 1 - scroll left */}
        <div ref={row1Ref} className="marquee-row mb-8" style={{ transform: 'translateX(0)' }}>
          {[...TOOLS_ROW1, ...TOOLS_ROW1, ...TOOLS_ROW1].map((tool, i) => renderTool(tool, `r1-${i}`))}
        </div>

        {/* Row 2 - scroll right */}
        <div ref={row2Ref} className="marquee-row" style={{ transform: 'translateX(0)' }}>
          {[...TOOLS_ROW2, ...TOOLS_ROW2, ...TOOLS_ROW2].map((tool, i) => renderTool(tool, `r2-${i}`))}
        </div>

        {/* Tooltip */}
        {hoveredTool && !selectedTool && (
          <div
            className="fixed z-50 pointer-events-none"
            style={{
              left: tooltipPos.x,
              top: tooltipPos.y,
              transform: 'translate(-50%, -100%)',
            }}
          >
            <div className="glass-strong rounded-2xl px-4 py-3 shadow-lg text-sm max-w-[280px]">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${hoveredTool.color}20` }}>
                  <hoveredTool.icon style={{ color: hoveredTool.color, fontSize: '0.9rem' }} />
                </div>
                <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{hoveredTool.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: `${hoveredTool.color}20`, color: hoveredTool.color }}>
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

      {/* Modal for selected tool */}
      {selectedTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedTool(null)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            className="relative glass-strong rounded-3xl p-6 max-w-md w-full shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${selectedTool.color}20` }}
              >
                <selectedTool.icon style={{ color: selectedTool.color, fontSize: '1.8rem' }} />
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