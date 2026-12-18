import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { SectionHeader } from '../../components/SectionHeader';
import { Hero } from '../../features/hero/Hero';
import { NAV_SECTIONS } from '../layout/sections';

/**
 * Hero plus the five anchored sections; section bodies (phase 3) replace the stubs.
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
      <Hero />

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
