import { ArrowRight } from 'lucide-react';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal';
import { SectionHeader } from '../../components/SectionHeader';
import { CASES } from '../../content/cases';
import { CaseCard, CaseRow } from './CaseCard';
import { FeaturedCase } from './FeaturedCase';

const MOBILE_VISIBLE = 3;

/** 01 · Selected work (Uber). */
export function WorkSection() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const moreId = useId();
  const hidden = CASES.length - MOBILE_VISIBLE;

  return (
    <section id="work" aria-labelledby="work-title" className="container-page py-16 sm:py-[64px]">
      <Reveal>
        <SectionHeader
          titleId="work-title"
          eyebrow={t('sections.work.eyebrow')}
          title={
            <>
              <span className="sm:hidden">{t('sections.work.titleShort')}</span>
              <span className="hidden sm:inline">{t('sections.work.title')}</span>
            </>
          }
          note={<span className="hidden sm:inline">{t('work.note')}</span>}
        />
      </Reveal>

      <Reveal className="mt-8 sm:mt-12">
        <FeaturedCase />
      </Reveal>

      {/* Tablet and desktop: card grid */}
      <ul className="mt-4 hidden gap-4 sm:mt-10 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {CASES.map((entry, i) => (
          <Reveal as="li" key={entry.slug} index={i % 3}>
            <CaseCard entry={entry} />
          </Reveal>
        ))}
      </ul>

      {/* Phones: three rows, the rest behind a toggle (04-mobile.png) */}
      <div className="mt-4 sm:hidden">
        <ul>
          {CASES.slice(0, MOBILE_VISIBLE).map((entry) => (
            <li key={entry.slug}>
              <CaseRow entry={entry} />
            </li>
          ))}
        </ul>
        <ul id={moreId} hidden={!expanded}>
          {CASES.slice(MOBILE_VISIBLE).map((entry) => (
            <li key={entry.slug}>
              <CaseRow entry={entry} />
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={moreId}
          onClick={() => {
            setExpanded((v) => !v);
          }}
          className="flex min-h-[72px] w-full items-center justify-between gap-4 border-b border-line px-1 text-left text-body text-text"
        >
          {expanded ? t('work.fewerCases') : t('work.moreCases', { count: hidden })}
          <ArrowRight
            aria-hidden="true"
            size={16}
            className={expanded ? '-rotate-90 text-dim' : 'rotate-90 text-dim'}
          />
        </button>
      </div>
    </section>
  );
}
