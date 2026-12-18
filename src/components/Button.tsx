import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type To } from 'react-router';
import { cx } from '../lib/cx';

type Variant = 'primary' | 'secondary';
type Size = 'md' | 'lg';

type Common = {
  variant?: Variant;
  size?: Size;
  /** Icon after the label (arrow, download…). Nudges 3px on hover. */
  trailingIcon?: ReactNode;
  block?: boolean;
  children: ReactNode;
};

type AsButton = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined };
type AsAnchor = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined };
type AsRoute = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: To; href?: undefined };

export type ButtonProps = AsButton | AsAnchor | AsRoute;

const base =
  'group/btn inline-flex select-none items-center justify-center gap-2 rounded-sm font-medium whitespace-nowrap ' +
  'transition-[background-color,border-color,color,transform] duration-[140ms] ease-ui ' +
  'pointer-fine:hover:-translate-y-px active:translate-y-px active:scale-[0.985] active:duration-[90ms] ' +
  'disabled:pointer-events-none disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink pointer-fine:hover:bg-accent-hover',
  secondary:
    'border border-line-strong bg-surface-2 text-text pointer-fine:hover:border-line-input pointer-fine:hover:bg-surface-hover',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-body',
  lg: 'h-12 px-5 text-body', // 01-main.png: See the work 161px, Download CV 140px
};

type Look = {
  variant?: Variant | undefined;
  size?: Size | undefined;
  block?: boolean | undefined;
};

function classes({ variant = 'primary', size = 'md', block }: Look, extra?: string) {
  return cx(base, variants[variant], sizes[size], block && 'w-full', extra);
}

function Inner({ children, trailingIcon }: Pick<Common, 'children' | 'trailingIcon'>) {
  return (
    <>
      <span>{children}</span>
      {trailingIcon && (
        <span
          aria-hidden="true"
          className="inline-flex transition-transform duration-[140ms] ease-ui pointer-fine:group-hover/btn:translate-x-[3px]"
        >
          {trailingIcon}
        </span>
      )}
    </>
  );
}

/**
 * One button family for the whole site (docs/DESIGN.md §4).
 * `to` renders a router <Link>, `href` a plain <a>, otherwise a <button>.
 */
export function Button(props: ButtonProps) {
  if (props.to !== undefined) {
    const { variant, size, trailingIcon, block, children, className, to, ...rest } = props;
    return (
      <Link {...rest} to={to} className={classes({ variant, size, block }, className)}>
        <Inner trailingIcon={trailingIcon}>{children}</Inner>
      </Link>
    );
  }
  if (props.href !== undefined) {
    const { variant, size, trailingIcon, block, children, className, ...rest } = props;
    return (
      <a {...rest} className={classes({ variant, size, block }, className)}>
        <Inner trailingIcon={trailingIcon}>{children}</Inner>
      </a>
    );
  }
  const { variant, size, trailingIcon, block, children, className, type, ...rest } = props;
  return (
    <button
      {...rest}
      type={type ?? 'button'}
      className={classes({ variant, size, block }, className)}
    >
      <Inner trailingIcon={trailingIcon}>{children}</Inner>
    </button>
  );
}
