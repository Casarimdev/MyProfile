import { useCallback, useState } from 'react';
import { detectView, readStoredView, storeView, type View } from './view-as';

/**
 * "View as" state: initial value from ?view= or localStorage; every change is stored
 * and mirrored into ?view= when the URL already carries it (so a shared link stays true).
 */
export function useViewAs() {
  const [view, setViewState] = useState<View>(() =>
    detectView({ search: window.location.search, stored: readStoredView() }),
  );

  const setView = useCallback((next: View) => {
    setViewState(next);
    storeView(next);
    const url = new URL(window.location.href);
    if (url.searchParams.has('view')) {
      url.searchParams.set('view', next);
      window.history.replaceState(window.history.state, '', url);
    }
  }, []);

  return { view, setView };
}
