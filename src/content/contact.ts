import type { Language } from '../features/i18n/languages';

export const EMAIL = 'casarim.dev@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/lucas-casarim-1b2886261';
export const GITHUB_URL = 'https://github.com/Casarimdev';

const CV_SUFFIX: Record<Language, string> = { en: 'EN', pt: 'PT', es: 'ES' };

/** PDF of the CV in the given language (public/cv/). */
export function cvHref(lang: Language): string {
  return `${import.meta.env.BASE_URL}cv/Lucas_Casarim_CV_${CV_SUFFIX[lang]}.pdf`;
}

/** Formspree form that receives the access requests (public endpoint, safe in the bundle). */
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkjbvabp';
