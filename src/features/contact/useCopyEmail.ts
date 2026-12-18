import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useToast } from '../../components/toast-context';
import { EMAIL } from '../../content/contact';

/** Copies the e-mail address and confirms with a toast (or shows it when copying fails). */
export function useCopyEmail(): () => Promise<void> {
  const { t } = useTranslation();
  const toast = useToast();
  return useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast.show(t('toast.copied'));
    } catch {
      toast.show(t('toast.copyFailed', { email: EMAIL }));
    }
  }, [t, toast]);
}
