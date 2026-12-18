import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { ContactSection } from '../../features/contact/ContactSection';
import { ExperienceSection } from '../../features/experience/ExperienceSection';
import { Hero } from '../../features/hero/Hero';
import { ImpactStrip } from '../../features/impact/ImpactStrip';
import { Principles } from '../../features/principles/Principles';
import { ProjectsSection } from '../../features/projects/ProjectsSection';
import { HighlightProvider } from '../../features/stack/HighlightProvider';
import { StackSection } from '../../features/stack/StackSection';
import { WorkSection } from '../../features/work/WorkSection';

/** Home, in the order of 01-main.png. */
export function HomePage() {
  const { hash } = useLocation();

  // Arriving from another route with /#section: jump to it once the page has rendered.
  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <HighlightProvider>
      <Hero />
      <ImpactStrip />
      <WorkSection />
      <ProjectsSection />
      <ExperienceSection />
      <StackSection />
      <Principles />
      <ContactSection />
    </HighlightProvider>
  );
}
