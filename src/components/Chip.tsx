import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

const base =
  'inline-flex min-h-8 items-center rounded-full border px-3 text-small whitespace-nowrap ' +
  'transition-[background-color,border-color,color] duration-[140ms] ease-ui';

const tone = {
  rest: 'border-line-strong text-text-2',
  active: 'border-accent bg-accent-soft text-accent-soft-text',
};

type StaticChipProps = { children: ReactNode; className?: string };

/** Read-only chip (tech tags on cards). */
export function Chip({ children, className }: StaticChipProps) {
  return <span className={cx(base, tone.rest, className)}>{children}</span>;
}

type ChipButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  /** Visually marks the chip as the one currently driving a highlight. */
  active?: boolean;
};

/**
 * Focusable chip. Used where hover or focus does something (the stack cross-highlight),
 * so keyboard users get the same effect. The ::after extends the hit area to 44px.
 */
export function ChipButton({ children, active = false, className, ...rest }: ChipButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={cx(
        base,
        "relative after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-['']",
        active
          ? tone.active
          : cx(tone.rest, 'pointer-fine:hover:border-line-input pointer-fine:hover:text-text'),
        className,
      )}
    >
      {children}
    </button>
  );
}
