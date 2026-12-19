import { useLayoutEffect, useRef, useState } from 'react';

export type RevealState = 'static' | 'hidden' | 'shown';

/**
 * Shared by scroll reveals and fill-on-view effects. Starts 'static' (fully visible);
 * switches to 'hidden' only when, at mount, the element is below the viewport, motion is
 * allowed and IntersectionObserver exists; becomes 'shown' the first time it enters view.
 */
export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>('static');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState('hidden');
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState('shown');
          observer.disconnect();
        }
      },
      // Start a little before the element scrolls in: with a negative margin the hidden
      // block sat blank inside the viewport (a ~200px empty band under the impact strip).
      { rootMargin: '0px 0px 10% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, state };
}
