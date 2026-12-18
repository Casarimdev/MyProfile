import { useTranslation } from 'react-i18next';
import { Card } from '../../components/Card';
import { ChipButton } from '../../components/Chip';
import { Reveal } from '../../components/Reveal';
import { SectionHeader } from '../../components/SectionHeader';
import { STACK } from '../../content/stack';
import { TECH, type TechId } from '../../content/tech';
import { usageCount, useHighlightApi } from './highlight-context';

/** 04 · Stack. Hover or focus a chip: the work that used it stays lit, the rest dims. */
export function StackSection() {
  const { t } = useTranslation();
  const { active, setActive } = useHighlightApi();

  const enter = (tech: TechId) => () => {
    setActive(tech);
  };
  const leave = () => {
    setActive(null);
  };

  return (
    <section id="stack" aria-labelledby="stack-title" className="container-page py-6 sm:py-16">
      <Reveal>
        <SectionHeader
          titleId="stack-title"
          eyebrow={t('sections.stack.eyebrow')}
          title={t('sections.stack.title')}
          note={
            // Doubles as a live status line while a tool is active.
            <span aria-live="polite" className="hidden sm:inline">
              {active
                ? t('stack.usedIn', { tool: TECH[active], count: usageCount(active) })
                : t('stack.note')}
            </span>
          }
        />
      </Reveal>

      <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {STACK.map((group, i) => (
          <Reveal as="li" key={group.id} index={i % 3}>
            <Card className="h-full p-6">
              <h3 className="eyebrow font-normal text-dim">{t(`stack.groups.${group.id}`)}</h3>
              <ul
                className="mt-4 flex flex-wrap gap-2 pointer-coarse:gap-y-3"
                translate="no"
                onMouseLeave={leave}
              >
                {group.tech.map((tech) => (
                  <li key={tech}>
                    <ChipButton
                      active={active === tech}
                      aria-pressed={active === tech}
                      onMouseEnter={enter(tech)}
                      onFocus={enter(tech)}
                      onBlur={leave}
                      onClick={() => {
                        setActive(active === tech ? null : tech);
                      }}
                    >
                      {TECH[tech]}
                    </ChipButton>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
