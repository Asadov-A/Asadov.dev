import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), 'utf8');

function collectUzStrings(source: string): string[] {
  const out: string[] = [];
  const re = /uz:\s*(['"`])((?:(?!\1)[\s\S])*?)\1/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(source))) out.push(match[2]);
  return out;
}

describe('Uzbek orthography', () => {
  const files = [
    'app/components/ProjectsSection.tsx',
    'app/components/ToolsSection.tsx',
    'app/components/SkillsSection.tsx',
    'app/components/LanguageSwitcher.tsx',
    'app/components/ContactSection.tsx',
    'app/components/AboutSection.tsx',
    'app/components/Navbar.tsx',
    'app/components/HeroSection.tsx',
    'app/components/DocumentView.tsx',
    'app/lib/projects.ts',
    'app/lib/skills.tsx',
    'i18n/translations.ts',
  ];

  it('uses ç instead of ch in every uz string', () => {
    const bad: string[] = [];
    for (const file of files) {
      const source = read(file);
      const parts =
        file === 'i18n/translations.ts'
          ? [source.split('uz: {')[1] ?? '']
          : collectUzStrings(source);
      for (const part of parts) {
        const stripped = part
          .replace(/\bhttps?:\/\/\S+/g, '')
          .replace(/\bChatGPT\b/g, '');
        if (/ch/i.test(stripped)) bad.push(`${file}: ${part.slice(0, 80)}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('keeps em dashes out of the copy', () => {
    for (const file of ['i18n/translations.ts', 'app/components/DocumentView.tsx', 'app/components/ToolsSection.tsx']) {
      expect(read(file), file).not.toContain('—');
    }
  });

  it('keeps the Uzbek language label', () => {
    const switcher = read('app/components/LanguageSwitcher.tsx');
    expect(switcher).toContain('Özbekça');
    expect(switcher).not.toContain('Özbekcha');
  });
});

describe('Projects', () => {
  const projects = read('app/lib/projects.ts');
  const ids = [...projects.matchAll(/id:\s*'([a-z0-9-]+)',/g)].map((match) => match[1]);

  it('contains exactly the seven required projects', () => {
    const expected = ['evazifa', 'veyra', 'lastlesson', 'formo', 'ishchi24', 'dachago', 'cortex'];
    expect(ids.sort()).toEqual([...expected].sort());
  });

  it('keeps the production logo sources', () => {
    const logos = read('app/components/ProjectLogos.tsx');
    const files = [
      'evazifa-mark.png',
      'veyra-icon.png',
      'last-lesson-logo.svg',
      'formo.png',
      'ishchi24.png',
      'dachago.png',
      'cortex.png',
    ];
    for (const file of files) {
      expect(logos).toContain(`/images/logos/${file}`);
      expect(existsSync(join(root, 'public/images/logos', file)), file).toBe(true);
    }
  });

  it('renders projects as one horizontally scrollable row', () => {
    const section = read('app/components/ProjectsSection.tsx');
    expect(section).toContain('project-rail');
    expect(section).toContain('scrollBy');
    expect(section).not.toContain('setInterval');
    const css = read('app/globals.css');
    expect(css).toMatch(/\.project-rail\s*\{[^}]*display:\s*flex/);
    expect(css).toMatch(/\.project-rail\s*\{[^}]*overflow-x:\s*auto/);
  });

  it('loops the rail without measuring layout on every scroll frame', () => {
    const section = read('app/components/ProjectsSection.tsx');
    expect(section).toContain('ResizeObserver');
    expect(section).toContain('requestAnimationFrame');
    expect(section).not.toMatch(/onScroll[^\n]*scrollWidth/);
    const css = read('app/globals.css');
    // Snapping fights the wrap-around jump and stutters the rail.
    expect(css).not.toContain('scroll-snap-type');
    expect(css).not.toContain('scroll-snap-align');
  });
});

describe('Winter scene', () => {
  const backdrop = read('app/components/WinterBackdrop.tsx');
  const css = read('app/globals.css');

  it('draws a layered pixel scene', () => {
    expect(backdrop).toContain('scene-art');
    expect(backdrop).toContain('shapeRendering="crispEdges"');
    expect(backdrop).toContain('FAR_TREES');
    expect(backdrop).toContain('NEAR_TREES');
    expect(backdrop).toContain('House');
    expect(backdrop).toContain('MOON_ROWS');
    expect(backdrop).toContain('ridgeY');
    expect(backdrop).toContain('base={ridgeY(FRONT_RIDGE, tree.x) + 2}');
  });

  it('animates snow and garland', () => {
    expect(backdrop).toContain('snowfall');
    expect(backdrop).toContain('flake');
    expect(backdrop).toContain('Garland');
    expect(backdrop).toContain('Pine');
    expect(css).toContain('@keyframes snow-fall');
    expect(css).toContain('@keyframes garland-sway');
    expect(backdrop).toContain('STARS');
  });

  it('has no neon gradients or glow blurs', () => {
    expect(css).not.toContain('backdrop-filter');
    expect(css).not.toContain('text-shadow');
    expect(css).not.toContain('filter: blur');
  });
});

describe('Header and document view', () => {
  const nav = read('app/components/Navbar.tsx');
  const shell = read('app/components/SiteShell.tsx');
  const doc = read('app/components/DocumentView.tsx');
  const css = read('app/globals.css');

  it('offers a plain document view from the header', () => {
    expect(nav).toContain('onDocumentView');
    expect(nav).toContain('mode-btn');
    expect(shell).toContain('DocumentView');
    expect(shell).toContain("localStorage.getItem(STORAGE_KEY)");
    expect(doc).toContain('doc-root');
    expect(doc).toContain('window.print');
  });

  it('renders the document as an unfinished-free, white page', () => {
    expect(css).toMatch(/\.doc-root\s*\{[^}]*background:\s*#ffffff/);
    expect(css).toMatch(/html\.doc-mode[\s\S]*?background:\s*#ffffff/);
    expect(doc).not.toContain('className="scene');
  });

  it('prints on its own with an A4 page and no phantom sheet', () => {
    expect(css).toContain('@page');
    expect(css).toMatch(/@page\s*\{[^}]*size:\s*A4/);
    expect(css).toMatch(/@media print\s*\{[\s\S]*?\.doc-root\s*\{[^}]*min-height:\s*0/);
    expect(css).toMatch(/@media print\s*\{[\s\S]*?\.doc-bar\s*\{[^}]*display:\s*none/);
    expect(css).toMatch(/\.doc-foot\s*\{[^}]*break-before:\s*avoid/);
  });

  it('switches language inside the document without icons', () => {
    expect(doc).toContain('setLocale');
    expect(doc).toContain('doc-lang');
    expect(doc).not.toContain('LanguageSwitcher');
  });

  it('uses the brand mark as the site icon', () => {
    const icon = read('app/icon.svg');
    expect(icon).toContain('#e2b264');
    expect(existsSync(join(root, 'app/icon.svg'))).toBe(true);
  });

  it('keeps the header on a single row', () => {
    expect(css).toMatch(/\.header-inner\s*\{[^}]*display:\s*flex/);
    expect(css).toMatch(/\.header-inner\s*\{[^}]*align-items:\s*center/);
    expect(css).toMatch(/\.nav-link\s*\{[^}]*white-space:\s*nowrap/);
  });
});

describe('Typography and palette', () => {
  it('pairs pixel display type with clean text faces', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain('Pixelify_Sans');
    expect(layout).toContain('Press_Start_2P');
    expect(layout).toContain('IBM_Plex_Sans');
    expect(layout).toContain('IBM_Plex_Mono');
    expect(layout).toMatch(/subsets:\s*\['cyrillic', 'latin', 'latin-ext'\]/);
    expect(layout).not.toContain('Handjet');
    expect(layout).not.toContain('DotGothic16');
  });

  it('stays dark without a theme toggle', () => {
    const css = read('app/globals.css');
    expect(css).toContain('color-scheme: dark');
    expect(css).not.toMatch(/html\.light/);
    expect(existsSync(join(root, 'app/components/ThemeToggle.tsx'))).toBe(false);
    expect(read('app/components/Navbar.tsx')).not.toContain('ThemeToggle');
  });
});

describe('Content sections', () => {
  const css = read('app/globals.css');

  it('lays the stack out as a grid of tiles', () => {
    expect(css).toMatch(/\.skill-grid\s*\{[^}]*display:\s*grid/);
    const skills = read('app/lib/skills.tsx');
    expect(skills).toContain("en: 'Backend & data'");
    expect(skills).toMatch(/name:\s*'Supabase'/);
  });

  it('rolls the toolkit as two smooth marquee rows', () => {
    const tools = read('app/components/ToolsSection.tsx');
    expect(tools).toContain('tool-marquee');
    expect(tools).toContain('tool-track');
    expect(tools).toContain('tool-row-reverse');
    expect(tools).not.toContain('setInterval');
    expect(tools).toContain("name: 'freebuff'");
    expect(tools).toContain("name: 'Manus'");
    expect(existsSync(join(root, 'public/logos/freebuff.svg'))).toBe(true);
    expect(existsSync(join(root, 'public/logos/manus.svg'))).toBe(true);
    const css = read('app/globals.css');
    expect(css).toContain('@keyframes tool-drift');
    expect(css).toMatch(/\.tool-marquee\s*\{[^}]*overflow:\s*hidden/);
  });

  it('gives the AI tools their own marks', () => {
    const icons = read('app/lib/toolIcons.tsx');
    for (const name of ['CursorIcon', 'KiroIcon', 'KimiIcon', 'OpenCodeIcon', 'CodexIcon', 'TesseractIcon']) {
      expect(icons).toContain(name);
    }
    const tools = read('app/components/ToolsSection.tsx');
    expect(tools).toContain('icon: CursorIcon');
    expect(tools).toContain('icon: KimiIcon');
  });

  it('uses locally drawn flags instead of a third-party flag service', () => {
    const switcher = read('app/components/LanguageSwitcher.tsx');
    expect(switcher).not.toContain('flagcdn');
    expect(switcher).toContain('<svg');
    const config = read('next.config.ts');
    expect(config).not.toContain('flagcdn');
  });

  it('launches a contact channel with an expanding icon', () => {
    const contact = read('app/components/ContactSection.tsx');
    const overlay = read('app/components/LaunchOverlay.tsx');
    expect(contact).toContain('LaunchOverlay');
    expect(overlay).toContain('createPortal');
    expect(overlay).toContain('launch-mark');
    const css = read('app/globals.css');
    expect(css).toContain('@keyframes launch-mark-fly');
    expect(css).toMatch(/\.launch\s*\{[^}]*position:\s*fixed/);
  });

  it('dissolves the tile frame and keeps the mark until the page changes', () => {
    const css = read('app/globals.css');
    expect(css).toMatch(/@keyframes launch-mark-fly\s*\{[\s\S]*?scale\(6\.4\)/);
    expect(css).toMatch(/@keyframes launch-mark-fly\s*\{[\s\S]*?border-color:\s*rgba\(38, 60, 78, 0\)/);
    const contact = read('app/components/ContactSection.tsx');
    expect(contact).toContain('visibilitychange');
    expect(contact).toMatch(/openSocial\(social\)[\s\S]*?setLaunch\(null\)/);
  });

  it('plays the same mark transition when switching views', () => {
    const shell = read('app/components/SiteShell.tsx');
    expect(shell).toContain('LaunchOverlay');
    expect(shell).toContain("phase: 'out'");
    expect(shell).toContain('BrandGlyph');
    const css = read('app/globals.css');
    expect(css).toContain('@keyframes launch-mark-in');
    expect(css).toContain('@keyframes launch-mark-out');
    expect(css).toContain('@keyframes launch-fill-out');
  });

  it('shares one brand mark between the header, icon and transition', () => {
    const nav = read('app/components/Navbar.tsx');
    expect(nav).toContain('BrandGlyph');
    expect(nav).toContain('ASADBEK');
    expect(read('app/components/BrandGlyph.tsx')).toContain('#e2b264');
    expect(read('app/icon.svg')).toContain('#e2b264');
  });

  it('has no animation library or glass effect', () => {
    expect(read('package.json')).not.toContain('framer-motion');
    expect(css).not.toContain('backdrop-blur');
    expect(read('app/components/ContactSection.tsx')).not.toContain('bg-gradient');
  });
});
