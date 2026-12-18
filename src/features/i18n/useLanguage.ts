import { animate } from 'motion/mini';
import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from './i18n';
import { DEFAULT_LANGUAGE, HTML_LANG, isLanguage, storeLanguage, type Language } from './languages';

/** Writes <html lang>, <title> and the meta description for the active language. */
export function syncDocument(lang: Language): void {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = i18n.t('meta.title', { lng: lang });
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description', { lng: lang }));
}

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Keeps ?lang= in the URL truthful so a reload does not undo the visitor's choice. */
function syncQuery(lang: Language): void {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('lang')) return;
  url.searchParams.set('lang', lang);
  window.history.replaceState(window.history.state, '', url);
}

export function useLanguage() {
  const { i18n: instance } = useTranslation();
  const lang: Language = isLanguage(instance.resolvedLanguage)
    ? instance.resolvedLanguage
    : DEFAULT_LANGUAGE;

  useEffect(() => {
    syncDocument(lang);
  }, [lang]);

  const setLanguage = useCallback(
    async (next: Language) => {
      if (next === lang) return;
      storeLanguage(next);
      syncQuery(next);

      // Short crossfade on the page content (docs/DESIGN.md §6). Reduced motion: opacity only, ≤150ms.
      // Needs Web Animations; without it (old browsers, jsdom) the swap is instant.
      const el = document.getElementById('main');
      const main = el && typeof el.animate === 'function' ? el : null;
      const reduced = prefersReducedMotion();
      if (main) await animate(main, { opacity: 0 }, { duration: reduced ? 0.06 : 0.11 });
      await instance.changeLanguage(next);
      if (main) await animate(main, { opacity: 1 }, { duration: reduced ? 0.08 : 0.16 });
    },
    [instance, lang],
  );

  return { lang, setLanguage };
}
