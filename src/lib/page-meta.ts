/**
 * <head> metadata for the current page: <title>, meta description, Open Graph and canonical.
 * The build writes the same tags into each case's static HTML (vite.config.ts); this keeps them
 * true after JavaScript runs, on client-side navigation and when the language changes.
 */
export const SITE_URL = 'https://casarimdev.github.io/MyProfile/';

type Copy = { title: string; description: string };
/** A page's own metadata; `path` is relative to the site root, e.g. "work/cross-org/". */
export type PageMeta = Copy & { path: string };

let defaults: Copy | null = null;
let override: PageMeta | null = null;

function setAttr(selector: string, attr: string, value: string): void {
  document.querySelector(selector)?.setAttribute(attr, value);
}

function write({ title, description }: Copy, path: string, type: 'website' | 'article'): void {
  const url = `${SITE_URL}${path}`;
  document.title = title;
  setAttr('meta[name="description"]', 'content', description);
  setAttr('meta[property="og:title"]', 'content', title);
  setAttr('meta[property="og:description"]', 'content', description);
  setAttr('meta[property="og:url"]', 'content', url);
  setAttr('meta[property="og:type"]', 'content', type);
  setAttr('link[rel="canonical"]', 'href', url);
}

function render(): void {
  if (override) write(override, override.path, 'article');
  else if (defaults) write(defaults, '', 'website');
}

/** Site-wide copy in the active language (called on every language change). */
export function setDefaultMeta(copy: Copy): void {
  defaults = copy;
  render();
}

/** A page sets its own metadata on mount and passes null on unmount to restore the defaults. */
export function setPageMeta(meta: PageMeta | null): void {
  override = meta;
  render();
}
