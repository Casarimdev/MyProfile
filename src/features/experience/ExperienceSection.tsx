import { useReducedMotion, useScroll, useSpring } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal';
import { EXPERIENCE, type ExperienceEntry } from '../../content/experience';
import { cx } from '../../lib/cx';
import { highlightClass, useHighlight } from '../stack/highlight-context';

/** 03 · Experience: football story + education on the left, timeline on the right. */
export function ExperienceSection() {
  const { t } = useTranslation();
  const list = useRef<HTMLOListElement>(null);
  // The accent line "draws" down the timeline as it scrolls through the viewport.
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 80%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  // Reduced motion: no scroll-linked drawing, the plain line stays.
  const reduced = useReducedMotion() ?? false;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="container-page grid gap-10 py-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_572px] lg:gap-[68px]"
    >
      <Reveal className="min-w-0">
        <p className="eyebrow text-accent">{t('sections.experience.eyebrow')}</p>
        <h2 id="experience-title" className="mt-3 text-h2-m text-text sm:text-h2">
          {t('sections.experience.title')}
        </h2>
        <p className="mt-6 max-w-[560px] text-body text-muted">{t('experience.story')}</p>
        <p className="mt-4 max-w-[560px] text-[15px] text-muted">{t('experience.education')}</p>
      </Reveal>

      <div className="relative min-w-0">
        <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-px bg-line" />
        {!reduced && (
          <m.span
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-accent"
            style={{ scaleY }}
          />
        )}
        <ol ref={list} className="border-b border-line">
          {EXPERIENCE.map((entry, i) => (
            <TimelineItem key={entry.id} entry={entry} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineItem({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const { t } = useTranslation();
  const highlight = useHighlight(entry.tech);
  const years = entry.to
    ? `${entry.from} – ${entry.to === 'now' ? t('experience.now') : entry.to}`
    : entry.from;

  return (
    <Reveal as="li" index={index} className="border-t border-line">
      <div
        className={cx(
          'grid gap-2 py-6 pl-5 transition-opacity duration-200 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-0 sm:pl-0',
          highlightClass(highlight),
        )}
      >
        <p className="eyebrow tabular pt-1 text-dim sm:pl-5">{years}</p>
        <div className="min-w-0">
          <h3 className="text-[16px] leading-[1.4] font-semibold text-text">
            {t(`experience.items.${entry.id}.title`)}
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">
            {t(`experience.items.${entry.id}.body`)}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
