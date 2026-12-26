import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Link previews need a full address for the picture. Vercel fills this in by itself; anywhere else, build with SITE_URL=https://...
const site = process.env.SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '.');

export default defineConfig({
  // relative paths, so the build runs from any folder or host
  base: './',
  // notes to self in the HTML stay out of the published page
  plugins: [{ name: 'publish', apply: 'build', transformIndexHtml: { order: 'post', handler: (html) => html.replace(/\s*<!--[\s\S]*?-->/g, '').replace('content="./og.jpg"', `content="${site.replace(/\/$/, '')}/og.jpg"`) } }],
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        quick: resolve(import.meta.dirname, 'quick/index.html'),
      },
    },
  },
  server: { port: 5190, strictPort: true },
  preview: { port: 5191, strictPort: true },
});
