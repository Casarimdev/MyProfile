import { Menu, Search, X } from 'lucide-react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { usePalette } from '../../features/command-palette/palette-context';
import { LanguageMenu, LanguageSwitcher } from '../../features/i18n/LanguageSwitcher';
import { cx } from '../../lib/cx';
import { paletteKeys } from '../../lib/platform';
import { useActiveSection } from '../../lib/useActiveSection';
import { Logo } from './Logo';
import { SectionLink } from './SectionLink';
import { NAV_SECTIONS } from './sections';

export function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const active = useActiveSection(pathname === '/' ? NAV_SECTIONS : []);
  const palette = usePalette();
  const sheetRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeSheet = () => {
    sheetRef.current?.close();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label={t('a11y.mainNav')} data-i18n-fade className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_SECTIONS.map((id) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <SectionLink
                    section={id}
                    aria-current={isActive ? 'true' : undefined}
                    className={cx(
                      'relative flex h-11 items-center rounded-sm px-3 text-[15px] transition-colors duration-[140ms] ease-ui',
                      isActive ? 'text-text' : 'text-muted pointer-fine:hover:text-text',
                    )}
                  >
                    {t(`nav.${id}`)}
                    <span
                      aria-hidden="true"
                      className={cx(
                        'absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-[200ms] ease-ui',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  </SectionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={palette.open}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            className="flex h-[36px] items-center gap-2.5 rounded-md border border-line bg-surface pr-1.5 pl-3 text-small text-muted transition-colors duration-[140ms] ease-ui pointer-fine:hover:border-line-strong pointer-fine:hover:text-text"
          >
            <Search aria-hidden="true" size={14} />
            <span>{t('header.search')}</span>
            <kbd className="eyebrow rounded-[5px] border border-line-strong px-1.5 py-0.5 text-[11px] text-dim">
              {paletteKeys()}
            </kbd>
          </button>
          <LanguageSwitcher />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageMenu />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={t('a11y.openMenu')}
            aria-haspopup="dialog"
            onClick={() => sheetRef.current?.showModal()}
            className="grid size-11 place-items-center rounded-md border border-line bg-surface text-text transition-colors duration-[140ms] ease-ui pointer-fine:hover:border-line-strong"
          >
            <Menu aria-hidden="true" size={18} />
          </button>
        </div>
      </div>

      {/* Mobile sheet: native modal dialog = focus trap, Esc to close, inert background */}
      <dialog
        ref={sheetRef}
        aria-label={t('a11y.mainNav')}
        data-lenis-prevent
        onClose={() => menuButtonRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeSheet();
        }}
        className="sheet m-0 mt-0 ml-auto h-dvh max-h-none w-full max-w-[420px] border-l border-line bg-bg p-0 text-text backdrop:bg-black/60"
      >
        <div className="flex h-full flex-col px-5 pb-[calc(env(safe-area-inset-bottom)+24px)]">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <Logo showName={false} />
            <button
              type="button"
              aria-label={t('a11y.closeMenu')}
              onClick={closeSheet}
              className="grid size-11 place-items-center rounded-md border border-line bg-surface"
            >
              <X aria-hidden="true" size={18} />
            </button>
          </div>
          <nav aria-label={t('a11y.mainNav')} className="mt-6">
            <ul className="flex flex-col">
              {NAV_SECTIONS.map((id, i) => {
                const isActive = active === id;
                return (
                  <li key={id} className="border-b border-line">
                    <SectionLink
                      section={id}
                      onClick={closeSheet}
                      aria-current={isActive ? 'true' : undefined}
                      className={cx(
                        'flex min-h-14 items-baseline gap-4 py-3 text-[26px] font-semibold tracking-[-0.02em]',
                        isActive ? 'text-text' : 'text-text-2',
                      )}
                    >
                      <span
                        className={cx('eyebrow tabular', isActive ? 'text-accent' : 'text-dim')}
                      >
                        0{i + 1}
                      </span>
                      {t(`nav.${id}`)}
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => {
              closeSheet();
              palette.open();
            }}
            className="mt-auto flex h-12 items-center justify-center gap-2 rounded-sm border border-line-strong bg-surface text-body"
          >
            <Search aria-hidden="true" size={16} />
            {t('header.search')}
          </button>
        </div>
      </dialog>
    </header>
  );
}
