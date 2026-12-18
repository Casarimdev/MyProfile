import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../../locales/en.json';
import es from '../../locales/es.json';
import pt from '../../locales/pt.json';
import { DEFAULT_LANGUAGE, detectLanguage, LANGUAGES, readStoredLanguage } from './languages';

export const resources = {
  en: { translation: en },
  pt: { translation: pt },
  es: { translation: es },
} as const;

export function initialLanguage() {
  return detectLanguage({
    search: window.location.search,
    stored: readStoredLanguage(),
    browser: navigator.languages,
  });
}

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: [...LANGUAGES],
  interpolation: { escapeValue: false },
  returnNull: false,
  initAsync: false,
});

export default i18n;
