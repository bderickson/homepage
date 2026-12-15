import { describe, expect, it } from 'vitest';
import { escapeHtml } from '../src/html';

describe('escapeHtml', () => {
  it('escapes & < > " and \'', () => {
    expect(escapeHtml(`R&D <b>"hi"</b> it's`))
      .toBe('R&amp;D &lt;b&gt;&quot;hi&quot;&lt;/b&gt; it&#39;s');
  });

  it('leaves plain text alone', () => {
    expect(escapeHtml('plain')).toBe('plain');
  });
});
