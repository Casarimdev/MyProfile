import { cx } from '../lib/cx';

export type SegmentedOption<T extends string> = { value: T; label: string };

type SegmentedProps<T extends string> = {
  /** Accessible name of the group ("View as"). */
  label: string;
  /** Show the label visibly above the control (mono, as in the mockup). */
  showLabel?: boolean;
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Stretch to the container width. */
  block?: boolean;
  /** Stretch only below the sm breakpoint (04-mobile.png), inline above it. */
  blockOnMobile?: boolean;
  className?: string | undefined;
};

/**
 * Toggle-button group with aria-pressed (docs/PROMPT.md, a11y). Each option is a real
 * <button>, so Tab, Enter and Space work without custom key handling.
 */
export function Segmented<T extends string>({
  label,
  showLabel = false,
  options,
  value,
  onChange,
  block = false,
  blockOnMobile = false,
  className,
}: SegmentedProps<T>) {
  return (
    <div className={className}>
      {showLabel && (
        <p aria-hidden="true" className="eyebrow mb-2.5 hidden text-dim uppercase sm:block">
          {label}
        </p>
      )}
      <div
        role="group"
        aria-label={label}
        className={cx(
          'gap-1 rounded-md border border-line bg-surface-2 p-1',
          block && 'grid auto-cols-fr grid-flow-col',
          blockOnMobile && 'grid auto-cols-fr grid-flow-col sm:inline-flex',
          !block && !blockOnMobile && 'inline-flex',
        )}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                onChange(option.value);
              }}
              className={cx(
                'h-11 rounded-sm px-4 text-body transition-[background-color,color] duration-[140ms] ease-ui sm:h-9 sm:text-small',
                "relative sm:after:absolute sm:after:inset-x-0 sm:after:-inset-y-1 sm:after:content-['']",
                selected
                  ? 'bg-accent font-medium text-accent-ink'
                  : 'text-muted pointer-fine:hover:bg-surface-hover pointer-fine:hover:text-text',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
