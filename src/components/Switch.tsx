import { useId } from 'react';
import { cx } from '../lib/cx';

type SwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  hint?: string | undefined;
};

/** On/off control (role="switch"). The whole row is the hit area, 44px tall. */
export function Switch({ label, checked, onChange, hint }: SwitchProps) {
  const hintId = useId();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-describedby={hint ? hintId : undefined}
      onClick={() => {
        onChange(!checked);
      }}
      className="group/sw flex min-h-11 w-full items-center justify-between gap-4 rounded-sm py-1.5 text-left"
    >
      <span className="flex flex-col">
        <span className="text-[15px] text-text-2">{label}</span>
        {hint && (
          <span id={hintId} className="text-small text-dim">
            {hint}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={cx(
          'relative h-6 w-10 shrink-0 rounded-full border transition-colors duration-[180ms] ease-ui',
          checked ? 'border-accent bg-accent' : 'border-line-input bg-bg',
        )}
      >
        <span
          className={cx(
            'absolute top-[3px] left-[3px] size-4 rounded-full transition-transform duration-[180ms] ease-ui',
            checked ? 'translate-x-4 bg-accent-ink' : 'bg-muted',
          )}
        />
      </span>
    </button>
  );
}
