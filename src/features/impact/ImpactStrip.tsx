import { useTranslation } from 'react-i18next';
import { CountUp } from '../../components/CountUp';
import { COVERAGE, CSAT_RESPONSES, IMPACT, type ImpactEntry } from '../../content/impact';
import { cx } from '../../lib/cx';
import { useFormatNumber } from '../../lib/format';

/** Five figures from the CV (01-main.png); four on phones in a 2×2 grid (04-mobile.png). */
export function ImpactStrip() {
  const { t } = useTranslation();
  const format = useFormatNumber();

  const caption = (entry: ImpactEntry, short: boolean) => {
    const key = short ? 'short' : 'caption';
    if (entry.id === 'csat') return t(`impact.csat.${key}`, { count: format(CSAT_RESPONSES) });
    if (entry.id === 'coverage')
      return t(`impact.coverage.${key}`, {
        from: `${format(COVERAGE.from, 2)}%`,
        to: `${format(COVERAGE.to, 2)}%`,
      });
    return t(`impact.${entry.id}.${key}`);
  };

  return (
    <section aria-label={t('impact.label')} className="container-page pb-6 sm:pb-16">
      <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-5">
        {IMPACT.map((entry, i) => (
          <div
            key={entry.id}
            className={cx(
              'flex flex-col-reverse justify-end gap-3 border-line py-6 pr-4 lg:py-9 lg:pr-6',
              // phones: 2×2 with inner lines; desktop: one row, lines between columns
              i % 2 === 1 ? 'border-l pl-5' : 'pl-0',
              i >= 2 && 'border-t lg:border-t-0',
              i > 0 && 'lg:border-l lg:pl-6',
              entry.desktopOnly && 'hidden lg:flex',
            )}
          >
            <dt className="text-small text-muted">
              <span className="lg:hidden">{caption(entry, true)}</span>
              <span className="hidden lg:inline">{caption(entry, false)}</span>
            </dt>
            <dd className="text-[34px] leading-none font-medium tracking-[-0.03em] text-text lg:text-[40px]">
              <CountUp
                value={entry.value}
                decimals={entry.decimals}
                prefix={entry.prefix}
                suffix={entry.suffix}
              />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
