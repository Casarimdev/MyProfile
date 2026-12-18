import { createContext, useContext } from 'react';
import { CASES, FEATURED_CASE } from '../../content/cases';
import { EXPERIENCE } from '../../content/experience';
import { AGORYN, ARCHIVE, ELOAH, FUTFUTURE, SHOW_AGORYN } from '../../content/projects';
import type { TechId } from '../../content/tech';

export type HighlightApi = {
  active: TechId | null;
  setActive: (tech: TechId | null) => void;
};

export const HighlightContext = createContext<HighlightApi>({
  active: null,
  setActive: () => undefined,
});

export function useHighlightApi(): HighlightApi {
  return useContext(HighlightContext);
}

/**
 * For a card, timeline row or archive row: 'lit' when the hovered tool is one it used,
 * 'dim' when another tool is hovered, undefined when nothing is.
 */
export function useHighlight(tech: readonly TechId[]): 'lit' | 'dim' | undefined {
  const { active } = useContext(HighlightContext);
  if (!active) return undefined;
  return tech.includes(active) ? 'lit' : 'dim';
}

/** How many highlightable items on the page used a tool (for the stack's live note). */
export function usageCount(tech: TechId): number {
  const lists: (readonly TechId[])[] = [
    FEATURED_CASE.tech,
    ...CASES.map((c) => c.tech),
    FUTFUTURE.tech,
    ELOAH.tech,
    ...(SHOW_AGORYN ? [AGORYN.tech] : []),
    ...ARCHIVE.map((a) => a.stack),
    ...EXPERIENCE.map((e) => e.tech),
  ];
  return lists.filter((list) => list.includes(tech)).length;
}

/** Class for highlight targets: dimmed ones drop to 35% (docs/PROMPT.md). */
export function highlightClass(state: 'lit' | 'dim' | undefined): string {
  return state === 'dim' ? 'opacity-35' : 'opacity-100';
}
