import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal';
import { cx } from '../../lib/cx';

const PRINCIPLES = ['doc', 'flag', 'tests', 'measure'] as const;

/** "How I work": four principles in a row (01-main.png). */
export function Principles() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="principles-title" className="container-page py-6 sm:py-16">
      <h2 id="principles-title" className="sr-only">
        {t('principles.title')}
      </h2>
      <ul className="grid border-b border-line sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((id, i) => (
          <Reveal
            as="li"
            key={id}
            index={i}
            className={cx(
              'border-line py-6 lg:pr-7 lg:pb-8',
              // phones: one column, lines between rows
              i > 0 && 'border-t',
              // tablets: 2 × 2
              i === 1 && 'sm:border-t-0 sm:border-l sm:pl-7',
              i === 3 && 'sm:border-l sm:pl-7',
              // desktop: one row, lines between columns
              i > 0 && 'lg:border-t-0 lg:border-l lg:pl-7',
            )}
          >
            <h3 className="eyebrow font-normal text-accent">{t(`principles.${id}.label`)}</h3>
            <p className="mt-3 text-[15px] leading-[1.55] text-muted">
              {t(`principles.${id}.body`)}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
