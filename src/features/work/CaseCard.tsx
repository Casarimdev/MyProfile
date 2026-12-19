import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { Card, stretchedLink } from '../../components/Card';
import type { CaseEntry } from '../../content/cases';
import { cx } from '../../lib/cx';
import { highlightClass, useHighlight } from '../stack/highlight-context';

/** Grid card for cases 02–07; the whole card links to /work/:slug. */
export function CaseCard({ entry }: { entry: CaseEntry }) {
  const { t } = useTranslation();
  const highlight = useHighlight(entry.tech);
  const titleId = `case-${entry.slug}`;

  return (
    <Card
      as="article"
      interactive
      aria-labelledby={titleId}
      className={cx('flex h-full flex-col p-[26px] transition-opacity', highlightClass(highlight))}
    >
      <p className="eyebrow text-dim">
        <span className="tabular">{entry.number}</span> · {t(`work.cases.${entry.slug}.eyebrow`)}
      </p>
      <h3
        id={titleId}
        className="mt-3 text-[21px] leading-[1.25] font-semibold tracking-[-0.015em] text-text"
      >
        <Link to={`/work/${entry.slug}`} className={stretchedLink}>
          {t(`work.cases.${entry.slug}.title`)}
        </Link>
      </h3>
      <p className="mt-3 text-[15px] leading-[1.55] text-text-2">
        {t(`work.cases.${entry.slug}.outcome`)}
      </p>
      <p className="mt-2 text-[15px] leading-[1.55] text-muted">
        {t(`work.cases.${entry.slug}.body`)}
      </p>
      <p translate="no" className="eyebrow mt-auto pt-5 text-text-2">
        {entry.stackLine}
      </p>
    </Card>
  );
}

/** Phone row (04-mobile.png): title and an arrow, the whole row is the link. */
export function CaseRow({ entry }: { entry: CaseEntry }) {
  const { t } = useTranslation();
  return (
    <Link
      to={`/work/${entry.slug}`}
      className="group/row flex min-h-[72px] items-center justify-between gap-4 border-b border-line px-1 text-body text-text"
    >
      {t(`work.cases.${entry.slug}.title`)}
      <ArrowRight
        aria-hidden="true"
        size={16}
        className="shrink-0 text-dim transition-transform duration-[140ms] group-active/row:translate-x-[3px]"
      />
    </Link>
  );
}
