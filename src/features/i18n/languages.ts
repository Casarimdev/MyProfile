export const LANGUAGES = ['en', 'pt', 'es'] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'en';
export const STORAGE_KEY = 'lc.lang';

/** BCP 47 tag written to <html lang>. */
export const HTML_LANG: Record<Language, string> = {
  en: 'en',
  pt: 'pt-BR',
  es: 'es',
};

export function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (LANGUAGES as readonly string[]).includes(value);
}

/** Maps a browser tag (pt-BR, es-419, en-US…) to a supported language, if any. */
export function fromBrowserTag(tag: string): Language | undefined {
  const base = tag.toLowerCase().split('-')[0];
  return isLanguage(base) ? base : undefined;
}

type DetectInput = {
  search: string;
  stored: string | null;
  browser: readonly string[];
};

/**
 * Order (docs/PROMPT.md): ?lang= → localStorage → navigator.languages (pt*, es*) → en.
 */
export function detectLanguage({ search, stored, browser }: DetectInput): Language {
  const fromQuery = new URLSearchParams(search).get('lang')?.toLowerCase();
  if (isLanguage(fromQuery)) return fromQuery;
  if (isLanguage(stored)) return stored;
  for (const tag of browser) {
    const match = fromBrowserTag(tag);
    if (match) return match;
  }
  return DEFAULT_LANGUAGE;
}

export function readStoredLanguage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function storeLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Private mode or blocked storage: the choice just won't persist.
  }
}
