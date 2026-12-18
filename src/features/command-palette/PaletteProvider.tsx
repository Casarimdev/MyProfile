import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PaletteContext } from './palette-context';

const loadPalette = () => import('./CommandPalette');
const CommandPalette = lazy(loadPalette);

/**
 * Open/close state for the ⌘K palette plus the global ⌘K / Ctrl+K shortcut. The dialog
 * (cmdk and the command list) is its own chunk: fetched when the browser is idle after
 * first paint, or on the first open if that comes sooner.
 */
export function PaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const open = useCallback(() => {
    setMounted(true);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) return;
      if (event.altKey || event.shiftKey) return;
      event.preventDefault();
      setMounted(true);
      setOpen((current) => !current);
    };
    window.addEventListener('keydown', onKeyDown);

    // Safari has no requestIdleCallback.
    const hasIdle = 'requestIdleCallback' in window;
    const handle = hasIdle
      ? window.requestIdleCallback(() => void loadPalette(), { timeout: 4000 })
      : window.setTimeout(() => void loadPalette(), 2500);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, []);

  const api = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <PaletteContext.Provider value={api}>
      {children}
      {mounted && (
        <Suspense fallback={null}>
          <CommandPalette open={isOpen} onClose={close} />
        </Suspense>
      )}
    </PaletteContext.Provider>
  );
}
