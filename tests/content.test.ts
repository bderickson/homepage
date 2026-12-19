import { describe, expect, it } from 'vitest';
import { content } from '../src/content';

const allProjects = [...content.projects, ...content.otherProjects];

describe('content', () => {
  it('gives every project a non-empty name and description', () => {
    for (const p of allProjects) {
      expect(p.name.trim()).not.toBe('');
      expect(p.description.trim()).not.toBe('');
    }
  });

  it('has unique project names', () => {
    const names = allProjects.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('uses https for every external URL that is set', () => {
    const urls = [
      ...content.links.map((l) => l.href).filter((h) => !h.startsWith('mailto:') && h !== '/resume.pdf'),
      ...allProjects.flatMap((p) => [p.liveUrl, p.repoUrl, ...(p.links ?? []).map((l) => l.href)]),
    ].filter((u): u is string => !!u);
    for (const u of urls) expect(u).toMatch(/^https:\/\//);
  });

  it('has no placeholder copy left', () => {
    expect(JSON.stringify(content)).not.toContain('TODO');
  });
});
