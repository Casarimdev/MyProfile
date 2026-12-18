import { useEffect, useRef } from 'react';

/**
 * Accent radial glow (7% opacity) following the cursor on the page background.
 * Fine pointers only, never under reduced motion; one rAF write per frame at most.
 * Sits at z-index -1, so cards and panels cover it: it only tints the bare page.
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      el.style.setProperty('--spot-x', `${String(x)}px`);
      el.style.setProperty('--spot-y', `${String(y)}px`);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      x = event.clientX;
      y = event.clientY;
      el.dataset.active = 'true';
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      delete el.dataset.active;
    };

    const sync = () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (fine.matches && !reduced.matches) {
        window.addEventListener('pointermove', onMove, { passive: true });
        document.documentElement.addEventListener('pointerleave', onLeave);
      } else {
        onLeave();
      }
    };

    sync();
    fine.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      fine.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="spotlight" />;
}
