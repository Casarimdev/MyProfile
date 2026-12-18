import { useEffect } from 'react';
import { useLocation } from 'react-router';

/** New route without a #hash starts at the top (the declarative router has no ScrollRestoration). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
