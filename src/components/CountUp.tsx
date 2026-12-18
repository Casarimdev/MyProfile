import { useLayoutEffect, useRef } from 'react';
import { useFormatNumber } from '../lib/format';

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

const DURATION = 1000;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/**
 * Counts from 0 to the value once, the first time it is 40% in view (docs/PROMPT.md).
 * The final figure is what renders: the invisible copy reserves its width (no layout shift),
 * screen readers get the final text, and reduced motion never animates.
 */
export function CountUp({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}: CountUpProps) {
  const format = useFormatNumber();
  const live = useRef<HTMLSpanElement>(null);
  // Counts once per page view; a language switch re-renders the final figure without recounting.
  const counted = useRef(false);
  const final = `${prefix}${format(value, decimals)}${suffix}`;

  useLayoutEffect(() => {
    const el = live.current;
    if (!el) return;
    const animate =
      !counted.current &&
      typeof IntersectionObserver !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate) {
      el.textContent = final;
      return;
    }

    let frame = 0;
    el.textContent = `${prefix}${format(0, decimals)}${suffix}`;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        counted.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          el.textContent =
            t < 1 ? `${prefix}${format(value * easeOut(t), decimals)}${suffix}` : final;
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (counted.current) el.textContent = final;
    };
    // `format` changes identity every render; the language is captured through `final`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [final]);

  return (
    <span className={`tabular relative inline-block ${className ?? ''}`}>
      <span aria-hidden="true" className="invisible">
        {final}
      </span>
      {/* Text written by the effect only (React never owns it), so direct writes are safe. */}
      <span ref={live} aria-hidden="true" className="absolute inset-0" />
      <span className="sr-only">{final}</span>
    </span>
  );
}
