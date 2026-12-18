import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../lib/cx';
import { Flag } from './Flag';
import { LANGUAGES, type Language } from './languages';
import { useLanguage } from './useLanguage';

const CODE: Record<Language, string> = { en: 'EN', pt: 'PT', es: 'ES' };

/** Desktop: three pressed-state buttons, flag + code, as in 01-main.png. */
export function LanguageSwitcher() {
  const { t } = useTranslation();
  const { lang, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('a11y.chooseLanguage')}
      className="flex items-center gap-0.5 rounded-md border border-line bg-surface p-[3px]"
    >
      {LANGUAGES.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => void setLanguage(code)}
            className={cx(
              // 30px visual height (mockup); the ::after extends the hit area to 44px.
              'eyebrow relative flex h-[30px] items-center gap-1.5 rounded-sm px-2 transition-colors duration-[140ms] ease-ui',
              "after:absolute after:inset-x-0 after:-inset-y-[7px] after:content-['']",
              active
                ? 'bg-surface-hover font-medium text-text ring-1 ring-line-input ring-inset'
                : 'text-muted hover:text-text',
            )}
          >
            <Flag lang={code} />
            {CODE[code]}
            {/* Explicit text-node spaces keep the accessible name "PT Português". */}{' '}
            <span className="sr-only">{t(`languages.${code}`)}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Mobile: one compact button (flag + code) that opens a small menu. */
export function LanguageMenu() {
  const { t } = useTranslation();
  const { lang, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    itemRefs.current[LANGUAGES.indexOf(lang)]?.focus();
    const onPointer = (event: PointerEvent) => {
      const root = buttonRef.current?.parentElement;
      if (root && !root.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, lang]);

  const onMenuKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter((el): el is HTMLButtonElement => el !== null);
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      items[(index + step + items.length) % items.length]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      items[event.key === 'Home' ? 0 : items.length - 1]?.focus();
    } else if (event.key === 'Tab') {
      close(false);
    }
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setOpen((v) => !v);
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className="eyebrow flex h-11 items-center gap-2 rounded-md border border-line bg-surface px-3 text-text transition-colors duration-[140ms] ease-ui hover:border-line-strong"
      >
        <span className="sr-only">{t('a11y.languageLabel')}</span> <Flag lang={lang} />
        {CODE[lang]} <span className="sr-only">({t(`languages.${lang}`)})</span>
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={t('a11y.chooseLanguage')}
          onKeyDown={onMenuKey}
          className="absolute right-0 z-50 mt-2 min-w-44 rounded-md border border-line-strong bg-surface p-1 shadow-[0_16px_40px_rgb(0_0_0/0.45)]"
        >
          {LANGUAGES.map((code, i) => (
            <button
              key={code}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={code === lang}
              lang={code}
              onClick={() => {
                close();
                void setLanguage(code);
              }}
              className={cx(
                'flex h-11 w-full items-center gap-3 rounded-sm px-3 text-left text-small transition-colors duration-[140ms]',
                code === lang ? 'bg-surface-hover text-text' : 'text-text-2 hover:bg-surface-hover',
              )}
            >
              <Flag lang={code} />
              <span className="eyebrow text-dim">{CODE[code]}</span>
              <span>{t(`languages.${code}`)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
