import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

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

// GitHub Pages serves the site under /MyProfile/ (keeps the current public URL).
export default defineConfig({
  base: '/MyProfile/',
  plugins: [react(), tailwindcss(), spaFallback()],
});
