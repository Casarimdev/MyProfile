import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { usePalette } from '../../features/command-palette/palette-context';
import { cx } from '../../lib/cx';
import { SectionLink } from './SectionLink';

/**
 * Phones and tablets (04-mobile.png): sticky "Get in touch" + palette button. Steps aside
 * while the hero buttons or the contact section are on screen, so it never covers them.
 */
export function MobileBar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const palette = usePalette();
  const [covering, setCovering] = useState<ReadonlySet<Element>>(new Set());
  const stepAside = covering.size > 0;

  useEffect(() => {
    const targets = [
      document.querySelector('[data-hero-ctas]'),
      document.getElementById('contact'),
    ].filter((el) => el !== null);
    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      setCovering((prev) => {
        const next = new Set(prev);
        for (const entry of entries) {
          if (entry.isIntersecting) next.add(entry.target);
          else next.delete(entry.target);
        }
        return next;
      });
    });
    for (const target of targets) observer.observe(target);
    return () => {
      observer.disconnect();
      // Leaving the page: the next route may have neither target.
      setCovering(new Set());
    };
  }, [pathname]);

  return (
    <>
      {/* Keeps the footer clear of the bar. */}
      <div aria-hidden="true" className="h-[94px] lg:hidden" />
      <div
        inert={stepAside}
        className={cx(
          'mobile-bar container-page fixed inset-x-0 bottom-0 z-30 flex gap-2.5 bg-linear-to-t from-bg from-55% to-transparent pt-8 lg:hidden',
          stepAside && 'is-hidden',
        )}
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 20px)' }}
      >
        <SectionLink
          section="contact"
          className="flex h-[50px] flex-1 items-center justify-center rounded-md bg-accent text-body font-medium text-accent-ink transition-colors duration-[140ms] ease-ui active:bg-accent-hover"
        >
          {t('mobileBar.getInTouch')}
        </SectionLink>
        <button
          type="button"
          aria-label={t('a11y.openPalette')}
          aria-haspopup="dialog"
          onClick={palette.open}
          className="grid size-[50px] shrink-0 place-items-center rounded-md border border-line-strong bg-surface text-text"
        >
          <Search aria-hidden="true" size={18} />
        </button>
      </div>
    </>
  );
}
