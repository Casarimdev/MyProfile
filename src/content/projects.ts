import type { TechId } from './tech';

/** Agoryn is public in the mockup; flip to false to hide its card (docs/PROMPT.md placeholders). */
export const SHOW_AGORYN = true as boolean;
/** Filled in by Lucas; shown as-is until then. */
export const AGORYN_STACK = '[AGORYN_STACK]';

export const FUTFUTURE = {
  live: 'https://futfuture-demo.onrender.com/',
  source: 'https://github.com/Casarimdev/futfuture',
  stackLine:
    'Expo · React Native Web · Fastify · Zod · Supabase · Vitest · GitHub Actions · 120+ test files',
  image: {
    src: 'images/futfuture-hero.webp',
    small: 'images/futfuture-hero-540.webp',
    width: 1080,
    height: 893,
  },
  tech: [
    'reactNative',
    'react',
    'typescript',
    'node',
    'fastify',
    'postgres',
    'sql',
    'multiTenancy',
    'vitest',
    'ciCd',
  ] satisfies TechId[],
} as const;

export const ELOAH = {
  stackLine: 'Astro · TypeScript · Tailwind v4 · GSAP · Lenis',
  image: {
    src: 'images/eloah-moreira.webp',
    small: 'images/eloah-moreira-600.webp',
    width: 1200,
    height: 630,
  },
  tech: ['astro', 'typescript', 'htmlCss', 'javascript'] satisfies TechId[],
} as const;

export const AGORYN = {
  pipeline: ['Ads', 'Leads', 'CRM', 'WhatsApp', 'Finance'],
  highlight: 'CRM',
  tech: [] satisfies TechId[],
} as const;

export type ArchiveId = 'ultra' | 'lumbar' | 'clipboard' | 'calculator';

export type ArchiveEntry = {
  id: ArchiveId;
  year: string;
  tech: string;
  /** Live page from the 2023 site; undefined renders the row without link or arrow. */
  url: string | undefined;
  preview: string;
  stack: TechId[];
};

/** URLs checked 200 on 2026-12-18 (docs/CONTENT.md). */
export const ARCHIVE: readonly ArchiveEntry[] = [
  {
    id: 'ultra',
    year: '2023',
    tech: 'HTML, Sass, Bootstrap, JS',
    url: 'https://casarimdev.github.io/Company-Page/pages/index.html',
    preview: 'images/archive/ultra.webp',
    stack: ['htmlCss', 'javascript'],
  },
  {
    id: 'lumbar',
    year: '2023',
    tech: 'HTML, CSS, JS',
    url: 'https://casarimdev.github.io/Landing-Back/page/index.html',
    preview: 'images/archive/lumbar.webp',
    stack: ['htmlCss', 'javascript'],
  },
  {
    id: 'clipboard',
    year: '2022',
    tech: 'SCSS, responsive',
    url: 'https://casarimdev.github.io/Projeto-ClipBoard-LandingPage/pages/home',
    preview: 'images/archive/clipboard.webp',
    stack: ['htmlCss'],
  },
  {
    id: 'calculator',
    year: '2022',
    tech: 'vanilla JS',
    url: 'https://casarimdev.github.io/Projeto-Calculadora.Js/',
    preview: 'images/archive/calculator.webp',
    stack: ['javascript', 'htmlCss'],
  },
];
