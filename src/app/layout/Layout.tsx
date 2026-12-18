import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router';
import { useLanguage } from '../../features/i18n/useLanguage';
import { SmoothScroll } from '../SmoothScroll';
import { Spotlight } from '../Spotlight';
import { Footer } from './Footer';
import { Header } from './Header';
import { MobileBar } from './MobileBar';
import { ScrollToTop } from './ScrollToTop';

export function Layout() {
  const { t } = useTranslation();
  // Keeps <html lang>, <title> and the meta description in sync with the active language.
  useLanguage();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[70] rounded-sm bg-accent px-4 py-3 font-medium text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('a11y.skip')}
      </a>
      <SmoothScroll />
      <Spotlight />
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} data-i18n-fade className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
