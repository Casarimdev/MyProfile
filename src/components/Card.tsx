import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'article' | 'li' | 'section';
  /**
   * A linked card: lifts 3px, border and fill step up on hover, ring on keyboard focus.
   * Put one <a>/<Link> inside with the `stretchedLink` class so the whole card is the hit area.
   */
  interactive?: boolean;
  /** Radius 16 (default) or 18 for feature panels. */
  size?: 'md' | 'lg';
  children: ReactNode;
};

/** One card style for the whole site (docs/DESIGN.md §4). */
export function Card({
  as: Tag = 'div',
  interactive = false,
  size = 'md',
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Tag
      {...rest}
      className={cx(
        'relative border border-line-strong bg-surface', // 01-main.png: #242932 border
        size === 'lg' ? 'rounded-xl' : 'rounded-lg',
        interactive &&
          'transition-[transform,background-color,border-color] duration-[180ms] ease-ui ' +
            'pointer-fine:hover:-translate-y-[3px] pointer-fine:hover:border-line-input pointer-fine:hover:bg-surface-hover ' +
            'has-[.stretched-link:focus-visible]:outline-2 has-[.stretched-link:focus-visible]:outline-offset-2 has-[.stretched-link:focus-visible]:outline-accent',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Class for the single link inside an interactive Card: its ::after covers the card. */
export const stretchedLink =
  "stretched-link outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']";
