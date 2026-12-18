import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently crossing the middle band of the viewport,
 * or null above the first one. Used to highlight the active header link.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // The last section (in document order) inside the band wins.
        const current = [...ids].reverse().find((id) => visible.has(id)) ?? null;
        setActive(current);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [ids]);

  return active;
}
