import { createContext, useContext } from 'react';

export type PaletteApi = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

export const PaletteContext = createContext<PaletteApi | null>(null);

export function usePalette(): PaletteApi {
  const api = useContext(PaletteContext);
  if (!api) throw new Error('usePalette must be used inside <PaletteProvider>');
  return api;
}
