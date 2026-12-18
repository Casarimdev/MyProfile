import { useSyncExternalStore } from 'react';
import { detectView, readStoredView, storeView, type View } from './view-as';

/*
 * "View as" is shared state: the hero's switcher and the ⌘K palette both change it.
 * Initial value from ?view= or localStorage; every change is stored and mirrored into
 * ?view= when the URL already carries it (so a shared link stays true).
 */
let current: View | null = null;
const listeners = new Set<() => void>();

function getView(): View {
  current ??= detectView({ search: window.location.search, stored: readStoredView() });
  return current;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setView(next: View): void {
  current = next;
  storeView(next);
  const url = new URL(window.location.href);
  if (url.searchParams.has('view')) {
    url.searchParams.set('view', next);
    window.history.replaceState(window.history.state, '', url);
  }
  listeners.forEach((listener) => {
    listener();
  });
}

/** Test helper: forget the cached value so the next read detects it again. */
export function resetViewForTests(): void {
  current = null;
}

export function useViewAs() {
  const view = useSyncExternalStore(subscribe, getView);
  return { view, setView };
}
