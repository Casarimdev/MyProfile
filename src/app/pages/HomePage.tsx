import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { SectionHeader } from '../../components/SectionHeader';
import { NAV_SECTIONS } from '../layout/sections';

/**
 * Phase 1 shell: hero heading and the five anchored sections with their headers.
 * Hero (phase 2) and section bodies (phase 3) replace the stubs.
 */
export function HomePage() {
  const { t } = useTranslation();
  const { hash } = useLocation();

  // Arriving from another route with /#section: jump to it once the page has rendered.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <section aria-labelledby="hero-title" className="container-page pt-24 pb-20 sm:pt-32">
        <p className="eyebrow flex items-center gap-2.5 text-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          {t('hero.eyebrow')}
        </p>
        <h1 id="hero-title" className="mt-6 max-w-[600px] text-h1-m text-text sm:text-h1">
          {t('hero.title')}
        </h1>
      </section>

      {NAV_SECTIONS.map((id) => (
        <section
          key={id}
          id={id}
          aria-labelledby={`${id}-title`}
          className="container-page min-h-[60svh] py-20 sm:py-28"
        >
          <SectionHeader
            titleId={`${id}-title`}
            eyebrow={t(`sections.${id}.eyebrow`)}
            title={t(`sections.${id}.title`)}
          />
        </section>
      ))}
    </>
  );
}
