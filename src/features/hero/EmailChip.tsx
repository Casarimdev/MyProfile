import { Copy } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EMAIL } from '../../content/contact';
import { cx } from '../../lib/cx';
import { useCopyEmail } from '../contact/useCopyEmail';

/** Mono e-mail chip: click copies the address and confirms with a toast. */
export function EmailChip({ className }: { className?: string }) {
  const { t } = useTranslation();
  const copy = useCopyEmail();

  return (
    <button
      type="button"
      onClick={() => void copy()}
      translate="no"
      className={cx(
        'group/chip eyebrow h-12 items-center gap-2.5 rounded-sm border border-dashed border-line-input px-3.5 text-muted',
        'transition-[border-color,color] duration-[140ms] ease-ui pointer-fine:hover:border-dim pointer-fine:hover:text-text',
        // Display comes from the caller (the hero hides it on phones, 04-mobile.png).
        className ?? 'inline-flex',
      )}
    >
      {EMAIL}
      <span className="sr-only"> {t('hero.copyEmail')}</span>
      <Copy aria-hidden="true" size={13} className="text-dim group-hover/chip:text-text" />
    </button>
  );
}
