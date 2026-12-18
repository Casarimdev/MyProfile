import type Lenis from 'lenis';
import { useEffect } from 'react';

/**
 * Lenis smooth scroll (docs/PROMPT.md), loaded after first paint so it stays out of the
 * critical bundle. Never started under prefers-reduced-motion, and torn down if the
 * visitor turns reduced motion on while the page is open. Anchor links (#work…) are
 * smoothed too; sections clear the header via scroll-margin-top.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Mutable state shared with the async loader (an object, so the checks below stay live).
    const state: { lenis: Lenis | null; disposed: boolean } = { lenis: null, disposed: false };

    const stale = () => state.disposed || query.matches || state.lenis !== null;

    const sync = async () => {
      if (query.matches) {
        state.lenis?.destroy();
        state.lenis = null;
        return;
      }
      if (state.lenis) return;
      const [{ default: LenisCtor }] = await Promise.all([
        import('lenis'),
        import('lenis/dist/lenis.css'),
      ]);
      // Re-checked after the await: the visitor may have left or turned reduced motion on.
      if (stale()) return;
      state.lenis = new LenisCtor({ autoRaf: true, anchors: true, stopInertiaOnNavigate: true });
    };

    const onChange = () => {
      void sync();
    };

    void sync();
    query.addEventListener('change', onChange);
    return () => {
      state.disposed = true;
      query.removeEventListener('change', onChange);
      state.lenis?.destroy();
    };
  }, []);

  return null;
}
