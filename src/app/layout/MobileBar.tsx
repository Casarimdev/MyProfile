import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { usePalette } from '../../features/command-palette/palette-context';
import { cx } from '../../lib/cx';
import { SectionLink } from './SectionLink';

/**
 * Phones and tablets (04-mobile.png): sticky "Get in touch" + palette button. Steps aside
 * while the contact section is on screen, so it never covers the form it points to.
 */
export function MobileBar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const palette = usePalette();
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const contact = document.getElementById('contact');
    if (!contact || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      setContactInView(entry?.isIntersecting ?? false);
    });
    observer.observe(contact);
    return () => {
      observer.disconnect();
      // Leaving the page: the next route may have no contact section.
      setContactInView(false);
    };
  }, [pathname]);

  return (
    <>
      {/* Keeps the footer clear of the bar. */}
      <div aria-hidden="true" className="h-[94px] lg:hidden" />
      <div
        inert={contactInView}
        className={cx(
          'mobile-bar container-page fixed inset-x-0 bottom-0 z-30 flex gap-2.5 bg-linear-to-t from-bg from-55% to-transparent pt-8 lg:hidden',
          contactInView && 'is-hidden',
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
