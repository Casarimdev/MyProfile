import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

type SectionHeaderProps = {
  /** id of the <h2>; the parent <section> points at it with aria-labelledby. */
  titleId: string;
  eyebrow: ReactNode;
  title: ReactNode;
  /** Optional muted note, right-aligned on desktop (as in 01-main.png). */
  note?: ReactNode;
  className?: string;
};

export function SectionHeader({ titleId, eyebrow, title, note, className }: SectionHeaderProps) {
  return (
    <header
      className={cx(
        'grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:items-end lg:gap-16',
        className,
      )}
    >
      <div className="min-w-0">
        <p className="eyebrow text-accent">{eyebrow}</p>
        <h2 id={titleId} className="mt-3 max-w-[760px] text-h2-m text-text sm:text-h2">
          {title}
        </h2>
      </div>
      {note && <p className="max-w-[360px] text-body text-muted lg:justify-self-end">{note}</p>}
    </header>
  );
}
