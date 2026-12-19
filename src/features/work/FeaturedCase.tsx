import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Card } from '../../components/Card';
import { Chip } from '../../components/Chip';
import { Tag } from '../../components/Tag';
import { FEATURED_CASE } from '../../content/cases';
import { cx } from '../../lib/cx';
import { useFormatNumber } from '../../lib/format';
import { useRevealOnce } from '../../lib/useRevealOnce';
import { highlightClass, useHighlight } from '../stack/highlight-context';

/** Case 01, the in-workflow feedback engine (01-main.png). Code block is illustrative. */
export function FeaturedCase() {
  const { t } = useTranslation();
  const format = useFormatNumber();
  const highlight = useHighlight(FEATURED_CASE.tech);

  return (
    <Card
      as="article"
      size="lg"
      aria-labelledby="case-feedback-engine"
      className={cx(
        'grid gap-8 p-5 transition-opacity duration-200 sm:p-9 lg:grid-cols-2 lg:gap-10',
        highlightClass(highlight),
      )}
    >
      <div className="flex min-w-0 flex-col">
        <div className="flex flex-wrap gap-2">
          <Tag tone="accent">{t('work.featured.tagOwner')}</Tag>
          <Tag>{t('work.featured.tagFlow')}</Tag>
        </div>
        <h3
          id="case-feedback-engine"
          className="mt-5 text-[21px] leading-[1.2] font-semibold tracking-[-0.02em] text-text sm:text-[30px]"
        >
          {t('work.featured.title')}
        </h3>
        <p className="mt-4 text-body text-text-2">
          {t('work.featured.outcome', {
            responses: format(FEATURED_CASE.responses),
            satisfaction: `${format(FEATURED_CASE.satisfaction, 1)}%`,
          })}
        </p>
        <p className="mt-2 text-body text-muted">
          <span className="sm:hidden">{t('work.featured.bodyShort')}</span>
          <span className="hidden sm:inline">{t('work.featured.body')}</span>
        </p>
        <ul className="mt-6 hidden flex-wrap gap-2 sm:flex" translate="no">
          {FEATURED_CASE.chips.map((chip) => (
            <li key={chip}>
              <Chip>{chip}</Chip>
            </li>
          ))}
        </ul>
        {/* Phones (04-mobile.png): one mono line instead of the stat cards. */}
        <p className="eyebrow mt-4 text-text-2 sm:hidden">
          <span className="tabular">{format(FEATURED_CASE.responses)}</span>{' '}
          {t('work.featured.responsesShort')} ·{' '}
          <span className="tabular text-accent">{format(FEATURED_CASE.satisfaction, 1)}%</span>
        </p>
        <Link
          to={`/work/${FEATURED_CASE.slug}`}
          className="group/link relative mt-6 inline-flex w-fit items-center gap-1.5 rounded-sm text-[15px] text-accent before:absolute before:inset-x-0 before:-bottom-2.5 before:h-11 before:content-[''] lg:mt-auto lg:pt-6"
        >
          {t('work.featured.read')}
          <ArrowRight
            aria-hidden="true"
            size={15}
            className="transition-transform duration-[140ms] ease-ui pointer-fine:group-hover/link:translate-x-[3px]"
          />
        </Link>
      </div>

      <div className="hidden min-w-0 flex-col gap-3 sm:flex">
        {/* Illustrative pseudo-code: the eligibility rules, not production code. */}
        <pre
          tabIndex={0}
          translate="no"
          className="hidden overflow-x-auto rounded-md border border-line bg-bg px-5 py-4 font-mono text-[12.5px] leading-[2.2] text-text-2 sm:block"
        >
          <code>
            <span className="text-dim">{'// eligibility guardrails, evaluated per trigger'}</span>
            {'\n'}
            <span className="text-info">task.completed</span>
            {' → eligible?\n'}
            <span className="text-dim">├ </span>
            {'max 1 survey per session\n'}
            <span className="text-dim">├ </span>
            {'90-day cooldown per module\n'}
            <span className="text-dim">├ </span>
            {'exclude brand-new orgs\n'}
            <span className="text-dim">└ </span>
            {'kill switch (single flag, instant rollback)\n'}
            <span className="text-accent">→ show survey</span>
            <span className="text-dim">{' · emit open / click / complete / close'}</span>
          </code>
        </pre>
        <dl className="grid grid-cols-2 gap-3">
          <div className="flex flex-col-reverse rounded-md border border-line bg-bg px-4 py-4 sm:px-5">
            <dt className="mt-1.5 text-small text-muted">{t('work.featured.responses')}</dt>
            <dd className="tabular text-[24px] leading-none font-medium tracking-[-0.02em] text-text sm:text-[28px]">
              {format(FEATURED_CASE.responses)}
            </dd>
          </div>
          {/* dl > div > dt + dd only (axe: definition-list); visual order via `order`. */}
          <div className="flex flex-col rounded-md border border-line bg-bg px-4 py-4 sm:px-5">
            <dt className="order-2 mt-1.5 text-small text-muted">
              {t('work.featured.satisfaction')}
              <SatisfactionBar value={FEATURED_CASE.satisfaction} />
            </dt>
            <dd className="tabular order-1 text-[24px] leading-none font-medium tracking-[-0.02em] text-accent sm:text-[28px]">
              {format(FEATURED_CASE.satisfaction, 1)}%
            </dd>
          </div>
        </dl>
      </div>
    </Card>
  );
}

/** 4px bar that fills to the satisfaction figure when it enters the viewport (CSS only). */
function SatisfactionBar({ value }: { value: number }) {
  const { ref, state } = useRevealOnce<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-line">
      <div
        data-fill={state}
        className="fill-bar h-full origin-left rounded-full bg-accent"
        style={{ width: `${String(value)}%` }}
      />
    </div>
  );
}
