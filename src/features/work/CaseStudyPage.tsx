import { ArrowLeft, ArrowRight } from 'lucide-react';
import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';
import { NotFoundPage } from '../../app/pages/NotFoundPage';
import { Card, stretchedLink } from '../../components/Card';
import { CASE_STUDIES, isCaseSlug, neighbours, type DemoId } from '../../content/case-studies';
import type { CaseSlug } from '../../content/cases';
import { setPageMeta } from '../../lib/page-meta';

/** Each demo is its own chunk: a case page only downloads the demo it shows. */
const DEMOS: Record<DemoId, ComponentType> = {
  'cross-org': lazy(() => import('./demos/CrossOrgDemo')),
  'split-merge': lazy(() => import('./demos/SplitMergeDemo')),
  'feedback-engine': lazy(() => import('./demos/FeedbackDemo')),
  'n-plus-one': lazy(() => import('./demos/NPlusOneDemo')),
};

const FACTS = ['role', 'stack', 'target', 'rollout'] as const;
const DECISIONS = ['d1', 'd2', 'd3'] as const;

/** /work/:slug, the single case-study template (02-case-study.png). */
export default function CaseStudyPage() {
  const { slug } = useParams();
  if (!isCaseSlug(slug)) return <NotFoundPage />;
  return <CaseStudy slug={slug} />;
}

function CaseStudy({ slug }: { slug: CaseSlug }) {
  const { t } = useTranslation();
  const study = CASE_STUDIES[slug];
  const { index, total, next } = neighbours(slug);
  const k = `caseStudy.${slug}` as const;
  const title = t(`${k}.title`);
  const Demo = study.demo ? DEMOS[study.demo] : null;

  // Same title and summary the build writes into work/<slug>/index.html (vite.config.ts).
  const summary =
    slug === 'feedback-engine' ? t('work.featured.bodyShort') : t(`work.cases.${slug}.body`);

  useEffect(() => {
    setPageMeta({ title: `${title} · Lucas Casarim`, description: summary, path: `work/${slug}/` });
    return () => {
      setPageMeta(null);
    };
  }, [title, summary, slug]);

  return (
    <article aria-labelledby="case-title">
      <nav aria-label={t('caseStudy.ui.breadcrumb')} className="border-b border-line">
        <div className="container-page eyebrow grid h-12 grid-cols-[1fr_auto] items-center gap-4 text-muted sm:grid-cols-3">
          <Link
            to={{ pathname: '/', hash: 'work' }}
            className="group/back inline-flex min-h-11 items-center gap-1.5 justify-self-start pointer-fine:hover:text-text"
          >
            <ArrowLeft
              aria-hidden="true"
              size={13}
              className="transition-transform duration-[140ms] pointer-fine:group-hover/back:-translate-x-[3px]"
            />
            {t('caseStudy.ui.back')}
          </Link>
          <p className="hidden justify-self-center sm:block">
            <span className="tabular">
              {t('caseStudy.ui.position', {
                index: String(index).padStart(2, '0'),
                total: String(total).padStart(2, '0'),
              })}
            </span>{' '}
            · {t(`${k}.category`)}
          </p>
          <Link
            to={`/work/${next}`}
            className="group/next inline-flex min-h-11 items-center gap-1.5 justify-self-end text-right pointer-fine:hover:text-text"
          >
            {t('caseStudy.ui.next', { name: t(`caseStudy.${next}.short`) })}
            <ArrowRight
              aria-hidden="true"
              size={13}
              className="transition-transform duration-[140ms] pointer-fine:group-hover/next:translate-x-[3px]"
            />
          </Link>
        </div>
      </nav>

      <header className="container-page pt-14 pb-12 sm:pt-20">
        <p className="eyebrow text-accent" translate="no">
          {t(`${k}.eyebrow`)}
        </p>
        <h1
          id="case-title"
          className="mt-5 max-w-[900px] text-h1-m text-text [text-wrap:pretty] sm:text-h1"
        >
          {title}
        </h1>
        <p className="mt-6 max-w-[710px] text-body text-muted sm:text-lede">{t(`${k}.lede`)}</p>
        <dl className="mt-10 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((fact, i) => (
            <div
              key={fact}
              className={
                'border-b border-line py-5 lg:border-b-0 lg:pr-5 ' +
                (i > 0 ? 'lg:border-l lg:pl-5 ' : '') +
                (i % 2 === 1 ? 'sm:border-l sm:pl-5 lg:pl-5' : '')
              }
            >
              <dt className="eyebrow text-dim">{t(`caseStudy.ui.facts.${fact}`)}</dt>
              <dd className="mt-2 text-body text-text">{t(`${k}.facts.${fact}`)}</dd>
            </div>
          ))}
        </dl>
      </header>

      {Demo && (
        <section aria-labelledby="demo-title" className="container-page">
          <div className="border-t border-line py-14 sm:py-16">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-16">
              <div>
                <p className="eyebrow text-accent">{t('caseStudy.ui.tryIt')}</p>
                <h2
                  id="demo-title"
                  className="mt-3 text-[28px] leading-[1.15] font-semibold tracking-[-0.025em] text-text sm:text-[34px]"
                >
                  {t(`caseStudy.${study.demo ?? 'cross-org'}.demoTitle`)}
                </h2>
              </div>
              <p className="text-[15px] text-muted lg:justify-self-end">
                {t(`caseStudy.${study.demo ?? 'cross-org'}.demoNote`)}
              </p>
            </div>
            <div className="mt-8">
              <Suspense
                fallback={<div className="h-[396px] rounded-lg border border-line bg-surface" />}
              >
                <Demo />
              </Suspense>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="decisions-title" className="container-page">
        <div className="border-t border-line py-14 sm:py-16">
          <h2 id="decisions-title" className="eyebrow font-normal text-accent">
            {t('caseStudy.ui.decisions')}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {DECISIONS.map((d) => (
              <li key={d}>
                <Card className="h-full p-6">
                  <h3 className="text-[19px] leading-[1.3] font-semibold tracking-[-0.01em] text-text">
                    {t(`${k}.decisions.${d}.title`)}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-muted">
                    {t(`${k}.decisions.${d}.body`)}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
          <figure className="mt-4">
            <pre
              tabIndex={0}
              translate="no"
              className="overflow-x-auto rounded-lg border border-line-strong bg-surface px-5 py-5 font-mono text-[13px] leading-[1.75] text-text-2"
            >
              <code>{study.snippet.code}</code>
            </pre>
            <figcaption className="sr-only">{t('caseStudy.ui.snippet')}</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="risk-title" className="container-page">
        <div className="grid grid-cols-1 gap-8 border-t border-line pt-14 pb-24 sm:pt-16 lg:grid-cols-2 lg:gap-10">
          <div>
            <h2 id="risk-title" className="eyebrow font-normal text-accent">
              {t('caseStudy.ui.risk')}
            </h2>
            <p className="mt-4 text-body text-text-2 sm:text-[17px] sm:leading-[1.55]">
              {t(`${k}.risk`)}
            </p>
          </div>
          <Card interactive className="self-start p-7">
            <p className="eyebrow text-dim">{t('caseStudy.ui.nextCase')}</p>
            <p className="mt-6 text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-text sm:text-[28px]">
              <Link
                to={`/work/${next}`}
                className={`${stretchedLink} inline-flex items-center gap-2`}
              >
                {next === 'feedback-engine'
                  ? t('work.featured.title')
                  : t(`work.cases.${next}.title`)}
                <ArrowRight aria-hidden="true" size={24} />
              </Link>
            </p>
          </Card>
        </div>
      </section>
    </article>
  );
}
