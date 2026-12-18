import type { ReactNode } from 'react';
import { ToastProvider } from '../components/Toast';
import { PaletteProvider } from '../features/command-palette/PaletteProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <PaletteProvider>{children}</PaletteProvider>
    </ToastProvider>
  );
}
