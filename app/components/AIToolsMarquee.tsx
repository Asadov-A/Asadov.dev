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
    <svg width={size} height={size} fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.033 9.867l2.554 1.483a.589.589 0 00.592 0l2.554-1.483.01-.008a.608.608 0 00.11-.084l.013-.015a.631.631 0 00.076-.1c.003-.005.008-.01.01-.016a.558.558 0 00.052-.125l.007-.028a.611.611 0 00.019-.14V7.868c0-.572.307-1.105.8-1.392a1.595 1.595 0 011.598 0l1.277.742a.54.54 0 00.129.053l.028.01c.044.01.088.015.133.016h.006l.013-.002a.587.587 0 00.27-.074l.011-.004 2.554-1.483a.596.596 0 00.297-.516V2.253a.595.595 0 00-.297-.516L12.293.257a.587.587 0 00-.591 0L9.148 1.737l-.01.01a.609.609 0 00-.109.083l-.014.015a.632.632 0 00-.076.1c-.003.005-.008.01-.01.016a.57.57 0 00-.052.124l-.007.028a.612.612 0 00-.018.14v1.483c0 .572-.307 1.105-.8 1.393a1.597 1.597 0 01-1.599 0l-1.276-.742a.603.603 0 00-.13-.053l-.028-.008a.658.658 0 00-.133-.018h-.02a.57.57 0 00-.269.074c-.003.002-.008.002-.012.005L2.033 5.872a.596.596 0 00-.297.515v2.966c0 .213.113.41.297.515z" />
      <path d="M15.943 10.607a1.596 1.596 0 011.599 0l1.276.74c.041.025.085.04.13.055l.028.008c.043.01.088.016.133.018h.005c.005 0 .01-.002.014-.003a.474.474 0 00.122-.016l.021-.005a.616.616 0 00.126-.052c.004-.002.009-.002.013-.005l2.554-1.482a.597.597 0 00.297-.516V6.383a.596.596 0 00-.297-.515l-2.552-1.483a.587.587 0 00-.592 0l-2.553 1.482-.011.008a.61.61 0 00-.108.084l-.014.016a.637.637 0 00-.076.1c-.003.005-.008.01-.01.016a.57.57 0 00-.052.124l-.007.029a.612.612 0 00-.018.14v1.482c0 .572-.307 1.105-.8 1.393a1.597 1.597 0 01-1.599 0l-1.276-.742a.584.584 0 00-.13-.053l-.028-.008a.62.62 0 00-.133-.018h-.02a.587.587 0 00-.269.074l-.012.004L9.15 10a.596.596 0 00-.296.516v2.966c0 .212.112.409.296.515l2.554 1.483s.008.002.012.005c.04.022.082.04.126.052l.02.004a.57.57 0 00.123.017l.014.002h.006c.054 0 .108-.01.16-.025a.587.587 0 00.13-.054l1.277-.741a1.597 1.597 0 012.398 1.392v1.482c0 .049.007.095.019.14l.007.028a.619.619 0 00.051.125c.004.006.008.01.01.016a.6.6 0 00.076.1l.014.015c.033.032.069.06.108.084.004.002.006.006.011.008l2.554 1.483a.59.59 0 00.593 0l2.554-1.483a.597.597 0 00.296-.516v-2.965a.595.595 0 00-.296-.516l-2.554-1.483s-.008-.002-.012-.005a.54.54 0 00-.126-.051c-.007-.003-.013-.003-.02-.005a.635.635 0 00-.125-.017h-.018a.557.557 0 00-.16.026.588.588 0 00-.13.053l-1.276.742a1.595 1.595 0 01-1.598 0 1.615 1.615 0 010-2.785l-.005-.001z" />
      <path d="M14.848 18.265l-2.554-1.482-.012-.005a.526.526 0 00-.126-.052c-.007-.002-.014-.002-.02-.005a.64.64 0 00-.124-.017h-.02a.56.56 0 00-.16.026.588.588 0 00-.13.053l-1.276.742a1.594 1.594 0 01-1.598 0c-.493-.286-.8-.82-.8-1.393V14.65a.563.563 0 00-.018-.14l-.008-.028a.604.604 0 00-.051-.124l-.01-.017a.603.603 0 00-.076-.1l-.014-.015a.596.596 0 00-.109-.084c-.003-.002-.005-.006-.01-.008L5.178 12.65a.587.587 0 00-.591 0l-2.554 1.483a.596.596 0 00-.297.516v2.965c0 .213.113.41.297.516l2.554 1.483.012.004a.618.618 0 00.267.074l.016.002h.007a.55.55 0 00.16-.026.584.584 0 00.129-.053l1.277-.742a1.597 1.597 0 012.398 1.393v1.482c0 .05.007.095.019.14l.007.028c.013.044.03.085.051.125l.01.016c.022.036.047.07.076.1l.014.015c.032.032.069.06.109.084l.01.008 2.554 1.483a.587.587 0 00.593 0l2.554-1.483a.596.596 0 00.296-.515v-2.966a.596.596 0 00-.296-.516h-.002z" />
    </svg>
  );
}

function TraeIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 20.541H3.428v-3.426H0V3.4h24V20.54zM3.428 17.115h17.144V6.827H3.428v10.288zm8.573-5.196l-2.425 2.424-2.424-2.424 2.424-2.424 2.425 2.424zm6.857-.001l-2.424 2.423-2.425-2.423 2.425-2.425 2.424 2.425z" />
    </svg>
  );
}

function AntigravityIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} fill="currentColor" fillRule="evenodd" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z" />
    </svg>
  );
}

function KiroIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" aria-hidden="true">
      <path d="m200.1 0h-144.2c-30.77 0-55.81 26.13-55.81 55.81v144.1c0 30.84 25.08 56 55.81 56h144.1c30.92 0 56-25.08 56-55.93v-144.2c0-29.68-24.42-55.81-55.87-55.81z" fill="#993FF5" />
      <path d="m195.9 107.8c-2.84-27.64-18.85-62.98-60.73-64.4h-3.09c-29.9 0-52.18 21.88-56.84 52.31-2.68 9.26-2.46 20.79-4.86 35.12-2.48 14.9-7.38 20.23-10.77 28.96-1.88 5.11-1.19 17.58 10.84 18.65 6.63.59 14.92-2.78 15.03-3.96-2.25 4.59-5.08 12.84-4.78 19.82.6 11.64 8.71 17.78 21.25 17.78 14.07 0 24.1-8.4 30.32-12.14 3.01 7.78 6.93 12.14 14.41 12.14 13.02 0 27.47-13.13 33.84-23.58 11.19-19.55 18.26-42.4 16.17-71.32-.08-2.87-.35-6.08-.79-9.38z" fill="#FEFFFE" />
      <path d="m135.1 90.55c-7.28-.54-7.85 8.36-7.85 14.05 0 6.08 1.6 13.14 7.96 13.14 6.6 0 8.92-8.08 8.92-13.14 0-5.56-1.59-14.05-9.03-14.05z" fill="#010202" />
      <path d="m164.4 90.55c-7.27-.54-8.66 7.59-8.66 14.05 0 5.82 1.51 13.14 8.07 13.14 7.38 0 8.83-9.57 8.83-13.14 0-5.89-2.01-14.05-8.24-14.05z" fill="#010202" />
    </svg>
  );
}

function OpenCodeIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 240 300" fill="none" aria-hidden="true">
      <path d="M180 240H60V120H180V240Z" fill="#CFCECD" />
      <path d="M180 60H60V240H180V60ZM240 300H0V0H240V300Z" fill="#211E1E" />
    </svg>
  );
}

function TesseractIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2 20.66 7 20.66 17 12 22 3.34 17 3.34 7 12 2Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M12 12 12 2M12 12 20.66 17M12 12 3.34 17"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M12 6 17.2 9 17.2 15 12 18 6.8 15 6.8 9 12 6Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M12 12 12 6M12 12 17.2 15M12 12 6.8 15"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M12 2 12 6M20.66 7 17.2 9M20.66 17 17.2 15M12 22 12 18M3.34 17 6.8 15M3.34 7 6.8 9"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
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
  {
    id: 'kiro',
    name: 'Kiro',
    customIcon: KiroIcon,
    color: '#993FF5',
    category: { en: 'AI IDE', ru: 'AI IDE', uz: 'AI IDE' },
    description: { en: 'Spec-driven AI IDE for turning product ideas into structured software.', ru: 'AI IDE с подходом spec-driven для превращения идей в структурированные продукты.', uz: 'Mahsulot g\'oyalarini tartibli dasturiy ta\'minotga aylantiruvchi spec-driven AI IDE.' },
    useCase: { en: 'Planning features, writing specifications, and building software with an AI pair programmer.', ru: 'Планирование функций, написание спецификаций и разработка вместе с AI-напарником.', uz: 'Funksiyalarni rejalash, spetsifikatsiyalar yozish va AI hamkor bilan dastur yaratish.' }
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    customIcon: OpenCodeIcon,
    color: '#F5F5F5',
    category: { en: 'AI Coding Agent', ru: 'AI-агент кода', uz: 'AI kod agenti' },
    description: { en: 'Open-source AI coding agent for working with code directly from the terminal.', ru: 'Открытый AI-агент для работы с кодом прямо из терминала.', uz: 'Terminaldan to\'g\'ridan-to\'g\'ri kod bilan ishlash uchun ochiq manbali AI agent.' },
    useCase: { en: 'Terminal-first coding, codebase exploration, and implementation workflows.', ru: 'Терминальная разработка, изучение кодовой базы и реализация задач.', uz: 'Terminalda kodlash, kod bazasini o\'rganish va vazifalarni amalga oshirish.' }
  },
  {
    id: 'trae',
    name: 'TRAE',
    customIcon: TraeIcon,
    color: '#7C5CFC',
    category: { en: 'AI IDE', ru: 'AI IDE', uz: 'AI IDE' },
    description: { en: 'AI-native IDE that combines chat, code generation, and agentic workflows.', ru: 'AI-ориентированная IDE с чатом, генерацией кода и агентными сценариями.', uz: 'Chat, kod generatsiyasi va agent ish jarayonlarini birlashtirgan AI IDE.' },
    useCase: { en: 'Rapid prototyping, collaborative coding, and multi-step development tasks.', ru: 'Быстрый прототипинг, совместное программирование и многошаговые задачи.', uz: 'Tez prototiplash, hamkorlikda kodlash va ko\'p bosqichli ishlab chiqish.' }
  },
  {
    id: 'tesseract-ai',
    name: 'Tesseract AI',
    customIcon: TesseractIcon,
    color: '#00D2FF',
    category: { en: 'Personal AI Hub', ru: 'Личный AI-хаб', uz: 'Shaxsiy AI xab' },
    description: { en: 'My personal AI hub for bringing tools, models, and experiments into one place.', ru: 'Мой личный AI-хаб, объединяющий инструменты, модели и эксперименты в одном месте.', uz: 'Vositalar, modellar va tajribalarni bir joyga jamlaydigan shaxsiy AI xabim.' },
    useCase: { en: 'Central workspace for exploring AI tools and shaping my development workflow.', ru: 'Центральное пространство для экспериментов с AI-инструментами и настройки рабочего процесса.', uz: 'AI vositalarini sinash va ish jarayonimni shakllantirish uchun markaziy makon.' }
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