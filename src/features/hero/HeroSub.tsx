import { useTranslation } from 'react-i18next';
import { cx } from '../../lib/cx';
import { VIEWS, type View } from './view-as';

/**
 * The three sub-lines share one grid cell, so the block is as tall as the longest one and
 * switching never shifts the CTAs below. Crossfade in CSS: opacity and visibility transition
 * together (visibility flips at the end of a fade-out), so it also works before any JS motion
 * loads, and hidden lines stay out of the accessibility tree.
 */
export function HeroSub({ view }: { view: View }) {
  const { t } = useTranslation();
  return (
    <div className="grid max-w-[500px]">
      {VIEWS.map((v) => {
        const active = v === view;
        return (
          <p
            key={v}
            data-view={v}
            className={cx(
              'col-start-1 row-start-1 text-body text-muted sm:text-lede',
              'transition-[opacity,visibility] duration-[220ms] ease-ui',
              active ? 'visible opacity-100' : 'invisible opacity-0',
            )}
          >
            {v === 'recruiter' ? (
              <>
                <span className="sm:hidden">{t('hero.sub.recruiterShort')}</span>
                <span className="hidden sm:inline">{t('hero.sub.recruiter')}</span>
              </>
            ) : (
              t(`hero.sub.${v}`)
            )}
          </p>
        );
      })}
    </div>
  );
}
