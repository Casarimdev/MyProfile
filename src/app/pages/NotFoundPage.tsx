import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button';

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="nf-title" className="container-page py-32 sm:py-40">
      <p className="eyebrow text-accent">{t('notFound.eyebrow')}</p>
      <h1 id="nf-title" className="mt-4 max-w-[720px] text-h1-m text-text sm:text-h1">
        {t('notFound.title')}
      </h1>
      <Button to="/" className="mt-10" trailingIcon={<ArrowRight size={16} />}>
        {t('notFound.back')}
      </Button>
    </section>
  );
}
