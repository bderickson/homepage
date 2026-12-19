import { defineConfig, type Plugin } from 'vitest/config';
import { content } from './src/content';
import { injectContent } from './src/inject';

// Renders src/content.ts into each page's markers at build and dev time, so the site ships no JS.
// Vite restarts the dev server when a config dependency (content.ts, render.ts, inject.ts) changes.
function injectContentPlugin(): Plugin {
  return {
    name: 'inject-content',
    transformIndexHtml: (html) => injectContent(html, content),
  };
}

export default defineConfig({
  plugins: [injectContentPlugin()],
  server: { port: 5175 },
  // One entry per page; work/index.html is served at /work/.
  build: { rollupOptions: { input: { main: 'index.html', work: 'work/index.html' } } },
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
