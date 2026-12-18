import { useTranslation } from 'react-i18next';
import { HTML_LANG, isLanguage } from '../features/i18n/languages';

const cache = new Map<string, Intl.NumberFormat>();

/** Locale-aware number formatting (2,482 / 2.482; 96.3 / 96,3). */
export function formatNumber(value: number, lang: string, decimals = 0): string {
  const locale = isLanguage(lang) ? HTML_LANG[lang] : 'en';
  const key = `${locale}:${String(decimals)}`;
  let fmt = cache.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    cache.set(key, fmt);
  }
  return fmt.format(value);
}

export function useFormatNumber() {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? 'en';
  return (value: number, decimals = 0) => formatNumber(value, lang, decimals);
}
