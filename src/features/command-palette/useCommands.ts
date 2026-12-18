import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';
import { NAV_SECTIONS, type NavSection } from '../../app/layout/sections';
import { CASE_ORDER } from '../../content/case-studies';
import { FEATURED_CASE } from '../../content/cases';
import { cvHref, GITHUB_URL, LINKEDIN_URL } from '../../content/contact';
import { useCopyEmail } from '../contact/useCopyEmail';
import { useViewAs } from '../hero/useViewAs';
import { VIEWS } from '../hero/view-as';
import { useLanguage } from '../i18n/useLanguage';
import { LANGUAGES, type Language } from '../i18n/languages';
import type { PaletteCommand } from './rank';

const SECTION_KEYS: Record<NavSection, string> = {
  work: 'g w',
  projects: 'g p',
  experience: 'g e',
  stack: 'g s',
  contact: 'g c',
};

/** Brand name, never translated (the heading in FeaturedProject prints it as is). */
const FUTFUTURE = 'FUTFuture';

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function download(href: string): void {
  const link = document.createElement('a');
  link.href = href;
  link.download = '';
  link.click();
}

/**
 * Every palette command, in display order. Commands run after the dialog has closed,
 * so page scroll is unlocked and focus is back on the page.
 */
export function useCommands(): PaletteCommand[] {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { lang, setLanguage } = useLanguage();
  const { view, setView } = useViewAs();
  const copyEmail = useCopyEmail();

  return useMemo(() => {
    /** On the home page scroll there; elsewhere go home and let HomePage scroll to the hash. */
    const goTo = (id: string) => {
      if (pathname !== '/') {
        void navigate({ pathname: '/', hash: id });
        return;
      }
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    };

    const sections = NAV_SECTIONS.map((id): PaletteCommand => ({
      id: `section-${id}`,
      group: 'navigate',
      label: t(`palette.nav.${id}`),
      glyph: '§',
      shortcut: SECTION_KEYS[id],
      keywords: [t(`nav.${id}`)],
      run: () => {
        goTo(id);
      },
    }));

    const cases = CASE_ORDER.map((slug): PaletteCommand => ({
      id: `case-${slug}`,
      group: 'navigate',
      label: t('palette.case', {
        title:
          slug === FEATURED_CASE.slug ? t('work.featured.title') : t(`work.cases.${slug}.title`),
      }),
      glyph: '§',
      keywords: [slug],
      run: () => {
        void navigate(`/work/${slug}`);
      },
    }));

    const project: PaletteCommand = {
      id: 'project-futfuture',
      group: 'navigate',
      label: t('palette.project', { title: FUTFUTURE }),
      glyph: '§',
      run: () => {
        goTo('project-futfuture');
      },
    };

    const cvs = LANGUAGES.map((cvLang): PaletteCommand => ({
      id: `cv-${cvLang}`,
      group: 'actions',
      label: t(`palette.cv.${cvLang}`),
      glyph: '↓',
      keywords: ['cv', 'resume', 'pdf'],
      run: () => {
        download(cvHref(cvLang));
      },
    }));

    const languages = LANGUAGES.filter((next) => next !== lang).map(
      (next: Language): PaletteCommand => ({
        id: `lang-${next}`,
        group: 'actions',
        label: t('palette.language', { language: t(`languages.${next}`) }),
        glyph: 'Aa',
        shortcut: `l ${next}`,
        keywords: [next],
        run: () => {
          void setLanguage(next);
        },
      }),
    );

    const views = VIEWS.filter((next) => next !== view).map((next): PaletteCommand => ({
      id: `view-${next}`,
      group: 'actions',
      label: t('palette.view', { role: t(`hero.roles.${next}`) }),
      glyph: '◐',
      run: () => {
        setView(next);
        goTo('hero-title');
      },
    }));

    const elsewhere = (
      [
        ['github', 'GitHub', GITHUB_URL],
        ['linkedin', 'LinkedIn', LINKEDIN_URL],
      ] as const
    ).map(([id, label, href]): PaletteCommand => ({
      id: `link-${id}`,
      group: 'elsewhere',
      label,
      glyph: '↗',
      run: () => {
        window.open(href, '_blank', 'noopener,noreferrer');
      },
    }));

    return [
      ...sections,
      ...cases,
      project,
      {
        id: 'copy-email',
        group: 'actions',
        label: t('palette.copyEmail'),
        glyph: '@',
        shortcut: 'c',
        keywords: ['email', 'e-mail', 'mail'],
        run: () => {
          void copyEmail();
        },
      },
      ...cvs,
      ...languages,
      ...views,
      ...elsewhere,
    ];
  }, [t, pathname, navigate, lang, setLanguage, view, setView, copyEmail]);
}
