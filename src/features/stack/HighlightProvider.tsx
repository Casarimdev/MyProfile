import { useMemo, useState, type ReactNode } from 'react';
import type { TechId } from '../../content/tech';
import { HighlightContext } from './highlight-context';

export function HighlightProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<TechId | null>(null);
  const value = useMemo(() => ({ active, setActive }), [active]);
  return <HighlightContext.Provider value={value}>{children}</HighlightContext.Provider>;
}
