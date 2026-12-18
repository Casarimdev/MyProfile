import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

const SITE = 'https://casarimdev.github.io/MyProfile/';

/** GitHub Pages serves 404.html for unknown paths; a copy of index.html lets the SPA route them. */
function spaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await copyFile(resolve(outDir, 'index.html'), resolve(outDir, '404.html'));
    },
  };
}

type CaseCopy = { title: string; lede: string };
type Locale = {
  caseStudy: Record<string, unknown>;
  work: { featured: { bodyShort: string }; cases: Record<string, { body: string } | undefined> };
};

function isCaseCopy(value: unknown): value is CaseCopy {
  return typeof value === 'object' && value !== null && 'title' in value && 'lede' in value;
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Swaps the content of one tag in the built HTML; fails the build if the tag is missing. */
function setTag(html: string, pattern: RegExp, value: string, label: string): string {
  if (!pattern.test(html)) throw new Error(`prerender: ${label} not found in index.html`);
  return html.replace(
    pattern,
    (_match, before: string, after: string) => `${before}${value}${after}`,
  );
}

/**
 * GitHub Pages answers unknown paths with 404.html, so deep links would be served with HTTP 404
 * (bad for SEO and link previews). Every case route gets its own work/<slug>/index.html instead:
 * the same app shell with the case's English title, description and Open Graph tags.
 */
function prerenderCaseRoutes(): Plugin {
  let outDir = 'dist';
  let root = '.';
  return {
    name: 'prerender-case-routes',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const shell = await readFile(resolve(outDir, 'index.html'), 'utf8');
      const en = JSON.parse(await readFile(resolve(root, 'src/locales/en.json'), 'utf8')) as Locale;
      for (const [slug, copy] of Object.entries(en.caseStudy)) {
        if (!isCaseCopy(copy)) continue;
        const summary =
          slug === 'feedback-engine'
            ? en.work.featured.bodyShort
            : (en.work.cases[slug]?.body ?? copy.lede);
        const title = escapeHtml(`${copy.title} · Lucas Casarim`);
        const description = escapeHtml(summary);
        const url = `${SITE}work/${slug}/`;
        let html = shell;
        html = setTag(html, /(<title>)[^<]*(<\/title>)/, title, 'title');
        html = setTag(
          html,
          /(<meta\s+name="description"\s+content=")[^"]*(")/,
          description,
          'description',
        );
        html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, title, 'og:title');
        html = setTag(
          html,
          /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
          description,
          'og:description',
        );
        html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, url, 'og:url');
        html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, url, 'canonical');
        html = html.replace(
          '<meta property="og:type" content="website" />',
          '<meta property="og:type" content="article" />',
        );
        const dir = resolve(outDir, 'work', slug);
        await mkdir(dir, { recursive: true });
        await writeFile(resolve(dir, 'index.html'), html);
      }
    },
  };
}

// GitHub Pages serves the site under /MyProfile/ (keeps the current public URL).
export default defineConfig({
  base: '/MyProfile/',
  plugins: [react(), tailwindcss(), spaFallback(), prerenderCaseRoutes()],
});
