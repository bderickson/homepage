import { describe, expect, it } from 'vitest';
import { content } from '../src/content';
import { injectContent } from '../src/inject';

const shell = '<head><!--head--></head><body><!--body--></body>|<head><!--work-head--></head><body><!--work-body--></body>';

describe('injectContent', () => {
  it('fills every page marker', () => {
    const html = injectContent(shell, content);
    expect(html).not.toMatch(/<!--(work-)?(head|body)-->/);
    expect(html).toContain(`<title>${content.work.title} · ${content.name}</title>`);
    expect(html.split('|')[1]).toContain(`<meta name="description" content="${content.work.description}">`);
  });

  it("keeps copy with $ patterns intact (String.replace treats $& and $' as special)", () => {
    const tricky = "It cost $& and $' and $< and $$ and $1.";
    const html = injectContent(shell, { ...content, about: [tricky] });
    expect(html).toContain('It cost $&amp; and $&#39; and $&lt; and $$ and $1.');
    expect(html).not.toMatch(/<!--(work-)?(head|body)-->/);
  });
});
