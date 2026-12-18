import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { cx } from '../../lib/cx';

/** "lc" mark + name. The name hides on small screens (04-mobile.png). */
export function Logo({ showName = true }: { showName?: boolean }) {
  const { t } = useTranslation();
  return (
    <Link
      to="/"
      className="group/logo -m-1.5 flex min-h-11 min-w-11 items-center gap-2.5 rounded-sm p-1.5"
    >
      <span
        aria-hidden="true"
        translate="no"
        className="grid size-[30px] place-items-center rounded-sm bg-accent font-mono text-[14px] font-medium text-accent-ink"
      >
        lc
      </span>
      {/* Always the accessible name; visible from sm up (hidden on phones, 04-mobile.png). */}
      <span
        translate="no"
        className={cx(
          'text-[17px] font-semibold tracking-[-0.01em] whitespace-nowrap text-text',
          // Visible on tablets and wide desktops; hidden on phones (04-mobile.png) and
          // between 1024 and 1279px, where the full nav needs the room.
          showName ? 'sr-only sm:not-sr-only lg:sr-only xl:not-sr-only' : 'sr-only',
        )}
      >
        Lucas Casarim
      </span>
      <span className="sr-only">,</span> <span className="sr-only">{t('a11y.homeSuffix')}</span>
    </Link>
  );
}
