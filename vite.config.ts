import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves the site under /MyProfile/ (keeps the current public URL).
export default defineConfig({
  base: '/MyProfile/',
  plugins: [react(), tailwindcss()],
});
