import { useTranslation } from 'react-i18next';
import { Reveal } from '../../components/Reveal';
import { SectionHeader } from '../../components/SectionHeader';
import { SHOW_AGORYN } from '../../content/projects';
import { ArchiveList } from './ArchiveList';
import { FeaturedProject } from './FeaturedProject';
import { AgorynCard, EloahCard } from './ProjectCards';

/** 02 · Independent builds. */
export function ProjectsSection() {
  const { t } = useTranslation();
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="container-page py-6 sm:py-16"
    >
      <Reveal>
        <SectionHeader
          titleId="projects-title"
          eyebrow={t('sections.projects.eyebrow')}
          title={t('sections.projects.title')}
        />
      </Reveal>
      <Reveal className="mt-8 sm:mt-10">
        <FeaturedProject />
      </Reveal>
      <ul className="mt-4 grid gap-4 sm:mt-10 md:grid-cols-2">
        <Reveal as="li">
          <EloahCard />
        </Reveal>
        {SHOW_AGORYN && (
          <Reveal as="li" index={1}>
            <AgorynCard />
          </Reveal>
        )}
      </ul>
      <Reveal>
        <ArchiveList />
      </Reveal>
    </section>
  );
}
