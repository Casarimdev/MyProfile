import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

type TagProps = { children: ReactNode; tone?: 'accent' | 'neutral'; className?: string };

/** Small mono label (01-main.png: "owner · end to end", "ERD → rollout"). */
export function Tag({ children, tone = 'neutral', className }: TagProps) {
  return (
    <span
      className={cx(
        'eyebrow inline-flex h-[26px] items-center rounded-sm px-2 whitespace-nowrap',
        tone === 'accent' ? 'bg-accent-soft text-accent-soft-text' : 'bg-surface-hover text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
