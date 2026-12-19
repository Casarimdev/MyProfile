import { Fragment, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '../../components/Card';
import { AGORYN, ELOAH } from '../../content/projects';
import { cx } from '../../lib/cx';
import { highlightClass, useHighlight } from '../stack/highlight-context';
import { ExternalLink } from './FeaturedProject';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/** Media on top (240px at desktop), text below (01-main.png). */
function ProjectCard({
  id,
  media,
  eyebrow,
  eyebrowTone = 'dim',
  title,
  body,
  stackLine,
  tech,
  link,
}: {
  id: string;
  media: ReactNode;
  eyebrow: string;
  eyebrowTone?: 'dim' | 'accent';
  title: string;
  body: string;
  stackLine: string;
  tech: Parameters<typeof useHighlight>[0];
  /** Optional external link under the stack line. */
  link?: { href: string; label: string };
}) {
  const highlight = useHighlight(tech);
  return (
    <Card
      as="article"
      aria-labelledby={id}
      className={cx(
        'flex h-full flex-col overflow-hidden transition-opacity duration-200',
        highlightClass(highlight),
      )}
    >
      <div className="relative aspect-[590/240] border-b border-line bg-bg">{media}</div>
      <div className="flex flex-1 flex-col p-6">
        <p className={cx('eyebrow', eyebrowTone === 'accent' ? 'text-accent' : 'text-dim')}>
          {eyebrow}
        </p>
        <h3
          id={id}
          translate="no"
          className="mt-3 text-[21px] leading-[1.25] font-semibold tracking-[-0.015em] text-text"
        >
          {title}
        </h3>
        <p className="mt-3 text-[15px] leading-[1.55] text-muted">{body}</p>
        <p translate="no" className="eyebrow mt-auto pt-4 text-text-2">
          {stackLine}
        </p>
        {link && (
          <p className="mt-3 text-[15px]">
            <ExternalLink href={link.href} tone="accent">
              {link.label}
            </ExternalLink>
          </p>
        )}
      </div>
    </Card>
  );
}

export function EloahCard() {
  const { t } = useTranslation();
  return (
    <ProjectCard
      id="project-eloah"
      eyebrow={t('projects.eloah.eyebrow')}
      title="Eloah Moreira · Arquitetura"
      body={t('projects.eloah.body')}
      stackLine={ELOAH.stackLine}
      tech={ELOAH.tech}
      link={{ href: ELOAH.live, label: t('projects.eloah.live') }}
      media={
        <img
          src={asset(ELOAH.image.src)}
          srcSet={`${asset(ELOAH.image.small)} 600w, ${asset(ELOAH.image.src)} 1200w`}
          sizes="(min-width: 1024px) 592px, 100vw"
          width={ELOAH.image.width}
          height={ELOAH.image.height}
          loading="lazy"
          decoding="async"
          alt={t('projects.eloah.alt')}
          className="absolute inset-0 size-full object-cover"
        />
      }
    />
  );
}

export function AgorynCard() {
  const { t } = useTranslation();
  return (
    <ProjectCard
      id="project-agoryn"
      eyebrow={t('projects.agoryn.eyebrow')}
      eyebrowTone="accent"
      title="Agoryn"
      body={t('projects.agoryn.body')}
      stackLine={t('projects.agoryn.stackLine')}
      tech={AGORYN.tech}
      media={
        // Private repo, no screenshots: a pipeline sketch of what the platform connects.
        <div className="absolute inset-0 grid place-items-center px-4">
          <ol
            aria-label={t('projects.agoryn.pipeline')}
            translate="no"
            className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3"
          >
            {AGORYN.pipeline.map((step, i) => (
              <Fragment key={step}>
                {i > 0 && (
                  <li aria-hidden="true" className="eyebrow text-dim">
                    →
                  </li>
                )}
                <li
                  className={cx(
                    'eyebrow flex h-9 items-center rounded-sm border px-3',
                    step === AGORYN.highlight
                      ? 'border-accent text-accent'
                      : 'border-line-strong text-muted',
                  )}
                >
                  {step}
                </li>
              </Fragment>
            ))}
          </ol>
        </div>
      }
    />
  );
}
