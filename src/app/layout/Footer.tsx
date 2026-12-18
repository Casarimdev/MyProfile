import { useTranslation } from 'react-i18next';
import { paletteKeys } from '../../lib/platform';
import { MobileBar } from './MobileBar';

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-line">
      <div
        data-i18n-fade
        className="container-page eyebrow flex flex-col gap-3 py-8 text-dim md:flex-row md:items-center md:justify-between md:gap-6"
      >
        <p translate="no">{t('footer.copyright')}</p>
        <p>{t('footer.builtWith')}</p>
        <p>{t('footer.palette', { keys: paletteKeys() })}</p>
      </div>
      {/* Inside the footer landmark (axe `region`); fixed, so it still floats over the page. */}
      <MobileBar />
    </footer>
  );
}
