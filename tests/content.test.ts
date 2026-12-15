import { describe, expect, it } from 'vitest';
import { content } from '../src/content';

describe('content', () => {
  it('gives every project a non-empty name and description', () => {
    for (const p of content.projects) {
      expect(p.name.trim()).not.toBe('');
      expect(p.description.trim()).not.toBe('');
    }
  });

  it('has unique project names', () => {
    const names = content.projects.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('uses https for every external URL that is set', () => {
    const urls = [
      ...content.links.map((l) => l.href).filter((h) => !h.startsWith('mailto:') && h !== '/resume.pdf'),
      ...content.projects.flatMap((p) => [p.liveUrl, p.repoUrl]),
    ].filter((u): u is string => !!u);
    for (const u of urls) expect(u).toMatch(/^https:\/\//);
  });

  it('is still a draft (flip this when the copy is real)', () => {
    expect(content.draft).toBe(true);
  });
});
