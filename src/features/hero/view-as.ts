export const VIEWS = ['recruiter', 'engineer', 'client'] as const;
export type View = (typeof VIEWS)[number];

export const DEFAULT_VIEW: View = 'recruiter';
export const VIEW_STORAGE_KEY = 'lc.view';

export function isView(value: unknown): value is View {
  return typeof value === 'string' && (VIEWS as readonly string[]).includes(value);
}

/** ?view= wins over the stored choice; anything unknown falls back to recruiter. */
export function detectView({ search, stored }: { search: string; stored: string | null }): View {
  const fromQuery = new URLSearchParams(search).get('view')?.toLowerCase();
  if (isView(fromQuery)) return fromQuery;
  if (isView(stored)) return stored;
  return DEFAULT_VIEW;
}

export function readStoredView(): string | null {
  try {
    return window.localStorage.getItem(VIEW_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function storeView(view: View): void {
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
}
