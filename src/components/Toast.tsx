import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ToastContext } from './toast-context';

const DISMISS_MS = 2500;

type Toast = { id: number; message: string };

/**
 * One toast at a time (a new one replaces the old). The live region is always in the DOM
 * so screen readers announce every message (aria-live="polite").
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const reduced = useReducedMotion() ?? false;
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const nextId = useRef(0);

  const show = useCallback((message: string) => {
    window.clearTimeout(timer.current);
    nextId.current += 1;
    setToast({ id: nextId.current, message });
    timer.current = window.setTimeout(() => {
      setToast(null);
    }, DISMISS_MS);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  const api = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-label={t('a11y.notifications')}
        className="pointer-events-none fixed inset-x-0 z-[60] flex justify-center px-5 [--toast-offset:90px] lg:[--toast-offset:24px]"
        style={{ bottom: 'calc(env(safe-area-inset-bottom) + var(--toast-offset))' }}
      >
        <AnimatePresence mode="popLayout">
          {toast && (
            <m.p
              key={toast.id}
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : 4 }}
              transition={{ duration: reduced ? 0.12 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
              className="eyebrow rounded-md border border-line-strong bg-surface px-4 py-3 text-text shadow-[0_16px_40px_rgb(0_0_0/0.45)]"
            >
              <span aria-hidden="true" className="mr-2 text-accent">
                ●
              </span>
              {toast.message}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
