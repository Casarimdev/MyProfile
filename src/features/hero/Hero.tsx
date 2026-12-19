import { ArrowRight } from 'lucide-react';
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/Button';
import { cvHref } from '../../content/contact';
import { cx } from '../../lib/cx';
import { useLanguage } from '../i18n/useLanguage';
import { EmailChip } from './EmailChip';
import { HeroSub } from './HeroSub';
import { OrgGraph } from './OrgGraph';
import { RoleSwitcher } from './RoleSwitcher';
import { useGraphOperation } from './useGraphOperation';
import { useViewAs } from './useViewAs';

/** Hero, 01-main.png (desktop) and 04-mobile.png (phone). */
export function Hero() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const { view, setView } = useViewAs();
  const [graphOpen, setGraphOpen] = useState(false);
  const graph = useGraphOperation();
  const graphId = useId();

  return (
    <section
      aria-labelledby="hero-title"
      className="container-page grid gap-12 pt-[38px] pb-14 sm:pt-[92px] lg:grid-cols-2 lg:items-center lg:gap-12 lg:pb-[73px] xl:grid-cols-[minmax(0,1fr)_572px] xl:gap-[68px]"
    >
      <div className="min-w-0">
        <p className="eyebrow flex items-center gap-2.5 text-muted">
          <span aria-hidden="true" className="pulse-dot" />
          {t('hero.eyebrow')}
        </p>

        <h1
          id="hero-title"
          className="mt-7 max-w-[560px] text-h1-m text-text sm:mt-9 sm:text-h1 lg:text-[clamp(44px,calc(5.36vw-7px),60px)] xl:text-h1"
        >
          {t('hero.title')}
        </h1>

        <div className="mt-5 sm:mt-6">
          <HeroSub view={view} />
        </div>

        <RoleSwitcher value={view} onChange={setView} className="mt-6 sm:mt-7" />

        {/* MobileBar steps aside while these are on screen, so it never covers them. */}
        <div
          data-hero-ctas
          className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <Button href="#work" size="lg" trailingIcon={<ArrowRight size={16} />}>
            {t('hero.cta.work')}
          </Button>
          <Button href={cvHref(lang)} download variant="secondary" size="lg">
            {t('hero.cta.cv')}
          </Button>
          <EmailChip className="hidden sm:inline-flex" />
        </div>

        {/* Phones and tablets: the graph sits behind a toggle (docs/PROMPT.md). */}
        <button
          type="button"
          aria-expanded={graphOpen}
          aria-controls={graphId}
          onClick={() => {
            setGraphOpen((open) => !open);
          }}
          className="eyebrow mt-5 inline-flex h-11 items-center gap-2 text-muted transition-colors duration-[140ms] pointer-fine:hover:text-text lg:hidden"
        >
          <span aria-hidden="true" className="text-accent">
            {graphOpen ? '−' : '+'}
          </span>
          {graphOpen ? t('hero.graph.hide') : t('hero.graph.show')}
        </button>
      </div>

      <div id={graphId} className={cx('min-w-0', graphOpen ? 'block' : 'hidden', 'lg:block')}>
        <OrgGraph controller={graph} />
      </div>
    </section>
  );
}
