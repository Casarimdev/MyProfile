import { useMemo, useState, type ReactNode } from 'react';
import { PaletteContext } from './palette-context';

/**
 * Open/close state for the ⌘K palette. The dialog itself and the keyboard shortcut
 * arrive in phase 5; the header already talks to this context.
 */
export function PaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const api = useMemo(
    () => ({
      isOpen,
      open: () => {
        setOpen(true);
      },
      close: () => {
        setOpen(false);
      },
    }),
    [isOpen],
  );
  return <PaletteContext.Provider value={api}>{children}</PaletteContext.Provider>;
}
