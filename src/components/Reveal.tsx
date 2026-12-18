import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useRevealOnce } from '../lib/useRevealOnce';

type RevealProps = {
  children: ReactNode;
  /** Position in a group: each step adds 60ms of delay (docs/PROMPT.md). */
  index?: number;
  as?: ElementType;
  className?: string | undefined;
};

/**
 * Scroll reveal: fade + 12px rise, once per element. Content is never hidden by default
 * (see useRevealOnce): anything on screen at load, reduced-motion visitors and browsers
 * without IntersectionObserver see it immediately.
 */
export function Reveal({ children, index = 0, as: Tag = 'div', className }: RevealProps) {
  const { ref, state } = useRevealOnce<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-reveal={state}
      className={className}
      style={{ '--reveal-delay': `${String(index * 60)}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
