import { defineConfig, type Plugin } from 'vitest/config';
import { content } from './src/content';
import { renderBody, renderHead } from './src/render';

// Renders src/content.ts into index.html at build and dev time, so the page ships no JS.
// Vite restarts the dev server when a config dependency (content.ts, render.ts) changes.
function injectContent(): Plugin {
  return {
    name: 'inject-content',
    transformIndexHtml(html) {
      return html.replace('<!--head-->', renderHead(content)).replace('<!--body-->', renderBody(content));
    },
  };
}

export default defineConfig({
  plugins: [injectContent()],
  server: { port: 5175 },
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
