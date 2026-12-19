import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '../../components/Card';
import { Tag } from '../../components/Tag';
import { FUTFUTURE } from '../../content/projects';
import { cx } from '../../lib/cx';
import { highlightClass, useHighlight } from '../stack/highlight-context';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** FUTFuture, the featured independent build (01-main.png; 04-mobile.png puts the image first). */
export function FeaturedProject() {
  const { t } = useTranslation();
  const highlight = useHighlight(FUTFUTURE.tech);
  const bullets = ['bullet1', 'bullet2', 'bullet3', 'bullet4'] as const;
  const liveNoteId = useId();

  return (
    <Card
      as="article"
      size="lg"
      aria-labelledby="project-futfuture"
      className={cx(
        'grid overflow-hidden transition-opacity duration-200 lg:grid-cols-2',
        highlightClass(highlight),
      )}
    >
      <div className="order-2 flex min-w-0 flex-col p-5 sm:p-9 lg:order-1 lg:border-r lg:border-line">
        <div className="hidden flex-wrap gap-2 sm:flex">
          <Tag tone="accent">{t('projects.futfuture.tagType')}</Tag>
          <Tag>{t('projects.futfuture.tagLive')}</Tag>
        </div>
        <h3
          id="project-futfuture"
          translate="no"
          className="text-[24px] leading-[1.15] font-semibold tracking-[-0.02em] text-text sm:mt-6 sm:text-[30px]"
        >
          FUTFuture
        </h3>
        <p className="mt-3 text-body text-muted sm:mt-5 sm:text-[17px] sm:leading-[1.5]">
          <span className="sm:hidden">{t('projects.futfuture.bodyShort')}</span>
          <span className="hidden sm:inline">{t('projects.futfuture.body')}</span>
        </p>
        <ul className="mt-6 hidden flex-col gap-2 sm:flex">
          {bullets.map((key) => (
            <li key={key} className="flex gap-2 text-[15px] leading-[1.5] text-text-2">
              <ArrowRight aria-hidden="true" size={15} className="mt-[3px] shrink-0 text-dim" />
              {t(`projects.futfuture.${key}`)}
            </li>
          ))}
        </ul>
        <p translate="no" className="eyebrow mt-4 text-dim sm:mt-6">
          {FUTFUTURE.stackLine}
        </p>
        <p className="mt-5 flex flex-wrap items-center gap-x-6 text-[15px] sm:mt-6">
          <ExternalLink href={FUTFUTURE.live} tone="accent" describedBy={liveNoteId}>
            {t('projects.futfuture.live')}
          </ExternalLink>
          <ExternalLink href={FUTFUTURE.source}>{t('projects.futfuture.source')}</ExternalLink>
          <span id={liveNoteId} className="text-small text-dim">
            {t('projects.futfuture.liveNote')}
          </span>
        </p>
      </div>

      <div className="order-1 bg-bg pt-5 pl-5 sm:pt-6 sm:pl-6 lg:order-2 lg:py-6">
        <img
          src={asset(FUTFUTURE.image.src)}
          srcSet={`${asset(FUTFUTURE.image.small)} 540w, ${asset(FUTFUTURE.image.src)} 1080w`}
          sizes="(min-width: 1024px) 576px, 100vw"
          width={FUTFUTURE.image.width}
          height={FUTFUTURE.image.height}
          loading="lazy"
          decoding="async"
          alt={t('projects.futfuture.alt')}
          className="aspect-[4/3] h-auto w-full rounded-tl-md border-t border-l border-line object-cover object-left-top lg:aspect-auto lg:h-full lg:rounded-l-md lg:border-b"
        />
      </div>
    </Card>
  );
}

export function ExternalLink({
  href,
  children,
  tone = 'text',
  describedBy,
}: {
  href: string;
  children: string;
  tone?: 'text' | 'accent';
  /** Id of a visible note that adds context (e.g. a slow first load). */
  describedBy?: string;
}) {
  const { t } = useTranslation();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-describedby={describedBy}
      className={cx(
        'group/ext inline-flex min-h-11 items-center gap-1 underline-offset-4 pointer-fine:hover:underline',
        tone === 'accent' ? 'text-accent' : 'text-text',
      )}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        size={15}
        className="transition-transform duration-[140ms] ease-ui pointer-fine:group-hover/ext:translate-x-px pointer-fine:group-hover/ext:-translate-y-px"
      />
      <span className="sr-only"> {t('contact.newTab')}</span>
    </a>
  );
}
