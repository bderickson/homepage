import { describe, expect, it } from 'vitest';
import { Window } from 'happy-dom';
import { renderBody, renderHead } from '../src/render';
import type { Content } from '../src/types';

const fixture: Content = {
  draft: false,
  name: 'Test Person',
  tagline: 'Builds things',
  about: ['First paragraph.', 'Second paragraph.'],
  links: [
    { label: 'LinkedIn', href: '' },
    { label: 'GitHub', href: 'https://github.com/example' },
    { label: 'Email', href: 'mailto:a@example.com' },
  ],
  projects: [
    {
      name: 'Both Links',
      description: 'Has a live site and code.',
      tech: ['TypeScript', 'Vite'],
      liveUrl: 'https://live.example.com',
      repoUrl: 'https://github.com/example/both',
    },
    {
      name: 'No Links',
      description: 'Nothing to link yet.',
      tech: ['HTML'],
    },
  ],
};

function parse(html: string): Document {
  const document = new Window().document as unknown as Document;
  document.body.innerHTML = html;
  return document;
}

const texts = (els: Iterable<Element>) => [...els].map((e) => e.textContent?.trim());

describe('renderBody', () => {
  it('renders the name in h1 and the tagline', () => {
    const doc = parse(renderBody(fixture));
    expect(doc.querySelector('h1')?.textContent).toBe('Test Person');
    expect(doc.querySelector('.tagline')?.textContent).toBe('Builds things');
  });

  it('renders one about paragraph per entry, in order', () => {
    const doc = parse(renderBody(fixture));
    expect(texts(doc.querySelectorAll('#about p'))).toEqual(fixture.about);
  });

  it('renders projects in order with name and tech', () => {
    const doc = parse(renderBody(fixture));
    const projects = [...doc.querySelectorAll('.project')];
    expect(projects).toHaveLength(2);
    expect(projects.map((p) => p.querySelector('h3')?.textContent)).toEqual(['Both Links', 'No Links']);
    expect(projects[0].querySelector('.tech')?.textContent).toBe('TypeScript · Vite');
    expect(projects[1].querySelector('.tech')?.textContent).toBe('HTML');
  });

  it('labels project links "Live site" and "Code" with their hrefs', () => {
    const doc = parse(renderBody(fixture));
    const links = [...doc.querySelectorAll('.project')[0].querySelectorAll('a')];
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['Live site', 'https://live.example.com'],
      ['Code', 'https://github.com/example/both'],
    ]);
  });

  it('renders no links at all for a project with neither URL', () => {
    const doc = parse(renderBody(fixture));
    const noLinks = doc.querySelectorAll('.project')[1];
    expect(noLinks.querySelectorAll('a')).toHaveLength(0);
    expect(noLinks.querySelector('.project-links')).toBeNull();
  });

  it('skips profile links whose href is empty and keeps the rest in order', () => {
    const doc = parse(renderBody(fixture));
    const links = [...doc.querySelectorAll('nav.links a')];
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual([
      ['GitHub', 'https://github.com/example'],
      ['Email', 'mailto:a@example.com'],
    ]);
  });

  it('renders HTML-special characters as text, not markup', () => {
    const doc = parse(renderBody({ ...fixture, name: 'R&D <Lab>' }));
    const h1 = doc.querySelector('h1')!;
    expect(h1.textContent).toBe('R&D <Lab>');
    expect(h1.innerHTML).toContain('&amp;');
    expect(h1.querySelector('lab')).toBeNull();
  });

  it('escapes quotes inside attribute values', () => {
    const doc = parse(renderBody({
      ...fixture,
      projects: [{ name: 'Q', description: 'd', tech: [], liveUrl: 'https://x.example.com/?a="b"' }],
    }));
    expect(doc.querySelector('.project a')?.getAttribute('href')).toBe('https://x.example.com/?a="b"');
  });

  it('puts the current year and name in the footer', () => {
    const doc = parse(renderBody(fixture));
    expect(doc.querySelector('footer')?.textContent?.trim()).toBe(`© ${new Date().getFullYear()} Test Person`);
  });
});

describe('renderHead', () => {
  it('includes title and description', () => {
    const head = renderHead(fixture);
    expect(head).toContain('<title>Test Person</title>');
    expect(head).toContain('<meta name="description" content="Builds things">');
  });

  it('adds noindex only while draft', () => {
    const noindex = '<meta name="robots" content="noindex">';
    expect(renderHead({ ...fixture, draft: true })).toContain(noindex);
    expect(renderHead({ ...fixture, draft: false })).not.toContain(noindex);
  });
});
