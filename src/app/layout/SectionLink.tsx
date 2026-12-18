import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import type { NavSection } from './sections';

type SectionLinkProps = {
  section: NavSection;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  'aria-current'?: 'true' | undefined;
};

/**
 * On the home page a plain #hash anchor (smoothed by Lenis); elsewhere a router link
 * back to the home section (/#work), which HomePage scrolls to on arrival.
 */
export function SectionLink({ section, children, ...rest }: SectionLinkProps) {
  const { pathname } = useLocation();
  if (pathname === '/') {
    return (
      <a href={`#${section}`} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={{ pathname: '/', hash: section }} {...rest}>
      {children}
    </Link>
  );
}
